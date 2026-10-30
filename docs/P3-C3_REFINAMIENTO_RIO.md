# P3-C.3 — refinamiento y simplificación del piloto B

30-10-2026, America/Mexico_City. Rama `codex/p3-c3-refinamiento-rio`. C.2 revisada y guardada exclusivamente en `24bbf1a`, con323 unitarias,195 E2E y registros de medición. C.3 permanece sin commit/push/publicación. Skills jardin-arte-svg y jardin-qa-android consultadas manualmente. Revisados AGENTS, memoria, sistema visual, referencias de paleta/animación, informes C.1/C.2, capturas móviles y métricas, generador y selector reales.

## Decisión artística y alcance

Se retiran **solo dos paths decorativos de B**: luces añadidas a las nueve piedras (un path compuesto) y sombra adicional de tablones (un path compuesto). Las piedras originales y todo el puente original siguen intactos. A320px la diferencia de esos dos trazos es muy pequeña; agua/orillas, silueta del puente y flotantes sostienen la lectura principal. No se eliminan automáticamente todos los detalles.

Se conservan el stop de profundidad #4c8580 a.45 en el gradiente existente, banda interior recortada (dos use), material de orilla #b1c298, línea clara y reflejo ancho tenue. Paleta, proporciones y movimiento de B no cambian: misma regla14s/4px y pausa/reducido de C.2. Sin nuevas animaciones, filtros, gradientes, efectos ni noche.

| Elemento | Original | B C.2 | B simplificada |
|---|---:|---:|---:|
| Nodos del generador, incluyendo svg |115|122|120|
| Nodos descendientes en actividad con fixture, barco y dos patos |154|161|159|
| Gradientes |3|3|3|
| Filtros |0|0|0|
| Detalles decorativos adicionales respecto al original |0|7|5|

El único archivo de producción modificado en C.3 es **river-scene.js**. Se eliminan las dos inserciones del generador y las dos ramas del swap que ya no se necesitan; no queda código muerto para esos detalles. La limpieza genérica de data-river-detail permanece para agua y reversión. No cambia ningún SVG del original predeterminado. La nueva prueba exige igualdad literal de B simplificada con B C.2 menos exactamente esos dos paths.

## Compatibilidad y piloto

Se mantiene el selector local reversible existente: preview=1+river-pilot=1+loopback habilita el botón, no la selección. «Río B · QA» activa ahora la simplificada; otro clic devuelve original. Reabrir/refrescar empieza original. Sin preferencias en almacenamiento ni partidas. [Guía local y galería](qa/c3/README.md).

IDs, canal/clip, coordenadas, orden de capas, puente, floaters, barcos, patos, avatar, tesoros/listeners y sus nodos vivos conservan los contratos de C.2. phase-two.js/CSS/core, riverLoop, cámara, rutas, ribera del mundo, persistencia y formatos no cambian.

B anterior se conserva únicamente como módulo congelado de referencia de desarrollo en docs/qa/c3/river-scene-c2.mjs, extraído de24bbf1a. Playwright lo sirve por intercepción de la petición river-scene.js **antes de cargar la actividad real**, solo para la condición B anterior. Generación, cambio de arte y controlador de esa referencia son los de C.2, con el mismo CSS que C.3 (intacto). No se pega una escena ficticia en el DOM ni se crea otra lógica de rutas. Su hash y los de producción quedan registrados. No se incluye esta herramienta/documentación en build/precaché.

## Pruebas y trazabilidad

Se conservan los323 contratos unitarios previos, adaptando únicamente el recuento decorativo7→5, y se añade un contrato de diferencia exacta respecto de C.2:324 pruebas. De las195 E2E solo cambia la expectativa de nodos añadidos7→5; las aserciones de geometría, nodos vivos, movimiento, toque/teclado, cruce, hallazgos, almacenamiento, reapertura, pausa, reducido y visibilidad sintética no se relajan. No se amplían timeouts/retries.

Primera ejecución unitaria:322/324, con dos fallos de igualdad SVG por codificación durante la edición (texto Río transformado incorrectamente). Se corrigió la lectura/escritura UTF-8 del archivo y los textos existentes; las pruebas detectaron el cambio accidental del original. Repetición324/324. Se conserva el log inicial en test-results/p3c3-unit-initial.txt. No era un fallo de mecánicas ni se aceptó cambiando la referencia del original.

## Método de comparación

Mismos datos ficticios, origen aislado, fuente offline, dimensiones, avatar/barco/dos patos, fase CSS10000ms. Capturas de320×640,390×844,768×1024, original/B/simplificada, pausa/reducido en ambos navegadores. Las animaciones se congelan únicamente para la captura. Catálogo histórico C.1/C.2 intacto.

Medición con riverLoop real: cinco estados, tres variantes, tres repeticiones de3s por entorno (90 ventanas). Orden rotado ABC/BCA/CAB. Espera1.8s, viewport390×844, escala1, escritorio sin touch/throttling, SW bloqueado. CSS/modelo y todos los módulos ajenos al generador iguales. Se registra el movimiento efectivo del avatar y sus mutaciones.

Shell con SwiftShader y Edge con GPU se informan por separado. Métricas CDP del renderer incluyen mundo detrás del modal, UI e instrumento; no son self-time de riverLoop. Paint/Layerize son uniones por categoría, no suma ni tiempo GPU presentado. rAF no mide FPS efectivo. Tres repeticiones cortas no certifican costes bajo carga, batería ni Android físico. La reducción de nodos no demuestra por sí sola ahorro de layout ni mejora de FPS.

## Validación funcional final

- `npm test`:324/324 tras corregir UTF-8; `npm run test`:324/324 en segunda pasada.
- `npm run test:e2e`:195/195, cero fallidas, omitidas o flaky; sin retries. Mantiene las195 anteriores, incluidos los20 escenarios de río adaptados solo en la cuenta decorativa.
- `npm run test:e2e:known`:5/5 adicionales. N04 aprobado tanto en matriz estable como conocida.
- El smoke del instrumento: tres ventanas reales de movimiento, original/B/simplificada;154/161/159 nodos, sin errores.
- Build validado:8ca09afdb2efaf2f. No cambian listas de build/worker ni se incluye la muestra en la PWA.

Los19 archivos históricos regenerados por E2E se conservaron aparte en test-results/p3c3-regenerated y se restauraron al contenido exacto de Git; C.1/C.2 y catálogo anterior no se sustituyen. Registros iniciales y finales en test-results/p3c3-*.txt y copias de reportes JSON, ignorados por Git. Las fallas históricas de otras fases no se borran ni se declaran resueltas por estas pasadas.

## Resultados de rendimiento

**90 ventanas completas /270.422s observados**,36 capturas completas+36 recortes, sin errores de navegador. Todas las ventanas de movimiento registran desplazamiento efectivo; SVG154/161/159, mismos3 gradientes, cero filtros, ningún childList durante las mediciones. SVG sin escrituras en reposo; actualizaciones de avatar vivas durante marcha. Cero long tasks. P95 de intervalos rAF por run aproximadamente16.7–16.8ms Shell y10.1ms Edge, con un intervalo extremo global66.7ms: no se omiten extremos ni se convierten estas cifras en FPS.

Windows10.0.26300, Ryzen55600X/12 hilos,15.93GiB. Shell156.0.8078.4/SwiftShader; Edge156.0.4314.50/RTX3050 D3D11. No se comparan sus cifras como entornos equivalentes. [Tabla completa de medianas y rangos](qa/c3/evidence/METRICAS.md), [agregados](qa/c3/evidence/summary.json), [ventanas crudas](qa/c3/evidence/results.json). Seis trazas representativas gzip (~13MB) en test-results/p3c3-traces, ignoradas por Git; tamaños/hashes en el manifiesto. Tres ventanas smoke separadas no se mezclan con la serie de90.

Comparación B anterior→simplificada, medianas por3s:

| Escenario | JS ms | Estilo ms | Layout ms | Paint ms | Layerize ms |
|---|---:|---:|---:|---:|---:|
| Shell reposo normal |34.414→36.970|13.533→14.829|13.225→13.319|98.847→106.574|154.218→162.044|
| Shell marcha normal |35.675→35.337|15.883→15.495|11.744→8.942|93.073→73.264|697.350→680.657|
| Shell marcha reducida |34.900→32.414|7.036→6.875|6.711→6.341|1.846→2.086|288.673→265.227|
| Edge marcha normal |87.278→76.309|30.636→27.836|17.914→16.197|143.022→157.111|951.108→1008.329|
| Edge marcha reducida |60.296→49.341|10.097→9.100|11.067→9.665|1.896→1.835|487.068→437.470|
| Edge pausa |27.890→29.256|.379→.640|1.081→2.568|12.450→27.396|25.931→46.470|

**Resultados adversos conservados:**

- Shell reposo normal aumenta en varias medianas; Paint82.664–99.398 frente a81.731–107.575 y Layerize108.657–161.004 frente a116.425–162.732, con solapamiento. No demuestra un ahorro general por retirar dos nodos.
- Edge marcha normal baja JS/estilo/layout, pero Paint+14.089ms/3s (~9.9%) y Layerize+57.221ms (~6%). Sus rangos se solapan: Paint133.349–148.488 frente a140.105–157.729; Layerize924.770–970.704 frente a905.549–1019.162.
- Edge pausa presenta costes mayores **sin solapamiento** en estilo(.273–.411→.639–.762), layout(.832–1.348→2.377–3.179), Paint(6.916–15.590→26.683–29.406) y Layerize(18.405–29.186→42.613–52.284). Es un incremento observado del renderer completo, no descartado como ruido. Aunque las animaciones del mapa estén pausadas y sus atributos no muten, el mundo/UI de fondo continúan aportando trabajo; no está identificada la contribución causal de cada elemento. Queda pendiente aislar ese coste si se pretende una afirmación de rendimiento.
- Edge marcha reducida mejora sus medianas, pero varios rangos se solapan: layout8.718–15.983→8.684–11.406. Layerize453.754–551.647→417.152–453.130 no se solapa en estas tres ventanas; sigue siendo una observación corta de escritorio, no una garantía Android.

B anterior y simplificada usan exactamente el mismo CSS y duración; original usa su animación previa8s en lugar de14s. Las diferencias original/B no se atribuyen exclusivamente a cantidad de nodos. Tampoco se comparan medianas de esta sesión con C.2 como si fueran una misma ejecución: se vuelve a medir B anterior dentro de esta serie rotada.

No hay evidencia de mejora general de FPS/cadencia. Sí hay **reducción comprobada de complejidad SVG** y conservación del resultado principal del agua. La ocultación nativa intentada no produjo document.hidden en ninguno de los dos navegadores: no observada; E2E de visibilitychange sigue siendo sintética. Android físico, batería, memoria y composición GPU final no medidos.

## Comparación visual y decisión

[Galería triple](qa/c3/index.html) · [catálogo](qa/c3/evidence/CAPTURAS.md). Revisados los seis tríos de recortes reducidos (Shell/Edge×320/390/768), más comparaciones pausadas Shell320/768 y Edge390: el cambio perceptible está en la desaparición de pequeños brillos de piedra y líneas de sombra de tablones. A320px son muy sutiles; a768 se distinguen, sin cambiar silueta ni hacer confuso el paso. Profundidad, agua, borde y reflejos permanecen. Patos/avatar/hallazgos siguen legibles; el barco conserva su capa inferior y puede quedar legítimamente tapado por el puente en la fase fijada. No se mueve un flotante para hacerlo aparecer por encima.

**Conservar la simplificada únicamente en QA para revisión artística; no promover todavía a predeterminada.** Es preferible a B anterior en complejidad (dos paths menos, sin pérdida importante de los rasgos principales), pero no está validada como optimización general de render. Antes de integración definitiva: revisión en Android físico y sesiones más largas; si el rendimiento es condición de promoción, aislar/repetir los incrementos de pausa y Paint/Layerize en Edge, conservando la comparación original. No añadir noche, ribera del mundo ni efectos para compensar diferencias sutiles.

Riesgos pendientes: instrumentación del renderer no atribuye self-time del río; variación de host y tres repeticiones cortas; selectores/sustituciones estáticas dependen del SVG original y están protegidos por contratos. La referencia C.2 duplicada es un fixture QA congelado, no otra fuente de producción. Para volver al piloto anterior, Git24bbf1a conserva generador y pruebas; evitar reset destructivo o sobrescribir cambios ajenos.

[Validación compacta](qa/c3/evidence/validation.json). Memoria, sistema visual, pruebas y roadmap actualizados; historial conservado. C.3 queda sin commit, push ni publicación.

Vista local de revisión comprobada: http://127.0.0.1:4250/comparison/ (galería triple) y http://127.0.0.1:4250/qa/river?river-pilot=1 (actividad real). Galería/imagen/fixture responden200; filtros e imágenes de tres grupos comprobados con Chromium instalado. Todas las doce tripletas tienen los mismos límites y posición de avatar entre variantes.
