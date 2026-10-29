# P2-C — correcciones visuales y de interacción

28-10-2026. P2-B validada y guardada exclusivamente en `30935aa`. Rama `codex/p2-c-correcciones-ui`; P2-C local, **sin commit, push ni despliegue**. Skill aplicada: jardin-qa-android. Sin instalaciones ni cambios de dependencias/configuración de Playwright.

## Reproducción y causa raíz

Antes de editar producción se repitió `npm run test:e2e:known` en Chromium Headless Shell 156.0.8078.4: **1 aprobada y 4 fallidas**, ninguna omitida. Se generaron capturas de bienvenida, diario, minijuegos y jardín/pie en los cinco tamaños usando el mismo servidor/fixtures ficticios y fuentes de respaldo. Las 90 referencias editoriales de P2-A se consultaron y permanecen intactas.

### N04 — Guardar durante blur

`journal.js` conserva un borrador con debounce de 500 ms y hace flush al perder foco. El orden de un gesto de mouse puede ser pointerdown → blur del editor → persist → ocultar Reintentar → pointerup → click. La barra `phase-actions journal-toolbar` usaba flex-wrap y cada botón flex:1 1 120px. Al ocultar Reintentar, Nueva/Guardar se redistribuían: en el caso de 768 px, Guardar pasaba de x=272/ancho=224 a x=388.5/ancho=340.5. El centro original x=384 quedaba fuera de Guardar al soltar. El texto y el nodo Guardar no se sustituían durante persist; cambiaba la distribución del vecino oculto. No era un fallo del formato ni de la operación de persistencia: el gesto dejaba de completar el submit esperado.

Corrección exclusivamente CSS en `phase-two.css`: dos columnas minmax(0,1fr), Nueva y Guardar con fila/columna explícitas, Reintentar y Deshacer en segunda fila. Se mantienen ocultos cuando corresponde, conservando sus etiquetas y acciones. Al desaparecer un auxiliar no cambia la celda de Guardar. Se neutraliza solo en esa barra el transform:translateY(1px) del estado activo: la prueba estricta de límites detectó ese movimiento residual en una primera comprobación (10 aprobadas/2 fallidas). No se debilitó la prueba: el área queda fija incluso al presionar.

No se añadieron handlers pointerdown que guarden por anticipado, preventDefault sobre el foco, timers nuevos ni confirmaciones artificiales. `journal.js`, journal-core, save/normalizadores, restauración y exportación permanecen intactos. Las confirmaciones siguen dependiendo de saved/pending/failed/blocked.

### V01 — HUD sobre bienvenida

El HUD del mundo seguía dibujándose detrás del degradado translúcido de la bienvenida. Sus rectángulos competían con el título a 320 px, y cubrirlos visualmente no protegía por sí solo el foco de sus controles/SVG.

`world-map.css` aparta del layout únicamente las herramientas, etiqueta, contexto, cruceta y pista de la escena mientras existe una bienvenida visible, mediante :has. La ilustración de fondo se conserva. `game.js` centraliza únicamente la visibilidad en setWelcome: actualiza hidden y aplica inert a los hermanos dentro de la escena. Al entrar, quita inert y restaura los controles existentes. No cambia rutas, movimiento, recompensas, datos entered o escrituras. Se reutiliza en inicio, entrada normal, accesos de escribir/jugar, rincón y viaje existente.

La bienvenida sigue siendo una introducción de sección, no se presenta falsamente como modal ARIA: navegación superior y ayuda siguen disponibles. El escenario de fondo queda fuera de interacción/foco; todos los accesos de entrada y carga protegida se prueban por teclado, y el mapa abre/cierra después. No se ocultan funcionalidades de forma permanente ni se añade un foco atrapado sin salida.

### V03 — dos controles de 40 px

Los IDs exactos son **game-rest** (Necesito un momento tranquilo) y **game-help** (Cómo jugar). El CSS del pie imponía min-height:40px tanto general como móvil; el área interactiva medida también era de 40 px, sin una zona táctil mayor independiente.

Solo esas reglas de `.game-foot button` en `game.css` pasan a 44 px. No se cambian todos los botones del proyecto ni su tipografía. Se verifican tamaño, centro que recibe eventos, separación y apertura/cierre de sus diálogos. El pie crece 4 px en las cinco vistas y la escena cede ese espacio como parte de su grid; es una diferencia intencional.

### V02 — cierre y cabecera larga

La comprobación P2-B ya alcanzaba y activaba el cierre a 320 con respaldo local; no se atribuye a P2-C la solución de un bloqueo funcional que no se reprodujo allí. La captura P2-A mostraba una cruz fina y borde de bajo contraste. La cabecera ya reservaba una columna de 60 px para el botón de 44 px, y se conserva.

Cambio localizado en `game-menus.css`: borde más definido, tinta oscura existente y cruz con Arial de 28 px, independiente de la fuente serif descargable. El título permite overflow-wrap:anywhere para palabras extensas, manteniendo la columna del cierre. Se comprueba centro alcanzable, cierre por clic/teclado, título extenso, scroll y ausencia de overflow. La inspección del reflujo extremo mostró que un título largo podía ocupar todo el alto aunque el cierre respondiera. Se limita el alto de la cabecera a min(35dvh,180px), con texto desplazable: la prueba ahora exige >=80 px de cuerpo útil. Con fuentes principales se midieron 441 px de cuerpo a 320×640 y 180 px a 160×320, cierre alcanzable y sin overflow horizontal del diálogo. No se transforma toda la ventana ni se cambia su contenido funcional.

## Regresiones automatizadas

Se mantienen sin cambios los cinco casos originales @known y sus aserciones. Ahora son comprobaciones históricas que pasan, no fallos convertidos en expected-failure. También se incorporan **seis escenarios estables en cada uno de los cinco tamaños: 30 E2E nuevas**, en ui-regressions.spec.mjs:

1. Mouse: límites x/y/ancho/alto iguales antes/después de down, secuencia pointerdown/pointerup/click, confirmación, entrada persistida y recarga.
2. Touch: hasTouch y locator.tap reales de Playwright, pointerType touch, submit/confirmación/recarga. Se habilita táctil también en los contextos grandes solo para este escenario.
3. Fallo QuotaExceededError: clic no emite confirmación falsa, conserva bytes previos y permite reintento con la entrada en memoria.
4. Bienvenida/carga protegida: HUD apartado, SVG inert, entrada normal/jugar/escribir por teclado, restauración del mapa y cierre funcional después.
5. Controles de pie >=44 px: ninguno invade al otro; ambos reciben eventos y sus diálogos abren y cierran.
6. Cabecera larga: foco y Enter cierran realmente, centro accesible, sin overflow. Repetido con viewport reducido a la mitad.

Las 80 E2E anteriores mantienen sus expectativas: teclado para guardar, bloqueos, copias descargadas, jardinería, progreso, navegación, pausa/movimiento reducido y PNG deterministas de ayuda. No se eliminan ni actualizan referencias para aceptar regresiones. npm test continúa separado de Playwright y conserva las 305 node:test originales.

La reducción a la mitad del viewport comprueba reflujo bajo un espacio equivalente al disponible al ampliar contenido. **No equivale a accionar el zoom real de Chrome/Android ni activa teclado virtual**. La prueba de cierre bajo zoom del navegador controlado por el usuario y la ampliación del SO siguen pendientes en dispositivo.

## Comparación visual

[Selección antes/después](qa/p2c/README.md): seis PNG revisados de pantallas modificadas. Las veinte capturas por etapa se guardan fuera de Git en artefactos locales p2c-before/p2c-after; no sustituyen el catálogo P2-A ni los diez PNG de ayuda existentes. No se comparan píxeles del jardín animado/aleatorio como si fueran deterministas.

| Pantalla | Cambio intencional | Observación |
| --- | --- | --- |
| Bienvenida 320 | HUD, cruceta y acción dejan de competir con el texto; vuelven al entrar. | Ilustración, paleta y accesos principales conservados. |
| Diario 768 | Columnas fijas; auxiliares en segunda fila cuando aparecen. | Guardar conserva área durante blur y presión. Cruz de salida más definida. |
| Minijuegos 320 | Cruz y contorno más claros; título largo puede envolver. | Columna y área de 44 px conservadas, cuerpo desplazable. |
| Jardín/pie | Dos controles crecen 4 px y la escena se ajusta. | No hay superposición nueva medida en la matriz; no se promete auditoría exhaustiva de contraste. |

DM Sans y Playfair Display se cargaron desde las fuentes principales ya utilizadas por el juego, sin descargar instalaciones ni añadir fuentes al repositorio. El audit captura las familias realmente cargadas, no solo document.fonts.check (que puede aceptar un respaldo). La suite determinista sigue usando respaldo local explícito. Ver resultados de fuentes en la validación final.

Hubo un fallo del script auxiliar de captura por lectura de su propio archivo con codificación del sistema, que alteró el selector con «mí». Se corrigió usando UTF-8 explícito y se repitió: no era un fallo de interfaz ni se modificó el texto del juego para aceptarlo.

## Ejecución y resultados

```powershell
npm test
npm run test:e2e
npm run test:e2e:known
npm run build
node --check game.js
node --check tests/e2e/ui-regressions.spec.mjs
node --check tests/e2e/capture-ui.mjs
git diff --check
```

Captura dirigida opcional, con datos ficticios y un puerto 4211 libre:

```powershell
node tests/e2e/capture-ui.mjs test-results/ui-review
node tests/e2e/capture-ui.mjs test-results/ui-primary --online-fonts
```

La segunda invocación requiere red hacia las fuentes que ya usa el juego; no es parte de la suite offline/determinista. El servidor debe anunciar su propio inicio antes de capturar; si no puede enlazar el puerto, falla sin usar ni detener un servicio ajeno. Solo se cierran contextos/navegador y servidor propios.

- Unitarias: **305/305 aprobadas**, ninguna omitida.
- E2E estables: **110/110 aprobadas, 0 fallidas, 0 omitidas, 0 flaky; Chromium Headless Shell 156.0.8078.4**.
- Históricas @known: **5/5 aprobadas, 0 fallidas, 0 omitidas, salida 0; aserciones originales intactas**.
- Fuentes principales / título largo / reflujo: **DM Sans y Playfair Display cargadas; cierre por teclado y título largo a 320/160 px, cuerpo útil 441/180 px, sin errores de navegador en la captura dirigida**.
- Build: **51aff814bef4f650**, npm run build correcto.
- Integridad, sintaxis, diff y enlaces correctos; memoria histórica preservada. Las 90 referencias JPEG y diez snapshots previos intactos; código de persistencia/restauración/exportación, dependencias, workflows y 305 pruebas anteriores sin cambios. Puerto ocupado del auxiliar comprobado con servidor ficticio: falla sin reutilizarlo o detenerlo.

## Alcance y siguientes pasos

Producción modificada solo en game.js (visibilidad/inert de introducción), game.css, phase-two.css, game-menus.css y world-map.css. Nuevos auxiliares/regresiones, este informe, seis imágenes revisadas y actualización de memoria/sistema visual/pruebas/roadmap/guía E2E. Sin dependencias nuevas, cambios de contratos, restauración, exportación, mecánicas, ilustraciones o workflows.

P2-D propuesta: validación Android física de teclado/IME, Atrás, orientación, suspensión/retorno, click/tap del diario, zoom/ampliación reales, descargas, volumen, instalación/offline/actualización PWA y comodidad. R21 (cierre forzado sin eventos antes del debounce), concurrencia no atómica y garantías físicas de almacenamiento siguen siendo límites previos. No se corrigen ni se presentan como resueltos por estas pruebas de interfaz. La publicación requiere autorización posterior.
