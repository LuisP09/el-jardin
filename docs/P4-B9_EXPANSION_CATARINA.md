# P4-B.9 — Expansión de El caminito de la catarina

Trabajo iniciado el01-11-2026; cierre de revisión técnica el02-11-2026, America/Mexico_City. Rama codex/p4-b9-expansion-catarina. B.7 revisada/validada guardada exclusivamente en **cf5abc7**; árbol limpio antes de comenzar B.9, sin cambios ajenos. Sin commit de B.9, push o publicación.

## Evaluación humana P4-B.8 recibida

| Aspecto | Respuesta |
|---|---|
|Catarina claramente visible|Sí|
|Colocar y mover plantas fácil|Sí|
|Formar caminos comprensible|Sí|
|Sigue caminos naturalmente|Parcialmente|
|Movimiento agradable|Sí|
|Variedad de cuatro suficiente|Parcialmente|
|Salida comprensible|Sí|
|La repetiría|Sí|

Observación literal: «mas plantas, mejorar los controles y hacerlo mas dinamico y con mas patrones». Se registra como evaluación de B.7, no aceptación definitiva ni aprobación anticipada de B.9. Se consultaron AGENTS, MEMORIA, informe B.7, arquitectura, sistema visual/pruebas y las skills jardin-arte-svg/jardin-qa-android manualmente. Sin nuevas dependencias o agentes.

## Acceso y alcance

[Guía local](http://127.0.0.1:4392/revision/) con seis comparaciones B.7/B.9. Abrir piloto → Mochila → Ajustes → Probar El caminito de la catarina (QA). El inicializador solo añade la fixture ficticia si el origen está vacío, sin reemplazar claves. No usar partidas personales. Conserva loopback + preview=1 + clear-wings-pilot=1. El mundo, río original y piloto B, jardinería normal, formatos y mecanismos de persistencia permanecen sin cambios.

## Botánica y controles

Se conservan nueve posiciones exactas (600×420, rejilla3×3) y cuatro tipos: Girasol/Margarita por bloomSVG etapa3; Hojas verdes por etapa2; Plantita por gardenIcon('leaf'). Se añaden:

- **Lavanda**: tallo/trazos redondeados con hojas, dos paths, sin filtros. Violeta suave #a397b5 es una decisión nueva local, no un token histórico extraído.
- **Trébol**: tres lóbulos derivados de curvas sencillas y tallo; verdes existentes #6e9270/#a9c591. Ilustración local estilizada, no catálogo botánico.
- **Flor silvestre**: reutiliza gardenIcon('rose'), pétalos rosa #d9a5b1 ya existentes. No se modifica garden-art.js ni bloomSVG.

Paleta de tres columnas, siete botones con nombre/aria-pressed, selección destacada sin usar solo color. Lugares y herramientas siguen siendo botones, sin arrastre preciso. Mover intercambia ocupados; Retirar elimina; **Deshacer edición** recupera el último cambio válido de composición (incluye patrón/mover/retirar), una sola profundidad. No-op no reemplaza historial. Reinicio/vaciar elimina ese historial.

**Reiniciar recorrido** conserva todas las plantas y vuelve a visitar desde el primer destino, saliendo de la posición visible actual. **Vaciar tablero** elimina plantas y devuelve al inicio. Elegir tipo no altera ruta. Ningún estado nuevo se persiste. El botón textual Volver a Ajustes, Escape y retorno de foco se conservan.

## Patrones y previsualización

Se mantienen Línea (4→5→6), Curva (7→4→2→3→6→9), Zigzag (1→4→2→5→3→6), Círculo (1→2→3→6→9→8→7→4→1). Se añaden:

- **Vuelta al centro**:1→2→3→6→9→8→7→4→5.
- **Serpiente**:1→2→3→6→5→4→7→8→9.

Cada patrón ocupa posiciones únicas (círculo repite solo visita final) y el resumen numérico/guía curva aparecen antes de Invitar. No se llama «espiral» a un trazado que3×3 solo representa de forma angular. Vuelta al centro nombra literalmente su geometría. Ideas reemplaza composición de sesión, recuperable con Deshacer.

## Movimiento y edición

walkPath calcula una curva cuadrática con desviación máxima18 unidades y13 muestras por tramo. walkFrames reparte tiempos con aceleración/frenado coseno discretizado, orientación tangente interpolada por el giro corto y descanso420ms al llegar. Son constantes de diseño locales, no mejoras de FPS. Se usa una animación WAAPI finita de transform (traslación + rotación) para cuerpo/catarina, sin rAF/timers propios o física.

Al cancelar se leen posición **y ángulo** visibles de DOMMatrix; el siguiente tramo empieza ahí. Se conserva como máximo un actor/una animación. La guía usa la misma geometría de curva entre destinos. Los puntos están dentro del tablero; controles son HTML superpuesto y la ruta solo se dibuja en la escena, sin salir hacia herramientas.

Cambiar una planta futura/actual conserva el destino activo si sigue presente e invalida tickets anteriores. Al retirar un destino se busca el siguiente restante de la secuencia anterior; si no hay ninguno se vuelve al primero restante; si se vacía la composición se detiene. Un patrón nuevo replantea desde su primer lugar. Editar círculo lo vuelve libre como antes. No se acumulan callbacks de llegada. Pausa manual/anfitrión/visibilidad independientes, edición permitida en pausa sin progresión. Reducido cancela animación y mantiene pasos voluntarios hasta terminar.

## Archivos y cobertura

Producción limitada a clear-wings-core.js, clear-wings.js, clear-wings.css. Ningún recurso público nuevo; listas build/sw/workflow intactas. Modelo existente de ciclo de vida reutilizado. Tests de B.7 preservados, con expectativa exacta de siete tipos y tabulación ampliada a las tres nuevas opciones. Nuevo spec catarina-expansion cubre siete plantas, dos vistas previas, undo, reinicio, limpieza, continuidad/orientación, edición actual/futura/retirada, pausa/reducido y no escrituras.

### Relación de archivos

- Implementación: clear-wings-core.js, clear-wings.js, clear-wings.css.
- Pruebas adaptadas: tests/catarina-path.test.mjs, tests/e2e/catarina-responsive.mjs, tests/e2e/clear-wings-pilot.spec.mjs.
- Prueba nueva: tests/e2e/catarina-expansion.spec.mjs.
- Documentación: este informe, MEMORIA.md, docs/ARQUITECTURA.md, docs/MECANICAS.md, docs/SISTEMA_VISUAL.md, docs/PRUEBAS.md y docs/ROADMAP.md.
- Herramientas/evidencia de desarrollo: docs/qa/p4b9/{README.md,index.html,serve.py,profile.mjs,geometry-audit.mjs,summarize.py,summarize-profile.py}, seis PNG y JSON de resultados/auditoría/perfiles. No forman parte del build público.

130 fuentes protegidas sin cambios respecto a cf5abc7, incluidos río, mundo, persistencia, generadores normales, package/build/sw/workflow y skills. Evidencias B.7 sin diferencias de contenido; PNG idénticas byte a byte.19 referencias históricas regeneradas por tests se archivaron en test-results y restituyeron desde HEAD, sin perder originales. Ver source-audit.json/historical-restoration.json/validation.json. Git sin staging y B.9 sin commit.

## Resultados iniciales y finales

- Primer test específico15:14/15, únicamente expectativa antigua de cuatro tipos; adaptada a los siete autorizados.
- Primera suite ampliada con seis regresiones nuevas: **350/350**. Tras añadir el caso de tramo nulo: **351/351** con siete regresiones nuevas.
- Primera focal390: **12/14**. Un test nuevo usaba toBeEmpty sobre SVG (solo texto, no sus hijos dibujados); se comprueba childElementCount. El test de teclado esperaba llegar a lugares tras cuatro opciones; ahora verifica cada una de las siete. Sin cambios de producción para esos fallos.
- Repetición focal de ambos: **2/2**; límites y aserciones funcionales conservados. No se afirma que la primera fuese verde.

### Validación final sobre la corrección

| Comando/entorno | Resultado inicial de esa ejecución final |
|---|---|
|npm test|351/351,0 fallos/omitidas,10417.8697ms|
|npm run test:e2e · Shell|280/280,0 fallos/omitidas/flaky/retries,1176674.245ms (19.6min)|
|npm run test:e2e:known|5/5,11318.470ms|
|Edge focal320/390|12/12,95888.723ms; no completa280 Edge|
|npm run build|8cd933069235864c|
|Sintaxis JS, AST Python, JSON y git diff --check|Comprobados al cierre, ver validation.json|

Sin repeticiones necesarias para las ejecuciones finales. Se conservan los resultados adversos iniciales y la ejecución interrumpida por separado. N04, mochila, mapa horizontal, río original/piloto, pausa/visibilidad y protección de persistencia aprueban en la completa Shell. Las5 conocidas son regresiones existentes; no significan Android físico. Sin cambios a timeouts/expect/workers/retries o aserciones del río.


Se realizó además una revisión geométrica de100 pares de puntos (HOME/nueve destinos),500 orientaciones. Detectó giros por ruido numérico en tramos nulos; se añadió una guarda de distancia<0.001 que mantiene posición/ángulo420ms y una regresión. La completa en curso se interrumpió deliberadamente (77 casos reportados antes de detener), se archivó como parcial y se reinició sobre la corrección. No se presenta como suite aprobada ni fallo funcional. No hubo JSON final de esa ejecución interrumpida. El runner y sus hijos se cerraron específicamente por PID; servicios de revisión ajenos permanecieron activos.

La revisión geométrica final verifica100 rutas/500 orientaciones, límites de centro x55–544/y111–381.67 dentro de600×420 y pasos de orientación máximos115.07° entre muestras. Ese máximo es una diferencia geométrica de keyframes interpolados, no una rotación instantánea/FPS. Ver geometry-audit.json y su script reproducible. No sustituye la valoración humana del movimiento.

## Rendimiento y evidencia

Medición independiente, no concurrente con la suite:3 repeticiones de4 estados por canal (24 ventanas). Windows10.0.26300, Ryzen5 5600X/12 lógicos, Node24.14.1;390×844, escala1, touch simulado, SW bloqueado/fuentes fallback. Shell156.0.8078.4 y Edge156.0.4314.58 con ventana y --foreground. Página visible/enfocada en todas las muestras y avance nativo de animación durante las caminatas. No se controla toda la carga externa del equipo; solo se evitó concurrencia de nuestras baterías.

| Estado medido | DOM | SVG | Vértices de guía | Animaciones |
|---|---:|---:|---:|---:|
|Vacío|90|29|0|0|
|9 girasoles|351|290|105|0|
|7 tipos mezclados|166|105|79|0|
|Caminar por3 flores silvestres|126|65|27|1|

Todos con0 filtros/gradientes y1 catarina. B.7 medía83DOM vacío y344DOM/290SVG para9 girasoles: B.9 añade7 controles HTML y conserva el coste SVG de ese máximo de girasoles. Las guías curvas tienen más vértices en un mismo polyline; cada tramo ordinario usa14 keyframes en lugar de3. Tramo nulo usa2 keyframes estáticos. La caminata medida terminó usando el tipo Flor silvestre seleccionado al componer la mezcla; sus nodos/tiempos **no son un A/B con la caminata de girasoles de B.7**.

En las24 ventanas locales nominales500ms se observaron0 mutaciones de atributos/childList, tanto en reposo como en mitad de tramo. Colocar9 girasoles sí produjo472 registros de MutationObserver (404 atributos/68 childList) por ciclo en ambos canales; no se oculta el trabajo de edición. Son registros DOM, no número de llamadas JS o un contador de escrituras por fotograma. La animación avanzó550–617ms en Shell y567–600ms en Edge durante sus ventanas instrumentadas; no se forzó su reloj.

Mediana [mín–máx] en ms. JS/estilo/layout: deltas CDP de página completa; Paint/Layerize: suma de eventos completos potencialmente solapados. Ventanas CDP incluyen fronteras de tracing/IO, además de los500ms locales. No sumar columnas como CPU, no derivar FPS:

| Canal | Estado | JS | Estilo | Layout | Paint | Layerize |
|---|---|---:|---:|---:|---:|---:|
|shell|empty|6.858 [5.205–7.172]|1.820 [1.506–10.542]|10.569 [8.111–11.190]|133.892 [101.916–136.801]|86.323 [83.721–88.319]|
|shell|nine-sunflowers|7.637 [7.286–8.105]|1.776 [1.763–1.932]|10.227 [10.007–11.004]|129.138 [107.410–179.800]|96.485 [77.160–100.092]|
|shell|seven-mixed|6.165 [5.991–8.035]|1.566 [1.465–1.919]|8.731 [7.833–11.719]|107.166 [93.702–129.210]|79.976 [77.228–82.707]|
|shell|walking|7.547 [6.178–9.231]|2.457 [2.416–2.857]|10.717 [10.162–10.746]|123.852 [113.673–128.597]|76.193 [75.254–87.766]|
|edge|empty|22.564 [19.548–25.002]|4.950 [4.711–17.675]|28.964 [26.742–30.035]|164.268 [144.487–178.073]|67.326 [59.732–75.252]|
|edge|nine-sunflowers|23.655 [20.723–23.804]|4.781 [4.489–4.803]|26.422 [25.817–27.542]|162.224 [160.236–170.081]|66.294 [65.517–67.824]|
|edge|seven-mixed|23.627 [20.855–24.797]|5.161 [5.145–5.186]|27.272 [26.998–28.161]|160.433 [145.563–162.688]|67.953 [64.065–69.153]|
|edge|walking|22.376 [21.184–23.073]|6.976 [6.866–7.499]|30.033 [28.717–30.447]|140.360 [139.082–150.259]|60.721 [60.519–60.957]|

Al cerrar **3/3 ciclos por canal** dejan0 montajes,0 animaciones y listeners exactamente al baseline calibrado26window/8document, sin filtrar eventos. Los bytes y Storage.setItem siguen intactos durante el piloto. No errores de navegador en los perfiles. Calibración tracing/Playwright con componente cerrado reutilizada de B.7; no incidencias nuevas del instrumento. Heap global fluctúa por GC; no es una prueba de ausencia de fugas a largo plazo. Datos/rangos/condiciones/hashes en profile-summary.json; trazas completas en test-results/p4b9-profile-* fuera de Git.

No se demuestra mejora de FPS ni rendimiento Android; tampoco se presenta como regresión un tiempo agregado de página completa sin A/B equivalente. La nueva decoración tiene coste SVG acotado, y las curvas añaden geometría/keyframes sin reconstrucción por cuadro en las ventanas observadas.


Capturas seis tamaños:320×640 reposo,390×844 siete plantas,412×915 patrón Serpiente,640×320 reducido,844×390 salida,768×1024 recorrido en pausa. Versiones previas B.7 intactas. No son diffs de píxeles idénticos o una evaluación humana. Scroll en horizontal/pantallas cortas sigue necesario, sin ocultar funciones. Capturas/medidas en docs/qa/p4b9.

## Riesgos y siguiente revisión

Android físico, TalkBack, teclado virtual/notch/escala del sistema, batería y fluidez del teléfono **no ejecutados**. No se conecta dispositivo ni instala ADB. Históricos C2/V01/renderer no declarados resueltos por una pasada. La orientación y curvas son geométricamente comprobadas; su naturalidad requiere revisión humana del nuevo recorrido. Una profundidad de undo y nueve lugares son límites deliberados.

Conservar piloto QA. Preguntar si siete plantas se distinguen, si Vuelta al centro/Serpiente se entienden, si la catarina gira suavemente, si editar/deshacer/reiniciar es fácil y si sigue clara la salida. No promover/persistir/recompensar/publicar sin otra fase autorizada.
