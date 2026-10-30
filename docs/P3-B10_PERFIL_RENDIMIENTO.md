# P3-B.10 — diagnóstico focalizado de rendimiento

Mediciones 29-10-2026; cierre documental 30-10-2026 (America/Mexico_City). Rama `codex/p3-b10-perfil-rendimiento`, desde B.9 `08a7add`, guardada en commit local exclusivo tras revisar alcance/validación. Sin cambios de producción, arte, mecánicas, persistencia o dependencias. B.10 sin commit, push ni publicación.

## Método y evidencia

Se consultaron AGENTS, MEMORIA, arquitectura, pruebas, informes B.8/B.9 y la skill `jardin-qa-android`, utilizada mediante lectura de sus instrucciones. [Runner](qa/b10/profile.mjs), [procedimiento](qa/b10/README.md), [resumen reproducible](qa/b10/summarize.mjs). No usa partidas personales ni el origen de la vista del usuario: servidor propio 127.0.0.1:4234, fixture ficticio, contextos nuevos, SW bloqueados y fuentes de respaldo offline.

La comparación completa se hace a 768×1024; control a 390×844. DSF 1; contextos de escritorio en ambos navegadores, sin throttle. Posiciones: copas (850,340), pradera (1800,1400), parterre (470,540). «Pradera» no garantiza menor densidad que parterre: registrar árboles realmente visibles. Día/noche normales; copas con preferencia reducida día/noche y pausa ambiental diurna. Tres repeticiones, 1.8 s de estabilización, 3 s reposo y después 3 s marcha a la derecha. Reinicio de posición por repetición. El recorrido, no solo el tamaño inicial, puede cambiar la densidad visible.

Observación rAF, long tasks y mutaciones + CDP Performance en ventanas principales. CPU profiler y trazas en pasadas separadas: copas diurnas a 768, reposo/marcha normal/reducido y transición día→noche. Otra pasada cuenta escrituras SVG con wrapper temporal de setAttribute; sus tiempos no representan producción. Página vacía con la misma instrumentación como control de cadencia. No se ejecutan E2E ni build simultáneamente con perfiles.

Intervalo rAF **no equivale a FPS presentado**. Las duraciones CDP son acumulados temporales de tareas/script/estilo/layout (timeTicks predeterminado), no CPU de proceso del sistema operativo; algunas se incluyen en otras. Las lecturas CDP rodean el timer y añaden una envolvente de protocolo, por eso no se convierte TaskDuration en porcentaje de CPU física. Los eventos de traza son inclusivos por nombre/hilo, no sumar categorías anidadas ni confundir composición con presentación. Heap sin GC forzado no acredita fugas. Tres repeticiones cortas son un diagnóstico, no un benchmark físico sostenido.

## Entornos comprobados

Windows 10.0.26300, Ryzen 5 5600X (6 núcleos/12 hilos), RAM física total ~15.9 GiB, NVIDIA RTX 3050, controlador Windows 32.0.16.1742. Herramientas existentes, sin instalaciones. Chrome/Firefox no encontrados en rutas estándar; no se afirma inventario exhaustivo. El Chrome completo de Playwright tiene la limitación side-by-side ya documentada; no se reinstaló.

| Entorno | Versión | Renderizador observado | Composición/raster GPU |
| --- | --- | --- | --- |
| Chromium Headless Shell | 156.0.8078.4 | ANGLE/Vulkan SwiftShader (software) | disabled_software |
| Microsoft Edge con ventana | 156.0.4314.50 | ANGLE/NVIDIA RTX 3050 Direct3D11 | enabled |

No son dos ejecuciones equivalentes: cambian canal, versión, ventana y aceleración. La diferencia es evidencia del entorno real, no un A/B que aísle solo GPU. No se habilitaron flags especiales para «mejorar» cifras. Las aplicaciones ajenas del host no están controladas; la variación de la suite previa se registra aparte. Android físico: **0 escenarios ejecutados**; P2-D sigue pendiente.

## Validación funcional

- `npm test`: 310/310, sin fallidas/omitidas.
- `npm run test`: 310/310, sin fallidas/omitidas.
- `npm run test:e2e`: 165/170 aprobadas; 5 fallidas, sin skips/retries. Cuatro timeouts (pilotos girasol/margarita, bienvenida V01 y benchmark copas, todos a 320) y una carga `chrome-error://chromewebdata/` antes de evaluar N04 a 768.
- Repetición `npm run test:e2e -- --last-failed --workers=1`: 5/5 aprobadas sin modificar aserciones, timeouts, configuración ni producción. Esto no convierte la pasada completa en 170/170 limpia; confirma variabilidad de ejecución que requiere seguimiento.
- B.9: 10/10 en la pasada completa. N04: fallo de carga en un caso y aprobación al repetirlo; no se reprodujo el defecto funcional de guardado. Conservar la distinción entre fallo de infraestructura y diagnóstico causal pendiente.

JSON completos de las dos ejecuciones en `test-results/p3b10-full-results.json` y `test-results/p3b10-recheck-results.json` (ignorados); el informe compacto de esta fase conserva resultados sin datos personales. Las referencias históricas regeneradas por E2E se devuelven a sus bytes de Git al terminar.

## Matriz: resultados observados

144 ventanas, aproximadamente **436.52 s** observados, tres repeticiones por condición, cero errores de navegador y cero fallos de los checks de visibilidad, desplazamiento y conteo 255 árboles/12 copas. Escena: 6077 nodos DOM, 5194 descendientes SVG del mapa. No se reconstruyó la escena en reposo (0 altas/bajas en todas las condiciones de copas diurnas); durante marcha hay cambios de nodos de texto/HUD, no evidencia de reconstruir el jardín cada frame.

[Datos completos](qa/b10/evidence/results.json) · [48 condiciones resumidas](qa/b10/evidence/summary.json). La tabla siguiente es zona de copas, día, 768×1024. rAF mediana/P95 agrupa intervalos de tres ventanas; JS/estilo/layout son la mediana de los acumulados por ventana de ~3 s. Los long tasks son conteos de las tres ventanas (~9 s), no por segundo.

| Entorno / estado | rAF mediana / P95 (ms) | JS (ms) | Estilo (ms) | Layout (ms) | Long tasks |
| --- | --- | --- | --- | --- | --- |
| Shell normal, reposo | 99.9 / 149.9 | 43.6 | 281.1 | 107.8 | 77 |
| Shell normal, marcha | 116.6 / 166.6 | 64.8 | 212.4 | 215.2 | 79 |
| Shell reducido, reposo | 16.7 / 16.8 | 93.0 | 25.1 | 8.8 | 1 |
| Shell reducido, marcha | 16.7 / 49.9 | 105.5 | 29.9 | 246.0 | 12 |
| Edge normal, reposo | 50.2 / 100.1 | 73.2 | 358.8 | 146.0 | 74 |
| Edge normal, marcha | 83.3 / 183.4 | 50.3 | 234.2 | 238.6 | 82 |
| Edge reducido, reposo | 16.7 / 33.5 | 165.5 | 44.0 | 18.3 | 1 |
| Edge reducido, marcha | 33.4 / 66.6 | 134.3 | 39.3 | 317.3 | 30 |

Pausa ambiental diurna: P95 reposo/marcha Shell 16.7/33.4 ms; Edge 33.2/50.0 ms. La pausa ambiental permite seguir caminando; no es una pausa del motor. No comparar las sumas absolutas de JS por segundo como coste de una llamada: con movimiento reducido se entregan muchos más callbacks.

### Zonas, temas y variación

P95 rAF agrupado durante marcha normal a 768 (ms):

| Inicio / copas visibles iniciales aproximadas | Shell día / noche | Edge día / noche |
| --- | --- | --- |
| Copas / 26 | 166.6 / 149.9 | 183.4 / 149.9 |
| Pradera / 22 | 150.0 / 166.7 | 166.5 / 133.2 |
| Parterre / 13–14 | 83.3 / 66.7 | 150.1 / 149.9 |

No existe una relación monotónica suficiente para culpar al número de copas. La misma escena completa permanece en DOM y hay animaciones fuera de la cámara. El control 390 y todas las condiciones de noche están en el JSON, sin extrapolación de un tamaño al resto. En copas diurnas normales, P95 por repetición: Shell reposo 116.8–166.7 ms y marcha 133.4–166.6; Edge reposo 83.7–117.0 y marcha 116.8–217.3. Máximos individuales de marcha en esa condición: Shell 183.3 ms, Edge 283.3 ms. Estas variaciones impiden prometer una ganancia uniforme de Edge.

Los 968 long tasks Shell y 1152 Edge corresponden a matrices completas de ~218 s cada una; no son comparables sin más con los 143 de B.8 (ventanas, tamaños, recorrido y carga del host distintos). Las páginas vacías tienen P95 cercano a 16.7–16.8 ms en Shell; los controles Edge se conservan también en resumen. El control muestra que la carga de escena contribuye al síntoma; no identifica por sí solo la causa exacta ni elimina ruido del host.

### Memoria y actualizaciones

En copas diurnas el heap cambia en ambas direcciones entre lecturas, con descensos de varios MiB compatibles con GC; no hay prueba de fuga ni de mejora de memoria. Se midió JSHeapUsedSize, no memoria total del navegador/GPU. No se tomaron heap snapshots, datos personales ni volcados del sistema.

Los atributos siguen cambiando en reposo reducido: mediana ~403/s Shell y ~354/s Edge frente a ~81/s y ~108/s en reposo normal. A pesar de más actualizaciones, la cadencia mejora: el conteo aislado no es una medida del coste. El coste de estilo se reduce claramente al pasar de ~404 animaciones activas a cero, aunque el cambio de preferencia también altera la pose/tiempo ambiental: falta aislar cada familia de animaciones.

## Trazas y atribución

[Resumen de diez trazas](qa/b10/evidence/trace-summary.json). Crudos gzip: **14,054,353 bytes** en total, solo en `test-results/p3b10-traces/`, excluidos de Git. Cada entrada tiene nombre, bytes y SHA256. Una traza por condición es evidencia representativa, no tres repeticiones de CPU. Las tres repeticiones corresponden a la matriz principal. El CPU profiler final se detiene antes de transferir la traza; los primeros perfiles que incluían esa transferencia se reemplazaron en esta carpeta nueva de B.10, conservando intacta la matriz principal y todas las referencias históricas.

Duraciones en ms, unión de intervalos del mismo evento en `CrRendererMain` para no duplicar Paint anidado. **No sumar columnas**: todavía pueden incluirse unas fases en otras. La envolvente de traza incluye preparación de entrada y captura; no es exactamente la ventana CDP de la tabla principal.

| Traza | FireAnimationFrame | UpdateLayoutTree | Layout | Paint | Layerize |
| --- | --- | --- | --- | --- | --- |
| Shell normal reposo | 41.9 | 294.9 | 115.6 | 318.0 | 607.9 |
| Shell normal marcha | 213.4 | 288.9 | 301.0 | 457.3 | 784.9 |
| Shell reducido reposo | 130.4 | 38.9 | 142.4 | 1134.1 | 887.6 |
| Shell reducido marcha | 251.7 | 39.5 | 322.2 | 1103.1 | 776.4 |
| Edge normal reposo | 56.1 | 347.4 | 172.8 | 408.7 | 783.7 |
| Edge normal marcha | 109.2 | 259.0 | 227.0 | 457.2 | 880.6 |
| Edge reducido reposo | 97.9 | 28.4 | 81.9 | 476.5 | 417.1 |
| Edge reducido marcha | 171.4 | 31.2 | 329.5 | 879.2 | 676.1 |

En reducido se procesan más callbacks/ciclos en la misma duración: un acumulado de Paint mayor no significa necesariamente más coste por ciclo ni peor cadencia. Comparar también conteo, cuantiles por evento y la matriz sin traza; el resumen conserva todos esos valores.

**Operaciones costosas comprobadas:** preparación de capas `Layerize`, pintura, estilo y trabajo de rasterización; caminar añade layout/prepaint/raster asociado a cambios de cámara y posición. La traza registra P95 por evento Layerize normal en marcha de ~36.0 ms Shell y ~16.6 ms Edge, máximos ~39.5/38.2 ms. Paint normal marcha P95 por evento ~20.9/9.3 ms. Son tiempos de operaciones registradas, no FPS ni duración de presentación GPU.

Hay `RasterTask` en hilos ThreadPool; durante marcha Shell registra cientos/miles de tareas y un hilo llega a ~1.45 s acumulados de intervalos RasterTask, frente a ~0.12 s en un hilo destacado Edge. No sumar hilos como tiempo de cuadro ni tomar esa selección como comparación total de GPU. La captura no mide de manera fiable el tiempo final de presentación/composición GPU; `Layerize` es preparación de capas del hilo principal, no un cronómetro de la GPU.

El profiler JavaScript conserva gran parte del muestreo en `(program)`/`(idle)` y algunos nativos. **No se atribuye `(program)` íntegramente a pintura.** En reposo normal el self time muestreado de `game.js/loop` es ~1.4 ms Shell y ~0.95 ms Edge; esto no incluye sus descendientes ni demuestra que el loop sea gratuito. En marcha aparecen getScreenCTM, getComputedTextLength y getBoundingClientRect. Hay código de Playwright en el muestreo de entrada; sin atribución completa de pila no se asignan todos esos nativos al juego ni se propone eliminar lecturas por intuición. Las trazas seleccionadas no aportan pilas de invalidación suficientes para declarar qué llamada fuerza cada layout.

### Revisión del código y redundancias

- `game.js:162–194`: loop, movimiento, posición/actor/Luci, actualización del mapa/contexto y cámara. `camera()` escribe viewBox solo con movimiento o cámara sucia. Hay firma de contexto y umbral de diez unidades para minimapa: no se recomienda sustituirlos sin medición.
- `illustration.js:22–37`: seis setAttribute de pose/sombra por render. Conteo diagnóstico confirma cuatro extremidades idénticas en reposo normal y seis atributos idénticos en reducido/pausa, no solo «mutaciones».
- `game.js:188`: transform de Luci en cada ciclo. Después de 1.8 s sigue aproximándose con diferencias pequeñas; no se confunde esa aproximación con redundancia estable.
- Auditoría adicional tras **9.8 s de estabilización** y una ventana de 3 s, luego wrapper de 1.5 s: los siete atributos actor/Luci fueron idénticos en 84/84 llamadas por atributo Shell y 90/90 Edge. Sin pausa del motor. Confirma escrituras evitables; **no prueba aún su ganancia al suprimirlas**. El rAF máximo aislado Edge fue 733.4 ms sin long task observado; está fuera de la matriz repetida, su causa no está atribuida y muestra por qué no traducir rAF directamente a CPU/FPS.
- `world-map.js`: mantiene caché de geometría y coloca etiquetas durante pan; recalcula medidas cuando cambia proyección/HUD. `update()` vuelve a asignar el nombre de región a textContent tras cada umbral de movimiento, incluso si el nombre no cambia; su observer puede volver a medir etiquetas. Es una redundancia de código identificada, pero su contribución causal total requiere conteo/pila específicos antes de priorizarla como cuello principal.
- `game.js/scenery`, `world-art.js/drawWorld`: no hay reconstrucción completa por cuadro en estos recorridos. No hay evidencia para reescribir generadores, reducir doce copas o alterar rutas/colisiones.
- `atmosphere.css`: familias de copas, flores, ondas, Luci, partículas y transición stop-color de 1.6 s. Reducido/pausa desactivan el conjunto. En las trazas día→noche se registró Paint unión ~376 ms Shell /466 ms Edge y Layerize ~592/839 ms en la envolvente; hay coste, pero sin repetición aislada no se declara la transición un problema dominante ni se recomienda quitarla.

## Hallazgos y prioridades propuestas (sin implementar)

| ID / severidad | Estado y evidencia | Acción pequeña propuesta | Beneficio esperado / complejidad / riesgo |
| --- | --- | --- | --- |
| B10-01 / S2 | Confirmado: cadencia irregular también con ventana/GPU; altas duraciones de Layerize/Paint/estilo y variación entre repeticiones | P3-B.11: A/B de familias ambientales en QA, una a una, con misma escena y recorrido; escoger solo el coste demostrado | Potencial medio/alto, sin cifra prometida / media / medio visual |
| B10-02 / S3 | Confirmado: siete escrituras iguales en reposo estabilizado | Primer piloto reversible: guardas de valor sin cambiar estados, frecuencia del motor ni posición | Ahorro de operaciones seguro; ganancia de render aún sin medir / baja / bajo, con movimiento/pausa/jardinería/N04 |
| B10-03 / S3 | Redundancia identificada en código del nombre de región; impacto causal pendiente | Medir observer/layoutLabels; si se confirma, evitar asignar textContent idéntico antes de tocar mediciones o colisiones de etiquetas | Bajo/medio / baja / bajo, revalidar B.9 |
| B10-04 / S2 | Confirmado: Shell software y Edge GPU no son entornos equivalentes; páginas vacías estables y jardín variable | Mantener ambas series; añadir Android físico autorizado y duración sostenida antes de presupuesto final | Mejora del diagnóstico / media / bajo |
| B10-05 / S2 QA | Confirmado: 5 fallos en pasada completa, 5/5 al repetir, sin cambio de código | Investigar carga local/arranque y contención del runner; conservar resultados, no ampliar timeouts ni ocultar fallos | Fiabilidad de validación / media / bajo |
| B10-H1 | Hipótesis: animaciones fuera de cámara amplían trabajo; familias concretas no aisladas | A/B temporal de visibilidad de animación en QA, sin retirar arte ni cambiar cámara | Potencial medio/alto / media / medio |
| B10-H2 | Sin confirmar: fuga, coste específico de doce copas/flores, GPU saturada, rendimiento físico Android | Medición correspondiente antes de corregir | No estimable todavía |

Orden recomendado: (1) pequeño piloto de escrituras iguales, con medida antes/después y sin prometer resolver todo; (2) aislar familias de movimiento ambiental y recálculos de etiquetas; (3) confirmar exploración en Android físico. No parar el loop completo ni cambiar dt, cámara, rutas, persistencia o calidad global basándose solo en estos perfiles. No se implementó ninguna optimización.

## Cierre y continuación artística

Build final `7832dc94403a62e4`, igual a B.9. Sintaxis de herramientas QA y diff comprobados. Código/estilos de producción y pruebas existentes intactos; referencias históricas preservadas. [Validación compacta](qa/b10/evidence/validation.json). Android físico, memoria total y presentación GPU real no medidos; no hay resultado de FPS Android.

Se puede continuar diseñando prototipos estáticos fuera del juego. Antes de integrar río, iluminación o más partículas/animación, conviene resolver el piloto de rendimiento y medir en el teléfono objetivo. Ningún resultado justifica retirar arte aprobado o rediseñar el jardín. Esta entrega queda local sin commit B.10, push ni publicación.
