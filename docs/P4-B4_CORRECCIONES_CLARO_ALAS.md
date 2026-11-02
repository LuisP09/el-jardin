# P4-B.4 — correcciones de Un claro de alas

Trabajo 31-10-2026, cierre 01-11-2026, America/Mexico_City. Rama `codex/p4-b4-correcciones-claro-alas`, desde B.3 revisada y guardada exclusivamente en `0c15344`. Sus dos hallazgos de safe areas eran resultados de la auditoría, no una integración defectuosa ocultada. No había cambios ajenos. B.4 no se guarda en commit, no se publica ni promueve el piloto.

Se consultaron AGENTS/MEMORIA, informes B.1/B.2/B.3, capturas/métricas y las instrucciones de `jardin-arte-svg` y `jardin-qa-android`. El alcance se limita a los tres hallazgos autorizados. No se cambian recompensas, mundo, río, persistencia, generadores de flores o motor de animación.

## Causa y corrección de safe areas

`phase-two-dialog` es un dialog top-layer fijo. Sus fórmulas de ancho/alto dependían del viewport, pero no descontaban los insets. El padding de game-root y las reglas específicas de mochila no restringían ese diálogo. Por eso el cierre, correctamente colocado en su celda del header, podía quedar fuera del rectángulo seguro: no era necesario mover o reducir el botón.

`clear-wings.css` añade exclusivamente `#phase-two-dialog[data-place=clearWings]`:

- inset en los cuatro lados mediante env(safe-area-inset-*,0px), con margin:auto;
- máximo de ancho descontando insets laterales;
- alto/máximo usando visible-height existente y descontando insets verticales;
- los 20 px de margen existentes se conservan y los tamaños ordinarios siguen gobernados por las mismas reglas de viewport.

Sin insets no se añade padding ni se encoge el área innecesariamente: se conserva el alto de arrival y el ancho anterior queda por debajo del máximo nuevo. Con insets solo cambia el rectángulo del diálogo necesario para respetarlos. Cabecera, cierre 44×44, grid y scroll existentes se conservan. No se aplica padding global al juego ni se toca mochila/otras actividades.

| Escenario B.3 repetido | Antes | Después B.4 | Resultado |
| --- | --- | --- | --- |
|390×844, top40/bottom24|Cierre y31.875<40|Cierre y71.875;44×44|Dentro de región segura |
|844×390, left44/right44/bottom21|Extremo derecho821>800|Extremo779≤800;44×44|Dentro de región segura |

En texto largo + texto200 + reducido, el cierre queda en y115 (390) y x735/y36.938 (844), también dentro de límites. Sin insets, x/y/ancho/alto del cierre son idénticos a B.3 en los seis tamaños: no se observa desplazamiento innecesario. Valores coincidentes en Shell y Edge a la precisión indicada. Los datos completos están en los JSON de review de cada canal.

Se usan los mismos insets de B.3 y se verifica que env devuelve los valores pedidos, mediante Emulation.setSafeAreaInsetsOverride del protocolo instalado. Se añaden combinaciones de texto largo, texto200 y movimiento reducido. Son simulaciones de navegador, no una prueba de notch Android físico ni del teclado del sistema.

## Ampliación de mariposa

Solo cambia la ventana del SVG anidado existente en `clear-wings.js`:

| Propiedad local | B.3 | B.4 |
| --- | ---: | ---: |
|width|56|78.4|
|height|52.5|73.5|
|x|-28|-39.2|
|y|-45|-63|
|viewBox|0 0 160 150|Sin cambios|

Todos los valores de la representación local se multiplican por 1.4 alrededor del mismo origen. La proporción y el SVG de encounterArt permanecen iguales. No se edita el generador compartido, los colores, el trazo, HOME/LANDINGS, los nueve keyframes, easing, duración 1800 ms o lógica de retarget. Se conserva el anclaje local por escalado uniforme, sin modificar velocidad o ruta del grupo animado.

|Viewport sin insets|B.3, CSS px|B.4, CSS px|
| --- | ---: | ---: |
|320×640|17.40×11.81|24.36×16.54|
|390×844|22.05×14.97|30.87×20.96|
|412×915|23.51×15.96|32.91×22.35|
|640×320|18.79×12.76|26.31×17.86|
|844×390|25.89×17.57|36.24×24.60|
|768×1024|37.36×25.36|52.30×35.51|

Medidas del contenido dibujado de data-cw-fly en CSS px, no de la ventana SVG en unidades locales. Sin insets y con fuentes fallback; Shell/Edge coinciden a0.1px. Con insets laterales la escena se estrecha: a844×390 la caja dibujada es32.15×21.83px, todavía mayor que la referencia B.3 de ese caso.

El aumento es 40% por dimensión, no un tamaño de interacción: la mariposa sigue siendo decoración aria-hidden; las acciones se realizan mediante los botones HTML. No se añaden filtros, partículas, nodos o imágenes. Las flores y mensajes no se redimensionan. Los colores conservan el contraste intrínseco anterior: aumentar tamaño mejora su huella visual, pero no equivale a una aprobación de legibilidad humana ni a cambiar el contraste del arte. La comparación debe revisarse con Isis.

## Nombre del cierre y navegación

`phase-two.js/setWingsClose` alinea únicamente el cierre del piloto:

- aria-label: **Volver a Ajustes**;
- title: **Volver a Ajustes**;
- texto subyacente: **← Volver a Ajustes** (el CSS existente muestra el glifo× en el botón).

Se capturan los tres valores ordinarios al entrar por primera vez en el piloto, y se restauran exactamente al abrir otra actividad, incluido quitar title si no existía. El estado temporal son solo cadenas de la interfaz; no se guarda. El nombre del cierre de otros paneles no se reemplaza globalmente. No hay nueva navegación ni nuevo listener: sigue volviendo a Ajustes y enfocando el acceso QA, con botón o Escape. El header interno del demo sigue retirado al incrustar; el demo aislado conserva su propia salida.

Se revisaron los mensajes existentes del componente: no hay una instrucción adicional de vuelta al jardín que deba cambiarse. El gate sigue requiriendo loopback, preview=1 y clear-wings-pilot=1; no se añade destino normal.

## Regresiones y resultados

Las 329 unitarias y 235 E2E previas se conservan sin cambiar sus aserciones/configuración. Se añaden tres escenarios en `tests/e2e/clear-wings-accessibility.spec.mjs`, ejecutados en cinco proyectos: **15 casos adicionales**, total 250.

1. Safe area superior: repetición del fallo B.3 y comprobación con texto largo/texto200/reducido.
2. Insets laterales horizontales: misma condición de cierre íntegro dentro del safe rect, más las combinaciones.
3. Tamaño real del SVG, nodos/filtros, retarget con una animación, selección/observar, nombre/title/texto, retorno/foco, Escape y reapertura; apertura del diario verifica restauración exacta del cierre ordinario.

No se eleva ningún timeout ni se ocultan acciones para pasar. Primera focalizada 390: 2/3; el tercer caso esperaba erróneamente «Notas y pensamientos» en lugar del nombre existente «Mis notas y pensamientos». Se conserva su reporte/traza y se corrige solo ese selector. Focalizada posterior: 3/3. Es un error del instrumento, sin corrección de producto asociada ni aserción eliminada.

| Batería | Resultado inicial B.4 | Repetición separada |
| --- | --- | --- |
|npm test|329/329|No necesaria: producción congelada después de esta ejecución |
|Focalizada390 nueva|2/3, selector de test incorrecto|3/3 tras corregir solo selector |
|npm run test:e2e, Shell|**245/250**,19.83min|Grupo C2/V01 en412/1366: **5/6**,1.82min; C2 original412 vuelve a timeout |
|npm run test:e2e:headed, Edge|**245/250**,26.00min|Solo cinco fallidos: **4/5**,80.52s; C2-B1366 vuelve a timeout |
|Claro, anteriores + nuevas|**40/40 por canal** (25+15)|Incluidos en las pasadas completas anteriores |
|npm run test:e2e:known|**5/5 Shell** (24.85s),**5/5 Edge** (32.10s)|Sin repeticiones |
|Revisión adicional|**36/36 Shell y 36/36 Edge**,34 PNG por canal|Conserva las dos comprobaciones B.3 y añade combinaciones |
|npm run build|Correcto: **9a18b9c7c4b84cec**|Mismo hash inicial/final |
|Sintaxis / git diff --check|Correctos|JS modificado y herramientas nuevas |

**Las suites generales no están verdes.** Los casos nuevos del claro sí pasan, pero esto no convierte los resultados 245/250 en 250/250 ni los reintentos en aprobación inicial. [Registro compacto](qa/p4b4/validation.json), [incidentes separados](qa/p4b4/incidents.json).

- Shell inicial: C2 original/B en412 y1366 y V01 en412: cinco timeouts globales de30s. Repetición de seis casos con dos workers: pasa V01 en ambos tamaños y C2-B412/original1366/B1366; persiste C2 original412.
- Edge inicial: C2 original/B1366 y V01 en768/1366: cuatro timeouts. Además C2 selector412 falla **time:true**: la animación conserva identidad, geometría, nodos y almacenamiento, pero el currentTime no coincide exactamente entre lecturas bajo pausa. Es una aserción fallida, no otro timeout. Repetición exacta de cinco: pasan selector412, V01 ambos y C2 original1366; persiste C2-B1366.
- Los reportes/trazas iniciales están archivados en `test-results/p4b4-shell-first-evidence` y `p4b4-edge-first-evidence`; se conservan también JSON/logs/repeticiones. No se altera el río, el controlador de reloj, timeouts, workers o aserciones anteriores para ocultar estos fallos. Los diagnósticos iniciales no registran errores de consola/pageerrors ni Target crashed; eso no determina su causa.
- Hay antecedentes C2/V01, pero **no se ha establecido causalidad ni se ha realizado una comparación A/B de carga que exonere o atribuya estos fallos a B.4**. Son incidencias abiertas de estabilidad; la repetición no las resuelve. No se amplía esta fase a una investigación general del jardín.


Regresiones: N04, mochila y mapa horizontal pasan sus casos y las conocidas en ambos canales. El río pasa los demás casos salvo los incidentes enumerados; el original continúa predeterminado y el piloto B no se promueve. Los resultados iniciales y repeticiones se distinguen en el registro; los incidentes históricos de renderer/Edge no se declaran resueltos por una pasada posterior.

## Evidencia y comprobación acotada de recursos

[Comparador antes/después](qa/p4b4/comparison.html), [guía/archivos](qa/p4b4/README.md). Antes usa PNG históricos B.3 sin reemplazarlos. Después separa Shell y Edge, con iguales viewports/estados, escala1 y fuentes fallback. Se incluyen reposo, vuelo detenido en700 ms, posada, reducido, texto200 y los dos casos de insets; también insets + texto largo/texto200/reducido. Las capturas controladas no son una medida de FPS; el primer recorrido del guion usa animación nativa.

Shell y Edge:73 elementos SVG,95 descendientes DOM,0 filtros; cinco ciclos por contexto mantienen una sola animación en vuelo y ninguna después de cerrar, sin montaje retenido. Listeners document8→9→8 y window26→28→26 en los cinco ciclos de ambos canales, con el mismo baseline instrumentado por contexto. Muestreo propio en reposo 500 ms nominales:0 mutaciones y0 animaciones en cada canal. No se detectan duplicados en esos recorridos; no es una prueba de memoria/consumo prolongado.

[Shell](qa/p4b4/shell/review.json), [Edge](qa/p4b4/edge/review.json). Se conservan las condiciones de B.3; no se sustituyen los dos checks de safe areas por otra métrica más permisiva.68 capturas nuevas en total. La mariposa mayor mantiene la silueta y las flores legibles en las muestras revisadas por el agente; la aceptación personal continúa pendiente.

No se hace otro perfil general de Paint/Layout/FPS. La nueva geometría conserva 73 elementos SVG/95 descendientes DOM del componente. El muestreo de reposo es de 500 ms nominales y solo del componente; no prueba consumo o rendimiento Android a largo plazo. Los conteos globales de listeners incluyen propietario e instrumentación de Playwright; se comparan dentro del mismo contexto, no con baselines de otra herramienta.

## Archivos y protección

Producción: `clear-wings.css`, `clear-wings.js`, `phase-two.js`. Tests: un nuevo spec E2E. Documentación: este informe, MEMORIA, SISTEMA_VISUAL, PRUEBAS y ROADMAP, más herramientas/evidencias en docs/qa/p4b4. No se incorporan archivos públicos nuevos, por lo que build/worker/workflow no necesitan nuevas entradas. El build cambia su hash por contenido de esos recursos existentes; no indica publicación.

[Protección de fuentes](qa/p4b4/source-audit.json):128 archivos versionados fuera de docs/MEMORIA y los tres autorizados conservan su contenido de `0c15344` (comparación de texto con CRLF/LF normalizado; binarios exactos). Incluye las235 E2E anteriores,329 unitarias, formatos/normalizadores, mecánicas, paquetes, workflow y listas públicas. Los 91 artefactos históricos regenerados se archivaron fuera de Git y se repusieron desde HEAD, incluidas capturas B.2. B.3 y sus dos fallos documentados permanecen intactos. No se eliminan archivos ni se usan partidas reales.

## Aceptación y límites

Android físico, TalkBack, consumo/batería, notch real, suspensión/BFCache real y escala de texto del sistema siguen **no ejecutados**. La escala duplicada/insets CDP/touch simulado no los sustituyen. El usuario había confirmado explícitamente que la revisión humana aún no se realizó; solicitar estas correcciones no aprueba su resultado visual. No se conecta ni instala ADB ni se expone un servicio a la red.

**Conservar el piloto QA.** Las tres correcciones autorizadas están aplicadas y superan sus regresiones focales en ambos navegadores; no hay autorización ni aceptación suficiente para promoverlo. Antes de integrar: revisar las comparaciones con el usuario/Isis y Android físico, y abordar en una fase separada los fallos C2/V01 y la invariancia temporal del selector del río. La suite general no debe presentarse como una aprobación de estabilidad. No se añaden otras actividades ni se amplía alcance para conseguir una batería verde.

B.4 permanece sin commit, push ni despliegue. El río original y el acceso QA del claro se mantienen como antes; no se promueve ninguna actividad.
