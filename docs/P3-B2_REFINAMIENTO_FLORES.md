# P3-B.2 — refinamiento y piloto reversible

28-10-2026. P3-B.1 guardada exclusivamente en 78aa250, base Git de esta rama codex/p3-b2-refinamiento-flores. Skill jardin-arte-svg descubierta y utilizada; entrada/referencias revisadas. No se instalan dependencias ni se publica. P3-B.2 queda sin commit.

## Arte y comparación

Se mantienen original (bloomSVG importado), P3-B.1 (función preservada en first-proposal.mjs) y P3-B.2 (refined.mjs). index/prototype presentan tres columnas equivalentes, fondo/escala compartidos, etapas y selector 120/48 px, con selector de etapa para comparar también semilla y brote al tamaño principal. A 320 las miniaturas de etapas tienen 31 px de alto para caber; la comparación principal sigue a 120/48. Evidencias anteriores evidence/ intactas; nuevas en evidence-b2/.

Refined parte del original, conserva byte a byte semilla/brote y sustituye solo elipses de pétalo maduro por un path redondeado por pétalo. Retiene 16/12 pétalos, colores alternos originales, tallo/hojas/sombra y centros. El girasol añade un arco tenue en el centro con #c49654 ya existente: un nodo adicional para volumen. La margarita no añade nodos, pliegues ni puntos: aumenta masa clara frente a B.1 manteniendo espacios entre pétalos. No hay gradientes, filtros o sombras nuevas. Las curvas redondeadas requieren más comandos que una elipse: número de nodos no equivale por sí solo a coste de pintura.

Inspección de captura 390: se recupera contorno redondo frente a las puntas estrelladas de B.1. La margarita se aproxima a la legibilidad tranquila del original; no se considera una sustitución definitiva aprobada. Variación tonal procede de la alternancia existente, sin azar nuevo.

## Métricas equivalentes

| SVG maduro: descendientes | Original | B.1 | B.2 |
| --- | --- | --- | --- |
| Girasol | 28 | 64 | 29 |
| Margarita | 19 | 48 | 19 |

capture.mjs mide ocho flores alternadas, inserción de markup + lectura forzada de geometría, cinco calentamientos y cuarenta muestras por variante, intercaladas. Un contenedor fuera de pantalla fuerza layout; **no mide pintura GPU, fotogramas ni el tiempo de una escena animada completa**. Medición final en Chromium escritorio sin E2E concurrentes; una medición preliminar bajo carga dio cifras mayores. Ruido, calentamiento y precisión del reloj limitan la interpretación. Resultados crudos en evidence-b2/metrics.json.

| Viewport | Mediana original / B.1 / B.2 (ms) | p95 original / B.1 / B.2 (ms) |
| --- | --- | --- |
| 320×640 | 0.8 / 1.3 / 0.8 | 1.2 / 1.4 / 1.0 |
| 390×844 | 0.7 / 1.3 / 0.8 | 1.0 / 1.8 / 1.0 |
| 768×1024 | 0.8 / 1.3 / 0.8 | 1.0 / 1.8 / 1.2 |

Se observa menor coste DOM/layout que B.1 en esta muestra; B.2 no mejora de forma demostrada frente al original. No extrapolar a Android ni afirmar optimización global. No se impone un límite arbitrario de nodos; se retiran detalles sin beneficio a 48 px.

## Piloto: exclusivamente inyección QA

No se cambia ningún archivo de producción ni build/precaché. tests/e2e/flower-pilot.spec.mjs sirve dos módulos locales por rutas interceptadas de Playwright /__qa/ en su contexto aislado. El juego real construido usa fixture ficticio world. pilot.mjs instala un botón QA, originales por defecto; solo un clic explícito activa variante. No se lee/escribe preferencia visual en la partida. Un observer sustituye únicamente g.flower-stem de los botones maduros del parterre cuando se renderizan; no modifica botones, SVG contenedor, viewBox, aria-label, coordenadas, IDs, clases de animación, eventos o etapas.

El selector visual de tipo utiliza el nombre accesible actual de Margarita en este piloto: es una dependencia frágil de QA documentada, no un contrato recomendado para producción. Si se autoriza integración definitiva, usar el tipo ya disponible en render sin inferirlo del texto.

El botón está fuera del modal; para cambiarlo manualmente cerrar el parterre. El disposer desconecta observer, restaura originales y retira el botón. Recargar también elimina piloto. No existe activación por parámetro persistido ni se importa desde el juego. El piloto no reemplaza flores ambientales, iconos o flores permanentes. La prueba invoca instalación solo después de verificar la muestra y utiliza datos ficticios. Es viable sin cambio arquitectónico.

## Repetir muestra y piloto

Desde raíz: `python -X utf8 docs/prototypes/flowers/serve.py`; abrir http://127.0.0.1:4222/docs/prototypes/flowers/. Mantiene puerto/origen de muestra. `node docs/prototypes/flowers/capture.mjs` regenera únicamente evidence-b2, nunca evidence anterior.

Piloto automatizado: `npx --no-install playwright test flower-pilot.spec.mjs`. Para ventana usar `npm run test:e2e:headed -- flower-pilot.spec.mjs --project=chromium-390x844`, que selecciona Edge existente en Windows; no instalar navegadores. El botón QA vive solo en el contexto interceptado: abrir el juego normalmente conserva originales.

## Evidencias

Cada imagen compara original, B.1 y B.2 lado a lado. PNG sin sufijo full corresponde al viewport exacto; full conserva documento completo.

| Viewport | Normal completa | Pequeña completa |
| --- | --- | --- |
| 320×640 | 0.8 / 1.3 / 0.8 | 1.2 / 1.4 / 1.0 |
| 390×844 | 0.7 / 1.3 / 0.8 | 1.0 / 1.8 / 1.0 |
| 768×1024 | 0.8 / 1.3 / 0.8 | 1.0 / 1.8 / 1.2 |

## Pruebas y límites

Validación final: npm test 306/306 (305 anteriores + una regresión), npm run test:e2e 120/120 en la repetición (110 existentes + diez casos piloto), npm run test:e2e:known 5/5, sin omitidas. Build 51aff814bef4f650, sintaxis y diff correctos. Producción, contratos, dependencias, referencias P2-A y evidencia B.1 intactos. No se cambiaron pruebas originales.

Historial de ejecución: Primera suite original: 109 aprobadas/1 fallida (N04 a 320, y=122.40625→190.40625 durante gesto), sin cambios de producción. Se repite sin benchmark/captura concurrentes; no se debilitan expectativas. Primera prueba piloto: 4 aprobadas/6 fallidas porque comparaba posición de botón vacío contra maduro: el CSS original desplaza el plantado 8 px en móvil. Se corrige el ensayo para comparar ambos dibujos maduros en la misma etapa y se conserva igualdad completa de hitbox al retirar la variante, más dimensiones durante crecimiento. No se altera producción para aceptar la prueba.

La regresión node:test comprueba etapas tempranas idénticas, clases y conteo de rotaciones, sin filtros/IDs nuevos. La prueba piloto verifica activación/desactivación sin cambios de bytes de partida, etapas por clic/agua, hitbox del mismo botón y progreso persistido, más movimiento reducido. Las pruebas existentes cubren navegación/pausa; esta variante no incorpora animación nueva y conserva flower-stem. Validación física Android y pintura/rendimiento de escenas densas siguen pendientes.

## Siguiente fase

Solicitar revisión visual de ambas flores. Antes de sustituir producción: prueba Android física, densidad real y animación/pausa en parterres; seleccionar versión preferida y comparar también en día/noche. El piloto QA es reversible y no equivale a una autorización de reemplazo global. Si se aprueba una integración posterior, hacer cambio localizado en bloomSVG, conservar originales en Git y mantener regresiones.


Evidencia de piloto en parterre real (misma etapa madura y movimiento reducido):

- [Margarita/girasol refinados a 390](prototypes/flowers/evidence-b2/pilot-chromium-390x844-daisy-refined.png).
- [Mismos lugares con originales restaurados](prototypes/flowers/evidence-b2/pilot-chromium-390x844-daisy-original.png).

El piloto reemplaza únicamente el dibujo efímero; las reglas y el guardado siguen siendo los del juego. Los primeros fallos del ensayo no se presentan como fallos del generador y el incidente previo N04 se conserva como riesgo pendiente de investigar, aunque una repetición pueda pasar. No se autoriza sustitución definitiva ni publicación por este resultado.

Archivos nuevos: refined.mjs, first-proposal.mjs, pilot.mjs, evidence-b2 y dos archivos de pruebas. Modificados solo la página/CSS/controlador/capturador del prototipo y documentación. Ningún módulo de producción se modifica.
