# P3-B.1 — prototipo comparativo de flores

28-10-2026. Base P3-A c1e193e, rama codex/p3-b1-prototipo-flores. Local sin commit, push o despliegue. Skill jardin-arte-svg descubierta en el catálogo real de esta sesión y utilizada; se leyeron su entrada y cuatro referencias. La limitación de descubrimiento dinámico de P3-A queda superada por esa evidencia, no por una instalación nueva.

## Alcance y análisis

La muestra importa bloomSVG directamente de gardening.js, sin llamar createGardening. Es el original real, no una copia redibujada. Genera variantes solo en docs/prototypes/flowers/prototype.mjs; ningún consumidor de producción las importa. No hay localStorage, datos personales, controladores de juego o animaciones en la muestra.

Generadores relevantes: gardening.js/bloomSVG (parterres y crecimiento), game.js/flower (flores ambientales, 10 pétalos margarita/12 girasol), garden-art.js/gardenIcon (iconos de ocho pétalos), phase-two-art.js/specialArt (flores especiales con doce pétalos maduros y colores de FLOWERS). No son intercambiables por conveniencia: esta propuesta se limita al contexto de bloomSVG.

bloomSVG usa fragmentos g sin IDs internos y clase seedling en etapas 1/2, flower-stem en 3. Semilla: sombra elíptica y semilla #bd9560; brote: tallo #65965d, hojas #91b779 y nervadura #bfd19a. Flor madura: tallo curvo #6c965c, hojas #87a86a/nervaduras #b1c28b, sombra #3d352d a .15. Girasol alterna #ecc35b/#dba746, 16 elipses rx5/ry15 alrededor de 0,-51, centro r12 #71513b con luz #906b43. Margarita alterna #fff8e6/#e9e8d6, 12 elipses rx4/ry13, centro r7 #d8b14b y luz #eacb6c. No usa gradientes/filtros en este generador.

Contenedor de producción: viewBox -48 -100 96 135 en botones garden-slot, dataset.stage, etiquetas y onclick=tend(index). El SVG decorativo aria-hidden no es la hitbox; el botón sí. gardening-core.js define ocho lugares y etapas 1 semilla, 2 brote y 3 en flor; water avanza sin cambiar el significado de esas etapas. IDs gardening-bed/dialog, data-garden-tool y selectores de etapa son contratos. gardening.css y atmosphere.css gestionan entrada/balanceo y garden-still/motion-muted/reduced motion; nada se modifica ni se intenta reproducir con otro controlador en la muestra estática.

## Propuestas y comparación

Mismo viewBox, fondo #dce4cc, dimensiones de SVG y posición en cada pareja. Botones de comparación accesibles por teclado: normal de 120 px de alto y pequeña de 48 px; no confundir alto del viewport SVG con tamaño exacto de la corola. Semilla/brote se reutilizan sin cambios byte a byte desde bloomSVG. No se crean IDs públicos nuevos ni se quitan existentes.

Girasol: pétalos pasan de elipse a curvas C con pliegue fino, conservando 16 direcciones y colores amarillos originales. Centro con luz elíptica y ocho marcas discretas; tallo conserva geometría y añade luz fina. Margarita: doce pétalos curvos claros con nervio tenue, centro con luz y cuatro marcas pequeñas. Hojas y sombra conservan geometría/paleta del original. Los tonos adicionales de pliegue #b9893c y #d6d7bd son decisiones de prototipo, no valores extraídos del generador original.

Inspección visual de capturas: a escala normal el centro del girasol gana textura y los pliegues se distinguen. La punta de los pétalos propuestos se lee más aguda/estrellada que el original redondo: es un riesgo artístico para el tono tranquilo, no una mejora automáticamente aprobada. A 48 px varios detalles desaparecen y la margarita pierde algo de masa clara; no conviene integrar esta versión sin redondear puntas y comparar silueta. El original sigue siendo una referencia válida y puede resultar más legible.

| Descendientes del SVG maduro | Original | Propuesta |
| --- | --- | --- |
| Girasol | 28 | 64 |
| Margarita | 19 | 48 |

Contados en DOM real en los tres viewports; métricas en evidence/metrics.json. La propuesta añade grupos/pliegues y puntos: aproximadamente 2.29×/2.53× nodos, sin filtros, defs, gradientes o bucles de animación. Se estima más coste de construcción/pintado por flor; no se midieron FPS, consumo energético ni rendimiento Android. Antes de multiplicar flores conviene reducir grupos o eliminar detalles que no sobreviven a 48 px. Ninguna garantía de rendimiento se deduce del recuento.

Compatibilidad funcional no integrada: viewBox/clases/tallo/etapas se conservan en la muestra, pero no acredita foco/oclusión/animación en el jardín ni hitboxes en dispositivo. Esos riesgos siguen pendientes de una integración autorizada. No se cambia persistencia ni posiciones/rutas.

## Archivos y visualización local

Desde la raíz:

```powershell
python -X utf8 docs/prototypes/flowers/serve.py
```

Abrir http://127.0.0.1:4222/docs/prototypes/flowers/ y detener con Ctrl+C. Servidor solo loopback, falla si el puerto está ocupado, sirve módulos mjs con text/javascript. No acceder con un perfil de juego personal ni exponer a Internet. Abrir por file:// no permite importar módulos correctamente. No forma parte de _site, build o precaché.

index.html y prototype.css son exclusivos de la muestra. prototype.mjs contiene la propuesta y presentación; serve.py permite revisar sin dependencias. capture.mjs usa el Chromium existente y servidor propio; cierra navegador/contextos y servidor al terminar. Un primer intento con http.server genérico no entregó mjs correctamente en Windows; se corrigió solo el servidor de prototipo.

Regeneración dirigida: `node docs/prototypes/flowers/capture.mjs`.

## Evidencias nuevas

Antes y después están juntos en cada imagen, original a la izquierda y propuesta a la derecha. Se conservan intactas las 90 capturas originales P2-A y los snapshots del juego.

| Viewport | Normal | Pequeña | Vista completa normal |
| --- | --- | --- | --- |
| 320×640 | [PNG](prototypes/flowers/evidence/320x640-normal.png) | [PNG](prototypes/flowers/evidence/320x640-small.png) | [Completa](prototypes/flowers/evidence/320x640-normal-full.png) |
| 390×844 | [PNG](prototypes/flowers/evidence/390x844-normal.png) | [PNG](prototypes/flowers/evidence/390x844-small.png) | [Completa](prototypes/flowers/evidence/390x844-normal-full.png) |
| 768×1024 | [PNG](prototypes/flowers/evidence/768x1024-normal.png) | [PNG](prototypes/flowers/evidence/768x1024-small.png) | [Completa](prototypes/flowers/evidence/768x1024-normal-full.png) |

Los PNG sin sufijo full tienen dimensiones exactas de viewport y pueden mostrar solo parte del documento; las vistas full permiten ver ambas parejas completas. También hay vistas completas pequeñas. Son evidencias de navegador Windows/Chromium, no Android físico. Sin errores pageerror ni overflow horizontal en las capturas.

## Validación

npm test y npm run test: 305/305 cada ejecución, 0 fallidas/omitidas. npm run test:e2e: 110/110 aprobadas en Chromium Headless Shell; no valida Android real ni integra el prototipo. npm run build: 51aff814bef4f650 sin cambios. Sintaxis de ambos módulos de prototipo, dimensiones PNG, enlaces e integridad de producción correctos; git diff --check correcto.

## Recomendación P3-B.2

Iterar solo en la muestra: redondear extremos, simplificar pliegues/grupos y reforzar masa clara de margarita a 48 px. Elegir con el usuario la silueta preferida antes de autorizar integración. Después comprobar estados, animación/pausa, foco/hitboxes y densidad en origen aislado y Android real. No integrar automáticamente estas propuestas por pasar los tests del juego original.

Comprobación histórica adicional: npm run test:e2e:known, 5/5 aprobadas. Servidores temporales cerrados.
