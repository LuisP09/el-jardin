# P5-C.2b — diagnóstico de viewport Android

3 de noviembre de 2026. Trabajo en `test-results/p5c2-worktree`, rama `codex/p5-c2-horizontal-android`, base `961c1f7`. Los cambios C.2 existentes se conservan sin commit; el trabajo del diario C.1 continúa en el worktree original, separado y en pausa. Esta fase añade únicamente herramientas y documentación de QA, sin modificar producción ni mecánicas. No publicación.

## Hecho físico e hipótesis

Usuario reportó en Infinix GT 20 Pro, Android 15, Chrome y Opera: incluso tras el build C.2, el jardín horizontal se ve pequeño/recortado y hay que desplazar el contenido; un acceso directo no permitió validar la PWA instalada. **La causa física sigue sin determinarse**: todavía no hay mediciones del teléfono. No atribuir el recorte a barras, cámara, safe area, zoom o caché sin datos.

En simulación de C.2 a 640×320, el mapa pasó de 624×114 a aproximadamente 474×218 px al usar banda lateral de 150 px; en el teléfono el resultado reportado seguía siendo insuficiente. Ver [capturas](qa/p5c2/world-wide/640-world.png). Esto no reproduce las barras reales ni la escala de Chrome/Opera.

Inspección de reglas: `game.css` combina `100svh`, `dvh`, media queries landscape y banda de 150 px entre 600 px de ancho y 300–500 px de alto; `game-menus.css`, `arrival.css` y CSS de actividades combinan diálogos `fixed`, `max-height`, grid, `overflow` y `--visible-height`. `mobile-layout.js` usa `innerHeight` salvo edición con reducción superior a 100 px de `visualViewport`; el juego escala SVG con viewBox y la cámara recalcula ante cambios de tamaño. Son **hipótesis inspeccionables**, no causas confirmadas. No se cambiaron unidades ni estilos adicionales en C.2b.

## Herramienta voluntaria y uso

Servidor de desarrollo exclusivo, `python docs/qa/p5c2b/server.py --bind 192.168.1.74 --port 4553`, solo interfaz privada ya autorizada. Sirve `_site/` en modo estático y la herramienta separada; no acepta POST (501), no recibe ni registra notas o medidas, no limpia caché ni modifica workers. Sesión de herramienta 60335 (no es PID); para detenerlo, interrumpir esa sesión o comprobar PID/puerto antes de detener el proceso. Desde el teléfono: [diagnóstico local](http://192.168.1.74:4553/diagnostico). Origen y almacenamiento son diferentes de 4552 y de la PWA publicada; no usar datos personales.

1. Abrir enlace y confirmar arriba del panel el build `c39c27cb1b618b9c` y fecha. Al tocar «Medir pantalla» el panel cubre la vista; pulsar «Volver al jardín» para interactuar. El botón flotante ocupa un pequeño espacio y debe considerarse al interpretar capturas.
2. En vertical seleccionar «Jardín vertical», actualizar y copiar/seleccionar. Girar y repetir «Jardín horizontal». Cerrar panel, abrir Mochila y medir «Mochila horizontal». Abrir Mis cosas → Minijuegos y medir; abrir una actividad y medir. Girar de vuelta a vertical y repetir. Registrar Chrome u Opera y si las barras se ven.
3. «Copiar o seleccionar» intenta portapapeles con gesto; si HTTP lo bloquea, selecciona el campo para copiar manualmente. Pegar aquí solo las medidas. Registrar también qué zona se corta, qué control no alcanza, si hay scroll y barra del navegador. Capturas reales son opcionales y deben excluir datos personales.

El panel informa `innerWidth/Height`, clientWidth/Height, visualViewport, DPR, screen/orientación, media query, áreas seguras exteriores, y geometría/scroll/overflow de paneles y controles reconocidos. Marca recorte contra viewport y antepasados; un elemento fuera de una zona scrollable puede ser alcanzable desplazándose. El juego va en un iframe a pantalla completa: el marco puede afectar viewport/visualViewport y el botón de diagnóstico se superpone. Las medidas exteriores e internas se registran por separado y se deben comparar con la pantalla directa; no se presupone equivalencia exacta.

## Versión, PWA y alcance

`/diagnostico-meta` informa hash y fecha UTC del `_site/sw.js` servido con `no-store`. La herramienta comprueba además una regla CSS de la banda lateral en las hojas cargadas y si existe un service worker controlador. Es una **señal parcial** del código que ve el marco, no una certificación criptográfica de todos los recursos. No modifica o elimina service workers ni datos. HTTP por IP es usualmente contexto inseguro; no valida instalación PWA, service worker o comportamiento offline. Un contexto seguro autorizado podría permitir una prueba posterior de modo instalado; no se instalan ADB ni certificados y no se publica. No se asume que modo instalado solucione recortes.

## Validación automatizada y pendientes

Servidor HTTP responde con build `c39c27cb1b618b9c` y fecha; POST rechazado 501. `check.mjs`: 6/6 cambios de viewport simulados (390×844, 640×320, 740×360, 844×390, 915×412 y retorno 390×844), mochila, selección/copia, Minijuegos, actividad, controles y retorno de foco, además de regla CSS cargada. [Captura simulada](qa/p5c2b/evidence/640-tool.png), [mediciones simuladas](qa/p5c2b/simulated.json). El portapapeles real depende del navegador; se ofrece selección manual. `python -m py_compile`, sintaxis JS, `npm test` 381/381, `npm run build` y diff-check locales. No se repitió E2E completa: no hubo cambio de producción desde la ejecución C.2 (405/405 para el build funcional anterior, detalles en informe C.2).

**Mediciones físicas, capturas reales y conclusión de causa: pendientes de respuesta del usuario.** P5B-01 notas en pausa, P5B-02 horizontal sin aprobación, P5B-03 controles, R21, TalkBack e intermitencia histórica siguen abiertos. No realizar corrección especulativa.


## Medición física recibida y causa identificada

El usuario compartió mediciones en horizontal del build `c39c27cb1b618b9c`: viewport exterior y marco **736×280 CSS px**, visualViewport igual, escala1, DPR3, screen812×360 y safe-area declarada0. El reporte no identifica cuál navegador produjo esta medición; Chrome/Opera habían sido probados anteriormente. Diferencias entre screen y viewport no permiten atribuir exactamente todos esos píxeles a barras del navegador. Contexto HTTP inseguro; no equivale a PWA. [Resumen físico](qa/p5c2b/physical-report.json).

El mapa del teléfono medía **720×74 px** dentro de una escena722×180: la regla lateral está cargada pero exige `min-height:300px`, por lo que **no se activa a 280 px** y queda la banda inferior de104px. Este es un motivo confirmado del tamaño reducido del mapa a esta medida, no prueba única de todos los recortes. La mochila tenía 99px visibles para610px de contenido; Minijuegos 184px visibles para1260px de contenido. Son contenedores con scroll y explican la necesidad de desplazarse, no demuestran por sí solos que controles sean inaccesibles. La posible mejora PWA o cambio de barras sigue sin medición.

## Corrección focalizada posterior a evidencia

En `game.css` se extiende el umbral de la banda lateral de300 a280 px y se ajusta la posición de flechas/etiqueta solo entre280 y299 px. Se mantiene la cámara y lógica existentes: el ResizeObserver adapta el viewport visual. Sin modificar diario, persistencia ni otros flujos. En Chromium simulado, a 736×280 y DPR3, el mapa pasa de **720×74 a 570×178 CSS px**; flechas 44×44 y botón de acción permanecen separados del mapa. [Antes](qa/p5c2b/evidence/736-before.png) / [después](qa/p5c2b/evidence/736-after-fixed.png); datos en `before-736.json` y `after-fixed-736.json`. El primer intento mostró etiqueta sobre flecha por cascada CSS y se corrigió antes de ejecutar la prueba; no se oculta el hallazgo. Debajo de280 px no queda cubierta esta regla y sigue siendo limitación.

Nueva regresión: tamaño físico 736×280 y 640×320, 740×360, 844×390, 915×412 y vuelta vertical, valida límites, flechas, etiqueta, viewport sin overflow, toque que mueve al personaje y mochila. Focal inicial1/1. Nueva suite general en curso; revisión física del build `90c6012febff6956` pendiente. Las actividades y la mochila no se rediseñaron: P5B-02 permanece abierta hasta revisión física, y P5B-03 queda para fase posterior.


El usuario informó que, tras recargar la página con el servidor mostrando `90c6012febff6956`, el jardín seguía pequeño y los botones aparecían abajo. **Resultado físico aún desfavorable.** El texto de build identifica el servidor pero no garantiza qué CSS cargó la página; sigue pendiente comparar rectángulos reales y la regla activa tras recarga. La herramienta incorpora señales separadas para regla de280px cargada y media query coincidente. No borrar caché ni atribuir el fallo a caché, navegador o PWA sin evidencias.


## Medición posterior y origen limpio

El usuario volvió a medir 736×280: el servidor informaba `90c6012febff6956`, pero el mapa aún era 720×74 y los controles seguían abajo. Eso demuestra que el comportamiento observado no coincide con el ajuste simulado, pero no permite asegurar que la causa sea caché: el indicador anterior solo confirmaba una regla lateral genérica, no la regla de280px. La medición anterior no incluía la señal nueva de regla280, por lo que el estado del CSS específico sigue sin demostrar.

Se añadió comprobación separada de regla280 y coincidencia de media query y se inició [origen nuevo de diagnóstico](http://192.168.1.74:4554/diagnostico) en la misma interfaz privada autorizada. La herramienta y recursos se sirven con `Cache-Control: no-store`; es un puerto/origen nuevo, no se borra caché, worker ni datos del origen anterior y no se transfieren sus partidas. Check aislado 6/6 más mochila, actividad, copia, foco y detección de regla280 en Chrome de escritorio. La respuesta física del usuario en este origen sigue pendiente.


## Medición física posterior recibida

En el origen separado4554, el usuario reportó viewport736×280, regla280 cargada y media query coincidente; mapa **570×178**, respecto de720×74 antes. Corrobora en ese estado la activación del ajuste y el tamaño del mapa, no una aprobación de ergonomía o navegación: el reporte no incluyó rectángulos de flechas/acción y falta confirmar si ya había entrado y si podía interactuar. La etiqueta seleccionada decía «Jardín vertical», pero el dispositivo y media query informaron orientación horizontal; no altera los números. [Datos](qa/p5c2b/physical-after.json). Falta validar Chrome/Opera, movilidad, mochila y actividades de la versión corregida; no se ha probado PWA instalada.

El usuario confirmó que en el enlace nuevo las flechas aparecen al lado y el jardín se ve mejor. No afirmó explícitamente que caminó o tocó el mapa cómodamente ni aprobó las demás pantallas. P5B-02 continúa abierta hasta comprobar navegación y resto de vistas; no se considera validada la PWA instalada.


## Validación automatizada final

Suite unitaria **381/381**, E2E completa Shell **410/410** en primera ejecución del build corregido, conocidas **5/5** y focales de orientación en Edge **20/20**. La primera invocación de Edge recibió dos rutas como un solo argumento y respondió «No tests found»; no ejecutó pruebas. Se corrigió el comando, se conservó el log y se obtuvieron20/20 sin cambiar aserciones ni timeouts. Build local `90c6012febff6956`, sintaxis de herramientas y diff-check correctos. La suite regeneró41 referencias históricas: se archivaron en `test-results/p5c2b-regenerated-historical` y restauraron los bytes del blob de la rama base.

La mejora del tamaño del mapa y posición lateral fue confirmada por medición física y por el usuario («se ve mejor»), sin certificación todavía de comodidad de navegación ni de todas las pantallas. La respuesta física anterior con servidor90 y mapa74px corresponde a una página que no identificaba la regla específica; el origen nuevo4554 con `no-store` sí mostró la regla280 activa. No se demuestra si en la visita anterior influyó caché o una página ya abierta. R21, P5B-01, P5B-02 (hasta revisión completa), P5B-03, TalkBack y PWA instalada permanecen abiertos. Debajo de280px no se validó una variante de banda lateral. Sin commit, push o publicación.


## Aceptación física posterior y cierre

El usuario confirmó cinco criterios en Infinix GT 20 Pro, Android 15, navegador móvil mediante HTTP privado: caminar con flechas laterales, recorrer mochila horizontal, abrir/cerrar las tres actividades, utilizar el río en horizontal y volver a vertical. Cinco sí, sin observaciones. P5B-02 queda cerrado **en estos escenarios y dispositivo**; no implica aprobación en otros modelos, tamaños, TalkBack o PWA instalada. P5B-03 sigue abierta; notas P5-C.1 en pausa, R21 e intermitencia histórica sin resolver. Sin autorización de publicar.
