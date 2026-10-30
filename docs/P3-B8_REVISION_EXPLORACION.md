# P3-B.8 — revisión integral de exploración

29-10-2026. Rama `codex/p3-b8-revision-exploracion`. B.7 revisada/validada y guardada exclusivamente en `4050f89`. B.8 es diagnóstico, instrumentación de desarrollo y documentación: sin cambios de producción, arte, mecánicas, persistencia, dependencias o publicación. Sin commit de B.8.

## Preparación

Leídos AGENTS y MEMORIA; consultadas las skills `jardin-arte-svg` y `jardin-qa-android`, informes B.3–B.7, PRUEBAS, sistema visual, P2-D y revisión con Isis. B.3 documentó N04 antes de corregir; B.4 corrigió su redistribución vertical. Esas entradas se conservan como historia, no como fallos actuales. B.7 es la base comprobada: doce copas refinadas, otros 243 árboles originales y flores B.2 integradas.

El catálogo histórico queda intacto al entregar. Las salidas que las E2E existentes regeneraron se restauraron a los bytes de Git al terminar; B.8 guarda su evidencia en otra carpeta.

## Alcance y escenarios

[Instrumento reproducible](qa/b8/explore.mjs) · [Procedimiento](qa/b8/README.md) · [Guía Android pendiente](qa/b8/ANDROID_MANUAL.md).

- 320×640, 390×844 y 768×1024, deviceScaleFactor 1. Contextos ficticios nuevos, service workers bloqueados, `preview=1`, fuentes remotas sustituidas por respaldos offline.
- Parterre (470,540), copas (850,340), pradera (1800,1400). Etiquetas de zona designan el inicio, no un límite de cámara: se registra la cantidad de copas visibles antes/después de moverse. La clave de datos `clear` significa pradera, no menor conteo garantizado; se compara la densidad observada, sin asumirla por el nombre.
- Día y noche; tres repeticiones desde la misma posición/estado. Reposo y marcha con botón visible de dirección derecha durante 1.5 s. Espera de 1.8 s tras cada carga para apartar la transición inicial de la ventana de medida.
- Serie adicional con preferencia del sistema reducida y pausa ambiental guardada ficticiamente: zona de copas, ambos temas, tres repeticiones, posición reiniciada en cada repetición.
- Transición día→noche: atributos y color computado antes, aproximadamente a 800 ms y después de otros 1000 ms, además de captura intermedia.
- Abrir jardinería cerca de copas, plantar/regar un girasol real, verificar forma madura, capturar diálogo día/noche; comprobar pausa modal, pausa ambiental y movimiento reducido.
- Rodeo mediante toque libre de (900,490) hacia el suelo visible (1190,670), con cámara alejada. La expectativa se calcula desde las coordenadas reales del evento de clic: no desde un punto solicitado que puede redondearse a píxeles CSS. Se registra el trayecto y la exclusión del agua.
- Límite del río desde (2780,1100) manteniendo dirección derecha; resultado esperado: avance y límite x≤2800.
- Comprobaciones adicionales de encuadre y controles a 844×390 y 1280×800. Son navegador Windows, no Android físico.

Las posiciones y notas son inventadas. No se lee el almacenamiento del navegador personal ni se borran partidas del jugador. Árboles decorativos no son obstáculos físicos: se revisan los obstáculos de agua y límites reales, no se inventan colisiones de vegetación.

## Metodología de rendimiento y límites

Un Chromium Headless Shell de Windows, un contexto/página activo a la vez, sin otras pruebas nuestras en paralelo ni CPU throttling. El sistema operativo y otras aplicaciones del usuario no están controlados. Versión exacta, Node, plataforma y condiciones quedan en `evidence/results.json`.

Se observan intervalos entre callbacks `requestAnimationFrame`; P50/P95/P99/máximo y cantidades >33.34/>50 ms. **No miden trabajo de GPU, presentación física de cuadros ni FPS Android**. Su inverso no se presenta como FPS. La ventana breve tiene pocos ejemplos en las colas: P99 puede aproximarse al máximo. No hay umbral artificial que convierta estos datos en aprobación de un teléfono.

`PerformanceObserver(longtask)` registra tareas largas cuando el navegador lo soporta. `MutationObserver` cuenta tipos de actualización y objetivos funcionales (personaje, cámara, minimapa y otros), sin valores de formularios. CSS puede animar sin mutar DOM: el contador no mide todo el render. La observación añade coste; no se confunde cantidad de mutaciones con CPU/energía consumida.

Se registran DOM total, SVG del mundo, escenario, árboles, copas y flores ambientales, además de geometría/centro alcanzable de botones. Las capturas y lecturas geométricas se realizan fuera de las ventanas cronometradas. No se reconstruye el paisaje para simular trabajo: se observa la exploración real, a diferencia del benchmark de recreación de B.7.

## Validación existente

`npm test` y `npm run test`: **310/310** cada ejecución. `npm run test:e2e`: **160/160**, cero fallidas, omitidas o inestables. N04 continúa aprobado, incluidos sus casos mouse/táctil y geometría; 35 casos relacionados en la suite vigente. No se repitió el experimento controlado de veinte iteraciones de B.4.

[Resumen de validación](qa/b8/validation.json). Informe detallado completo conservado localmente en `test-results/p3b8-full-results.json` (ignorado por Git). No se debilitaron, editaron o eliminaron pruebas existentes. La nueva herramienta de auditoría registra hallazgos por separado: un check fallido no se oculta por el código de salida del proceso ni se confunde con un fallo de E2E.

Build final secuencial **9e147d633208087e** aprobado, igual a B.7. Sintaxis de los tres módulos de diagnóstico y `git diff --check` correctos. Producción y pruebas existentes intactas; referencias históricas restauradas byte a byte. No se añaden archivos de desarrollo al build o precaché. B.8 queda sin commit, push ni publicación.

## Resultados consolidados

**245/245 checks de exploración aprobados; 144 ventanas, 48 condiciones con tres repeticiones, 219.55 s observados; cero errores de navegador.** Todas las ventanas registraron `document.visibilityState=visible`; long tasks disponibles en Chromium. Se mantuvieron 6077 nodos DOM, 5194 descendientes del SVG del mundo y 4726 del paisaje, con 255 árboles, doce copas refinadas y 78 flores ambientales. No se observó crecimiento del DOM en estas ventanas; no es una prueba de memoria ni de ausencia de fugas.

### Cadencia observada

Normal, día/noche agrupados: seis ventanas por celda, no una sola ejecución. Intervalos rAF en ms. Los percentiles por tema y por repetición, P50 y máximos están en los datos completos.

| Ancho | Zona / copas visibles iniciales | P95 reposo | P95 marcha | P99 marcha | Long tasks en ambas condiciones |
| --- | --- | ---: | ---: | ---: | ---: |
| 320 | Parterre/claro / 11 | 33.4 | 50.0 | 50.1 | 10 |
| 320 | Copas / 26 | 33.4 | 33.4 | 50.0 | 1 |
| 320 | Pradera / 21 | 33.4 | 50.1 | 66.7 | 13 |
| 390 | Parterre/claro / 11 | 33.4 | 50.1 | 66.6 | 8 |
| 390 | Copas / 22 | 33.4 | 50.0 | 66.6 | 14 |
| 390 | Pradera / 17 | 33.4 | 50.0 | 66.6 | 12 |
| 768 | Parterre/claro / 14 | 66.7 | 83.4 | 100.0 | 45 |
| 768 | Copas / 26 | 66.7 | 99.9 | 100.1 | 17 |
| 768 | Pradera / 22 | 66.7 | 100.0 | 116.7 | 23 |

La pradera no fue siempre la zona con menos copas visibles: el parterre ofreció el claro con menor conteo en estos encuadres. No se atribuye coste a una zona por su nombre. Se detectaron **143 long tasks de 50–81 ms** en las ventanas normales; no se conoce su causa por este contador. No son equivalentes a 143 cuadros perdidos.

| Ancho | P95 reducido reposo | P95 reducido marcha | Long tasks reducido |
| --- | ---: | ---: | ---: |
| 320 | 16.7 | 33.3 | 0 |
| 390 | 16.7 | 33.4 | 0 |
| 768 | 16.8 | 33.4 | 0 |

La serie reducida mejora la cadencia en este entorno, sin demostrar qué animación o coste particular explica la diferencia. En reposo reducido se observan aproximadamente **402–423 mutaciones de atributos/s**, todas agrupadas como otros objetivos, sin cambios de posición/cámara/minimapa. No se registró si cada escritura repetía el mismo valor ni coste CPU por objetivo. Que la cadencia mejore manteniendo esas escrituras refuerza que el conteo no permite deducir por sí solo consumo o causalidad.

A 768, P95 normal de marcha por tema (zonas agrupadas): día 83.4 ms y noche 99.9 ms. En 320/390 rondó 50 ms en ambos temas. El orden del ensayo fue fijo, las ventanas breves y el host no controlado: no se concluye que la noche sea intrínsecamente más lenta ni se declara una regresión atribuible a las doce copas.

### Visual, interacción y transición

- Personaje visible antes/después del desplazamiento; cámara cambia al caminar y minimapa sigue con el umbral existente de diez unidades. No se observó pérdida de navegación o bloqueo junto a las copas.
- Rodeos llegan al destino real del toque sin atravesar el estanque; límite del río mantiene x≤2800 tras avanzar. Árboles siguen decorativos y no se convierten en obstáculos.
- Pausa modal congela animación de copas; pausa ambiental y movimiento reducido desactivan sus animaciones. El control reducido del sistema queda deshabilitado como corresponde. Transiciones bajo movimiento reducido declaran duración 0 s.
- Centros de controles HTML medidos alcanzables; ninguno por debajo de 44 px en las geometrías revisadas, tampoco en las dos comprobaciones de orientación/escritorio. No es certificación integral de accesibilidad ni de comodidad táctil real.
- Ambas flores refinadas verificadas y capturadas día/noche, esperando dos segundos tras el crecimiento y fijando temporalmente la pose solo para la captura (`animations:disabled`): girasol maduro 29 nodos y margarita 19 contando su raíz. Se conservan perfiles, controles y profundidad existente.
- Etiquetas SVG de estaciones: tamaño efectivo aproximado de 4.91/7.69/11.32 CSS px en 320/390/768. Se ven más delicadas sobre el fondo diurno; botones HTML y lista de destinos ofrecen alternativas. No se midió contraste local WCAG ni comprensión con una persona.
- Transición complementaria desde día estabilizado: luz de copa rgb(148,172,121) → valor intermedio cercano a rgb(133,155,108) → rgb(129,151,105), duración CSS 1.6 s, cero errores JS. La primera sonda del ensayo principal partía tras recarga sin estabilizar ese color; se conserva y se distingue de esta comprobación complementaria.

### Evidencia

**67 PNG finales nuevos**, sin reemplazar el catálogo histórico: zonas de reposo/marcha, día/noche, movimiento reducido, transición, rodeos, orientación y diálogos de flores.

[Índice completo de capturas](qa/b8/CAPTURAS.md) · [Datos crudos](qa/b8/evidence/results.json) · [Resumen por condición](qa/b8/evidence/summary.json) · [Etiquetas, transición estable y ambas flores](qa/b8/evidence/details.json).

- [320 día, parterre](qa/b8/evidence/320-flowers-day-idle.png) / [noche](qa/b8/evidence/320-flowers-night-idle.png).
- [390 día, copas en marcha](qa/b8/evidence/390-dense-day-moving.png) / [noche](qa/b8/evidence/390-dense-night-moving.png).
- [768 día, pradera](qa/b8/evidence/768-clear-day-idle.png) / [noche](qa/b8/evidence/768-clear-night-idle.png).
- [Ambas flores a 390 de día](qa/b8/evidence/390-both-flowers-day.png) / [noche](qa/b8/evidence/390-both-flowers-night.png).

Las capturas iniciales de jardinería del recorrido real incluyen la animación de crecimiento. La comparación complementaria `both-flowers` se recapturó estabilizada para que esa animación no pareciera una diferencia de tamaño entre día y noche. No se modificaron animaciones de producción.

Las dos comprobaciones preliminares de autoría en `qa/b8/actions/` marcaron un destino fuera de pantalla y una expectativa basada en la coordenada solicitada en vez del evento redondeado. No fueron fallos confirmados del juego. Se conservan separadas, se corrige únicamente el instrumento y la matriz final verifica tanto visibilidad del toque como expectativa geométrica real. Ninguna prueba existente se debilitó.

## Hallazgos y prioridad

S1: bloqueo/pérdida de datos; S2: merece investigación antes de ampliar ambientación; S3: pulido o observación sin bloqueo demostrado. Confirmación siempre limitada al entorno indicado.

| ID | Severidad / tipo | Evidencia y alcance | Recomendación pendiente |
| --- | --- | --- | --- |
| B8-01 | S2, observado en escritorio | Cadencia rAF irregular y long tasks, con mayor separación de callbacks a 768; aparece en zonas con distintos conteos de copas | Perfil de render/paint y hilo principal en navegador con presentación real y Android. Comparar preferencia normal/reducida; no culpar a una ilustración sin A/B |
| B8-02 | S3, tamaño confirmado; impacto perceptivo pendiente | Etiquetas SVG de ~4.9 px a 320 y ~7.7 a 390, con alternativas HTML actuales | Revisar lectura/zoom/fuentes con Isis o perfil de pruebas; proponer cambio localizado solo si hace falta. No afirmar incumplimiento de contraste |
| B8-03 | S3, actividad confirmada; coste hipotético | Escrituras de atributos continúan en reposo reducido; no hay atribución CPU ni comprobación de valores redundantes | Perfilar mutadores del loop/actor/Luci antes de guardas o throttling. No modificar mecánica o pausa por un conteo aislado |
| B8-04 | S2, limitación responsive confirmada | A 844×390 no aparece el botón de mapa: `world-map.css` aplica `#world-map-open{display:none}` con max-height:500px. En `world-map.js` ese botón es el único acceso gráfico detectado al diálogo. La lista de destinos de mochila permanece como alternativa de navegación | Revisar acceso al mapa en horizontal y preparar corrección localizada/regresión solo en una fase autorizada. No es una regresión atribuida a B.7 |
| B8-R1 | S2, riesgo no validado en Android | Sin dispositivo accesible confirmado; escritorio no reproduce batería, GPU/IME/Atrás/suspensión reales | Ejecutar guía física y escenarios críticos de P2-D con autorización del método de acceso |

No se confirmaron fallos S1 ni pérdida de datos en la suite. No se declara que el juego sea fluido en Android ni que B.8 cierre P2-D.

Orden recomendado: (1) Android físico y perfil de B8-01; (2) recuperar o aclarar acceso gráfico al mapa horizontal B8-04, con una propuesta localizada y regresión de orientación; (3) legibilidad B8-02 en el dispositivo objetivo; (4) solo con perfil, propuesta pequeña de rendimiento/actividad en reposo y repetir recorridos antes de retomar río/iluminación/nuevas actividades. Ninguna corrección está implementada.

## Android físico

ADB no localizado en PATH ni en las dos rutas habituales revisadas. Consulta de dispositivos presentes de Windows sin coincidencias Android/ADB/MTP/WPD. No hay un teléfono accesible confirmado ni modelo/Android/Chrome determinados; esto no demuestra ausencia física de teléfonos. No se instaló ADB, activó depuración, conectó un dispositivo ni expuso una interfaz LAN.

**0 escenarios Android físicos ejecutados. P2-D D01–D10 siguen pendientes.** La guía nueva concreta desplazamiento, día/noche, táctil, obstáculos, suspensión, orientación y pausa. Incluye condiciones para acceso USB/loopback solo con disponibilidad y autorización posterior. Resize, hasTouch y movimiento reducido de escritorio no aprueban filas físicas.

## Triaje y siguiente fase

Los hallazgos confirmados y riesgos hipotéticos figuran en la tabla anterior, con evidencia y severidad. Ninguna recomendación es una modificación ya aplicada. Antes de nuevas mejoras de río/iluminación/actividades, resolver fallos confirmados de entrada o legibilidad y obtener perfil físico de Android; no extrapolar datos de escritorio a móviles.
