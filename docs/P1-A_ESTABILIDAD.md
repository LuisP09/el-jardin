# P1-A — auditoría y caracterización de persistencia

Fecha: 27-10-2026. Estado: **solo local; sin correcciones de producción**.

Nota posterior: este informe conserva la auditoría P1-A. En P1-B.1 local se corrigieron los riesgos de carga R07/R30 y se adaptaron esas dos pruebas, sin alterar restauración/exportación. Estado vigente en [P1-B1_CARGA_SEGURA.md](P1-B1_CARGA_SEGURA.md); las referencias de línea y cifras siguientes son las de P1-A.

P0 estaba sin commit y se comprobó que coincidía con su alcance documental. Se guardó en `75d322a` (13 archivos de instrucciones/documentación/skills/memoria), en `codex/documentacion-p0`. La rama `codex/p1-estabilidad` parte de ese commit. No se hizo push ni despliegue.

## Método y límites

- Suite original: 70 pruebas. Nueva suite: `tests/persistence-stability.test.mjs` con 40 casos y adaptadores en `tests/helpers/persistence-fixtures.mjs`.
- Almacenamiento `Map` simulado, errores `DOMException` con nombre `QuotaExceededError`/`SecurityError`, DOM mínimo y temporizadores manuales. Todo el contenido es ficticio.
- Los controladores completos de `extras.js` y `journal.js` se ejecutan en VM quitando únicamente declaraciones import/export e inyectando sus dependencias reales. Para carga/guardado principal, actividades originales y preferencias de audio se ejecutan **bloques delimitados del código fuente original**, sin copiar su lógica a una implementación alternativa. Los delimitadores se comprueban y fallan si dejan de existir.
- El adaptador del diario serializa su estado bajo una clave ficticia `journal`; no cambia la clave real de la aplicación. Las pruebas de partida principal cubren `isis-game-v2`. R14 conecta ambos controladores reales de importación/guardado mediante `beforeRestore`.
- No se ejecuta el arranque DOM completo del juego, un worker real ni un navegador. R21 simula la ausencia de eventos/timer al terminar el proceso; no mata un navegador real. La atomicidad de un único `setItem` fallido se modela conservando el valor previo; no se simula corrupción interna de disco.
- Son pruebas de **caracterización**: un caso `Rxx` pasa al reproducir un riesgo existente. No demuestra que el riesgo esté corregido. Los `Sxx` comprueban protecciones o comportamiento compatible. P1-B deberá cambiar las expectativas de los R que corrija y conservar el caso que reproduce el problema.

## Inventario completo de accesos directos a localStorage

Revisados todos los JS de producción de la raíz. No se encontraron otros accesos directos fuera de estos cuatro archivos. Los números de línea corresponden al código de referencia intacto.

| Archivo / función o manejador | Lectura / escritura | Normalización, error y confirmación |
| --- | --- | --- |
| `game.js:56`, carga inicial | Lee `isis-game-v2` o, si la cadena es ausente/vacía, `isis-game-v1`. | Un único try/catch. `restoreExtras`, `restorePhaseTwo`, `restorePlots`, `restorePosition`, `validFinds` y filtros propios. Un JSON v2 inválido no dispara un segundo intento con v1. Error de lectura/parseo deja valores iniciales, sin aviso específico de recuperación. |
| `game.js:67`, `save()` | Escribe `isis-game-v2` con toda la partida, posición y orientación actuales. | Suspende escritura si `restoringBackup`; try/catch también abarca stringify. Devuelve true/false o undefined si suspendido. `game-saved` informa guardado o que el navegador no permitió guardar. No revierte estado en memoria. |
| `app.js:3–4`, carga de flores originales | Lee `jardin-flores`. | JSON, array, filtro de coordenadas/tamaño finitos y color entero; últimas 24. Fallo silencioso → arreglo vacío y generación visual inicial de siete flores. No es el parterre del mundo. |
| `app.js:24`, `#plant.onclick` | Escribe `jardin-flores`. | Atrapa errores sin informarlos. Dibuja y muestra toast de acompañamiento aunque no se haya persistido. |
| `app.js:103`, carga de películas | Lee `isis-peliculas`. | JSON, array, objetos con name/note string, máximo 50. Fallo silencioso → lista vacía. |
| `app.js:104`, `saveMovies()` | Escribe `isis-peliculas`. | Mensaje de éxito o aviso de lista temporal/no guardada. Invocada desde añadir y quitar película; no revierte memoria. |
| `audio.js:4`, preferencias | Lee `isis-audio`. | Volumen finito acotado 0–1 y ambiente reconocido; defaults .45/rain ante error. No inicia reproducción. |
| `audio.js:7`, `remember()` | Escribe `isis-audio`. | Fallo silencioso. Invocada por volumen, cambio de ambiente y adaptación de clima; estado del panel describe reproducción, no éxito de persistencia. |
| `extras.js:15`, `#export-garden.onclick` | Llama save y lee `jardin-flores` / `isis-peliculas` para `extra`. | Usa estado principal en memoria. Puede exportarlo si save devuelve false. Lecturas auxiliares no tienen catch: SecurityError impide la descarga y no deja mensaje propio. «Copia preparada» solo se asigna después de iniciar descarga. |
| `extras.js:18`, `#confirm-import.onclick` | Escribe `isis-game-v2`, luego las cadenas auxiliares presentes, en orden flores → películas. | Activa beforeRestore, escribe y recarga. Catch desactiva bloqueo e informa error; no revierte claves escritas ni invalida automáticamente la copia pendiente. Varias claves no constituyen transacción. |

No hay borrado directo mediante `removeItem`/`clear`. Quitar notas/decoración modifica arrays y luego vuelve a guardar la partida. La preferencia de audio no entra en las copias JSON.

## Lectura, validación y normalizadores

| Archivo / función | Contrato real |
| --- | --- |
| `daily-core.js`: `parseBackup` | Comprueba JSON, format `isis-garden`, version 1, game objeto no array y arrays `plots.flowers/daisies`. No valida semántica profunda ni JSON de extras antes de escribirlos. Interfaz de extras limita archivo a 1.000.000 bytes y exige confirmar. |
| `daily-core.js`: `restoreExtras` | Fecha con patrón YYYY-MM-DD, decoración acotada/filtrada, cartas heredadas limitadas y keepsakes únicos/limitados. |
| `gardening-core.js`: `restorePlots` | Ocho espacios, tipos/etapas válidos; migra hasta seis flores de `beds` cuando no hay array previo. |
| `game-core.js`: `restorePosition`; `world-layout.js`: `walkablePoint` | Recuperación de posición, límites y punto transitable para entrada al mundo. |
| `phase-two-core.js`: `restorePhaseTwo`, `riverPoint` | Subestado, IDs permitidos, etapas, patos, contador de barcos, posición del río, diseños/detalles y delegación de diario/recuerdos/rincón. |
| `journal-core.js`: `restoreJournal`, `commitNote`, `hasUnsavedDraft` | Filtrado, límites, IDs/fechas, nota nueva/edición y detección de borrador. No escribe almacenamiento: el controlador llama save. |
| `continuity-core.js`: `restoreSouvenirs`; `arrival-core.js`: `restoreRetreat` | Filtrado de propiedad/colocación y rincón; incluidos en phase2. |

V2 no tiene un campo de versión de esquema validado en el arranque; el formato/version 1 pertenece al **contenedor de copia**, no a la clave local. No cambiarlos en P1-A.

## Guardados delegados, mensajes y ciclo diario

- `game.js`: `stop`, `remember`, interacción/hallazgos, `setTime`, pausa de movimiento, entrada/inicio, acciones de parterres, fin de recorrido, autosave de movimiento (aprox. cada 2 s), keyup, blur, visibilidad y `garden-before-update`. Todos convergen en save; algunos textos de actividad continúan aunque falle. El arranque llama `setTime()`, que guarda: el riesgo de un fallback a valores iniciales no se limita a un botón manual.
- `gardening.js` delega cambios mediante `updateSlot` de game. `extras.js` delega colocar/mover/quitar decoración; colocar/mover asignan mensajes locales sin comprobar retorno de save.
- `phase-two.js` delega recuerdos (`keep`), rincón y personalización, invernadero/regado, visitantes, cuaderno al recoger, río/hallazgos/flotantes, momentos, clima, preferencia de inicio y cierre de diálogo. Varios callbacks muestran confirmación de acción sin comprobar save; R20 verifica una de estas rutas de interfaz (decoración), no todas las de phase-two.
- `journal.js`: `persist()` actualiza borrador, cancela timer y comprueba save; input programa 500 ms. `form.onsubmit` comprueba fallo del guardado final. Nueva nota, elegir otra, quitar y deshacer llaman save; quitar/deshacer pueden confirmar una operación no persistida. R31 reproduce deshacer. `dispose` vacía borrador y descarta el buffer de deshacer.
- `phase-two.js` conecta flush del diario a cambio/cierre de actividad, `pagehide`, ocultación y `garden-before-update`. `pwa.js` emite ese último evento antes de aplicar una actualización; no accede a localStorage directamente.
- `daily-core.js:renewDay`: en fecha posterior cambia fecha, vacía `plots`, pone `beds` a cero y limpia `finds`; primera fecha no limpia y fechas iguales/anteriores no repiten reinicio. Conserva raíz permanente y todo phase2.
- `game.js:checkDay` espera a que no haya diálogos; renueva, reconstruye encuentros, guarda y muestra mensaje. Se llama periódicamente, al volver visible y al cerrar diálogos. El arranque también renueva en memoria antes de dibujar. Un fallo de escritura puede dejar diferencia entre memoria y disco; no introduce una nueva mecánica.

## Resultados reproducidos

40 casos nuevos: **25 S y 15 R**, todos pasando como caracterización. Los IDs parametrizados por error se cuentan por separado. Los 70 originales siguen pasando sin cambios. `npm test`: **110/110**. Build correcto, hash local sin cambio `4416b9ee39a6017e`.

### Protecciones confirmadas

S01–S03: save principal y submit del diario informan fallo; películas advierte estado temporal, para ambas excepciones. Se conservan los bytes anteriores cuando falla un setItem.

S06/S28/S29: carga continúa ante lectura bloqueada o JSON auxiliar inválido. S08/S09/S27: migración v1, normalización de estructuras y primera fecha compatibles. S10/S11/S13/S15/S32: rechazo de copias corruptas/futuras/sin parterres sin escritura, confirmación antes de escribir, fallo de primera escritura sin sustitución y restauración completa exitosa.

S19: exportación del estado en memoria puede rescatar datos aunque save devuelva false, si las lecturas auxiliares funcionan. S22–S25: flush, timer, bloqueo durante restore y reintento de save conservan los estados esperados. S26: notas/borrador, flores especiales, visitantes, patos, rincón, recuerdos colocados, hallazgos permanentes, momentos, decoración y cartas sobreviven renovación y copia.

### Riesgos confirmados en el modelo ejecutado

| IDs / casos | Hallazgo | Prioridad propuesta |
| --- | --- | --- |
| R12 (2), R14 (1) | Fallar en segunda/tercera clave deja prefijo importado. Al reactivar beforeRestore(false), un save del estado previo puede sustituir la partida ya importada. | P1-B alta: recuperación multiclave. |
| R07 (1), R30 (1) | V2 corrupta no intenta v1; lectura denegada tampoco carga progreso. Si luego se puede guardar, estado inicial puede sustituir datos previos. Bytes corruptos no se preservan aparte. | P1-B alta: proteger carga fallida. |
| R18 (1) | Exportación con lecturas denegadas lanza SecurityError y no ofrece mensaje propio ni descarga. | P1-B alta: vía de rescate y error claro. |
| R31 (1) | Deshacer confirma «guardada» aunque el disco mantiene la nota eliminada y solo la memoria la recuperó. | P1-B alta: confirmar durabilidad, conservar recuperación. |
| R20 (1), R05 (2) | Decoración confirma colocación y flores originales muestran toast aunque no persistieron; al recargar se pierde el cambio de esa sesión. | P1-B media: diferenciar acción y persistencia. |
| R16 (1) | Extras JSON corruptos pasan el contenedor y se escriben; siguiente carga cae a lista vacía. | P1-B alta: validar antes de tocar claves. |
| R17 (1) | Copia sin extras conserva los extras del dispositivo receptor. Mezcla observable; no se declara automáticamente un bug: falta decidir la semántica compatible. | P1-B decisión de compatibilidad. |
| R21 (1) | Terminación sin timer/eventos durante la ventana de 500 ms pierde el texto más reciente del borrador. | Límite real del diseño; evaluar reducción de ventana sin prometer garantía absoluta. |
| R04 (2) | Audio mantiene preferencia en memoria pero silencia error de escritura; no se conserva tras recargar. | Baja frente al progreso y diario. |

### Riesgos hipotéticos o pendientes de reproducción adicional

- Dos pestañas pueden guardar snapshots antiguos en una misma clave; no hay coordinación probada aquí. No se simuló concurrencia real ni se afirma pérdida observada de un jugador.
- Cierre de Android, corte eléctrico, expulsión de almacenamiento, presión real de memoria y límites concretos de cuota no se miden con Map/DOMException. La ventana del borrador se modela; su frecuencia real es desconocida.
- Confirmaciones equivalentes de phase-two (invernadero, momentos, rincón, etc.) se identificaron por lectura estática, pero no se recorrieron todas con DOM completo. No sumar esos casos como pruebas automatizadas realizadas.
- No se validó notificación de lectores de pantalla, comportamiento de descargas Android o recuperación de crash del navegador.

## Propuesta técnica para P1-B — todavía sin implementar

1. **Carga fallida segura.** Separar estado nuevo de estado no recuperado, conservar bytes originales y evitar autosave destructivo después de error de lectura/parseo. Evaluar fallback v1 válido explícito y recuperación, sin sobreescribir silenciosamente la v2. Mantener claves/formatos y reglas diarias.
2. **Importación validada y recuperable.** Validar/normalizar candidato y extras antes de escribir; capturar presencia/valores previos de cada clave. Ante fallo, intentar restaurarlos y conservar estado de recuperación si ese intento también falla. No llamar a esto transacción atómica: localStorage no ofrece atomicidad multiclave y un rollback también puede fallar. Definir antes la política de extras ausentes para mantener compatibilidad.
3. **Rescate y mensajes.** Aislar errores por lectura al exportar y permitir rescatar memoria con aviso de extras no disponibles, conforme a una política aprobada. Comprobar resultados de guardado donde se afirma permanencia; mantener posibilidad de reintentar y recuperar notas sin perder borrador.
4. **Regresiones de la corrección.** Cambiar únicamente las caracterizaciones R afectadas a expectativas seguras; mantener casos de error, original 70 y el resto. Añadir fallos del propio rollback, carga que recupera permisos y denegación al obtener localStorage si se amplía ese alcance. Sin dependencias nuevas.
5. **Validación posterior acotada.** Navegador aislado y Android real para notas/descargas/ciclo de vida. Medir si merece reducir debounce; no usar unload como garantía de ejecución ni introducir escritura por tecla sin evaluar coste.

Orden recomendado: proteger lectura/restore y exportación primero; después diario/mensajes, decisiones de compatibilidad y preferencias. P1-A no implementa ninguna de estas correcciones.

## Integridad y ejecución

Comandos ejecutados: 70 pruebas originales desde la lista versionada de P0; `node --test tests/persistence-stability.test.mjs` (40); `npm test` (110); `npm run build`; sintaxis de los dos archivos nuevos; `git diff --check`. Comparación de archivos originales con `75d322a`: sin modificaciones de producción ni pruebas originales. Memoria anterior preservada y ampliada, sin datos personales. Solo documentación y tests de P1-A quedan locales; `_site/` es salida ignorada y conserva la misma versión de aplicación.
