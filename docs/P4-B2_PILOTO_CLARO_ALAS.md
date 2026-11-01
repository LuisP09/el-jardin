# P4-B.2 — piloto optativo «Un claro de alas»

31-10-2026, America/Mexico_City. Rama `codex/p4-b2-piloto-claro-alas`, desde P4-B.1 revisada y guardada exclusivamente en `2f2aa1d`. Trabajo local; sin commit de B.2, push, despliegue ni instalación. Se consultaron manualmente las skills `jardin-arte-svg` y `jardin-qa-android`, sus instrucciones, la arquitectura y los informes P4-A/B.1. No se amplió su autorización.

## Acceso y alcance

1. Ejecutar `npm run build`.
2. En un puerto de QA dedicado, ejecutar `python -u -X utf8 docs/qa/serve-baseline.py --port 4340`.
3. Para crear **datos ficticios**, abrir `http://127.0.0.1:4340/qa/world`. Este endpoint reemplaza datos de ese origen: usar exclusivamente el puerto de QA, nunca un origen con partidas personales.
4. Abrir `http://127.0.0.1:4340/?preview=1&qa=world&clear-wings-pilot=1`.
5. Mochila → Ajustes → «Probar Un claro de alas (QA)».

El botón requiere loopback (`localhost`, `127.0.0.1` o `[::1]`), `preview=1` y `clear-wings-pilot=1`. No aparece en la navegación ordinaria, los destinos o la versión pública por defecto. Ninguna preferencia QA se guarda. Cerrar devuelve a Ajustes y enfoca el botón que lo abrió; cerrar después la mochila permite continuar el paseo. No hay desbloqueos, puntuaciones, recompensas, consumo de flores ni audio nuevo.

## Propietarios y reutilización

| Responsabilidad | Implementación |
| --- | --- |
| Modelo de sesión | `clear-wings-core.js`: única máquina procedente de B.1, estados idle/selected/approaching/perched/observing/closed, ticket que invalida llegadas antiguas. |
| Representación/entrada | `clear-wings.js`: un montaje por apertura, botones HTML y una mariposa; mismo componente reutilizado por el demo. |
| Arte | `bloomSVG` (flores B.2 maduras), `encounterArt('butterfly')`, `gardenIcon('leaf')`; generadores intactos. |
| Contenedor | `phase-two.js`: cabecera y cierre existentes, body de actividad real; se retira la cabecera interna al incrustar. |
| Pausa del anfitrión | `game.js` emite `garden-motion` desde `setMotion`; propietario de actividad lo reenvía al montaje activo. |
| Pausa/visibilidad local | Modelo distingue pausa manual, anfitrión y documento oculto; MQL reducido y preferencia del anfitrión son independientes. |
| Movimiento | Una animación WAAPI finita de transform, cancelada al cambiar destino/reset/salida; sin bucle rAF ni timers propios del componente. |
| Limpieza | `dispose()` idempotente cancela vuelo, aborta listeners, retira MQL y vacía el montaje. El propietario descarta su referencia. |
| Estilos | `clear-wings.css`: reglas `.cw`/`.cw-*` y dos excepciones del diálogo en `data-place=clearWings`; no estilos globales de body/botones. |

Los archivos del prototipo `clear-model.mjs` y `clear-wings.mjs` ahora reexportan el modelo/vista canónicos; no existe segunda máquina. Su página añade la hoja acotada. Su HTML de demostración no se copió al juego ni se incluye en build/precaché. `index.html`, build, worker, workflow de sintaxis y prueba de assets offline incluyen los tres nuevos recursos públicos. Estas modificaciones preparan coherencia PWA, no publican nada.

## Contrato de sesión y guardado existente

No se cambian normalizadores, formatos, restauración/exportación ni claves de almacenamiento. El piloto no llama a save ni a Storage. La integración omite únicamente los guardados ordinarios por detener/soltar teclas/cerrar cuando la actividad QA está activa: `stop({temporary:true})` al entrar y guardas acotadas en `game.js`/propietario. Fuera del piloto se conserva el comportamiento anterior.

La prueba compara bytes de **todas** las claves y registra `Storage.setItem` desde justo antes de pulsar el botón QA, durante selección, vuelo, retarget, pausa, ocultación simulada, reset, teclado y salida/reapertura. Abrir la mochila antes de ese intervalo mantiene su guardado habitual. Los ciclos diarios y vaciado de borradores existentes no se reemplazan ni se desactivan; la ausencia de escrituras observada con fixtures no promete impedir operaciones legítimas preexistentes, una renovación de fecha o escrituras de otra pestaña.

## Foco y accesibilidad

Foco inicial en el cierre del contenedor; selección por botones con `aria-pressed`, grupo etiquetado, estado `role=status` polite. Antes de deshabilitar Invitar se devuelve foco al posadero elegido. Escape y cierre pasan por el mismo dispose. Se conserva el foco del reset y la selección; al salir se reabre la mochila y se enfoca el acceso QA.

Defecto confirmado durante integración: el listener general de cierre de diálogos de `game.js` ejecutaba `document.activeElement.blur()` cuando se despachaba el cierre pendiente de mochila, después de enfocar el cierre del piloto. También borraba el foco restaurado al salir. La excepción solo evita ese blur cuando el piloto está abierto o el diálogo que se cierra es el piloto. No cambia el foco de las demás actividades ni introduce esperas fijas.

La pausa del jardín no se revoca desde el botón local. Reducido elimina el vuelo conservando selección/aterrizaje; ocultación/retorno se validan con eventos sintéticos y preferencias de navegador. No son pruebas de suspensión/BFCache/Android físico.

## Evidencia responsive

[Capturas y métricas](qa/p4b2/README.md), carpeta `docs/qa/p4b2/evidence/`. Se cubren 320×640, 390×844, 412×915, 640×320, 844×390 y 768×1024, además de 1366×768: seis estados por tamaño (reposo, selección, pausa, posada, reducido, texto largo). El encabezado pertenece a la actividad real, no al demo. Evidencias de Shell y Edge se conservan separadas. Shell registra 42 capturas, 95 descendientes por montaje y 72 elementos descendientes de SVG (los SVG anidados se cuentan una sola vez con el selector). Cierre mínimo 44×44 px; botones del componente mínimo 73.2×48 px. Cero desbordamientos horizontales en las 42 mediciones. Se verifican scroll y cierre dentro del viewport. Las safe areas reutilizan el contenedor existente; los insets físicos/notch y teclado virtual siguen pendientes.

Revisión visual: paleta y flores existentes se mantienen; el formato horizontal usa dos columnas con scroll de contenido y cierre reservado. A 320 el título puede ocupar dos líneas sin tapar el cierre. La mariposa conserva la silueta y tamaño del prototipo; su detalle pequeño/contraste sobre pétalos merece revisión con Isis, sin rediseñarlo en esta fase.

Los tests deterministas de retarget/capturas interceptan `Element.animate` únicamente en el navegador de QA: mantienen `playbackRate=0` y finalizan explícitamente la animación real cuando corresponde. No es código de producción ni una medición de fluidez. El escenario de teclado/vuelo nativo y el perfil integrado no utilizan esa intervención. Visibilidad sintética y touch simulado se registran como tales.

## Pruebas y fallos registrados

Cinco nuevas unitarias verifican gate, pausa del anfitrión, reducido independiente, invalidación/cierre y reset. Los 8 casos originales del modelo B.1 siguen aparte y consumen la reexportación. Los fixtures VM de persistencia eliminaban imports de phase-two: se les inyectan ahora las funciones **reales** importadas, sin desactivar aserciones ni simular un resultado favorable. Primera pasada antes de adaptar ese fixture: 21 fallos por ReferenceError; corregida la inyección, 329/329 (324 previas +5).

Primera revisión UI 390: 1/5, cuatro fallos de foco descritos arriba. Una reproducción aislada confirma body activo aunque el cierre sea visible 44×44. Después de corregir blur: 5/5. Primera revisión en cinco proyectos: 21/25, cuatro fallos del instrumento por `tap` sin hasTouch en 768/1366; se usa tap cuando hay touch simulado y click en escritorio, manteniendo el flujo/aserciones. Los logs/resultados iniciales y las trazas de foco conservadas no se confunden con la validación final.

| Batería | Resultado |
| --- | --- |
| npm test, final |329/329; 324 originales +5 nuevas, sin omitidas |
| Modelo B.1 compartido |8/8; aparte de npm test |
| npm run test:e2e, Shell |235/235 en primera pasada completa posterior a las correcciones;643.53 s |
| npm run test:e2e:headed, Edge |233/235 iniciales;1227.85 s; dos timeouts de 30 s a 1366×768 |
| Repeticiones Edge de ambos fallos |4/4 (dos por caso), un worker, 57.0 s; no equivalen a una pasada completa limpia |
| npm run test:e2e:known |5/5 Shell y 5/5 Edge |
| Compatibilidad funcional del demo B.1 |23/24 iniciales; 24/24 al repetir la batería, sin cambiar aserciones/servidor |
| npm run build |Correcto, `cfb79959268f2eb5`; 3 recursos nuevos públicos; docs fuera del build |
| Sintaxis y git diff --check |Correctos |

Los dos fallos Edge son «C2 controlador real original: teclado, toque o puntero, puente, hallazgo y reapertura» y «V01: bienvenida y carga protegida apartan HUD/foco y restauran mapa al entrar», ambos en1366×768. El primero alcanza el límite con `clockRunFor` pendiente; el segundo informa `page.goto` hacia `/qa/blocked`. Diagnósticos de ambos: errores/warnings vacíos, sin Target crashed registrado. La repetición con un worker pasa dos veces cada caso, sin aumentar tiempos ni cambiar aserciones. **Causa indeterminada**; no se atribuyen automáticamente al renderer, al entorno ni al piloto, ni se declaran resueltos. La suite completa Edge no tiene aprobación limpia de 235 en esta fase. Las 25 nuevas integradas pasan en ambas primeras baterías completas.

El demo tuvo un fallo adicional de consola al cargar `http://127.0.0.1:4331/clear-wings.css`: `ERR_CONNECTION_REFUSED`, aunque sus comprobaciones de estados se completaron. Se preservó el reporte/traza y se repitió la batería funcional completa con la misma configuración: 24/24. No se confirma la causa del rechazo ni se suprime su aserción de consola. Esta incidencia de transporte del servidor de desarrollo no apareció en las capturas integradas ni justifica modificar producción.

N04, mapa horizontal, mochila, diario, guardado/restauración y piloto B del río conservan sus aserciones y pasan en Shell. En Edge, salvo los dos timeouts indicados, las regresiones pasan; el río original y V01 pasan en repeticiones separadas. El original del río permanece predeterminado y no se cambia el driver C2. [Registro compacto](qa/p4b2/validation.json); logs, reportes originales y trazas fallidas archivadas en `test-results/p4b2-*`. No se ocultan resultados iniciales ni se cuenta una repetición como aprobación inicial.


## Rendimiento integrado

`docs/qa/p4b2/measure.mjs` abre la actividad real con fixtures, sin sustituir el renderer ni pausar el bucle del mundo. Ejecuta tres repeticiones por entorno, 390×844/escala1, fuente fallback, sin throttling; compara ajustes antes, piloto en reposo, vuelo nativo seguido de reposo y ajustes después. Mide mutaciones del componente y métricas CDP del renderer completo. Sumas de eventos de traza no equivalen a tiempo exclusivo de la actividad ni a FPS.

24 ventanas, 3 repeticiones por estado/navegador, 2.2 s nominales (2.200–2.227 s observados), 390×844/escala1, Windows build 10.0.26300, Ryzen 5 5600X, Node 24.14.1; sin otro benchmark del agente simultáneo. Shell 156.0.8078.4 usa SwiftShader/software; Edge 156.0.4314.50 con ventana usa NVIDIA RTX 3050/D3D11. Fuentes fallback, service workers bloqueados, sin throttling. Orden fijo: Ajustes, reposo, vuelo nativo+reposo, cierre; 3 repeticiones en el mismo contexto por entorno. Aplicaciones/carga externa del sistema no están controladas.

- Montaje: 95 descendientes DOM (96 contando el contenedor), 73 elementos SVG de namespace SVG, 4 etiquetas svg anidadas/raíz incluidas, 0 filtros y 0 gradientes. El selector `svg *` cuenta 72 descendientes; no confundirlo con todos los elementos de namespace SVG.
- Reposo: 0 mutaciones del componente y 0 animaciones en las seis ventanas. Durante cada ventana posterior a Invitar: una WAAPI finita activa al iniciar, 14 mutaciones observadas de finalización/estado; no son un recuento completo de la apertura/invitación ni escrituras por fotograma. Los seis vuelos llegan a perched y permiten Observar (6/6).
- Cierre: montaje ausente, 0 animaciones del componente. Listeners de document 8→9→8 y window 13→15→13, iguales en las tres repeticiones de ambos entornos. El puente único del propietario dura toda la página y ya forma parte de la línea base; no se elimina al cerrar cada sesión. MQL se retira explícitamente con dispose, aunque no se contabiliza con DOMDebugger.
- Pausa inicial del jardín: 2/2 comprobaciones integradas, una por navegador; botón local deshabilitado sin revocar la preferencia. Cero pageerrors en el perfil;0 long tasks registradas en las 24 ventanas, sin afirmar ausencia fuera de ellas.

Las métricas JS/Style/Layout son CDP del renderer completo, incluido el mundo detrás del diálogo, no tiempo exclusivo del componente. Paint/Layerize Σ suman eventos X de la traza en la ventana: pueden incluir trabajo de distintos hilos/renderers y solapamientos; no son tiempo crítico exclusivo ni FPS. Las rAF son intervalos de callbacks instrumentados. Observer, trazado y llamadas CDP añaden coste. Cambian superficies entre Ajustes y actividad, hay calentamiento/orden fijo y solo tres repeticiones; los valores menores de algunos agregados **no demuestran una optimización**. Tampoco son comparables causalmente con B.8/B.10 ni entre GPU software y hardware.

### Shell — medianas de tres ventanas

| Estado | JS ms | Style ms | Layout ms | Paint Σ ms | Layerize Σ ms | P95 rAF ms |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ajustes antes | 35.00 | 37.15 | 56.56 | 853.17 | 438.77 | 33.40 |
| Piloto reposo | 36.50 | 8.19 | 56.73 | 573.15 | 359.93 | 33.40 |
| Vuelo + reposo | 37.22 | 11.19 | 56.11 | 533.96 | 320.40 | 33.40 |
| Ajustes tras cierre | 44.90 | 10.05 | 56.79 | 540.74 | 348.35 | 16.80 |

Variación entre repeticiones, vuelo: JS 33.62–37.93 ms; Paint Σ 490.60–711.24 ms. Todas las repeticiones y rangos restantes se conservan en el JSON.


### Edge — medianas de tres ventanas

| Estado | JS ms | Style ms | Layout ms | Paint Σ ms | Layerize Σ ms | P95 rAF ms |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ajustes antes | 76.50 | 57.95 | 100.13 | 1056.67 | 385.09 | 16.80 |
| Piloto reposo | 80.05 | 15.74 | 96.19 | 707.33 | 305.91 | 16.80 |
| Vuelo + reposo | 78.58 | 20.36 | 106.43 | 967.75 | 332.56 | 16.80 |
| Ajustes tras cierre | 77.26 | 16.46 | 100.17 | 908.53 | 321.18 | 16.80 |

Variación entre repeticiones, vuelo: JS 72.52–81.98 ms; Paint Σ 841.40–1196.81 ms. Todas las repeticiones y rangos restantes se conservan en el JSON.


[Datos completos y condiciones](qa/p4b2/performance.json). No se observa trabajo DOM continuo propio del piloto en reposo ni acumulación de sus listeners document/window en las sesiones inspeccionadas. No hay conclusión de FPS, fluidez Android, consumo energético ni aceptación de rendimiento físico. No se modifica producción a partir de estos agregados.


## Archivos y límites de modificación

Nuevos módulos canónicos: `clear-wings-core.js`, `clear-wings.js`, `clear-wings.css`. Integración localizada: `game.js`, `phase-two.js`, `index.html`; listas públicas: `scripts/build.mjs`, `sw.js`, `.github/workflows/pages.yml`. Reexportaciones/demo: los dos módulos B.1 e index del prototipo. Tests: fixture de imports VM, lista offline PWA y dos archivos nuevos de pruebas. Documentación: este informe, MEMORIA, ARQUITECTURA, MECANICAS, SISTEMA_VISUAL, PRUEBAS y ROADMAP; herramientas/evidencia de desarrollo en `docs/qa/p4b2`.

`audit.mjs` compara 61 archivos protegidos con `2f2aa1d`, normalizando exclusivamente CRLF/LF para comparar contenido: reglas/mundo, flores, río, CSS consolidado, persistencia/audio, manifiestos npm y pruebas originales no afectadas. Registra hashes normalizados y verifica bytes de los tres assets generados. Únicamente la lista offline y el adaptador VM requieren ajustes en tests originales; no se debilitan aserciones. No existe `_site/docs`. Las referencias históricas regeneradas por los tests se archivan fuera de Git y se reponen desde HEAD solo en sus rutas conocidas, conservando evidencia propia B.2 por separado.

## Riesgos y siguiente fase

- Android físico, TalkBack, teclado virtual, escala de texto del sistema, notch y suspensión real **no ejecutados**: no hay dispositivo accesible y autorizado en esta sesión; `Get-Command adb` no encontró ADB en PATH. No se instaló ni conectó ninguno. Revisión manual: abrir/cerrar, seleccionar/retarget, pausa/reanudar, giro vertical-horizontal, aumentar texto, salir/volver de segundo plano y TalkBack/orden de foco. No instalar ADB ni exponer servicios.
- Se mantienen abiertas las incidencias históricas de renderer/cadencia nativa; un resultado verde no determina su causa.
- El gate temporal vive en Ajustes y no decide aún dónde integrar la experiencia definitiva. Cerrar restaura ese acceso; no se cambia un encuentro para hacer pasar el piloto por actividad normal.
- No se promete persistencia de la mariposa ni efecto terapéutico. La experiencia reinicia en cada montaje.

Recomendación para P4-B.3: revisar el piloto con Isis y Android físico, especialmente tamaño/contraste de mariposa, scroll horizontal y retorno de foco. Si se acepta, decidir una entrada natural en el jardín como fase separada y explícita; conservar pruebas de sesión y limpieza. No añadir recompensas, guardado ni más actividades para resolver esa revisión. Esta fase no promueve el piloto ni publica.
