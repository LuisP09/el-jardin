# P3-B.5 — vegetación y ambientación (28-10-2026)

## Alcance y preparación

Prototipo local, sin integración, cambios de producción, dependencias, push ni despliegue. Skill `jardin-arte-svg` descubierta en el catálogo y consultada manualmente junto con sus referencias; no se ejecutó un generador externo. Se revisaron AGENTS, MEMORIA, sistema visual, P3-A, B.3/B.4 y referencias del jardín.

B.3 quedó en el commit exclusivo `5567fa7`, conservando su fallo histórico N04; B.4 en `761b430`, con su corrección y validación documentada. Rama actual `codex/p3-b5-vegetacion`. B.5 permanece sin commit. Las entradas históricas que dicen «sin commit» se conservan como estado de aquel momento.

## Auditoría del código real

| Elemento | Fuente y estructura | Posiciones, profundidad e interacción |
| --- | --- | --- |
| Árbol | `game.js`, `tree(x,y,scale)`: elipse de suelo, tronco `bark`, copa `leaf-deep`, reflejos y hojas; clase `tree-canopy` | `world-art.js/drawWorld`: 430 candidatos deterministas, 255 instancias tras exclusiones; escala .85–1.57. Sombra/copa por orden SVG; no tienen hitbox individual ni listener |
| Arbustos | No se encontró generador independiente en el mundo principal | La muestra deriva una copa del árbol; no implica introducir un objeto o colisión |
| Hierba | `world-art.js`: hasta 650 motivos candidatos, reunidos en un único path, `#bdd09a`, grosor 1.7, opacidad .14 | Coordenadas modulares; no son 650 nodos. Decoración, sin interacción |
| Planta decorativa | `game.js/renderDecorations`, entrada `pot`: dos paths | Posición persistente de decoración, distinta de la vegetación ambiental; no se modifica su contrato |
| Flores ambientales | `game.js/flower`, clase `field-flower`; tallo, hoja, 10 pétalos margarita/12 girasol | 105 candidatos, 78 instancias actuales; escalas .4/.5/.6, exclusión junto a caminos. Se conservan exactamente |
| Flores plantadas | `renderBeds`, `bloomSVG`; ocho posiciones locales por parterre | Estados, acciones e interacciones de jardinería; fuera del prototipo y sin cambios |
| Piedra decorativa | `renderDecorations`, entrada `stone`: dos elipses `#bab89b`/`#929e89` | Se copia sin cambios. No confundir con el encuentro interactivo «Una piedrita de luna» (920,650) |
| Caminos | `world-art.js`, `world-paths`, curvas entre ROAD_NODES/LINKS; trazos 74/61/51 | Sombras/bordes redondeados existentes; rutas y geometría originales intactas |
| Profundidad | Elipses regionales, sombras, copa, estanque, edificios, cercas, faroles y grano | Orden DOM/SVG existente; sin nueva ordenación por altura ni cambio de capas |
| Río local | `river-scene.js`: escena 800×400 con hierba, piedras, árboles y puente | Sistema independiente; no se modifica ni se sustituye por este estudio |

El mundo sigue siendo 3000×2000, margen 65. `world-layout.js/walkablePoint` limita el estanque y el borde de agua; las siluetas decorativas de árbol no son automáticamente obstáculos. `map-scenery`, `map-plants`, `map-stations`, `map-effects` y `player` mantienen su código y orden. Las estaciones sí tienen roles, foco, etiquetas y acciones. No se alteran IDs públicos.

## Propuestas y comparación

- Árbol: una sombra interior de copa `#32594b` con opacidad .22; reflejo existente `#a9b786` de .3 a .4. Conserva silueta, tronco, sombra, coordenadas y escala.
- Arbusto de estudio: deriva del árbol a escala .45, retira tronco/ramificación y baja la copa a su sombra. La columna original muestra el árbol compacto exacto, no un arbusto que exista actualmente en el juego.
- Planta: una nervadura suave `#b1c28b`, grosor 1, opacidad .5. Mantiene contorno y maceta.
- Hierba: curvas cuadráticas cortas sustituyen segmentos rectos, conservando un solo path global y su densidad. Piedra idéntica como control.
- Composición: `drawWorld` real con los mismos árboles, flores ambientales y caminos. Solo varían copa y trazo de hierba; arbusto/maceta son estudios aislados, no nuevas instancias en el mundo.

Se favorece volumen sutil sobre detalle fino. La hierba global conserva bajo contraste para no competir con objetos. La vista estática no demuestra comportamiento animado ni accesibilidad del juego en ejecución.

## Archivos y reproducción

En [la muestra](prototypes/vegetation/index.html): `original.mjs` congela árbol/flor/arte/defs originales; `study.mjs` genera variantes y reutiliza únicamente el renderizador puro `world-art.js`; `study.css` no importa ni modifica estilos de producción. `capture.mjs` genera evidencia y métricas con Playwright instalado y un servidor Python estándar temporal en loopback 4224.

Desde la raíz: `node docs/prototypes/vegetation/capture.mjs`. Para revisar interactivamente, servir la raíz con Python y MIME JavaScript para `.mjs`; abrir `/docs/prototypes/vegetation/`. Ejemplo PowerShell:

```powershell
python -c "from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer; SimpleHTTPRequestHandler.extensions_map['.mjs']='text/javascript'; ThreadingHTTPServer(('127.0.0.1',4224),SimpleHTTPRequestHandler).serve_forever()"
```

Escalas «Ajustar» y «1:1»: el mismo recorte SVG `100 100 800 560`; 1:1 utiliza 800×560 CSS px y desplazamiento interno. La raíz de página no desborda horizontalmente. Cada SVG recibe prefijos exclusivos para sus IDs y referencias; no cambia los IDs de producción. No hay animación, audio ni persistencia en la muestra. No se incorpora al build ni al precaché.

## Evidencia y métricas

Carpeta [evidence](prototypes/vegetation/evidence/metrics.json): tres capturas de viewport exacto, tres completas y tres completas a escala 1:1. Original y propuesta comparten tamaño, fondo y encuadre; referencias anteriores preservadas.

- [320×640, comparación completa](prototypes/vegetation/evidence/320x640-full.png).
- [390×844, comparación completa](prototypes/vegetation/evidence/390x844-full.png).
- [768×1024, comparación completa](prototypes/vegetation/evidence/768x1024-full.png).
- [Escala real a 390](prototypes/vegetation/evidence/390x844-native-full.png).

| Escena completa, incluso fuera del recorte | Original | Propuesta |
| --- | ---: | ---: |
| Nodos descendientes del SVG, incluidos defs | 4738 | 4993 |
| Árboles | 255 | 255 |
| Flores ambientales | 78 | 78 |
| Gradientes declarados | 5 | 5 |
| Filtros declarados | 1 | 1 |

Son +255 nodos (un path por árbol), aproximadamente +5.4%; no se agregan filtros o gradientes. Declaración de un filtro en defs no implica que se aplique a todos los árboles. El render de toda la escena sigue presente aunque el viewBox muestre solo un recorte.

Nodos por componente (sin defs, incluidos grupos): árbol 13→14; árbol compacto→arbusto derivado 13→12; planta 2→3; conjunto hierba/piedra 5→5. No se agregan arbustos a la composición.

| Viewport | Mediana original/propuesta (ms) | P95 original/propuesta (ms) |
| --- | ---: | ---: |
| 320×640 | 18.5 / 18.5 | 31.6 / 34.4 |
| 390×844 | 18.1 / 20.2 | 30.8 / 35.3 |
| 768×1024 | 17.2 / 18.3 | 25.9 / 38.0 |

Chromium 156.0.8078.4, medición de esta sesión; las diferencias no establecen significación estadística. La revisión visual de capturas confirma copas coherentes, arbusto reconocible y caminos legibles, con detalle de hierba deliberadamente tenue. Se genera evidencia con preferencia de movimiento reducido y diseño estático.

El benchmark intercala original/propuesta, descarta cinco rondas y mide veinte por variante mediante `innerHTML` y lectura de geometría. Es coste de creación DOM/estilos/layout en Chromium de escritorio; no mide pintura, FPS, memoria GPU ni Android. Los valores exactos y nodos por componente quedan en `metrics.json`; son orientativos, sensibles al equipo y no una garantía de mejora.

## Validación y límites

307/307 unitarias en `npm test` y otra vez en `npm run test`; 145/145 E2E aprobadas, incluidos N04 mouse/touch, diagnóstico de geometría y foco/movimiento reducido. No se repitió aquí el experimento controlado de 20 ejecuciones de B.4: se preserva su evidencia y se ejecuta la suite vigente. Build secuencial `b8b2e8c8e2f0d40e` aprobado. Sintaxis de los tres módulos del prototipo y diff check correctos. Captura sin errores JS, IDs repetidos ni desbordamiento horizontal en los tres tamaños. Código y referencias anteriores conservados byte a byte frente a HEAD. Android físico sigue pendiente. La página comparativa no ejecuta cámara, colisiones, pausa ni interacciones: su conservación se comprueba por integridad del código de producción y regresiones del juego, no por inferencia desde una imagen.

## Recomendación de integración futura

1. Revisar artísticamente árbol y planta a escala nativa; aprobar una variante explícita antes de tocar producción.
2. Medir en Android real un piloto limitado de copas, evitando aplicar 255 detalles adicionales sin presupuesto. El coste DOM aumenta; no se afirma optimización.
3. Mantener la hierba agrupada en un path; no convertir motivos en cientos de elementos animados. No añadir filtros por instancia.
4. Mantener el arbusto como propuesta hasta definir su posición puramente decorativa y comprobar rutas/legibilidad; no cambiar obstáculos.
5. Capturar antes/después en origen ficticio, verificar movimiento reducido/pausa y repetir E2E. Integración posterior requiere autorización separada.

Mayor impacto: copa (medio, complejidad baja, riesgo de acumulación medio); arbusto derivado (medio, complejidad baja, riesgo de colocación medio); planta (bajo, bajo, bajo); hierba curva (bajo, bajo, revisar coste de trazado). No se recomienda una sustitución masiva ni nueva animación ambiental en esta fase.
