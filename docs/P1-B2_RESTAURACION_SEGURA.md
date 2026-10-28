# P1-B.2 — restauración recuperable

27-10-2026. Documento de estrategia escrito **antes de modificar la lógica**, para la rama `codex/p1-b2-restauracion`. El resultado de implementación y validación se añadirá al cerrar la fase. Sin autorización de push o despliegue.

Estado al cierre: implementado y validado **solo local, sin commit**. Base B.1 `e42d5f5`, guardada tras comprobar 127 pruebas. Las secciones de análisis/estrategia siguientes conservan la decisión previa; el resultado real se detalla después.

## Análisis previo

- Copia pública: contenedor `isis-garden`, versión 1, `game` con parterres; formatos históricos admitidos son copias de esa misma versión sin `phase2` y/o sin extras. No se inventa una versión anterior de contenedor. La clave `isis-game-v1` es migración local, no se sobrescribe al importar.
- Orden previo: `isis-game-v2`, `jardin-flores`, `isis-peliculas` (solo extras presentes). Preferencias `isis-audio` y clave histórica quedan fuera de la restauración.
- Fallos: extras son cadenas sin validación previa de su JSON; error en segunda/tercera escritura deja mezcla; beforeRestore(false) puede reactivar un snapshot viejo; no hay evidencia persistente para reinicio.
- Las tres claves forman una copia lógica; aunque sus lectores sean independientes, no deben leerse o guardarse a medias. `app.js` es script clásico defer y puede leer/escribir antes del módulo game: se necesita una barrera de arranque anterior a **todos** los escritores, no solo al guardado principal.
- Ausencia de extras se mantendrá compatible: conservar los valores del receptor. Un extra explícito null representa ausencia de dato exportado, también conserva el valor del receptor; cadenas presentes deben ser JSON válido del tipo esperado. La interfaz debe explicar esta política antes de confirmar.

## Estrategia elegida

Un único registro privado `isis-restore-pending-v1` guardará los valores previos exactos (string o null) de las tres claves. No se añade nada al formato público ni se almacena otra copia completa del candidato; este permanece en memoria. Captura y lectura de verificación deben completarse antes de comenzar a sustituir datos. La escritura real de ese registro es la comprobación de capacidad: si no cabe o no puede verificarse, no se comienza.

Un coordinador síncrono pequeño, cargado antes de app/game/audio, centralizará restauración y recuperación y bloqueará escrituras ordinarias mientras exista una recuperación no resuelta. La excepción de integración con scripts clásicos se documenta: no se migra la aplicación a un framework ni se reordena su arquitectura funcional.

Pasos previstos:

1. Validar candidato sin escribir: contenedor, estructura conocida y JSON de extras; preservar campos históricos compatibles.
2. Capturar tres valores previos, reservar un único registro y verificarlo byte a byte. No empezar si otra operación sigue pendiente.
3. Aplicar las claves necesarias con comprobación de lectura después de cada escritura y comprobación final de todas.
4. Solo tras verificar el destino, retirar el registro pendiente y comprobar su ausencia; solo entonces comunicar éxito y recargar.
5. Ante fallo anterior a la verificación final, volver a valores previos y verificar los tres antes de retirar la evidencia. Si falla, conservar registro y bloqueo.
6. En reinicio, antes de cargar partidas/actividades, recuperar valores previos de cualquier registro válido pendiente. Recuperación idempotente: repetirla no cambia el resultado. Registro corrupto/incompatible o inaccesible bloquea escrituras; nunca se descarta automáticamente.

No habrá marca de commit intermedia. Una interrupción antes de retirar el registro hace volver al estado anterior, incluso si el candidato se había escrito por completo. Una interrupción después de retirar el registro deja el destino ya verificado. Un error al comprobar la limpieza posterior no debe provocar rollback sin evidencia; se bloquea hasta reiniciar y comprobar.

## Límites previstos

No son transacciones atómicas multiclave. Registrar una copia previa consume espacio y no garantiza que el candidato quepa o que un rollback pueda escribir si desaparecen permisos/cuota. Si incluso el rollback falla, se conserva evidencia y bloqueo para reintento; no se promete recuperación mientras el navegador siga denegando acceso.

Este protocolo cubre interrupciones de una operación en un origen, no corrupción de disco, borrado de datos del sitio ni coordinación perfecta con otras pestañas/versiones antiguas que ignoren la barrera. No se guardan partidas reales en repositorio o logs. Los errores de JSON mostrados serán genéricos para no revelar texto personal.

## Implementación y garantías verificadas

- `restore-storage.js`: coordinador síncrono autocontenido. `restore(changes)` admite solo los tres destinos y cadenas; el controlador le entrega una copia ya validada. Al arrancar, recupera antes de exponer el guardado. `blocked` comprueba también si apareció un registro después del arranque, quedando bloqueado hasta reabrir si lo detecta.
- `daily-core.js:parseBackup`: JSON y contenedor versión 1, parterres, tipos/IDs/límites conocidos de raíz, phase2, recuerdos, rincón y notas; JSON/forma de listas auxiliares. No normaliza a vacío un candidato incompatible antes de importarlo. Campos opcionales históricos se conservan; claves locales v1/audio no se importan. No cambia el normalizador de carga ordinaria ni el formato público.
- `extras.js`: valida sin escribir, explica extras omitidos/null, confirma mediante coordinador, muestra su resultado y solo recarga en éxito verificado. Si hay fallo recuperado libera beforeRestore; si queda pendiente o resultado incierto lo mantiene bloqueado.
- `index.html`, `game.js`, `app.js` y `audio.js`: barrera antes de lecturas y guardas mínimas a escritores ordinarios. Son modificaciones necesarias: limitarse a game permitiría que el script clásico de películas/flores leyera o escribiera sobre una restauración incompleta. No cambian mecánicas o diseño.
- `scripts/build.mjs`, `sw.js`, workflow y prueba offline: incluyen el recurso crítico y sintaxis. Sin él, la app no autoriza guardado; por eso debe viajar con cada precaché de versión completa.

Cada paso de destino y rollback comprueba lectura exacta, y se verifica además el conjunto. El registro se escribe una vez, sin duplicar el candidato completo. Rollback retira primero claves antes ausentes para liberar espacio y restaura solo diferencias. Nunca toca `isis-game-v1` ni `isis-audio`. Un fallo al registrar/capturar no comienza la sustitución; un fallo al cerrar el registro después de verificar destino bloquea sin confirmar éxito ni hacer rollback sin evidencia.

### Estados de salida

| Situación | Datos y acciones |
| --- | --- |
| Validación rechazada | Ninguna mutación ni registro nuevo. Mensaje genérico sin texto del JSON. |
| Reserva imposible, sin registro creado | Destinos intactos; no se afirma haber recuperado una operación que no empezó. |
| Fallo con rollback verificado | Tres valores previos exactos, incluidas ausencias; sin registro; puede reintentarse. |
| Rollback/verificación/limpieza pendiente | Registro conservado si sigue presente, sin reload, sin éxito y con escritores bloqueados. Reabrir vuelve a comprobar/recuperar. |
| Éxito | Destino verificado y registro ausente; sesión vieja bloqueada hasta recarga, nueva carga consistente. |
| Interrupción con registro presente | En siguiente arranque se elige el estado previo, no una mezcla ni completar a ciegas el candidato. |
| Fallo al leer después de retirar registro | Destino ya verificado consistente, pero la sesión informa incertidumbre y queda bloqueada; reinicio ve registro ausente y permite cargar destino. |

## Pruebas y evidencia

**174/174 aprobadas**, incluyendo los 127 escenarios anteriores con adaptaciones justificadas y 47 nuevos en `tests/restore-storage.test.mjs`. Cero tests omitidos, pendientes o marcados como éxito esperado tras excepción no comprobada. Se adaptan las caracterizaciones R12 (dos casos), R14 y R16; S17 explicita la política compatible de extras ausentes. Quedan ocho casos R fuera de esta corrección: preferencias de audio, flores originales, exportación denegada, confirmaciones de decoración/diario y ventana del borrador.

Los mocks añaden get/remove y fallos por operación, así como snapshots después de cada mutación para crear procesos simulados nuevos. Los casos incluyen:

- Copia actual, histórica y extras null; preservación de notas, borrador, flores especiales, recuerdos, visitantes, momentos y renovación.
- JSON roto, versión/tipos incompatibles y campos inválidos antes de registrar nada.
- Primera, intermedia y última clave fallidas con QuotaExceededError y SecurityError.
- Reserva que no cabe o no persiste, lectura de reserva/captura/destino/final denegada, escritura que no conserva el valor.
- Fallo de escritura/lectura durante rollback, borrado de clave antes ausente y limpieza del registro; evidencia conservada y recuperación posterior comprobada.
- Reinicio con cero, uno, dos o tres destinos escritos; snapshots de una restauración real del controlador; idempotencia.
- Registro corrupto, versión desconocida y forma incorrecta, sin eliminación automática; bloqueo principal y auxiliar. Nueva operación no sustituye una evidencia ya pendiente.
- Destino ya consistente cuando falla la comprobación de limpieza; no se confirma éxito falso ni se ejecuta rollback ciego.

Build correcto: `abedca038e2b5ac1`. Sintaxis de todo JS nuevo/modificado comprobada; diff y enlaces revisados. El workflow solo recibe la comprobación de sintaxis del nuevo archivo, sin ejecutar Actions ni desplegar.

Navegador en 127.0.0.1:4197 con fixtures ficticios fuera del repositorio: aviso de bloqueo a 390×844; registro válido recuperado al abrir y mensaje de Luci; selección/confirmación de copia histórica ficticia seguida de recarga con el estado esperado de bienvenida. Consola sin errores. El selector de archivos sufrió una demora de herramienta, sin cambio de lógica por ella. Pestaña de QA, override de viewport y servidor propios cerrados. Captura `restauracion-bloqueada-android.png` en artefactos de la tarea. No se afirma Android real, cuota física ni crash de un navegador.

## Diagnosticar una recuperación incompleta

1. No borrar datos del sitio ni la clave privada para quitar el aviso. Tampoco sustituirla manualmente por un registro nuevo.
2. El aviso significa que no se ha comprobado un estado que autorice escribir. Cerrar otras instancias antiguas del juego y reabrir con permisos/almacenamiento disponibles vuelve a intentar recuperación. No promete éxito si el navegador sigue denegando acceso.
3. Si el registro es válido, el siguiente arranque restaura el estado previo y lo informa. Si la versión/estructura del registro es desconocida o está corrupta, sigue bloqueado y se necesita una revisión de recuperación explícita; no se descarta automáticamente.
4. Para soporte, registrar solo versión del juego, presencia del registro, tipo de fallo reproducible y si existe espacio/acceso. El registro contiene la copia previa y puede contener notas: no pegar su contenido en incidencias, memoria ni capturas. P1-B.2 no añade una herramienta de exportación de ese registro.

## Limitaciones y siguiente fase

La reserva real prueba que cabe **el registro en ese momento**, no todo el candidato ni el rollback bajo cambios posteriores de cuota/permisos. Puede requerir espacio cercano a otra copia de los tres valores previos más overhead JSON; si no cabe, no se inicia. No se rota un historial de backups ni se registran candidatos completos adicionales.

La comprobación de un registro en otro tab reduce escrituras tardías, pero no constituye exclusión mutua atómica: dos tabs concurrentes o una versión antigua pueden ignorar/competir con el protocolo. No cubre corrupción de disco, borrado del sitio, extensiones que alteren datos ni durabilidad física del navegador. Es recuperable según las lecturas/escrituras verificadas de localStorage, no una base de datos transaccional.

Recomendación P1-B.3: exportación de rescate con lecturas auxiliares denegadas y confirmaciones honestas de guardado en diario/decoración. Evaluar aparte soporte de exportación de evidencia pendiente y coordinación entre pestañas; no borrar o publicar evidencia. Ninguna de esas mejoras se implementó aquí.
