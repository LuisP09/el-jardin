# P4-D.8 — Diagnóstico de integración (en curso)

3 de noviembre de 2026, America/Mexico_City. Rama codex/p4-d7-integracion-impresiones, HEAD b9dada7. D.7 preservada sin commit; ningún push, merge o despliegue. Skills jardin-qa-android y jardin-persistencia consultadas manualmente. Producción sin cambios adicionales de D.8.

## Recuperación tras interrupción

Se leyó la solicitud completa, AGENTS/MEMORIA, D.5/D.7, C.5, PRUEBAS/ROADMAP y contratos de persistencia. Se revisaron git status/diff/log y run.py. El proceso individual continuó y terminó con exit0: once resultados JSON, logs y traces en test-results/p4d8/individual-1…11. No se repitieron. El runner de desarrollo invoca tests exactos con presupuestos/aserciones originales, sin reintentos; ahora conserva cualquier resultado ya existente en lugar de sobrescribirlo.

## Casos originales y primera reproducción individual

Todos Shell156, viewport768×1024, escala1, fuentes offline fallback, datos ficticios. El grupo usa los dos workers existentes; la selección individual ocupa uno. Las duraciones son del test, no FPS ni CPU.

|Caso exacto|Archivo|D.7 repetición (ms)|Última llamada completada D.7|Individual D.8 (ms)|Resultado|
|---|---|---|---|---|---|
|B11 contextual move/swap, explicit cancel and undo preserve editing rules|catarina-controls.spec.mjs|49977|expect [data-editor-note]|5514|passed|
|B11 board arrows, tool changes, moving edits and cleanup keep focus and motion|catarina-controls.spec.mjs|53057|expect [data-clear-wings-root]|6182|passed|
|B9 seven plants, new previews, one-step undo and restart preserve composition|catarina-expansion.spec.mjs|38383|click [data-slot="p6"]|8543|passed|
|B9 smooth heading, future/current edits and removal keep a single continuous walk|catarina-expansion.spec.mjs|36790|expect [data-clear-wings-root]|4683|passed|
|B12 normal shelf without query flags preserves progress, scroll, focus and repeated sessions|catarina-normal.spec.mjs|33974|evaluateExpression |7021|passed|
|B12 normal lifecycle visibility/reduced/external close and repeated mounts leave no resources|catarina-normal.spec.mjs|34251|evaluateExpression |6823|passed|
|B2 keyboard and native flight clean up on repeated exit|clear-wings-pilot.spec.mjs|39738|expect #close-phase-two|10541|passed|
|B2 responsive real-dialog evidence, safe layout and long text|clear-wings-pilot.spec.mjs|38255|waitForSelector [data-clear-wings-root]|9433|passed|
|B7 horizontal 640x320: same states and tactile controls|clear-wings-pilot.spec.mjs|41010|waitForSelector [data-clear-wings-root]|8957|passed|
|B7 horizontal 844x390: same states and tactile controls|clear-wings-pilot.spec.mjs|38189|click [data-invite]|9428|passed|
|C2 controlador real original: teclado, toque o puntero, puente, hallazgo y reapertura|river-pilot.spec.mjs|41318|clockRunFor |8290|passed|

[Por caso: tiempos, llamadas, errores y rutas de traces](qa/p4d8/cases.json). Los puntos finales no son una instantánea exacta al vencer el presupuesto; no se infiere una condición de UI de la captura posterior al teardown. Las once pruebas fallaron por presupuesto30s en D.7 y aprobaron individualmente ahora sin parche. Esto confirma variabilidad de reproducción; no identifica la causa del enlentecimiento ni descarta un defecto intermitente.

## Comparación con C.5

C.5 investigó seis casos: B9 en390/412/768 y B7 horizontal en390/412. Coincide exactamente B9 seven plants768; también hay familias B7 con otro proyecto original aunque cambian luego su viewport. C.5 obtuvo335/335 y una repetición6/6 sin corregir producción. Ambas investigaciones muestran límites globales agotados en diferentes pasos; esa similitud no demuestra una causa común. No se ha confirmado hit testing defectuoso, selector oculto, fuga, carrera, saturación o cierre de renderer como causa de los once actuales. El río usa el controlador real con límite50ms; no se modifica ni se fuerza concha o progreso.

## Instrumentos y estado

run.py ejecuta una batería acotada individual/por actividad/conjunta, retiene trazas fuera de Git. cases.json extrae únicamente metadatos y últimos pasos de API; no contiene notas ni partidas reales. Instrumento histórico C.5 queda intacto y desactivado en suite global. No nuevas escuchas por fotograma en producción ni cambios de tiempos, workers, aserciones o mecánicas.

Validación completa, focales Shell/Edge, conocidas, build y secuencias cruzadas: consultar estado de ejecución en test-results/p4d8; pendientes hasta disponer de sus resultados. No declarar cierre técnico ni suite verde con resultados parciales.

## Revisión humana preparada

[Revisión normal local](http://127.0.0.1:4492/?preview=1&review=d8). Mochila → Mis cosas → Minijuegos → Impresiones: colocar/imprimir/regresar; catarina: componer/invitar/regresar; Miradas: elegir otro detalle/ampliar/regresar; salir de la estantería y visitar el río. Preguntar solo por navegación, continuidad y comodidad de los retornos; no repetir aceptación artística ni responder por la persona. Android físico/TalkBack pendientes; touch y resize no los sustituyen.

D.7/D.8 sin commit. Aceptación humana y estabilidad global pendientes. No publicación.

## Último checkpoint verificable

Recuperadas11/11 individuales,10/10 grupo catarina,1/1 grupo río,11/11 conjunto;381/381 unitarias. Sin errores funcionales demostrados que justifiquen parche. Completa nueva en ejecución; luego focales normal+QA Shell/Edge, conocidas y build, seguidas por secuencias cruzadas y repetición independiente. No confundir esta cola con pruebas ejecutadas. [Resultados cerrados recuperados](qa/p4d8/recovered-validation.json). Sesiones locales23437 (validación secuencial) y20193 (cola cruzada/final), logs test-results/p4d8. No repetir las baterías ya cerradas. Informe provisional: no aceptación global ni cierre de D.8.

## Resultado global recuperado

Primera suite completa D.8: **390/390**,20.2min, exit0, retries0 y dos workers originales. Se conserva separada de366/390 inicial y13/24 repetidos de D.7. Regresiones conocidas5/5, unitarias381/381. Datos raw en test-results/p4d8/full/results.json y conocidas/stdout (directorio known). Focales y revisión cruzada todavía en ejecución o cola; cierre técnico pendiente. No se declara eliminada la causa histórica de latencia.

## Cierre de validación (3 de noviembre)

|Comprobación|Resultado|
|---|---|
|Unitarias|381/381|
|Primera suite completa D.8|390/390,20.2 min, sin retries|
|Conocidas|5/5|
|Focal Impresiones Shell / Edge|55/55 y 55/55|
|Once independientes después de la completa|11/11|
|Recorrido cruzado Shell / Edge|2/2 y 2/2 (390 y 768)|
|Build|33081c26483f9b1f|

Orden real de la cola recuperada: completa, conocidas, focales, build, repetición de once y recorridos cruzados. Los resultados de D.7 (366/390 inicial y 13/24 al repetir) no se sustituyen. La validación actual permite proponer aceptación humana, sin afirmar eliminada la latencia histórica.

Los primeros dos intentos cruzados no llegaron al juego por ERR_CONNECTION_REFUSED: servidor4492 detenido. Con servidor activo se detectó en ambos navegadores que al cerrar el río su SVG permanece oculto en el diálogo cerrado hasta la siguiente apertura; el controlador cancela su frame y el contenido se reemplaza al abrir Minijuegos. Se ajustó la comprobación para exigir cierre invisible y eliminación al abrir la estantería; ambas secuencias aprobaron. Este comportamiento previo se conserva como limitación: no se midió liberación completa de memoria ni ausencia de todos los listeners globales. El recorrido comprueba foco de tarjetas, raíces de las tres actividades y listeners de la raíz de Impresiones, y ausencia de escrituras durante minijuegos; el guardado habitual del río queda fuera de ese espía. Scroll exacto de cada transición y listeners de catarina/Miradas/río no quedan demostrados por este recorrido.

No se identificó causa raíz de los once timeouts, ni regresión funcional atribuible a Impresiones. Android físico, suspensión, TalkBack y rendimiento real pendientes. Propuesta D.9: revisión humana de navegación entre las tres actividades y el río en la URL local, sin repetir aprobación artística; atender las limitaciones de instrumentación antes de declarar cobertura completa de recursos. No producción adicional, commit, push o publicación.

## P4-D.9 — aceptación humana y cierre de P4

Aceptación comunicada por el usuario el 3 de noviembre de 2026: **sí a los ocho criterios**, sin observaciones. Se aprobaron la entrada y retorno de Impresiones; la catarina tras Impresiones; selección y ampliación de Miradas; el río tras las actividades; cierres y Escape; foco y scroll; comodidad y coherencia; y conservar Impresiones en Minijuegos para cerrar D.7/D.8. Es aprobación humana local, no una prueba documentada de Android físico o TalkBack ni autorización de publicar.

Validación automatizada actual aprobada dentro del alcance indicado; los límites de instrumentación de scroll, listeners globales y memoria arriba registrados siguen abiertos. La causa de la intermitencia histórica de catarina/río, C2/V01 y renderer no está determinada. Trazas y logs detallados se conservan en `test-results/p4d8/` y `test-results/p4d7-*-artifacts/`, fuera de Git; los resúmenes y capturas seleccionadas están en `docs/qa/p4d8/`.
