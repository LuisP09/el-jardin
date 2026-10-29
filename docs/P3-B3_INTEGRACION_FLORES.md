# P3-B.3 — integración controlada de flores

28-10-2026. Base B.2 3905ae4, rama codex/p3-b3-integracion-flores. Skill jardin-arte-svg descubierta/utilizada; revisados AGENTS, memoria, referencias de arte, informes A/B.1/B.2 y comparativas del parterre real. Sin commit de esta fase, push o publicación.

## Verificación visual y alcance

Las capturas B.2 original/refinada del parterre real a 320/390/768 y la muestra 48/120 muestran una silueta redondeada, sin pérdida evidente de identificación frente al original. El original sigue siendo una opción artística válida; esto no es una prueba de contraste WCAG ni de comodidad Android. Semilla/brote son idénticos y no se requieren cambios de hitbox, suelo, coordenadas o crecimiento.

Solo gardening.js/bloomSVG cambia en producción: dieciséis pétalos de girasol/doce de margarita pasan de elipses a paths redondeados B.2; se conserva alternancia de tonos. El girasol incorpora un arco de luz #c49654. Se conservan nombre/firma pública, semilla/brote exactos, tallos, hojas, sombras, centros, clases seedling/flower-stem y mecanismo de animación. No se modifican controladores, datos, ocho lugares, riego, posición, IDs, hitboxes, audio, restauración/exportación, fases permanentes o renovación diaria.

El refinado ahora es la ruta normal del parterre, no una preferencia o flag. No se sustituyen flores ambientales de game.js, iconos o flores especiales de segunda fase. Build/worker usan el gardening.js ya existente: no hay recurso público ni lista nueva que añadir.

## Reversión y muestras históricas

Git conserva el archivo de producción original en 3905ae4. Para revertir en una tarea autorizada, aplicar únicamente el diff inverso de bloomSVG, sin restaurar todo el repositorio ni perder trabajo posterior. No se añade un sistema de temas ni selección persistente.

La muestra importaba bloomSVG vivo; tras integrar habría mostrado el refinado como «Original». Se crea docs/prototypes/flowers/original.mjs con la función histórica exacta y se actualizan únicamente sus consumidores documentales (prototype, first-proposal y refined). Las comparaciones siguen conservando las tres versiones. Ningún módulo del juego importa docs/.

Las diez pruebas piloto existentes adaptan sus rutas interceptadas: B.2 se construye desde el original congelado y el disposer restaura el generador actual de producción. Se añade conteo de nodos para evitar aplicar dos veces el arco de luz al partir accidentalmente de una flor ya refinada. Sus aserciones de datos, crecimiento y hitbox se conservan. Sus capturas se guardan en evidence-b3 en vez de sobrescribir evidence-b2.

## Pruebas nuevas de ruta normal

Una prueba Node adicional comprueba igualdad exacta de bloomSVG público con la versión refinada B.2 para ambos tipos y tres etapas. Se mantienen las 306 anteriores.

Diez E2E nuevas recorren jardinería real sin instalar piloto: siembran/riegan ambas especies, comprueban etapas, nodos refinados (29/19 contando grupo raíz), ausencia de pétalos elípticos originales, movimiento reducido, ausencia de marcas QA y persistencia al recargar. El benchmark posterior utiliza una ruta interceptada solo para leer el original histórico; esa ruta no interviene en las comprobaciones previas de integración normal.

El primer ensayo de estas pruebas tenía un error de conteo: comparaba descendientes de g contra la métrica que incluía g. Se corrige añadiendo la raíz al conteo, sin cambiar el objetivo 29/19 ni aceptar el dibujo anterior. No se cambia producción para hacer pasar ese ensayo.

## Capturas

Referencias originales P2-A y evidencias B.1/B.2 intactas. Los «antes» son capturas reales del piloto B.2 con originales restaurados; se copian conservando los bytes, no se inventa un estado anterior tras integrar. Los «después» son capturas nuevas de la ruta normal del juego construido, sin inyección visual, con ambas flores maduras y movimiento reducido. El orden de preparación del parterre puede cambiar el mensaje de riego, no la geometría comparada.

| Viewport | Antes | Después de producción |
| --- | --- | --- |
| 320×640 | [PNG](prototypes/flowers/evidence-b3/before-320x640.png) | [PNG](prototypes/flowers/evidence-b3/production-chromium-320x640-daisy.png) |
| 390×844 | [PNG](prototypes/flowers/evidence-b3/before-390x844.png) | [PNG](prototypes/flowers/evidence-b3/production-chromium-390x844-daisy.png) |
| 768×1024 | [PNG](prototypes/flowers/evidence-b3/before-768x1024.png) | [PNG](prototypes/flowers/evidence-b3/production-chromium-768x1024-daisy.png) |

Son capturas del elemento dialog, no PNG de viewport entero. Dimensiones indicadas corresponden al contexto de navegador; incluyen cuerpos desplazables según tamaño. Las muestras 48/120 y las tres etapas siguen en el prototipo histórico.

## Rendimiento representativo

Se mide dentro de gardening-bed real: ocho contenedores SVG, cuatro girasoles y cuatro margaritas maduros. Solo se reemplaza temporalmente markup visual para medir original/refinado, restaurando el DOM de la partida ficticia al terminar. No se cambia modelo ni guardado. Nodos de flores esperados 188→192, que deben contrastarse con el recuento real adjunto a garden-benchmark.

Cinco rondas de calentamiento y treinta mediciones intercaladas por variante, performance.now desde construir/insertar hasta lectura de geometría del parterre. Se informa mediana/p95 de DOM/layout, no pintura GPU, FPS, energía ni rendimiento Android. La ejecución de otras pruebas puede introducir ruido. No se atribuye mejora por cuatro nodos adicionales ni por una diferencia pequeña de tiempos.

Recuento real: ocho instancias, **188 nodos originales → 192 refinados** (grupos florales, sin el resto del escenario). [Métricas completas](prototypes/flowers/evidence-b3/metrics.json). Ejecuciones del caso margarita, mismas ocho instancias alternadas:

| Contexto | Mediana original/refinado (ms) | p95 original/refinado (ms) |
| --- | --- | --- |
| chromium-320x640 | 2.6 / 2.4 | 3.9 / 6.2 |
| chromium-390x844 | 1.8 / 1.6 | 4.0 / 3.1 |
| chromium-768x1024 | 2.3 / 1.6 | 4.2 / 3.6 |


## Investigación N04 a 320

Se conserva ui-regressions.spec.mjs sin alterar sus aserciones ni la lógica de guardado. Se repite el gesto mouse de forma controlada, un worker, mismo viewport/datos/fuentes y varias sesiones aisladas. Se registran límites antes/después, captura/trace si falla y código de salida real. Un éxito no borra el fallo vertical de 68 px observado en B.2.

Serie instrumentada aislada: 8/8 gestos confirmados con límites iguales antes/después (x164, y247.40625, ancho128, alto48). Incluye registro de pointerdown/up/click/blur y scroll. Es una sonda complementaria, no sustituye la repetición del test original.

La primera suite de esta fase volvió a registrar N04 vertical a 320: y122.40625→190.40625, delta68 px, con trace/captura conservados en test-results/n04-investigation/full-suite-*. No se considera resuelto ni se atribuye a un entorno externo sin causa demostrada. Se ejecuta además el caso original ocho veces, sin cambios, un worker. Resultado del caso original: **0 aprobadas / 8 fallidas**, sin omitidas, un worker; las ocho fallan por y122.40625→190.40625. Informe test-results/n04-repeat-report.json y traces/capturas por repetición en test-results/n04-repeat.

La sonda instrumentada utiliza texto de prueba más corto y añade observación de eventos; su posición inicial es distinta. No es una repetición idéntica y sus ocho éxitos no invalidan el fallo del caso original. El desplazamiento es reproducible en navegador sin errores de JavaScript asociados, no un simple fallo de lanzamiento de herramientas. La causa fina de la distribución/scroll todavía requiere investigación: ocultar la fila auxiliar al guardar el borrador y el anclaje de scroll son candidatos, no causa demostrada por cambiar las flores.

Al haberse reproducido, clasificar como fallo real de layout/gesto y proponer una corrección separada (reservar el espacio de la fila auxiliar o estudiar scroll anchoring del editor), con prueba exacta; no modificar guardado ni debilitar tolerancias. Sin reproducción en la serie controlada, la causa sigue sin determinar y no debe atribuirse automáticamente al entorno.

## Validación final

- npm test: **307/307 aprobadas** (306 previas + una nueva), 0 omitidas.
- npm run test:e2e final: **129 aprobadas / 1 fallida**, 0 omitidas; el único fallo es N04 mouse a 320. Los diez casos nuevos de producción y diez piloto pasan. Se mantienen sin rebajas las 120 expectativas previas.
- npm run test:e2e:known: **5/5 aprobadas**; ese grupo no sustituye el N04 más estricto a 320.
- Serie controlada del N04 original: **0/8 aprobadas**, traces de los ocho fallos conservados; sonda complementaria diferente 8/8, sin usarse para negar la reproducción exacta.
- npm run build: **8c76fcbe7df6f374**, correcto. Sintaxis JavaScript y git diff --check correctos.
- No es una validación completamente verde: publicación bloqueada por decisión de alcance y riesgo N04 pendiente. No se aplicó corrección a guardado/layout del diario.

Primera suite: 119 aprobadas y 11 fallidas, diez por el error de conteo del test nuevo más N04. Tras corregir solo el conteo del ensayo, quedan 129/130. No se reintentó N04 hasta convertirlo en verde.

## P3-B.4 recomendada

Revisar visualmente esta integración local y ejecutar Android físico (teclado, pausa, orientación, riego, escalado y densidad) antes de publicar. Investigar N04 separadamente si vuelve a reproducirse. No ampliar a vegetación, flores permanentes u otras zonas hasta aceptar el resultado. Persisten R21 y límites de concurrencia previos; esta integración no los corrige.

Resumen N04 revisable sin datos personales: [ocho repeticiones y límites](prototypes/flowers/evidence-b3/n04-summary.json). Prioridad propuesta P1 para interacción de Guardar a 320; no se ha demostrado pérdida de datos previamente confirmados. No se implementa esa corrección aquí.

Archivos de entrega: gardening.js; tests/flower-refinement.test.mjs; tests/e2e/flower-production.spec.mjs y flower-pilot.spec.mjs; original.mjs congelado, tres imports documentales ajustados e investigate-n04.mjs; evidence-b3; informe, MEMORIA, SISTEMA_VISUAL, PRUEBAS y ROADMAP. Se conservan fuentes y capturas anteriores.
