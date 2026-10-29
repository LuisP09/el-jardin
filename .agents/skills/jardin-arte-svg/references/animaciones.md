# Movimiento existente y coste

Fuentes desde la raíz. atmosphere.css anima tree-canopy 8 s, field-flower 6 s, luci-wing .55 s y luci-halo 5 s; alas de mariposa .7 s. Son valores observados, no duraciones obligatorias para todo arte nuevo.

Fragmento existente:

```css
.tree-canopy{transform-box:fill-box;transform-origin:50% 100%;animation:canopy-breeze 8s ease-in-out infinite alternate}
```

atmosphere.css contempla scene-paused con animation-play-state:paused, motion-muted y prefers-reduced-motion:reduce con animation:none!important. También desactiva transición de stop-color de ground/leaf-deep (1.6 s) bajo movimiento reducido. No implementar solo la media query ignorando pausa elegida por el jugador.

phase-two.css: river-drifter dura 28 s; river-duck cambia a 42 s y repite. river-still, phase-still, river-background y motion-muted pausan las capas correspondientes. Revisar estas clases con el controlador, no añadir una animación que continúe detrás de otra ventana.

illustration.js/createActor integra walkingPose/approach con motion.js; game.js dirige rAF y pausa por visibilidad. No sustituir por otro timer de marcha. garden-life.js oculta la reacción al pasar a segundo plano; conservar limpieza de temporizadores.

Para futuras animaciones autorizadas: cambios acotados en transform/opacity, origen de giro coherente y cantidad de nodos acotada. Evitar filtros animados, recrear partículas en cada frame o multiplicar bucles. Medir cambios de nodos/coste antes de afirmar mejora de rendimiento. Al reducir movimiento, conservar una imagen estática significativa y una salida operable. No iniciar sonido ni destellos para indicar progreso artístico.

Capturas animadas no son snapshots deterministas sin fijar tiempo/estado/azar; consultar tests/e2e/presentation.spec.mjs para el caso estático real de ayuda. Android físico y FPS siguen pendientes; no deducirlos de Chromium escritorio.
