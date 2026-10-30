# P3-B.9 — mapa horizontal y nombres de estaciones

29-10-2026. Rama `codex/p3-b9-usabilidad-movil`; B.8 validada y guardada exclusivamente en `9710904`. B.9 sin commit, push ni despliegue. Skills: jardin-qa-android; diagnóstico de rendimiento B8-01 fuera de esta implementación.

## Causas y clasificación

### Acceso al mapa

`world-map.css`, media query `max-height:500px`, ocultaba `#world-map-open`. El mismo botón contiene la miniatura y abre el mapa gráfico: esconderlo eliminaba ambos accesos. `world-map.js` registra ahí la apertura del diálogo; la lista de destinos de mochila es una alternativa de navegación, pero no el mismo mapa gráfico.

La razón histórica está documentada en MEMORIA: «En horizontal corto se conserva el control de cámara; el minimapa se oculta para liberar espacio». Git sitúa la regla en `75f9a3a`, publicación del mundo ampliado. No era una condición de datos o de cámara. La solución conserva el ahorro de espacio de la miniatura sin ocultar su botón.

### Etiquetas de 4.9 y 7.7 px

Son exactamente los once `<text class="station-label">` dentro de `#map-stations`, generados con `s.name` en `game.js/scenery`. Son **nombres de lugares e información de orientación asociada a un grupo SVG interactivo** (role button, tabindex y aria-label «Ir a …»), no encabezados HTML ni dibujos decorativos.

La cascada termina en `atmosphere.css`: tamaño de nueve unidades SVG. El viewBox del mundo adapta 3000×2000 a la cámara/pantalla; esas unidades se convertían aproximadamente en 4.91/7.69/11.32 CSS px en 320/390/768. Cambiar únicamente a otro número fijo SVG seguiría dependiendo del zoom y podría agrandar demasiado otros tamaños.

No se modifican señales decorativas de `world-art.js`, textos de edificios, etiquetas regionales del mapa general ni fuentes de otras pantallas.

## Correcciones

### Botón compacto con altura limitada

Se conserva la media query y sus reglas de diálogo/columnas. Solo el botón pasa a una variante de texto «Mapa», **64×44 CSS px**, ocultando únicamente su miniatura SVG a baja altura. Mapa, Sentarme y cámara comparten una fila, en vez de consumir una columna vertical. No se resta altura al área de juego ni se añade un componente nuevo.

Fila situada con `max(...,env(safe-area-inset-top/right))`, separación y límite de ancho de la ubicación. Las reglas posteriores de bienvenida siguen ocultando HUD/herramientas hasta entrar: no se usa `!important` para forzarlas por encima de la bienvenida. En vertical alto se conserva el minimapa existente.

Al cerrar el diálogo, el foco vuelve explícitamente al mismo botón con `preventScroll:true`, incluso tras apertura táctil y Escape. Apertura, selección de destinos y cierre conservan sus controladores existentes.

### Nombres legibles, sin cambiar la cámara

`world-map.js` obtiene la escala mediante `getScreenCTM` y compensa únicamente la tipografía de estaciones: `max(9 unidades originales,12/escala)`. El mínimo visible es **12 CSS px**; tamaños que ya superaban ese mínimo conservan sus nueve unidades originales. Trazo de contorno limitado a 1.25 CSS px para no engrosar excesivamente letras pequeñas. Se conservan familia, color y peso del jardín.

La línea base visual del nombre se separa del círculo de estación si hace falta. No cambia el transform de la estación, el centro/radio del círculo, la posición del destino o la cámara. El texto sigue perteneciendo al grupo interactivo y su acción no cambia.

Nombres largos se recortan con elipsis a un ancho acotado (100–150 CSS px según espacio). El nombre completo permanece en el aria-label del grupo y en las listas HTML de destinos. Se manipulan nodos de texto, sin interpolar nombres en HTML.

Si dos nombres se cruzan, se prioriza el que tiene foco, después el cercano y después proximidad al personaje; se ocultan solo las etiquetas que colisionan, no las estaciones, iconos o acciones. Así se evita dibujar once nombres grandes superpuestos cuando toda la anchura del mundo cabe en un horizontal corto. El foco tiene prioridad frente a otras etiquetas; si su nombre o el cercano invade el HUD, se busca el desplazamiento visual mínimo que lo mantenga fuera de los controles y dentro del mapa. Si no cabe se conserva la alternativa de nombre completo accesible/HTML. No se mueve el destino o su círculo. Las listas HTML y los aria-label conservan todos los nombres completos.

No hay otro bucle de animación global. ResizeObserver y cambios de anchura/altura de viewBox encolan una actualización agrupada de fuentes/medidas. La traslación de cámara usa cajas ya calculadas: solo actualiza exclusión de etiquetas frente al HUD/otras etiquetas con operaciones numéricas, sin volver a medir fuentes o rectángulos y escribiendo visibilidad solo cuando cambia. Se atienden cambios de foco/contexto, contenido del HUD, bienvenida y reconstrucción diaria de estaciones sin formatos nuevos, preferencias ni escrituras de guardado. Las capas originales se conservan: decoración personalizada puede cubrir nombres como antes; no se crea una capa de texto por encima del personaje o del arte, y se mantienen nombres completos en controles/listas HTML.

## Archivos

- `world-map.css`: variante compacta, fila responsive y tipografía limitada a station-label.
- `world-map.js`: devolución de foco y ajuste visual de nombres; mismo contrato `{update}` y mismos callbacks.
- `tests/e2e/mobile-usability.spec.mjs`: diez regresiones nuevas en los proyectos existentes.
- `docs/qa/b9/capture.mjs`: comparación con fuentes B.8 exactas por interceptación exclusiva QA, más métricas/capturas.
- Este informe, MEMORIA, PRUEBAS, SISTEMA_VISUAL y ROADMAP.

No se modifican game.js, cámara, rutas, persistencia, restauración, tamaño del mundo, vegetación, flores o estilos de actividades. Los dos módulos públicos ya forman parte de build/worker; no se añade documentación ni herramienta al precaché.

## Pruebas responsive

Cinco proyectos originales: 320×640, 390×844, 412×915, 768×1024, 1366×768. Los tres contextos móviles prueban además 640×320, 844×390 y 915×412, respectivamente, conservando touch simulado.

Casos nuevos: bienvenida con HUD oculto e inert; entrada y recuperación de herramientas; botón visible y ≥44 px; centros alcanzables y herramientas sin cruce de rectángulos; apertura táctil y teclado; cierre y foco; navegación a destino y mochila; tamaño efectivo ≥12 px; zoom; textos largos ficticios con elipsis/nombre accesible íntegro; etiquetas sin colisiones, foco prioritario y movimiento reducido.

Dos fallos del primer ensayo nuevo quedaron documentados: (1) foco no recuperado tras touch/Escape, corregido en producción; (2) expectativa errónea de que alejar siempre cambia viewBox, incluso cuando ya abarca todo el ancho de 3000. La segunda se corrige comprobando el control de zoom y respetando el límite de cámara existente; no se cambia cámara ni se debilitan pruebas anteriores. Regresión focal posterior a 320/640: 2/2 aprobada. Una primera suite completa aprobó 170/170; la revisión visual posterior detectó nombres bajo el HUD en horizontal. Se añadió exclusión de esas zonas, caché geométrica para el movimiento y aserciones de no solapamiento durante marcha, antes de repetir la suite final. El ensayo reforzado detectó además una etiqueta larga con foco escondida por el HUD a 320; se conservó la aserción de visibilidad y se añadió su recolocación mínima, en vez de relajar la prueba.

Las 310 unitarias anteriores se conservan. Los 160 casos E2E originales se ejecutan sin cambios ni eliminación; diez nuevos llevan la suite a 170. N04 permanece en la suite existente. Resultado final: **310/310 unitarias en ambas ejecuciones y 170/170 E2E**, cero fallidas, omitidas o inestables en la suite final. Las 160 anteriores permanecen intactas y diez nuevas cubren los ocho tamaños. Ensayo focal reforzado: 10/10. N04 sigue corregido: 35 casos relacionados aprobados en la suite; no se repitió el experimento de veinte iteraciones de B.4.

Build final secuencial **7832dc94403a62e4**, sintaxis JS y `git diff --check` correctos. Sin cambios de dependencias, world/game-core, game.js, almacenamiento, generadores artísticos o listas públicas de recursos. Los módulos world-map existentes ya están en build y precaché, con versión local recalculada. Los artefactos históricos regenerados por E2E se restauraron a sus bytes originales.

[Resumen verificable](qa/b9/validation.json); informe detallado local en `test-results/p3b9-full-results.json`. Los ensayos iniciales fallidos se conservaron en informes locales separados y sus causas figuran arriba: no se ocultaron mediante eliminación de aserciones ni cambios de pruebas originales.

## Evidencia antes/después y medidas

Capturas nuevas, sin reemplazar catálogo histórico. `capture.mjs` usa B.8 `9710904:world-map.js/css` solo en el contexto «before»; el «after» usa el build normal. Misma fixture/posición, viewport, fuente de respaldo y movimiento reducido, sin cambiar archivos del build para obtener el antes. Las rutas de QA no forman parte de producción.

```powershell
npm run build
node docs/qa/b9/capture.mjs
```

El servidor ficticio 127.0.0.1:4230 y los contextos pertenecen al script y se cierran al terminar. El resumen registra tamaño real del botón y del texto, recorte largo y viewBox para comparar que la cámara no cambió. No se usan partidas personales.

**37 capturas finales nuevas**, con antes/después del juego, mapa abierto y nombre largo ficticio. [Índice completo](qa/b9/CAPTURAS.md) · [Mediciones](qa/b9/evidence/comparisons.json).

| Tamaño | Fuente antes (CSS px) | Después | Botón mapa antes | Después | Capturas |
| --- | ---: | ---: | --- | --- | --- |
| 320x640 | 4.91 | 12.00 | 94×83 | 94×83 | [Antes](qa/b9/evidence/320x640-before.png) / [Después](qa/b9/evidence/320x640-after.png) |
| 390x844 | 7.69 | 12.00 | 94×83 | 94×83 | [Antes](qa/b9/evidence/390x844-before.png) / [Después](qa/b9/evidence/390x844-after.png) |
| 412x915 | 8.66 | 12.00 | 94×83 | 94×83 | [Antes](qa/b9/evidence/412x915-before.png) / [Después](qa/b9/evidence/412x915-after.png) |
| 768x1024 | 11.32 | 12.00 | 112×93 | 112×93 | [Antes](qa/b9/evidence/768x1024-before.png) / [Después](qa/b9/evidence/768x1024-after.png) |
| 1366x768 | 8.76 | 12.00 | 112×93 | 112×93 | [Antes](qa/b9/evidence/1366x768-before.png) / [Después](qa/b9/evidence/1366x768-after.png) |
| 640x320 | 1.87 | 12.00 | Oculto | 64×44 | [Antes](qa/b9/evidence/640x320-before.png) / [Después](qa/b9/evidence/640x320-after.png) |
| 844x390 | 2.81 | 12.00 | Oculto | 64×44 | [Antes](qa/b9/evidence/844x390-before.png) / [Después](qa/b9/evidence/844x390-after.png) |
| 915x412 | 3.14 | 12.00 | Oculto | 64×44 | [Antes](qa/b9/evidence/915x412-before.png) / [Después](qa/b9/evidence/915x412-after.png) |

El viewBox de cámara coincide exactamente entre antes/después en los ocho tamaños. Todas las etiquetas declaradas visibles en las capturas finales quedan fuera de las cajas del HUD; los nombres largos conservan el aria-label completo, se abrevian con elipsis y miden ≤150 CSS px (con tolerancia de redondeo en la prueba). Nombres fuera del encuadre continúan sujetos al recorte normal del escenario; no se alteró la cámara para mostrarlos. Decoración personalizada puede mantener oclusiones por las capas originales, que esta fase no reordena.

## Límites y continuación

Android físico sigue no ejecutado: no se instaló ADB ni se autorizó/conectó un teléfono nuevo. Safe areas se consideran en CSS, pero una prueba sin notch físico no certifica todos los dispositivos. El touch es simulado en Chromium Windows; IME, Atrás y suspensión física continúan pendientes de P2-D.

No se investigaron ni optimizaron rAF, long tasks, animaciones o render B8-01. La siguiente fase debe perfilar esos síntomas por separado, primero en dispositivo/navegador con presentación real, comparando reposo/marcha, día/noche y movimiento reducido. Separar coste de animación SVG, paint y lógica antes de cambiar el loop o atribuir una regresión a doce copas. Revalidar estos controles con orientación/notch y fuentes reales en Android.
