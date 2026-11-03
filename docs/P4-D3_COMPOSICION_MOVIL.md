# P4-D.3 — Composición botánica móvil

02-11-2026, America/Mexico_City. Rama `codex/p4-d3-composicion-movil`, desde **317e8f0** (commit exclusivo de D.1, después de revisar alcance/validación). Antes: HEAD5831d11, C.4 en1f80409 y C.5 en5831d11. D.1 separable sin cambios ajenos; ningún reset/checkout forzado. D.3 se entrega sin commit, push, merge a main o publicación.

Leídos AGENTS/MEMORIA, D.1, roadmap/sistema visual, código actual y skills jardin-arte-svg/jardin-qa-android aplicadas manualmente. Sin dependencias ni cambios en producción.

## Evaluación humana D.2

|Aspecto|Respuesta|
|---|---|
|Tres hojas distinguibles|Sí|
|Seleccionar y colocar|Parcialmente|
|Cinco lugares suficientes|No|
|Huella diferenciada|Sí|
|Cambiar/retirar cómodos|Parcialmente|
|Volver a editar/reiniciar|Sí|
|Tranquila, agradable y creativa|Parcialmente|
|Deseo de tenerla en el jardín|Sí|

Literal: «controles mas comodos mas espacios para mas composiciones, mayor livertad y que sea mas facil de cambiar, poner y quitar las hojas considera que se ocupa en movil».

Se acepta la identidad de hojas/tinta, no la interacción D.1 completa. Se prioriza flujo móvil y libertad; **no se integra en Minijuegos**.

## Elección: nueve lugares, doce solo para comparar

Mismo papel/escala de hojas para ambas variantes. Posiciones de tres columnas con desplazamientos orgánicos y giros fijos, sin líneas de cuadrícula. Nueve suma80% de lugares respecto a D.1. Se pueden usar columnas, diagonales, un perímetro dejando centro vacío o grupos asimétricos, sin obligación de llenar. No editor de coordenadas/arrastre, especies nuevas, patrones obligatorios o recompensas.

[Medidas de selección](prototypes/leaf-prints/layout-evaluation-d3.json), capturas [9](prototypes/leaf-prints/evidence-d3/candidate-9-320.png) / [12](prototypes/leaf-prints/evidence-d3/candidate-12-320.png):

|Viewport|Lugares|Papel CSS|Objetivo|Separación mínima entre rectángulos táctiles|
|---|---:|---|---|---:|
|320×640|9|260×288.875px|48×48px|28.55px|
|320×640|12|260×288.875px|48×48px|10.50px|
|640×320|9|198×220px|44×44px|14.30px|
|640×320|12|198×220px|44×44px|0.56px|

Ambas pasan mínimos geométricos: no se inventa que doce sea imposible. Nueve deja más margen para dedo, insignias y foco, especialmente horizontal, con siluetas más separadas visualmente. Doce se conserva como candidata local explícita por query para revisión; no preferencia persistente ni tercera actividad. Escala SVG1.45 y generador art.mjs idénticos a D.1. Papel de320 pasa de162 a260px de ancho, sin encoger hojas para aumentar el número. Las pequeñas superposiciones visuales de geometría no son un objetivo: se prioriza selección clara, no acumulación de capas.

## Flujo y reglas, sin ambigüedad

- **Colocar:** elegir tipo una vez y tocar un lugar vacío. Se coloca inmediatamente y queda el modo de colocación para repetir; no botón Colocar adicional ni selección automática que convierta la siguiente colocación en movimiento.
- **Seleccionar:** tocar una hoja existente. ✓/borde y aria-pressed la identifican; la paleta dice Cambiar hoja N y muestra su tipo actual.
- **Mover:** con hoja seleccionada, tocar vacío. El origen queda libre, destino conserva el tipo y se vuelve a colocar.
- **Intercambiar:** tocar otro lugar ocupado intercambia ambos tipos, sin descartar hojas. Indicador↔ y nombre accesible anuncian la acción. Al completar, selección cancelada y pincel del tipo movido.
- **Cambiar tipo:** con hoja seleccionada, la paleta existente la cambia directamente y mantiene selección para continuar editando. Sin selección, la misma paleta solo elige el pincel. No segunda barra ni menús consecutivos.
- **Quitar hoja:** habilitado solo con selección válida; libera posición, limpia selección y enfoca el lugar liberado. El pincel se conserva para continuar.
- **Cancelar:** botón o tocar de nuevo el origen; conserva composición/pincel y vuelve a colocar. Escape sigue saliendo siempre, como D.1; no se cambia silenciosamente por un Escape de dos pasos.
- **Imprimir:** basta una hoja, representación de tinta aprobada, mapa/tipos y transforms intactos; selección transitoria se limpia. Volver a editar mantiene todas las hojas y regresa a colocar.
- **Reiniciar:** nueve (o doce en candidata) lugares vacíos, tipo ovalado, foco inicial coherente y sin selección o huellas antiguas. Salir/Escape desmonta; reabrir vacío.

Ángulo/escala dependen del lugar, como D.1; mover/intercambiar toma el ángulo predefinido del destino. No se introduce rotación manual ni identidad persistente de cada hoja. Intercambiar dos tipos iguales conserva el mapa y explica el resultado; no pierde datos.

## Diseño móvil y accesibilidad

Papel más amplio arriba, herramientas juntas debajo: acciones contextuales junto al borde del papel, paleta única y Crear impresión/Reiniciar. En horizontal las herramientas pasan al lateral cercano con scroll propio cuando haga falta; ningún control se esconde por falta de espacio. Objetivos48px en papel retrato y44px en horizontal. Controles claros y estado anunciado en región polite, independiente del color.

Flechas navegan sin colocar; Enter/Espacio tocan. Un punto de entrada Tab al papel con roving tabindex, Home/End y movimiento por tres columnas; foco visible separado de la selección. Teclado/mouse/touch, cierre/retorno de foco y reducido conservados. Feedback de presión en verde del jardín sustituye destello táctil nativo para capturas coherentes, sin animaciones ni bloqueo del zoom del navegador (touch-action:manipulation en botones).

## Arquitectura y contratos

Modelo puro separa pincel, foco, selección y composición; operaciones tap/choose/navigate/cancel/remove/print/edit/reset/close, snapshots independientes. Movimiento/intercambio actualizan los dos lugares en una operación. Renderer delega dos eventos locales y aborta al salir. Nada de timers/rAF, Canvas, filtros, exportación o Storage. Las nueve/doce posiciones son constantes limitadas, no un motor genérico.

Solo muestra docs/prototypes/leaf-prints y tests propios. art.mjs aprobado,50 fuentes públicas, Miradas/catarina/río/persistencia intactos. [Auditoría](prototypes/leaf-prints/source-audit-d3.json). Prototipo fuera de build/worker/workflow, sin nuevas claves ni progreso.

## Pruebas e iteraciones — cierre técnico

Modelo17/17 (las pruebas D.1 se adaptan a la semántica autorizada y se amplían: colocación consecutiva, movimiento, intercambio sin pérdida, cambio contextual, eliminación, cancelación, teclado, impresión/edición/reset/closed y layouts). Se mantienen362 pruebas del juego sin cambios:379 unitarias.

Primera parcial10/12: dos timeouts en candidata12 porque el servidor descartaba la query al redirigir y seguía en9; no existía p10. Corregido el servidor preservando query, no relajando la espera. Segunda12/12. Completa propia36/36 Shell33.1s y36/36 Edge43.5s, seis casos×seis tamaños; sin retries/timeouts aumentados. El fallo nuevo de redirección está clasificado y es distinto del enlentecimiento histórico de catarina, que no se declara eliminado.

Suite del juego inicial **335/335**,17.9min, sin fallos ni repeticiones (incluye30 Miradas/95 catarina, navegación Minijuegos, mochila, mapa horizontal, N04, río, jardinería, guardado/restauración). Conocidas **5/5**,10.8s. `npm test`: **379/379**,16.37s. Prototipo Shell36/36 y Edge36/36; no se confunde su cobertura con una suite global Edge nueva. Historial C2/V01/renderer/catarina sigue pendiente de explicación aunque esta completa pase.

`npm run build`: versión **bffab96fb44b5ad6**, sin prototipo en _site. Sintaxis:9 módulos Node y servidor Python comprobados. `git diff --check` sin errores. Sin cambios en package/workflow/precaché.50 fuentes públicas coinciden por SHA256 con baseline C.5; art.mjs idéntico a D.1.25 referencias históricas regeneradas automáticamente por la suite se archivaron en test-results/p4d3-regenerated-historical y se repusieron con bytes Git exactos. Memoria histórica conservada.

[Resumen estructurado de resultados iniciales y finales](prototypes/leaf-prints/validation-d3.json), [mediciones responsive Shell/Edge](prototypes/leaf-prints/responsive-d3.json), [métricas de impresión](prototypes/leaf-prints/review-d3.json). Impresión de9:42 nodos SVG/99 descendientes DOM,0 filtros/animaciones; candidata12:48 nodos SVG. Reposo observado300ms sin mutaciones y cierre con0 listeners locales. Son medidas de complejidad/limpieza, no FPS ni rendimiento Android.

## Evidencia visual

Diez PNG nuevos en [evidence-d3](prototypes/leaf-prints/evidence-d3/): inicial320, selección390 con varias hojas, movimiento412, impresión horizontal640, eliminación horizontal844, composición amplia768; candidatas9/12 a320; cambio de tipo e impresión final390. Capturas D.1 conservadas en evidence/. Página de revisión compara inicial, edición y tinta D.1/D.3 y candidatas9/12, con10 enlaces/imágenes locales comprobados. Estados son datos ficticios producidos mediante controles reales; no dibujos que sustituyan el comportamiento. No se sobrescribieron referencias anteriores.

## Archivos y riesgos pendientes

Modelo, renderer, estilos/launcher/index, servidor, configuración/spec propio y README bajo docs/prototypes/leaf-prints; nueva comparison.html, review-d3.mjs, evidence-d3 y cinco JSON de auditoría/medición/validación (incluido review-d3.json). Prueba pura tests/leaf-prints.test.mjs y documentos de esta entrega. Ningún archivo público del juego cambió.

La distribución sigue siendo discreta; no rotación libre, undo ni superposición manual. Las hojas conservan orientación del lugar. Swaps de tipos idénticos pueden no cambiar la imagen pero tienen mensaje explícito. Doce cumple mínimos medidos aunque su separación horizontal0.56px puede dificultar el uso real. Nueve es recomendación técnica provisional, no aprobación de ergonomía humana. Insets/teclado/touch son simulados; Android físico, TalkBack y uso con una mano no ejecutados. No se solicitó ni autorizó conexión física, instalación o exposición de red.

## Revisión local y límite de aceptación

[Revisión D.1/D.3](http://127.0.0.1:4472/revision/) con instrucciones, comparativas y enlaces9/12; [taller principal](http://127.0.0.1:4472/docs/prototypes/leaf-prints/?layout=9). Iniciar desde raíz: `python -u -X utf8 docs/prototypes/leaf-prints/serve.py --port 4472`. Solo loopback; no instala ni sustituye partidas. Servidor permite exclusivamente muestra, dependencias puras y PNG de evidencia de la misma carpeta.

Próxima evaluación humana: colocación en serie, distinguir colocar/cambiar, mover/intercambiar sin sorpresas, Quitar/Cancelar al alcance y libertad de los nueve lugares. No aceptación automática ni otra integración. Android/TalkBack físicos y ergonomía real con una mano pendientes. No se afirman FPS ni efectos terapéuticos. D.1 queda histórica; D.3 no publicado ni en Minijuegos.
