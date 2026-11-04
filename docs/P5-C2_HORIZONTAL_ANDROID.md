# P5-C.2 — orientación horizontal Android

3 de noviembre de 2026. Worktree aislado `test-results/p5c2-worktree`, rama `codex/p5-c2-horizontal-android` desde P5-B `961c1f7`. El worktree original permanece en `codex/p5-c1-diario-uuid` con los cambios sin commit del diario; no forman parte de esta rama. P5B-01/notas sigue en pausa y abierta. No push, merge o publicación.

## Diagnóstico reproducido

En Chromium Shell de escritorio, con datos ficticios: a 640×320 la cabecera de Impresiones y Miradas ocupaba unos 80 px de un diálogo de 300 px, dejando 219 px al cuerpo; papel parcialmente cortado. Catarina tenía ~222 px de cuerpo y su tablero quedaba parcialmente bajo el borde, con contenido más abajo por scroll. La mochila dejaba a la vista la parte superior de tarjetas altas, sin nombres de la primera fila. Se trata de mediciones y capturas de escritorio, no diagnóstico completo del Infinix. En 844×390 los cuerpos de actividades medían ~289–292 px. Retratos de 320/390/412 también observados.

## Ajustes locales

- `leaf-prints.css`: solo en horizontal con altura ≤500 px, compacta cabecera de Impresiones, Catarina y Miradas y conserva cierre de al menos 44 px. En 640×320 el área de cuerpo pasa de 219/222 a ~241 px. Con altura ≤340 el papel de Impresiones se ajusta a 188 px conservando nueve botones de 44 px, sin alterar posiciones ni lógica.
- `game-menus.css`: solo en horizontal de altura ≤500 px, reduce espacio de cabecera, pestañas y pie de mochila; tarjetas Mis cosas se adaptan a 88 px y conservan sus acciones, nombres, scroll y aviso de guardado. Se visualiza la primera fila completa en 640×320.
- No se modifica mecánica, código de cámara, mundo, arte, diario, persistencia, orden de foco o contenido de controles. El tamaño visual del mapa cambia y la cámara recalcula su viewport. La incomodidad de la cantidad de acciones P5B-03 se reserva para P5-C.3.

[Comparación mochila antes](qa/p5c2/before/640-bag.png) / [después](qa/p5c2/final-bag/640-bag.png); [Impresiones antes](qa/p5c2/before/640-leafPrints.png) / [después](qa/p5c2/final-bag/640-leafPrints.png); [Catarina antes](qa/p5c2/before/640-catarina.png) / [después](qa/p5c2/final-bag/640-catarina.png); [Miradas antes](qa/p5c2/before/640-miradas.png) / [después](qa/p5c2/final-bag/640-miradas.png). Mediciones: `qa/p5c2/before/measurements.json` y `qa/p5c2/final-bag/measurements.json`; siete tamaños y 21 escenarios. Río y mochila cubiertos además por la prueba focal.

## Validación y límites

Primera invocación de Playwright no ejecutó pruebas: el CLI no estaba en `node_modules` del worktree. Se utilizó la instalación existente del repositorio padre, sin instalar paquetes. Primera prueba de actividades 1/1; ampliada con mochila/río, 2/2; con mochila final, 2/2. Primer `npm test` 380/381 porque Git convirtió a CRLF el fixture SVG en el worktree, frente a comparación de bytes LF: se archivó el checkout, se repusieron los bytes exactos del blob y la prueba de río pasó 7/7. Suite definitiva unitaria 381/381. Primera suite E2E se interrumpió voluntariamente antes de terminar al detectar necesidad de corregir mochila; no cuenta como completa. Suite definitiva y Edge en curso.

Pruebas automáticas de tamaños no sustituyen barras reales, notch, TalkBack, cambios del teclado, GPU o tacto de Android físico. Sigue pendiente revisión real del usuario en horizontal y vertical. R21, P5B-01, P5B-03 e intermitencia histórica permanecen abiertos.


## Resultado físico inicial y revisión del río

El usuario probó en su Infinix GT 20 Pro (Android 15) tanto Chrome como Opera y reportó que toda la vista horizontal seguía viéndose cortada o incómoda. No aprobó el diseño. Indicó que el acceso instalado fue un acceso directo y que la instalación como PWA falló; no se validó modo instalado. HTTP por IP no constituye origen seguro y no valida instalación ni service worker; una prueba de PWA requiere un origen seguro autorizado. No se asume que instalarla solucione los recortes.

Tras ese reporte, captura automatizada en 640×320 mostró la escena del río parcialmente visible. Se compactaron cabecera/ayuda y se limitó proporcionalmente la escena por altura en horizontal. La escena completa cabe en la simulación 640×320 y controles siguen disponibles mediante scroll. [Referencia previa](qa/p5c2/river-reference/640-before.png), [resultado](qa/p5c2/world-final/640-river.png). La escala del SVG reduce el tamaño físico de los objetivos de hallazgos; hay botones alternativos de «Mirar», pero su comodidad táctil requiere revisión física y permanece como riesgo. No cambia geometría lógica ni rutas. La zona del mundo conserva su banda inferior para controles táctiles y sigue requiriendo revisión: no se declara arreglado todo el jardín.

La segunda suite completa se interrumpió voluntariamente tras el reporte físico, antes del ajuste adicional del río; sus resultados parciales no cuentan como validación final. Después del cambio, prueba focal 2/2 incluyendo río y mochila. Suite completa actual en curso. La revisión física negativa anterior corresponde al build `47bc510bb95193ff`, no al nuevo `9b14eddf3eb6b55a`; este último requiere una nueva revisión humana, sin presumir aprobación.

El usuario volvió a probar el río en horizontal en el navegador tras el ajuste y comunicó que «aún cuesta». Resultado físico posterior **desfavorable**, sin pasos más específicos ni confirmación de navegador/versión cargada en esa respuesta. No se declara aceptado el río ni P5B-02. La PWA instalada continúa sin validarse.

El usuario precisó que la escena del río se veía pequeña en el build `9b14eddf3eb6b55a`. Se reorganizó el espacio horizontal en dos columnas: escena más ancha a la izquierda y ayuda/controles a la derecha con scroll. En 640×320 se exige escena de al menos 390 px, proporción 2:1 y vista completa; las pruebas focalizadas pasaron 2/2. La validación física del nuevo build `a3d428f4635026b0` sigue pendiente. El SVG se escala y sus hallazgos siguen necesitando revisión táctil; los botones alternativos se mantienen. La tercera suite parcial se interrumpió voluntariamente al incorporar esta respuesta humana y no se considera completa.

Tras el build `a3d428f4635026b0`, el usuario indicó que el río es más cómodo y los controles alcanzables, pero que en navegador horizontal sigue cortándose la pantalla y hay que desplazarse para ver todo el contenido en toda la aplicación. Se registra como revisión física **no aprobada** de P5B-02; no se declara solucionada por el resultado del río. Un modo instalado podría recuperar espacio de las barras del navegador, pero no hay prueba de esta versión en un origen seguro ni garantía de eliminar los recortes.


## Distribución posterior del mundo

El usuario indicó que toda la aplicación seguía cortada en horizontal y requería desplazarse. En 640×320 se midió el SVG del jardín con 114 px de altura, debido a la franja inferior reservada a controles. Se ensayó una distribución lateral y se aplicó en `game.css` solo para horizontal de 600 px de ancho y entre 300 y 500 px de alto: mapa de altura completa del escenario y controles táctiles en una banda lateral. No se cambia el código de cámara/rutas; la cámara recalcula su ventana al cambiar el tamaño visual del SVG. En simulación 640×320 el mapa mide aproximadamente 474×218 px, con botones fuera de sus límites y de al menos 44 px; esto no garantiza comodidad o ausencia de solapamiento con barras reales Android. Capturas [antes](qa/p5c2/world-final/640-world.png), [después](qa/p5c2/world-wide/640-world.png), medidas en sus carpetas.

La cuarta suite parcial se interrumpió al aplicar esta mejora y no se considera completa. Focal final 3/3 en390, incluye siete tamaños en actividades, mochila/río y geometría del mundo. Build `16a92627f3d8abaf`, verificado en servidor privado. Usuario reportó problemas físicos en builds previos; la revisión de esta distribución está pendiente y P5B-02 sigue abierta. La mejora puede cambiar el área visible del mundo por el cambio de viewport; revisar cámara y navegación en dispositivo.


Revisión física posterior del usuario del build solicitado `16a92627f3d8abaf`: reporta que el jardín todavía se corta y que se ve muy pequeño por el espacio del navegador. **Resultado desfavorable**, P5B-02 sigue abierta; no se declara aceptado P5-C.2. Es su observación, no medición técnica de las barras. No se ha validado esta versión instalada como PWA; la prueba por HTTP privado no demuestra instalación ni service worker. Los cambios permanecen locales sin commit mientras se evalúa una prueba de origen seguro y una posible fase de diseño táctil.


## Cierre de validación automatizada

| Comprobación | Resultado |
|---|---|
| Unitarias finales | 381/381; primera ejecución 380/381 por CRLF del checkout, explicada arriba |
| E2E final Shell | 405/405, primera ejecución del build final |
| Regresiones conocidas | 5/5 |
| Focales Edge | 15/15 |
| Build | `16a92627f3d8abaf` |

La suite E2E final ejecutó las 390 pruebas originales y 15 nuevas (tres por cinco proyectos). Las ejecuciones parciales anteriores se interrumpieron para incorporar los cambios de mochila, río y mundo y no cuentan como completas. Sintaxis del instrumento y diff-check verificados. El build fue comprobado por HTTP en el servidor privado; esta comprobación no valida la PWA instalada.

Las suites regeneraron 41 capturas o mediciones anteriores: se archivaron en `test-results/p5c2-regenerated-historical` y repusieron con los bytes del blob del commit base. El fixture `tests/fixtures/river-original.svg` conserva exactamente el hash del blob, aunque Git en Windows puede mostrarlo modificado por conversión de finales de línea. Trazas y logs voluminosos quedan en `test-results/` del worktree.

Decisión: **no aceptación humana**. El usuario sigue viendo el jardín pequeño y recortado en el navegador. Este trabajo y la corrección pausada del diario están en worktrees distintos y no se commitean. El siguiente paso recomendado es preparar una revisión en un contexto seguro instalable de esta misma versión, y después abordar las restricciones de espacio y flujos P5-C.3 con evidencia física; no asumir que la PWA resuelva todo. R21 y TalkBack pendientes.

Tras la suite completa del build `16a92627f3d8abaf`, se corrigieron únicamente los finales de línea finales de los tres CSS para dejar `git diff --check` limpio; no se alteraron reglas ni valores. El build local servido final es `c39c27cb1b618b9c`, verificado por HTTP y con focal posterior **3/3**; la suite completa405/405 corresponde al build anterior funcionalmente equivalente, no fue repetida para el cambio de terminación de línea. La revisión física desfavorable fue sobre el build anterior y no se afirma mejora por este cambio.
