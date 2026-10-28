# P1-B.5 — protección de borradores y persistencia auxiliar

28-10-2026. Implementado solo en local, sin commit de esta fase, push ni despliegue. Base P1-B.4 `171a9f1`, guardada exclusivamente después de repetir sus 258 pruebas. Rama `codex/p1-b5-borradores`. Sin dependencias nuevas.

## Auditoría del borrador

Antes de B.5 ya existían input con debounce de 500 ms, flush al cambiar/cerrar actividad, pagehide, visibilitychange al ocultarse y garden-before-update antes de actualizar la PWA. No se atribuyen esas protecciones a esta fase. El guardado global de game también se ejecuta al perder foco/ocultarse y conserva el borrador que input ya puso en memoria.

Faltaban flush del diario al perder foco del campo/ventana, descarte explícito de callbacks de una vista anterior y distinción entre una vista sin cambios y otra pendiente al encadenar eventos. Un flush fallido debe seguir pendiente al cerrar/reabrir el panel dentro de la misma sesión. Sin esas comprobaciones, timers y referencias antiguas requieren especial cuidado. R21 reproduce terminación antes del timer y sin eventos; no demuestra frecuencia real en Android.

| Evento / condición | Garantía implementada |
| --- | --- |
| input de título/texto | Actualiza draft en memoria, marca dirty/needsSave y pending, reemplaza timer de 500 ms. No guarda por cada carácter. |
| Timer vigente | Guarda el texto actual solo si pertenecen a la vista/generación y revisión vigentes. |
| blur de título/texto o ventana | Intenta flush inmediato si existe trabajo pendiente. Los campos no interpretan HTML. |
| Ocultación / pagehide / actualización | Reutiliza los eventos existentes para flush síncrono de lo pendiente; cancela timer. No depende de unload/beforeunload. |
| Cierre o cambio de actividad | Intenta flush y después invalida la generación anterior. Estado en memoria permanece si falla. |
| Eventos encadenados después de éxito | Diario limpio no vuelve a escribir. Las acciones explícitas de nota sí pueden pedir persistencia aunque no haya input nuevo. |
| Callback cancelado o campo de vista cerrada | No escribe ni sustituye el borrador vigente. La revisión también descarta un timer anterior dentro de la misma vista. |
| Escritura fallida | Conserva draft/entrada en memoria y needsSave; reabrir la vista conserva el pendiente y ofrece reintento. |
| Carga/restauración bloqueada | Devuelve blocked, mantiene memoria y originales, no desbloquea ni elimina evidencia. |

Los contadores de generación/revisión, dirty y needsSave son solo de sesión; no cambian el formato de partida. Guardar una nota sigue siendo una acción explícita distinta de guardar su borrador. No se crea un journal paralelo ni un duplicado en otra clave.

## Prevención de escrituras anteriores

`game.js` recuerda los bytes de isis-game-v2 leídos al cargar (null si estaba ausente), actualizándolos después de cada escritura propia exitosa. Antes de guardar comprueba que la clave aún coincide. Si cambió o fue eliminada desde otra sesión, bloquea sus escrituras y lo comunica; la memoria actual puede rescatarse mediante la opción parcial ya existente. No fusiona, recarga ni pisa automáticamente el dato externo. Una sesión en conflicto exige reabrir para volver a cargar.

La misma comparación de bytes se aplica por separado a audio, flores y películas. Sirve también cuando otra pestaña restaura esos datos sin que esta sesión haya observado el registro durante la operación. El protocolo privado de restauración permanece intacto.

Esto **no es compare-and-swap atómico**: otra pestaña puede cambiar datos entre getItem y setItem. No detecta una secuencia externa que vuelva exactamente a los mismos bytes, ni controla escritores de versiones antiguas. La fuente v1 se migra como antes cuando falta v2; la comparación nueva protege el destino v2, no la modificación concurrente de v1. No afirmar exclusión mutua ni garantía absoluta entre pestañas.

## Auditoría y correcciones auxiliares

| Escritor / clave | Riesgo comprobado | Corrección / límite |
| --- | --- | --- |
| `audio.js:remember` / isis-audio | R04: cuota/permisos silenciosos; preferencias en memoria se pierden al recargar. Carga corrupta/denegada podía autorizar defaults posteriores. | Resultado saved/failed/blocked, aviso separado en audio-persistence y reintento. El estado de reproducción permanece separado. Fallo de carga o conflicto protege originales hasta reabrir. No inicia audio ni cambia síntesis/transiciones. |
| `app.js:saveFlowers` / jardin-flores | R05: plantar dibujaba la flor y omitía error de persistencia. Tras carga inválida se podía guardar sobre el original. | Se conserva la flor visual, se informa fallo/protección y se ofrece reintento sin plantar otra. Solo el éxito mantiene el mensaje de acompañamiento original. Formato, siete flores iniciales y máximo 24 intactos. |
| `app.js:saveMovies` / isis-peliculas | Ya avisaba errores de escritura, pero carga fallida/incompatible caía a lista vacía y luego podía escribirla. | Conserva su aviso, añade resultado y reintento, barrera de carga y comparación del valor leído. Campos y límite 50 intactos. |
| Partida principal / isis-game-v2 | B.1/B.4 ya protegían carga y confirmaban resultados. Una sesión anterior podía pisar un cambio externo detectable. | Se añade la comprobación previa de bytes, sin modificar los normalizadores ni barreras existentes. |
| Restore / exportación | Protocolos de B.2/B.3 ya comprobados. | Sin modificaciones en restore-storage.js, extras.js o daily-core.js. No se ejecuta clear ni se borran claves. |

Una lectura con JSON corrupto, raíz incompatible o excepción no se confunde con ausencia. Los auxiliares pueden usar valores de respaldo en esta sesión, pero no escribirlos sobre datos que no pudieron cargar. Recuperar permisos no desbloquea esa sesión; reabrir vuelve a leer. Arrays de flores/películas y objetos de preferencias válidos conservan los filtros y acotaciones históricos; no se introduce validación profunda nueva de cada elemento.

Una escritura fallida después de cargar datos válidos permite reintento si siguen disponibles las lecturas y el protocolo lo permite. Si el protocolo se bloquea por error de lectura, requiere reabrir. Los reintentos no repiten la acción del juego. El aviso de audio tiene su propia región para que render de reproducción no lo oculte.

La exportación parcial de B.3 incluye game, no las listas auxiliares ni audio en memoria. No prometer que ese archivo rescata preferencias/flores/películas temporales. Esas vistas deben permanecer abiertas hasta reintento correcto si se quieren conservar sus cambios.

## Pruebas y validación

- **47 nuevas** en `tests/draft-lifecycle.test.mjs`: debounce, revisiones, blur de campo/ventana, ocultación, pagehide, actualización, cierre, cambio de vista, no escrituras de diario limpio, callbacks viejos, fallo/reapertura/reintento, barreras reales, dos sesiones y escritores auxiliares.
- QuotaExceededError/SecurityError comprueban contenido almacenado, memoria y mensajes; cargas corruptas/incompatibles/bloqueadas no sobrescriben originales; ausencia real sí inicializa normalmente. Se comprueban comparaciones externas y eliminación del destino, sin confundirlas con transacciones atómicas.
- R04 → S04 y R05 → S05 (cuatro casos) ahora exigen avisos correctos. Se mantienen **las 258 pruebas anteriores**, incluidos normalizadores, copias, restauración, progreso permanente, mecánicas y R21. No se elimina R21 para aparentar riesgo cero.
- Fixtures ampliados con despacho de eventos reales de los controladores y referencias al nodo más reciente después de reabrir. Temporizadores/almacenamiento simulados, datos ficticios, sin navegador automatizado instalado ni partida real.
- **305/305 aprobadas**, cero omitidas/fallos. Build `39d7b7aa70a4a2a4`. Sintaxis de cinco JS de producción y tres archivos de pruebas afectados correcta; git diff --check correcto.
- QA con jardin-qa-android en 127.0.0.1:4201: escritura bloqueada al cambiar volumen informa preferencias temporales y sonido apagado; habilitar escritura y reintentar confirma guardado. No se inicia reproducción. Diario: escribir y salir del campo muestra guardado; al cerrar y volver el borrador sigue presente. La inmediatez antes de 500 ms se comprueba de forma determinista en Node; el recorrido de navegador no mide el tiempo exacto.
- Sin desbordamiento horizontal DOM de página/diálogo a 320 y 390 px. Reintento de audio a 320 px mide 50.8 px de alto. Al cambiar tamaño con el editor enfocado apareció una captura recortada transitoria; reabrir el panel devolvió el encuadre correcto (visualViewport escala 1 y diálogo 370 px dentro de 390). No se modificó CSS; revisar redimensionado/teclado en Android real durante P2.
- Captura final `borrador-foco-390.png` fuera del repo, solo texto ficticio. Consola consultada sin errores/avisos. Tras la continuación fue necesario reiniciar la sesión de herramienta para recuperar el navegador; después se guardó evidencia, restableció viewport y cerró la pestaña propia. Servidor de QA detenido.

## Archivos modificados

Producción: journal.js, phase-two.js, game.js, app.js, audio.js e index.html. Pruebas: tests/helpers/persistence-fixtures.mjs, tests/persistence-stability.test.mjs y nueva tests/draft-lifecycle.test.mjs. Documentación: MEMORIA.md, PERSISTENCIA.md, PRUEBAS.md, ROADMAP.md y este informe.

Sin cambios de formato, normalizadores, mecánicas, CSS, síntesis de sonido, recuperación o exportación. Historial de memoria preservado y archivos ajenos intactos. B.5 sin commit/push/despliegue para revisión.

## Riesgos restantes y paso a P2

De los cinco casos R históricos de B.4 se corrigen cuatro y permanece **R21**, mitigado con salidas normales adicionales pero reproducible si el proceso termina sin entregar eventos antes del debounce. No existe recuperación absoluta con localStorage: Android puede suspender/matar sin pagehide, expirar permisos o expulsar datos; tampoco se garantiza escritura física a disco por el retorno de setItem.

Pendientes: Android físico con teclado, Atrás, cambio de app, bloqueo de pantalla y retorno; recepción de rescates; prueba con instancias antiguas o simultáneas. La captura transitoria al cambiar tamaño merece observación, no se declara corregida. Las pruebas Node caracterizan eventos entregados y errores simulados, no cierres de proceso, cuota real ni pérdida de almacenamiento.

Recomendación P2: iniciar una revisión acotada de experiencia en Android con datos ficticios antes de añadir mecánicas. Priorizar escritura/teclado y salida libre, claridad de avisos y reintentos, recuperación al volver y navegación táctil. Medir y corregir solo problemas observados, con regresiones y revisión local antes de autorizar publicación. No ampliar esta fase a sincronización, IndexedDB o una refactorización general.
