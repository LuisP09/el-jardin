# P4-C.1 — Miradas de cerca, prototipo funcional aislado

02-11-2026, America/Mexico_City. Rama codex/p4-c1-prototipo-miradas. B.12 revisada/validada y guardada exclusivamente en **858ed26**; sin trabajo ajeno. C.1 local sin commit/push/merge/main/publicación. El mensaje recibido termina en «Movimien» dentro de la lista de pruebas: se implementaron los requisitos completos visibles y se comprobó movimiento reducido, además de validación estándar de AGENTS; no se infiere autorización de integración.

Consultados AGENTS/MEMORIA, concepto P4-A, arquitectura/sistema visual, B.12 y módulos SVG reales. Skills jardin-arte-svg y jardin-qa-android aplicadas manualmente, con referencias de paleta/ilustración/movimiento. Sin nuevas dependencias, motor o assets de imagen.

## Concepto e interacción

[Prototipo local](http://127.0.0.1:4432/). Entrar a mirar abre un diálogo de observación. No hay tiempo, puntuación, fallos, progreso o recompensas. Se puede salir en cualquier momento. La decisión es comparar **conjunto y detalle**, conservando el tipo de vista al cambiar entre cuatro miradas; no se convierte en búsqueda de objetos correctos.

1. Seleccionar un detalle mediante botón (mouse, touch o Tab/Enter/Espacio).
2. Acercar detalle muestra su marco y una referencia simultánea del conjunto.
3. Volver al conjunto recupera la vista general; no cambia la elección.
4. Elegir detalle enfoca la elección actual y la trae al área desplazable.
5. Reiniciar observación vuelve a pétalos de girasol/vista general y enfoca esa elección.
6. Salir o Escape cierran y restauran foco al botón de entrada. Reapertura limpia.

No requiere pinch, arrastrar con precisión o mantener pulsado. Es completamente estático: preferencias de movimiento reducido se respetan sin perder ninguna acción; no se añade un botón de pausa sin animación que pausar. No hay nuevos listeners globales, rAF o timers del componente.

## Detalles reales y encuadres

Se eligieron cuatro miradas de tres ilustraciones existentes. No se dibujan nervaduras/semillas nuevas al ampliar. Piedra/agua se dejan fuera de esta primera muestra: las flores/hoja ya ofrecen marcas concretas y generadores pequeños reutilizables, sin copiar el SVG completo del río.

| Mirada | Generador real | General (x,y,w,h) | Cerca (x,y,w,h) | Detalle observado |
|---|---|---|---|---|
|Pétalos de girasol|gardening.js/bloomSVG('sunflower',3)|-42,-94,84,112|-16,-86,32,36|Pétalo superior completo y parte del centro; tonos dorado/ocre alternos|
|Corazón de girasol|Mismo SVG anterior|-42,-94,84,112|-18,-69,36,36|Discos marrones,4 puntos y arco dorado reales|
|Centro de margarita|bloomSVG('daisy',3)|-42,-94,84,112|-16,-67,32,32|Dos círculos amarillos y bases de pétalos claros|
|Nervaduras de hoja|garden-art.js/gardenIcon('leaf')|-36,-36,72,72|-18,-15,36,36|Línea diagonal y dos ramificaciones ya dibujadas|

Marcos nuevos elegidos a partir de las coordenadas reales, no valores históricos inventados. Todos los encuadres cercanos están dentro del general y sus anchos son2–2.625 veces menores; escala efectiva depende del viewport/aspecto, no se promete un factor de píxeles exacto. Los centros circulares tienen margen completo; hoja/pétalo mantienen una parte reconocible y el conjunto adyacente para ubicar el recorte. El viewBox cambia de inmediato, sin animar cámara del mundo.

## Arte y coste acotado

Paleta de UI extraída: papel#f6f4ed/#f1ecd9, tinta#293f38, verde#3c5745/#dce2c7, borde#b6a482. SVG conserva sus rellenos/trazos/proporciones; tipografía Georgia/Arial como fallback existente, sin descargas de fuentes. No neón, filtros o partículas.

Una definición SVG por instancia, IDs propios mirada-N-art, un use principal y otro de referencia. El contexto tiene viewBox general y rectángulo del marco actual. Se conserva el mismo árbol de nodos al alternar general/cerca o cambiar pétalos→centro del mismo girasol; solo se reemplaza dibujo si cambia el asset. Dos viewports no son dos copias de todos los pétalos. No se crea un motor nuevo.

## Arquitectura y aislamiento

Archivos bajo docs/prototypes/miradas:

- model.mjs: DETAILS inmutable, lookup/frameFor/viewBoxFor, createObservation (selección, vista, reinicio, cierre). Sin DOM/timers/storage.
- art.mjs: adaptador de los generadores existentes, sin escribirlos ni ejecutar controladores del jardín.
- observation.mjs: mountObservation, render incremental de asset, controles HTML, onExit/dispose. Padre dueño del diálogo; debe disponer antes de remontar. Listeners de click/keydown se abortan al cerrar.
- prototype.mjs: landing, showModal, cancel/close, retorno de foco.
- index.html/styles.css: muestra independiente; cuerpo desplazable con cabecera y tres acciones reservadas.
- serve.py: loopback, allowlist del prototipo y gardening.js/gardening-core.js/garden-art.js, MIME .mjs correcto en Windows. No sirve /game.js ni app/pwa/audio/restore. No carga la partida del juego.
- playwright.config.mjs/miradas.spec.mjs: matriz de navegador independiente, sin alterar la suite del juego.

Nuevo tests/miradas.test.mjs comprueba el modelo/encuadres/arte real. Documentación/README y seis PNG complementan la muestra. No se añade acceso normal/QA a Minijuegos ni archivos al build/precaché/workflow. Catarina B.12 y todas las fuentes de producción permanecen intactas.

## Accesibilidad y responsive

Salir tiene nombre accesible Salir de la observación; h2 etiqueta el diálogo. Todos los controles son botones grandes con foco visible; seleccionar conserva foco, zoom alterna su nombre en el mismo botón, reiniciar enfoca la primera elección y Escape siempre sale. El SVG principal tiene nombre/descripción del dibujo y la vista; el contexto decorativo es aria-hidden con leyenda. Estado polite informa general/cerca, sin promesas terapéuticas.

320×640,390×844,412×915,640×320,844×390,768×1024. Safe areas sintéticas en390, textos largos, teclado/touch/reaperturas/reducido y ausencia de desbordamiento comprobados. Acciones principales y salida se mantienen visibles en horizontal; el contenido/elecciones puede desplazarse. Se compactó la vista general en320 para conservar el dibujo completo en el área observable; no se ocultaron controles.

## Iteraciones y pruebas

- Primera ejecución: **361/361 unitarias** (351 existentes+10 nuevas) y **18/18 navegador** del prototipo, sin fallos.
- Inspección visual: la referencia quedaba debajo de la imagen en móvil; se situó al lado reutilizando la definición. El primer horizontal recortaba el título/imagen en la ventana; se ajustó el panel y el desplazamiento hacia la sección de observación.
- Dos repeticiones posteriores de18 casos aprobaron. Capturas intermedias y metadatos archivados en test-results/p4c1-first-visual y p4c1-inline-context; resultados generados inicialmente junto al config se trasladaron a test-results/p4c1-nested-initial, sin eliminar información.
- Último ajuste: cabecera/selección compactas y general160px en320 para que el conjunto se vea completo. Se añadió aserción de visibilidad del marco entero en ese tamaño, manteniendo las anteriores.

### Resultado final

| Validación | Resultado | Duración registrada |
|---|---:|---:|
|prototypeShell|18/18|15580.008ms|
|prototypeEdge|6/6|8812.158ms|
|gameShell|305/305|949355.907ms|
|known|5/5|9293.274ms|

- npm test final: **361/361**,0 fallos/omitidas,15440.4858ms. Las351 originales siguen presentes;10 nuevas son del modelo/arte/encuadre del prototipo.
- Build correcto: **d25345c54fb3f994**, idéntico a B.12. Ningún archivo de la muestra en _site, listas de build/worker/workflow intactas.
- Sintaxis JS, AST Python, JSON y git diff --check comprobados al cierre. Las139 fuentes/pruebas previas fuera de docs/MEMORIA son idénticas a858ed26; catarina normal/QA y todos los contratos de partida se conservan.
- La última matriz del prototipo incluye marco general entero en320, zoom/retorno/acciones siempre visibles, diagnóstico de errores de navegador y ausencia de escrituras con sentinel ficticio.18/18 Shell y6/6 Edge focalizadas (390/844), sin fallos/retries. La completa del juego305/305 y las5 conocidas también aprueban sin repetir fallos.
- Capturas finales390/844 de Edge;320/412/640/768 de Shell. No son una comparación píxel a píxel entre navegadores. Aserciones/metadata en frame-measurements.json y results-summary.json.

Los tres ensayos previos del prototipo18/18 aprobaron; la inspección visual produjo ajustes de composición, no cambios para suavizar tests. Los artefactos intermedios se archivaron antes de regenerar. Primera UI y general de320 podían requerir más scroll; el ajuste final incorpora una regresión específica. No se aumenta timeout o reduce cobertura. Se conserva la trazabilidad separada de pruebas del juego, de la muestra y de sus refinamientos.


## Evidencia y límites

Seis capturas finales, una por tamaño, alternan general, centro de girasol, centro de margarita, nervaduras cercanas, hoja general y pétalos cercanos. No sustituyen las referencias históricas. Las capturas son de navegador de escritorio con touch/insets sintéticos, sin datos personales. No son Android físico ni TalkBack; no se mide FPS o batería. La ausencia de animación es una decisión del prototipo, no una afirmación de efecto terapéutico.

Evaluación humana pendiente: ¿el detalle real resulta interesante?, ¿el conjunto ayuda a entender el encuadre?, ¿se entiende volver/elegir/reiniciar?, ¿los cuatro detalles invitan a observar sin tarea obligatoria? No se responde automáticamente ni se interpreta la aprobación de catarina como aprobación de Miradas.

Recomendación: conservar como prototipo aislado para revisión. Si se acepta, diseñar posteriormente la integración de navegación/retorno y repetir pruebas en contexto del juego; no conectar ahora a phase-two/calm-games, no añadir guardados o recompensas. Sin commit C.1 hasta revisión, sin push o publicación.
