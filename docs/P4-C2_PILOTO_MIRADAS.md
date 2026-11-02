# P4-C.2 — Miradas de cerca, integración piloto QA

02-11-2026, America/Mexico_City. Rama `codex/p4-c2-piloto-miradas`, desde **1936362** (commit exclusivo de C.1, revisado contra su informe y validación). C.2 se conserva sin commit/push/merge/publicación. Sin dependencias nuevas ni cambios ajenos sobrescritos. Skills jardin-arte-svg, jardin-qa-android y jardin-persistencia consultadas manualmente y aplicadas en sus límites.

## Aceptación humana y alcance

La solicitud de C.2 comunica siete respuestas afirmativas de C.1: selección/ampliación comprensibles, detalles claros, referencia general útil, cuatro detalles interesantes, cambio/retorno cómodos, experiencia tranquila y deseo de incorporarla. Sin observaciones adicionales. Autoriza este piloto local; no equivale a aprobación de la integración final, Android físico, TalkBack o publicación.

Se conservan exactamente pétalos y corazón de girasol, centro de margarita y nervaduras de hoja, sus descripciones y encuadres. Sin nuevas imágenes, animaciones, puntuación, premios, desbloqueos o guardados.

## Uso local

1. `npm run build`.
2. `python -u -X utf8 docs/qa/p4c2/serve.py --port 4442`.
3. Abrir [iniciador ficticio aislado](http://127.0.0.1:4442/revision/iniciar). Solo si no existe `isis-game-v2` inicializa ese origen con datos inventados; nunca reemplaza datos existentes.
4. Mochila → Ajustes → **Probar Miradas de cerca (QA)**.
5. Elegir detalle, Acercar detalle, Volver al conjunto, Elegir detalle o Reiniciar. El cierre y Escape regresan a Ajustes con foco en la entrada QA.

URL directa tras inicializar: [jardín QA](http://127.0.0.1:4442/?preview=1&qa=world&miradas-pilot=1). Requiere hostname loopback, `preview=1` y `miradas-pilot=1`. No hay tarjeta normal en Minijuegos ni flag persistido. El servidor escucha únicamente127.0.0.1; este enlace no es acceso desde otro teléfono.

## Componentes y ciclo de vida

- `miradas-core.js`: modelo puro y catálogo extraídos sin cambiar el contenido aprobado de C.1.
- `miradas-art.js`: delega en `bloomSVG` y `gardenIcon` existentes. Sin modificaciones de sus generadores.
- `miradas.js`: único renderer y controlador compartido. Añade montaje incrustado, foco inicial del host y gate local; mantiene selección/encuadre/contexto/reset/dispose.
- `miradas.css`: estilos acotados a `.look` y al diálogo `data-place=miradas`. Cabecera/cierre del host; acciones inferiores fijas, cuerpo desplazable, safe areas. Sin cambios globales de tipografía.
- Los tres módulos `.mjs` originales del prototipo son reexports de compatibilidad; la página aislada sigue disponible, sin copiar un segundo renderer. Su CSS importa la implementación compartida y solo conserva geometría de landing/diálogo independiente.
- `phase-two.js`: montaje en el diálogo existente, `stop({temporary:true})`, dispose al salir/cambiar actividad y retorno/foco a Ajustes. Un único AbortController del componente libera sus dos listeners locales; no añade listeners globales, timers ni rAF.
- `game.js`: dos predicados de actividad temporal amplían la exclusión de guardado/blur ya aplicada a la catarina. No cambia el escritor, normalizadores, restauración, claves ni formato. Evita que blur/keyup/pagehide disparen guardado incidental durante el piloto.
- Nuevos recursos añadidos a build, worker, prueba offline en raíz y subruta, comprobación de sintaxis del workflow e index. Preparación local, sin ejecutar Actions ni despliegues. Las herramientas/docs/capturas no se publican en el build.

## Archivos de integración y protección

Además de los cuatro recursos compartidos: `phase-two.js`, dos predicados de `game.js`, enlace CSS de `index.html`, listas `scripts/build.mjs`/`sw.js`, sintaxis de `.github/workflows/pages.yml`, fixture VM y cobertura offline. Herramientas independientes C.1: tres shims, CSS de landing y allowlist de servidor. Pruebas: `tests/miradas.test.mjs`, `tests/e2e/miradas.spec.mjs`.

[source-audit.json](qa/p4c2/source-audit.json) confirma el modelo/catálogo idénticos a C.1 y adaptador artístico idéntico salvo rutas importadas. Dieciocho módulos existentes intactos, incluidos catarina, minijuegos, generadores florales, río, movimiento, notas, restauración y reglas de guardado. No se cambia `saveWithResult` ni el formato de una copia.

## Validación

| Validación | Resultado inicial |
|---|---|
| `npm test` |362/362 (361 anteriores +1 gate local)|
| `npm run test:e2e` Shell |320/320 (305 anteriores +15 piloto),20.3min|
| Muestra aislada original C.1 Shell |18/18,17.6s; mismas aserciones|
| `npm run test:e2e:known` |5/5,14.4s|
| Edge focalizado, Miradas/catarina/río,390 y768 |20/20,2.1min|
| Muestra original C.1 Edge390/844 |6/6,9.8s|
| Build local |f09c1198fb94053c, correcto|
| Sintaxis JS y diff |Correctos|

[Resumen estructurado](qa/p4c2/validation.json). Las15 nuevas integradas son tres casos en cinco proyectos (320/390/412/768/1366), con640×320 y844×390 adicionales en390. Unitaria nueva: gate local explícito; las10 originales de Miradas se mantienen. Las pruebas offline añaden los cuatro recursos en raíz y subruta, sin perder casos previos.

No se debilitaron aserciones, modificaron timeouts ni añadieron esperas fijas en tests. Sin fallos funcionales iniciales en las suites cerradas ni necesidad de repetirlos. La batería de medición sí tuvo un fallo de **instrumentación**, detallado abajo; no se presenta como una prueba de juego aprobada por repetición. Históricos C2/V01/renderer siguen documentados y no se declaran resueltos por una ejecución verde. N04, mapa horizontal, mochila, catarina normal/QA, río original/piloto, guardado/restauración: cubiertos por la suite conservada.

## Evidencias y medición acotada

Seis capturas nuevas, sin sustituir referencias históricas:

- [320×640, conjunto](qa/p4c2/evidence/320x640-general.png).
- [390×844, encuadre con contexto](qa/p4c2/evidence/390x844-close.png).
- [412×915, selector](qa/p4c2/evidence/412x915-selection.png).
- [640×320, horizontal](qa/p4c2/evidence/640x320-horizontal.png).
- [844×390, retorno al conjunto](qa/p4c2/evidence/844x390-returned.png).
- [768×1024, cierre y Ajustes](qa/p4c2/evidence/768x1024-settings.png).

[Herramienta e instrucciones](qa/p4c2/README.md), [datos medidos](qa/p4c2/measurements.json). Shell156.0.8078.4 en Windows10.0.26300, Node24.14.1, Ryzen5 5600X/12procesadores lógicos,17,102,315,520bytes RAM reportados por Node; escala1, fuentes fallback y worker bloqueado. Sin otras suites activas durante la medición; servidores loopback de revisión permanecían activos. No es Android ni un benchmark general del jardín.

| Detalle | Nodos SVG adicionales, incluidas2 raíces SVG | DOM interno adicional |
|---|---:|---:|
|Pétalos/corazón de girasol|36|56|
|Centro de margarita|26|46|
|Nervaduras de hoja|9|29|

Una definición artística y dos `use` por montaje; cero filtros y animaciones. El cambio entre los dos detalles del mismo girasol conserva el nodo artístico. Al cerrar: cero raíces de Miradas montadas y cero listeners en la raíz retenida por el probe;24 listeners de aplicación window/document/dialog antes y después. Los cuatro montajes no acumulan listeners. Bytes de almacenamiento iguales y cero `setItem/removeItem/clear` en los seis tamaños. Sin temporizadores/rAF del componente (inspección de código); el temporizador500ms es solo del instrumento.

Tres ventanas de reposo500.7/506.7/506.7ms: **0 mutaciones** cada una. Ocho cambios alternando SVG y forzando una lectura de geometría:3.8–4.8ms, mediana4.1ms, agregado síncrono de controles/render/layout, no coste por frame. CDP del host durante reposo: ScriptDuration4.223–7.659ms (mediana5.237), RecalcStyleDuration0–10.189ms (mediana0), LayoutDuration0ms en las tres, TaskDuration20.556–190.566ms (mediana39.539). Se conserva el primer valor adverso; esos totales incluyen el juego y la instrumentación, no pueden atribuirse íntegramente a Miradas. No se midieron FPS ni se afirma mejor rendimiento Android.

Texto descriptivo15px, selectores/acciones14px y objetivos≥44px en pruebas; el mínimo observado en botones internos normales es48px (54.375px a320). Safe areas simuladas con CDP y horizontales incluidos. Además, la herramienta duplicó explícitamente tamaños de botón/párrafo/leyenda/caption/título, añadió texto ficticio largo y comprobó footer accesible y sin overflow en los seis tamaños. Se requiere scroll para contenido largo y selección en horizontal; ninguna acción principal se oculta. La prueba no equivale a escala de texto del sistema Android.

### Incidencia del instrumento y resolución

Primera medición: aserción bruta24→37 listeners falló, reproducida una segunda vez sin cambios de producción. [Evidencia](qa/p4c2/instrumentation.json): los13 adicionales comparten scriptId y uno es `__playwright_global_listeners_check__`; son inyección de Playwright, no del componente. El conteo final conserva totales brutos y separa exclusivamente el script identificado por ese marcador. Aplicación24→24, raíz disposed0 y DOM0. Se mantuvo esa aserción sobre listeners de aplicación; no se suprimió una fuga del juego ni se modificó el juego para satisfacer el probe. La tercera ejecución completa del instrumento aprobó. Logs iniciales y repetidos en `test-results/p4c2-review-*.txt` (locales ignorados por Git).


## Límites y siguiente fase

Android físico, TalkBack, teclado del sistema, notch real y botón Atrás: no ejecutados. No hay dispositivo autorizado conectado comprobado. Simulación touch/safe areas/reducido no los sustituye. No se presenta este piloto como intervención terapéutica ni se infieren FPS de métricas de layout.

Mantener QA para revisar la navegación integrada. C.3 debería realizar aceptación humana del montaje en el jardín y pruebas físicas disponibles antes de proponer una entrada normal. No ampliar contenido ni reabrir auditoría general de rendimiento.

Las31 referencias PNG/JSON históricas regeneradas por tests se archivaron en `test-results/p4c2-regenerated-historical/` y restauraron byte a byte desde1936362. No se sustituyen capturas anteriores. Los archivos nuevos C.2 permanecen separados.
