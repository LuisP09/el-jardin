# P4-D.7 — Impresiones de hojas en Minijuegos, local

Solicitud iniciada el2 de noviembre de2026; cierre el3 de noviembre, America/Mexico_City. Rama `codex/p4-d7-integracion-impresiones` desde **b9dada7**, commit exclusivo de D.5 tras revisar estado, alcance y diff-check. D.3 en d504830. No cambios ajenos incluidos ni descartados. D.7 sin commit, push, merge a main o publicación.

Leídos AGENTS/MEMORIA, D.3/D.5, roadmap y contratos pertinentes. Skills jardin-persistencia, jardin-qa-android y jardin-arte-svg consultadas manualmente. Sin dependencias nuevas.

## Aceptación humana D.6

Ocho sí: encontrar/abrir desde Ajustes; comodidad de nueve lugares/controles; colocar/mover/intercambiar/cambiar/quitar; impresión/editar; cierre/Escape a Ajustes; regreso tras orientación; mochila/otras actividades; deseo de incorporarla a Minijuegos. Ninguna observación. Autoriza navegación normal **local**, no publicación. No equivale a Android/TalkBack físicos certificados.

## Integración y navegación

`calm-games.js` añade un callback opcional onOpenLeafPrints y una tarjeta data-game=leafPrints junto a catarina/Miradas. Reutiliza calm-game-card, strong/small y gardenIcon leaf, nombre y descripción breve; etiqueta «Impresiones de hojas: componer y crear una huella de tinta». No nuevos estilos, iconos, destinos, desbloqueos ni aleatoriedad/recompensas.

`phase-two.js` guarda printsOrigin y printsShelfScroll solo en memoria. Normal permite abrir sin flag QA; QA conserva gate de loopback/preview/leaf-prints-pilot. Ambos llaman al mismo mountImpressions y montan exactamente los mismos nueve lugares. Título normal sin QA. Botón normal «Volver a Minijuegos»; QA «Volver a Ajustes». El origen se establece en cada apertura, no a partir de preferencias guardadas.

La estantería de Minijuegos ya vive en phase-two-dialog, mientras backpack se aparta al entrar: se conserva ese contrato existente de catarina/Miradas. Regresar mantiene **la estantería abierta**, sin perder el menú para continuar con otras actividades; no se añade un segundo modal de mochila detrás. QA sí reabre backpack/Ajustes como en D.5. Esta distinción es DOM real, no un sistema de navegación nuevo.

Normal registra scroll en el click de la tarjeta; botón, Escape desde componente/cabecera y cierre nativo regresan a la misma tarjeta, con foco y scroll. Helper de retorno exclusivo de Impresiones; los de catarina/Miradas no cambian. Restauración nearest/instant sin animación, conservando scroll cuando sea viable.

En horizontal la tarjeta existente puede ser más alta que el área de scroll. Primer caso responsive confirmó foco restaurado pero título fuera del área: actual912px frente a mínimo981.5px requerido, nameVisible=false. Se conserva traza en test-results/p4d7-normal-initial-artifacts. Corrección mínima: si la tarjeta no cabe completa, el objetivo nearest es su strong (nombre); si cabe, la tarjeta. No se encogen/remaquetan tarjetas ni se altera el scroll de otras pantallas.

## Componente protegido y persistencia

leaf-prints-core.js/art.js/renderer/CSS idénticos a D.5. Tres hojas, nueve posiciones, geometría, tinta1.45, hitboxes, selección/colocar/mover/intercambiar/cambiar/quitar/cancelar/imprimir/editar/reset intactos. Doce sigue solo candidata del prototipo; host no recibe layout de URL. No copia de HTML del demo ni segunda máquina.

Sin save/keep/onComplete en esta actividad; el retorno normal usa la apertura temporal ya existente. Formatos/escritores/normalizadores y claves intactos. Las pruebas espían setItem/removeItem/clear solo desde apertura hasta retorno de actividad; cerrar después la estantería sigue pudiendo guardar el paseo ordinario por el contrato antiguo y se comprueba fuera de ese espía. No se interpreta ese guardado ajeno como una escritura de composición.

## Validación inicial y cierre

Unitarias iniciales381/381. Primera focal normal390:5/6, un defecto confirmado de visibilidad de título en horizontal, sin errores del navegador. Se corrige el retorno sin modificar test/timeouts. Nueva E2E normal: seis casos por proyecto, composición real, impresión y reset, foco/scroll mínimo, teclado/touch, QA independiente, alternancia catarina/Miradas, reducido/visibilidad, recursos y seis tamaños. E2E del piloto cambia únicamente su expectativa antigua de ausencia de tarjeta: ahora exige tarjeta visible conservando la ausencia de QA sin flag. Adaptación requerida por promoción autorizada, no aserción relajada.

## Límites y siguiente revisión

Android/TalkBack físicos no ejecutados; hasTouch, insets y eventos de visibilidad son simulados. No instalaciones, conexiones ADB o exposición de red. Intermitencias históricas C2/V01/renderer/catarina se conservan sin declararlas resueltas por una ejecución verde. La aceptación D.6 cubre el piloto; siguiente revisión humana debe probar la tarjeta normal, ambas rutas, regreso tras rotación y alternancia. Sin publicación ni commit D.7.


### Diagnóstico del área de retorno

Segundo intento3905/6 y diagnóstico1/1 fallido, sin relajar aserciones. La primera corrección miraba clientHeight227px, frente a tarjeta221.875px, y seguía seleccionando la tarjeta completa. La regla **arrival.css: scroll-padding-block75px20px** reduce el área efectiva a132px. El scroll nativo alineaba el inicio de una caja sobredimensionada con esa reserva, manteniendo parcialmente fuera el contenido inferior. No era una espera pendiente ni un fallo del modelo.

Corrección final: leer el scroll-padding computado y decidir tarjeta/nombre según el área efectiva. La prueba calcula independientemente el scroll factible más próximo, acotado al máximo del contenedor, y exige visibilidad en esa área protegida. Ningún estilo global ni otro retorno fue modificado. Tercera focal390 **6/6**,56.8s. Los diagnósticos se mantienen como fallidos; no se contabilizan como aprobados ni se atribuye el cambio a repeticiones sin corrección.


### Contexto de carga observado

Durante los últimos proyectos de la completa, una lectura Node de1s a2026-11-03T06:39:39Z registró CPU agregada100%,2094MB disponibles de16310MB y12 CPUs lógicas. Lectura separada de disco:129.4GB libres. CIM no estaba disponible bajo los permisos actuales; no se solicitaron privilegios ni se instalaron herramientas para esa lectura. [Muestra](qa/p4d7/environment-snapshot.json).

Es un muestreo del sistema, no atribución de CPU a la aplicación, ni medición de cada fallo ni Android. No demuestra causa raíz de los timeouts. En una traza del nuevo caso de impresión completa se observaron llamadas automatizadas individuales de hasta1.8s y presupuesto acumulado agotado cerca del retorno; no una espera única30s bloqueada. Se conserva el resultado adverso aun cuando las focales fueran55/55 en ambos navegadores. Sin cambios especulativos de producción o timeouts.


## Resultado técnico — cierre3 de noviembre de2026

|Comprobación|Resultado|
|---|---|
|npm test|**381/381**, sin cambios de formatos o expectativas de datos|
|Focales normal+QA Shell|**55/55**,7.0min|
|Focales normal+QA Edge|**55/55**,8.3min|
|npm run test:e2e completa inicial|**366/390**,47.8min;24 timeouts|
|Repetición exacta de24|**13/24**;11 timeouts persisten, todos en768×1024|
|npm run test:e2e:known|**5/5**,20.1s|
|npm run build|**33081c26483f9b1f**, local|

Las390 son360 anteriores más30 nuevas (seis casos×cinco proyectos); las55 focales son30 normales+25 QA por navegador. Seis tamaños pedidos se cubren en la matriz responsive de390, incluidas640×320 y844×390; los otros proyectos conservan sus tamaños. Fuentes fallback, escala1, dos workers, cero retries y timeout original. No se instaló nada ni se relajaron aserciones.

En la completa, las nuevas normales aprobaron29/30 y QA25/25. El caso nuevo de impresión completa768 agotó30s (38.2s incluyendo cierre/teardown); **aprobó en la repetición con27.6s**, mismas acciones y límites. No se elimina ese fallo inicial ni se declara estable el caso por repetirlo. Las otras23 fallas iniciales pertenecen a tests anteriores. Diagnósticos de navegador de los24:sin excepciones de página/consola registradas; mensajes de presupuesto agotado, no prueba de ausencia de defecto funcional.

### Fallos que persistieron

Todos los siguientes son del proyecto chromium-768x1024, con presupuesto agotado en la repetición:

|Archivo|Test exacto|
|---|---|
|catarina-controls.spec.mjs|B11 contextual move/swap, explicit cancel and undo preserve editing rules|
|catarina-controls.spec.mjs|B11 board arrows, tool changes, moving edits and cleanup keep focus and motion|
|catarina-expansion.spec.mjs|B9 seven plants, new previews, one-step undo and restart preserve composition|
|catarina-expansion.spec.mjs|B9 smooth heading, future/current edits and removal keep a single continuous walk|
|catarina-normal.spec.mjs|B12 normal shelf without query flags preserves progress, scroll, focus and repeated sessions|
|catarina-normal.spec.mjs|B12 normal lifecycle visibility/reduced/external close and repeated mounts leave no resources|
|clear-wings-pilot.spec.mjs|B2 keyboard and native flight clean up on repeated exit|
|clear-wings-pilot.spec.mjs|B2 responsive real-dialog evidence, safe layout and long text|
|clear-wings-pilot.spec.mjs|B7 horizontal 640x320: same states and tactile controls|
|clear-wings-pilot.spec.mjs|B7 horizontal 844x390: same states and tactile controls|
|river-pilot.spec.mjs|C2 controlador real original: teclado, toque o puntero, puente, hallazgo y reapertura|

Las otras13 repeticiones aprobaron (incluido el caso nuevo). Fuente/rutas de esas actividades no se reescribieron para obtener verde. Causa raíz de lentitud no determinada; carga alta del equipo es contexto observado, no explicación demostrada. No se recomienda publicar ni considerar aprobada la estabilidad global. No se ejecuta una batería ilimitada de repeticiones para ocultar la condición.

[Resultados y24 fallos iniciales](qa/p4d7/validation.json), [repeticiones y11 persistentes](qa/p4d7/repetitions.json), [fuentes protegidas](qa/p4d7/source-audit.json). Traces iniciales en test-results/p4d7-game-initial-artifacts; repeticiones en p4d7-repeat-final-*-artifacts; fuera de Git por tamaño. No datos reales de jugadores.

## Recursos, evidencia y revisión

Componente canónico idéntico a D.5: las dos rutas crean una única instancia por apertura y descartan la composición al salir, como en el piloto. Resource probe normal:0 mutaciones durante300ms de reposo y0 animaciones; al cerrar, raíz retirada, hijos/listeners locales0 mediante CDP. No timers propios en las fuentes canónicas. La raíz que retiene el test para inspeccionar se descarta con el contexto: no equivale a medir heap liberado. No medición de FPS, Android o TalkBack. Arte/SVG/tinta/CSS y modelo conservan bytes de D.5; las36 pruebas de prototipo por navegador de D.5 son referencia previa, no una ejecución nueva declarada en D.7.

Capturas nuevas representativas en [evidence](qa/p4d7/evidence/): [tarjeta](qa/p4d7/evidence/card.png), [apertura normal](qa/p4d7/evidence/normal-empty.png), [composición](qa/p4d7/evidence/composition.png), [huella](qa/p4d7/evidence/impression.png), [retorno](qa/p4d7/evidence/returned-shelf.png), [QA](qa/p4d7/evidence/qa-access.png), [retorno Ajustes](qa/p4d7/evidence/returned-settings.png), [horizontal](qa/p4d7/evidence/horizontal.png), [retorno horizontal](qa/p4d7/evidence/horizontal-return.png). Se conservan las referencias históricas, sin actualizarlas a este nuevo diseño de estantería.

[Revisión normal local](http://127.0.0.1:4492/?preview=1&review=d7). Entrar al jardín si aparece bienvenida; **Mochila → Mis cosas → Minijuegos → Impresiones de hojas**. No requiere leaf-prints-pilot. [QA alternativo](http://127.0.0.1:4492/?preview=1&leaf-prints-pilot=1&review=d7-qa) mantiene Ajustes/Volver a Ajustes. Servidor loopback de desarrollo: python -u -X utf8 docs/qa/serve-baseline.py --port 4492 después de build. No se expone a la red.

Archivos de producción modificados: **calm-games.js y phase-two.js**, ninguno más. Pruebas: nueva leaf-prints-normal.spec.mjs y adaptación documentada del gate en leaf-prints-pilot.spec.mjs. Documentos: este informe, MEMORIA y arquitectura/mecánicas/visual/pruebas/roadmap; evidencia/metadatos nuevos en docs/qa/p4d7. No nuevos recursos públicos que agregar a build/worker/workflow: los existentes ya incluyen los módulos compartidos.

## Recomendación y estado

Implementación normal local terminada, **aceptación técnica global pendiente**. Prioridad siguiente: diagnóstico acotado de11 casos768 con comparación b9dada7/D.7 bajo iguales datos ficticios, viewport, fuentes, política de trazas y condiciones de carga; distinguir presupuesto/instrumento/navegador de defecto funcional antes de corregir. Es propuesta futura, no optimización implementada. No aumentar timeouts ni cambiar actividades para ocultarlo.

Revisión humana siguiente: encontrar la tarjeta normal, botón/Escape hacia Minijuegos, nombre/foco tras ambas orientaciones, alternancia y retorno QA separado. Android físico, notch, escala de texto del sistema, Atrás y TalkBack continúan pendientes, sin sustituirlos por emulación. D.6 autoriza esta integración local; no se presenta como aceptación humana de la navegación normal ya terminada.

HEAD b9dada7 conserva D.5; rama codex/p4-d7-integracion-impresiones. D.7 se entrega sin commit, push, merge o publicación.

Comprobación final:4 módulos JavaScript con sintaxis válida y git diff --check limpio.23 referencias históricas regeneradas se archivaron en test-results/p4d7-regenerated-historical y se repusieron byte a byte desde b9dada7. Memoria histórica íntegra, dependencias sin cambios, staging vacío y recursos del build iguales a las fuentes actuales. Solo dos archivos runtime modificados; componente aprobado y otras actividades protegidos por auditoría de hashes/diff.
