# P3-B.11 — piloto de escrituras SVG

30-10-2026, America/Mexico_City. B.10 revisada: solo documentación/instrumentos/evidencias, guardada en commit local `a0845c5`. Rama `codex/p3-b11-optimizacion-svg`. Sin push/publicación; B.11 sin commit hasta revisión. Skill jardin-qa-android utilizada por lectura. Referencias: AGENTS, MEMORIA, arquitectura, [perfil B.10](P3-B10_PERFIL_RENDIMIENTO.md) y sus instrumentos/trazas. La inestabilidad histórica 165/170 +5/5 de B.10 se conserva.

## Escrituras identificadas y límites

Cada atributo se intentaba escribir una vez por llamada de render/loop (frecuencia rAF variable, no un Hz garantizado). En reposo reducido estabilizado B.10 midió 84 y 90 llamadas idénticas por atributo en 1.5 s, según navegador. La siguiente tabla da valores exactos en ese estado; no se redondean durante animación.

| Archivo / función | Nodo / atributo | Anterior → nuevo en reposo reducido | Dependencias y riesgo si se omitiera un cambio real |
| --- | --- | --- | --- |
| illustration.js / createActor.render | actor-upper / transform | `translate(0 0) rotate(0)` → idéntico | Bob/sway, gait, tiempo y muted; perder cambios congelaría respiración/caminata |
| misma | actor-leg-left / transform | `rotate(0 -6 9)` → idéntico | Pose/stride y gait; perder cambios congelaría pierna |
| misma | actor-leg-right / transform | `rotate(0 6 9)` → idéntico | Pose/stride y gait; mismo riesgo |
| misma | actor-arm-left / transform | `rotate(0 -9 -8)` → idéntico | Pose/stride/gait; perder cambios congelaría brazo |
| misma | actor-arm-right / transform | `rotate(0 9 -8)` → idéntico | Pose/stride/gait; mismo riesgo |
| misma | actor-shadow / rx | `18` → `18` | Radio 18 + bob×0.6; debe seguir respiración/paso |
| game.js / loop | luci / transform | `translate(luciPosition.x luciPosition.y)` → mismo string al converger | dampPoint/guía/tiempo/modal/personaje; perder un cambio real impediría acompañar a Isis |

Luci no tiene una constante universal: sus coordenadas dependen de personaje, guía y encuentros. Se preserva la interpolación exacta de doubles y cualquier diferencia subpíxel. El transform del personaje/cámara, viewBox, orientación, caminos, coordenadas y capas no se optimizan. No se alteran temporizadores, pausa, dt, eventos ni animaciones CSS. Ninguna escritura idéntica participa aquí como señal de una mecánica; sí son observables por MutationObserver, precisamente el trabajo que se pretende evitar.

## Elección de estrategia

| Estrategia | Ventaja | Riesgo / decisión |
| --- | --- | --- |
| Incondicional (baseline) | Simple, repara cambios externos cada render | Siete escrituras aunque los strings sean idénticos |
| getAttribute + comparación exacta | Lee estado real; repara cambios externos al siguiente render; no invalida geometría por sí misma | Añade una lectura por intento. Elegida para solo siete atributos; beneficio se mide |
| Caché del último string | Evita lecturas DOM | Puede ignorar una edición externa mientras el valor deseado no cambia. Requeriría invalidación adicional; descartada |

`setPoseAttribute` es una función sin estado en illustration.js, importada por game.js (módulo ya público/precacheado). No hay Map global, preferencia QA o caché. Cambia seis llamadas del actor y una de Luci; no se usa para otros atributos. Al diferir el valor DOM se ejecuta el setAttribute original; si falta o cambia externamente, se repone. Todos los valores utilizados son strings como antes. Los generadores, markup, colores, fórmulas y amplitudes permanecen idénticos.

Criterio establecido antes de medir: conservar solo si hay igualdad visual/funcional y un ahorro de render observable en reposo reducido estabilizado, además de reducir el contador de escrituras. Comparar medianas y rangos de Paint/Layerize en ambos navegadores, y registrar también resultados normales/nocturnos sin ocultar empeoramientos. Tres pares no dan significación estadística ni certifican FPS/Android. Si no existe ahorro relevante o aparece una regresión atribuible, retirar las guardas del piloto; conservar evidencia y pruebas del experimento.

## Pruebas y evidencia

Siete pruebas nuevas en tests/svg-pose.test.mjs: ausencia de escritura igual, cambios y retirada externa; subpíxel/Luci; reposo reducido; reparación de seis atributos; respiración activa; fórmulas/orientación en cuatro direcciones; caminar/pausar/reanudar/detener. 310 anteriores +7 =317, aprobadas en `npm test` y `npm run test`.

Nuevo escenario E2E en tests/e2e/svg-pose.spec.mjs por cinco tamaños: observa seis cuadros reales durante pausa sin reescrituras, modifica brazo/Luci externamente y exige reparación, verifica desplazamiento/orientación y reanudación. No depende de un intervalo absoluto de velocidad ni amplía límites del runner. Escenarios anteriores permanecen intactos. La comparación visual adicional exige igualdad exacta del SVG de 240 estados por navegador.

[Instrumento comparativo y condiciones](qa/b11/README.md). La comparación usa la misma versión del resto del jardín y alterna orden de pares. Los resultados B.10 no se reutilizan como un «antes» equivalente, porque cambian fecha/carga/instrumentación; se mide de nuevo el código B.10 en esta fase. No atribuir una reducción de escrituras a FPS sin evidencia de presentación.

## Resultado funcional y visual

- `npm test` y `npm run test`: **317/317** cada vez, cero fallidas/omitidas; 310 anteriores intactas.
- `npm run test:e2e`: **175/175** iniciales (170 anteriores +5 nuevas), cero fallidas/omitidas/flaky y sin retries.
- Repetición solicitada de los escenarios fallidos de B.10 en 320 y 768, un worker: **10/10**. Incluye los cinco casos originales y sus equivalentes en el otro tamaño. Sin relajar aserciones, ampliar límites o cambiar configuración.
- Refuerzo de Luci en el escenario nuevo, exigiendo que su transform cambie durante la marcha: **5/5** adicionales. La producción no cambió entre esas ejecuciones. Todos los originales y casos N04 aprobados; no se declara resuelta la inestabilidad histórica por una pasada limpia.
- Modelo visual real DOM: **240/240 estados SVG idénticos por navegador**, 480 en total, frente a createActor de B.10. Comparación exacta de markup/atributos, no solo parecido visual. Se mantienen respiración, cuatro orientaciones, movimiento, reducido y transición de gait. No es un pixel-diff determinista del jardín completo animado.
- Matriz: 72/72 ventanas con desplazamiento esperado, página visible/en foco y 255 árboles/12 copas; cero errores de navegador.
- Río en Shell y Edge: abre, suelta barco, conserva patos, sale, alterna día/noche y conserva doce copas. Jardinería/flores, controles, cámara, pausa, reducido, mochila y N04 cubiertos también por las E2E existentes. Ningún archivo de mecánica o persistencia modificado.

Ejemplo **ficticio** de Luci al estabilizarse en (850,340): anterior y deseado `translate(876.9999999999995 323.9999999999998)`. Se conserva el string completo; no se sustituyó por 877/324 ni se aplica tolerancia. Los valores antes/después de los siete atributos quedan en cada ventana del JSON.

Capturas: [Shell 320](qa/b11/evidence/shell-320-pose-comparison.png), [390](qa/b11/evidence/shell-390-pose-comparison.png), [768](qa/b11/evidence/shell-768-pose-comparison.png); [Edge 320](qa/b11/evidence/edge-320-pose-comparison.png), [390](qa/b11/evidence/edge-390-pose-comparison.png), [768](qa/b11/evidence/edge-768-pose-comparison.png). Primer bloque original y segundo piloto; SVG de cada pareja idéntico. Evidencia real adicional: [río Shell](qa/b11/evidence/shell-river.png), [río Edge](qa/b11/evidence/edge-river.png), [día Shell](qa/b11/evidence/shell-garden-day.png), [noche Shell](qa/b11/evidence/shell-garden-night.png), [día Edge](qa/b11/evidence/edge-garden-day.png), [noche Edge](qa/b11/evidence/edge-garden-night.png). Referencias históricas intactas.

## Rendimiento medido antes/después

[Datos por ventana](qa/b11/evidence/results.json) · [Resumen, P95 y rangos](qa/b11/evidence/summary.json). 72 ventanas (~217.18 s observados), 3 pares por condición, orden AB/BA/AB. 768×1024, escala 1, zona (850,340), normal día/noche y reducido día, reposo/marcha. Espera 1.8 s normal o 10 s reducido; tres segundos por ventana. Mismos módulos restantes/build/fixture; respuestas de los dos módulos interceptadas de forma equivalente en ambas variantes. Ocho trazas representativas gzip (4,555,269 bytes) solo en test-results, fuera de Git. Las 72 ventanas conservan agregados de traza; no se escriben todos los crudos.

Windows 10.0.26300, Ryzen 5 5600X/12 hilos, RAM ~15.9 GiB. Shell 156.0.8078.4/SwiftShader software y Edge 156.0.4314.50/RTX 3050 D3D11; no se mezclan sus series. Sin throttle, SW bloqueado, fuentes de respaldo. `screen`/outerWidth registrados son valores del contexto Playwright, no certifican monitor físico o refresco de hardware. El smoke Edge tuvo cadencia distinta de la matriz; no se incluye en conclusiones ni se interpreta como FPS. Las aplicaciones ajenas/carga del host no están controladas.

Medianas por ventana de ~3 s, reposo reducido estabilizado. Paint/Layerize: unión de intervalos por evento del hilo renderer, recortada a envolvente CDP; **columnas no aditivas**. JS/estilo/layout: deltas Performance timeTicks, no CPU del proceso. P95 rAF: mediana de P95 de tres ventanas, no FPS presentado.

| Métrica | Shell antes → piloto | Edge antes → piloto |
| --- | --- | --- |
| Siete escrituras por segundo | 421.21 → **0** | 420.22 → **0** |
| Todas las mutaciones de atributos SVG por segundo | 421.21 → **0** | 420.22 → **0** |
| JavaScript, ms | 66.11 → 37.55 | 92.01 → 51.50 |
| Recalcular estilos, ms | 20.68 → 0 | 27.64 → 0 |
| Layout, ms | 50.29 → 0 | 85.32 → 0 |
| Paint, ms | 409.33 → **0** | 561.15 → **0** |
| Layerize, ms | 317.64 → 0.335 | 303.41 → 0.444 |
| P95 rAF, ms | 16.7 → 16.8 | 16.8 → 16.8 |
| Long tasks, tres ventanas | 0 → 0 | 0 → 0 |

Consistencia: las seis ventanas piloto de reposo reducido tienen cero mutaciones SVG, estilo, layout y Paint. Paint baseline Shell 386.15–439.37 ms y Edge 385.08–575.04; piloto 0 en todas. Layerize baseline 290.22–319.97 y 290.54–311.60 ms, frente a 0.333–0.368 y 0.429–0.475. JS baseline 65.22–66.80 y 82.46–100.94 ms, piloto 36.91–38.99 y 48.54–63.87. Rangos sin solapamiento para este ahorro. **Es menos trabajo en reposo, no un aumento demostrado de FPS o autonomía**. El loop continúa activo.

### Estados normales y marcha: resultados mixtos

Medianas por ventana, normal día/noche. Todos los datos adversos se conservan:

| Entorno / estado | Siete escrituras/s antes → piloto | JS ms antes → piloto | Paint ms antes → piloto | P95 rAF ms antes → piloto |
| --- | --- | --- | --- | --- |
| Shell día, reposo | 239.93 → 87.73 | 43.95 → 43.90 | 276.24 → 274.67 | 50.0 → 50.1 |
| Shell día, marcha | 172.74 → 153.92 | 52.82 → 54.12 | 379.06 → 357.27 | 66.6 → 66.7 |
| Shell noche, reposo | 268.26 → 100.49 | 46.15 → 45.13 | 266.18 → 273.82 | 50.0 → 50.0 |
| Shell noche, marcha | 176.42 → 166.36 | 47.19 → 55.10 | 363.92 → 359.74 | 66.7 → 66.7 |
| Edge día, reposo | 337.93 → 161.76 | 68.66 → 69.59 | 356.51 → 285.32 | 33.4 → 33.3 |
| Edge día, marcha | 207.34 → 216.08 | 67.22 → 66.40 | 437.14 → 460.79 | 33.5 → 50.0 |
| Edge noche, reposo | 358.71 → 151.89 | 61.84 → 60.60 | 359.96 → 337.85 | 33.4 → 33.4 |
| Edge noche, marcha | 223.12 → 220.57 | 58.15 → 59.99 | 443.51 → 461.97 | 33.6 → 33.6 |

Al caminar normal cambian las poses: las guardas no deben suprimirlas. La tasa por segundo puede subir por entregar más callbacks; no confundirla con escrituras por render. El P95 Edge día marcha varía 33.5–50.1 antes y 33.5–50.1 después, sin separación de rangos; su mediana empeora y no se oculta. Shell día marcha varía 50.1–66.7 antes y 66.6–83.4 después. No hay una mejora uniforme en marcha. Los long tasks de toda la matriz suman 7 antes y 7 después, con distribución diferente. No se concluye que el piloto resuelva los costes de animación/cámara de B.10.

Marcha reducida: siete escrituras/s Shell 410.34→59.55 y Edge 419.36→59.94; Paint Shell 832.07→737.46 ms y Edge 687.05→743.25. Layout Edge inicial 331.02→373.10 ms y rangos inicialmente separados: se investigó antes de aceptar el piloto.

### Repetición focalizada por el resultado adverso Edge

[Datos adicionales](qa/b11/evidence/movement-check.json): seis ventanas más, tres pares, orden BA/AB/BA. Mismo inicio/reducido/10 s de espera y 3 s quieto antes de caminar; ese reposo adicional no lleva traza y no reemplaza la matriz principal. No se modificó la producción. Layout mediano antes 366.24 ms (352.22–384.93) y piloto 362.63 (354.01–393.19). Dos pares favorecen al piloto y uno empeora. Paint mediano 712.46→646.96, pero con un pico piloto de 775.12 ms. P95 rAF mediano ~16.8 en ambos. No se reprodujo un incremento consistente atribuible a la guarda; se registra variación y queda un riesgo para sesiones más largas, no una garantía de rendimiento.

## Decisión, riesgos y reversión

**Recomendación: conservar este piloto pequeño para revisión**, por ahorro reproducible de trabajo de render en reposo reducido, igualdad SVG y ausencia de regresiones funcionales. No se propone ampliar guardas ni afirmar mejoras generales de fluidez. No se revierten ahora las siete guardas: el criterio de ahorro se cumple y la repetición no confirmó una regresión sistemática de marcha. Los resultados iniciales adversos siguen en el informe/JSON.

Riesgos pendientes: lectura getAttribute adicional cuando el valor sí cambia; variabilidad de marcha/layout/pintura; solo tres pares cortos por condición, no significación estadística; traza/observadores añaden coste; no hay presentación GPU, batería ni Android físico medidos. La caché sigue descartada por desincronización externa. Los nativos no prueban por sí solos una causa de layout. La inestabilidad B.10 permanece histórica/no resuelta por código de infraestructura.

Reversión: retirar exclusivamente helper/import y devolver las siete llamadas a setAttribute; mantener documentos, evidencias y pruebas del experimento. No resetear la rama ni restaurar archivos completos sobre trabajo ajeno. Git B.10 conserva el original. No se hizo commit de B.11 para que el diff siga revisable.

## Archivos y cierre

Producción: **game.js e illustration.js únicamente**. Pruebas nuevas: tests/svg-pose.test.mjs y tests/e2e/svg-pose.spec.mjs. QA: compare.mjs, summarize.mjs, README y evidence en docs/qa/b11. Este informe y actualizaciones de MEMORIA, PRUEBAS y ROADMAP. Sin nuevos archivos públicos: no hace falta ampliar build/precache; ambos módulos existentes ya se incluyen. No se modifica sw.js ni el workflow.

Build final **8b339d3b1c8d4048**; sintaxis de los módulos JS modificados, herramientas y tests correcta; diff sin errores. Diecinueve salidas históricas regeneradas por E2E devueltas a bytes Git, catálogo anterior intacto. No hay cambios de estilos, persistencia, arte, mundo o dependencias. [Validación compacta](qa/b11/evidence/validation.json). Android físico no ejecutado; próximo paso recomendado: revisión del piloto y comprobación real en el teléfono antes de nuevas optimizaciones ambientales. Todo local, sin commit B.11, push ni publicación.
