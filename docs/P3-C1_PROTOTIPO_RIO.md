# P3-C.1 — estudio artístico del río

30-10-2026, America/Mexico_City. Rama `codex/p3-c1-prototipo-rio`. B.11 revisada y guardada exclusivamente en `b7a7b48`, con sus dos módulos, pruebas, documentación y evidencias validadas. C.1 es solo prototipo/documentación/medición: **no cambia ningún archivo de producción ni integra arte en el juego**. Sin commit C.1, push o despliegue.

Leídos AGENTS/MEMORIA, sistema visual, arquitectura y B.11; consultada la skill jardin-arte-svg con paleta, ilustraciones, animaciones y componentes. Se usaron realmente sus instrucciones mediante lectura. Referencias revisadas: capturas del río B.11 (Shell/Edge), generadores actuales y cascada de phase-two.css. No se instalan dependencias.

## Dos contextos, alcance explícito

El juego tiene una ribera en el mundo y una actividad de río independiente. El prototipo corresponde a **la actividad de 800×400**, donde existen barcos/patos. La ribera del mundo se audita como contexto, sin diseñarla ni modificarla en esta fase. No se añade una arquitectura visual nueva: ambas variantes derivan de riverSceneSVG y usan floatingArt/riverArt reales.

| Contexto / propietario | Forma y material real | Papel funcional |
| --- | --- | --- |
| world-art.js / drawWorld | Ribera como trazos curvos: borde #9ab9a2 de 250 unidades, agua #4c8580 de 205, world-river-shine #b2d1ba a .25/ancho 6 | Parte del SVG del mundo 3000×2000, cámara/movimiento y límites de world-layout separados; no se altera |
| world-art.js / building('river') | Puente de la estación, madera #aa9570/#cfb992/#8f7d5a | PLACES.river=(2650,1450), grupo visual traducido a (2650,1404); destino del mundo, sin cambios |
| river-scene.js / riverSceneSVG | SVG river-map, viewBox `0 0 800 400` | Escena responsive de actividad; no utiliza la cámara del mundo |
| phase-two.js / river, riverLoop | Conecta eventos, dibujo del avatar, ruta y hallazgos | Consume IDs públicos y datos phase2; se excluye del prototipo, no se reemplaza |

## Auditoría de la actividad actual

| Elemento | Generador/valores existentes | Contrato frente a decoración |
| --- | --- | --- |
| Agua | defs river-channel: `M0 145Q190 110 350 149T800 140V270Q590 240 390 268T0 260Z`; river-water #6da39a→#356f70 | Contorno/clip visual conservado exactamente; los límites lógicos están en riverPoint/riverRoute |
| Terreno/orillas | river-ground #b1c298→#92ae85; caminos #d0c39c ancho 37; borde #cccfaa ancho 14 | Arte. No se mueven trazados, centros ni anchuras |
| Reflejos | river-reflections, stroke #bfd7bf, ancho 2.5, opacity .36; cuatro curvas en un path | CSS river-shimmer, 8 s alterno, hasta translateX(10px)/opacity .25 |
| Puente | river-bridge, cubierta x350–450/y120–285, barandillas x347/453 y postes; river-wood #c7ad7e→#a78b62 | Misma geometría y capa sobre viajeros. Sombra existente #254b4522; no se cambia la ruta para embellecerlo |
| Piedras/vegetación | Nueve elipses #c3c2a2/#a7af96, 36 trazos de hierba, cuatro árboles, flores decorativas y banco | Decoración estática; centros/tamaños y geometría de originales se conservan |
| Viajeros | floatingArt: pato #f5ebce/#dfd6ae, pico #d5a05e; barco #f5e9cd/#fff5dc/#ddcda7; estela #bfd8c1 | phase-two añade river-drifter, barco 28 s, patos 42 s infinitos; barcos hasta 5 visibles, patos hasta 5. Contadores/persistencia no se conectan en el estudio |
| Hallazgos | river-treasures, riverArt shell/reed/reflection en (170,322), (635,100), (710,320) | En producción: círculos r24, roles/teclado y go(p,id). Aquí solo representaciones visuales ficticias, sin interacción fingida |
| Avatar | river-avatar, posición inicial (110,300), escala 1.5; vestido #c0caa4 | riverLoop aplica estado/rutas y drawRiver. El prototipo conserva forma/posición, sin controlador ni guardado |

Orden exacto: canal/agua → reflejos/entorno → sombra → river-floaters (river-boats + river-ducks, recortados por river-water-clip) → river-bridge → river-treasures → river-avatar. No se usa z-index para sustituir ese orden SVG. Los nuevos detalles de agua quedan antes de viajeros/puente. Bordes, tablones y luces de piedras declaran pointer-events:none; el trazo adicional de reflejo comparte el grupo decorativo original y no registra manejadores. No se conectan interacciones nuevas en el estudio.

Mecánicas: riverPoint limita x40–760/y65–350 y aparta agua fuera del paso central x400±40 entre y125–290; riverRoute usa puntos del puente (400,110)/(400,305) al cambiar de orilla. No se cambian ni se ejecutan rutas alternativas. En producción el mapa traduce coordenadas de clic con getScreenCTM, admite flechas y botones; riverLoop se detiene al cerrar y atiende visibilidad. Ningún archivo de esas reglas se modifica.

Pausa actual: river-still/phase-still/river-background/motion-muted pausan viajeros/reflejos; prefers-reduced-motion elimina el shimmer y pausa drifters. B.11 optimizó actor/Luci del mundo, no este controlador: drawRiver todavía participa en el loop real. **DOM=0 en el prototipo aislado no equivale a DOM=0 en la actividad real.**

El generador actual del río **no tiene paleta día/noche propia**. No se presenta una imagen diurna oscurecida como una funcionalidad nocturna existente: el comparador mantiene original idéntico y lo rotula «sin paleta nocturna» cuando se selecciona noche.

## Propuestas creadas

| Variante | Diferencia intencional | Motivo / coste estructural |
| --- | --- | --- |
| A · Agua | Stop intermedio #4c8580 a .45 entre los dos tonos originales; reflejos más finos/tenues | Profundidad gradual sin otra forma de canal; +1 nodo, sin gradiente adicional |
| B · Orillas | A + banda interior sombreada y línea de orilla recortadas al canal; trazo de brillo ancho muy tenue dentro del grupo existente; sombra fina de tablones y luces de piedras | Mejor transición agua/terreno y relación del puente con el agua; +7 nodos en total |
| Noche propuesta | Agua #4c8580→#356f70→#254b45, terreno #75996c→#45694f; copas #456e50 y luces #819769; en B, orilla #819769 | Colores ya presentes en el código del jardín; mantiene legibles madera, patos y personaje sin filtros de oscurecimiento |
| Movimiento propuesto A/B | Mismo grupo river-reflections, 14 s alternos, amplitud 4px, opacity final .24; drifters y duraciones originales | Menor desplazamiento visual, sin nuevos grupos animados, partículas o loop JS |

Los colores están extraídos del proyecto; offset .45, anchos/opacidades y 14s/4px son **decisiones nuevas del prototipo**, no valores atribuidos falsamente al original. No hay ruido/turbulence, blur, filtros, texturas raster ni efectos de neón. Se reutilizan las curvas existentes del canal; no se «naturalizan» los bordes desplazando el agua.

Lectura artística: B hace perceptible la unión de orillas y la profundidad del agua incluso en móvil; el sombreado de tablones/piedras es discreto y no debe ser la razón para ampliar la intervención. A es alternativa de menor complejidad. La propuesta nocturna destaca el paso y los viajeros sin desplazar a Isis ni añadir iluminación dinámica.

## Prototipo y reproducción

[Instrucciones](prototypes/river/README.md) · [Página](prototypes/river/index.html) · [Derivación](prototypes/river/art.mjs) · [Controles](prototypes/river/study.mjs) · [Auditoría](prototypes/river/audit.mjs).

Vista local: `http://127.0.0.1:4240/docs/prototypes/river/` mientras el servidor de estudio esté activo. `serve.py` solo enlaza loopback y permite el estudio/módulos JS; no despliega ni expone LAN. Selecciona A/B, día/noche y normal/reducido/pausa. No hay localStorage, guardado, sonido, progreso ni acciones de juego: comprobación en contexto nuevo mostró **cero claves locales**.

Cada panel tiene los mismos elementos ficticios: un barco, dos patos, tres hallazgos, avatar y entorno original. IDs prefijados solo para que las dos instancias no colisionen; data-river-id conserva el ID fuente. Clip/url/href resueltos en su propio SVG. La integración futura debe conservar IDs públicos originales y **no copiar fixture, prefijos ni controles del estudio**.

Las únicas animaciones son CSS derivadas de las originales. Pausa conserva el cuadro; reducido presenta una postura estática y el sistema prevalece sobre «Normal». Se atiende visibilidad sin nuevos timers/rAF de aplicación. Cambiar selectores reconstruye la comparación deliberadamente; no ocurre por fotograma y no representa la actualización del juego.

## Capturas y contratos

[Índice completo](prototypes/river/evidence/CAPTURAS.md). **30 PNG finales**, Shell/Edge, en 320×640, 390×844 y 768×1024: A día normal, B día normal, B noche normal, B día reducido y B día pausa por tamaño/navegador. Cada imagen incluye original/propuesta con la misma escala. Referencias B.11 y catálogos anteriores intactos.

Ejemplos: [día 320](prototypes/river/evidence/shell-320-banks-day-normal.png), [día 390](prototypes/river/evidence/shell-390-banks-day-normal.png), [noche 390](prototypes/river/evidence/shell-390-banks-night-normal.png), [día 768](prototypes/river/evidence/shell-768-banks-day-normal.png), [A mínima](prototypes/river/evidence/shell-390-water-day-normal.png).

Normal se verifica activo y se congela a 10000 ms solo al capturar, para comparar fases conocidas. Las capturas congeladas no demuestran fluidez. Pausa/reducido se verifican además por playState y tiempo inmóvil a través de tres callbacks rAF. **30/30 escenas** conservan canal, puente original, piedras, avatar, viajeros, capas y referencias; controles de 44px y sin desbordamiento horizontal. Diez verificaciones de estado cubren normal/pausa/reducido/reanudación/preferencia del sistema en ambos navegadores. No se certifica tacto/IME/Atrás físico.

La revisión visual detectó nombres largos de selectores a 320: se acortaron a «A · Agua», «B · Orillas» y «Noche» en la interfaz del estudio y se regeneraron las capturas. No cambiaron el arte, los estilos, la anchura SVG ni los datos de rendimiento; captureRefresh deja constancia y conserva las 72 ventanas originales.

## Métricas SVG y rendimiento

[Datos](prototypes/river/evidence/results.json) · [Resumen con P95/rangos](prototypes/river/evidence/summary.json) · [Generador sin fixture](prototypes/river/evidence/source-metrics.json). El generador original desnudo tiene **114 descendientes SVG**. Para comparar se usa el mismo fixture: 154 originales, 155 A y 161 B (se excluye el nodo raíz del conteo). En pantalla hay dos escenas; en el benchmark una sola queda visible, con la otra oculta. Hay tres SVG anidados de iconos por escena, no tres escenas adicionales.

| Escena con fixture | Nodos | Gradientes | Filtros | clipPath | use | Paths | Grupos animados normales |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Original | 154 | 3 | 0 | 1 | 2 | 77 | 4 |
| A | 155 | 3 | 0 | 1 | 2 | 77 | 4 |
| B | 161 | 3 | 0 | 1 | 4 | 80 | 4 |

B añade ~4.55% de nodos de esa escena, A ~0.65%. No aumenta cantidad de árboles/piedras/viajeros/hallazgos. B añade solo un stop, un grupo, dos use y tres paths. Los grupos animados son reflejos + tres viajeros, también presentes en original; reducido elimina el shimmer y pausa los otros tres.

Matriz: **72 ventanas/~180.32 s**, tres repeticiones, normal día/noche, reducido día y pausa noche; original/A/B; Shell y Edge separados. Viewport390×844, escala1, una escena visible de 364×182 CSS px; espera600 ms, ventanas2500 ms. Sin throttle/fuentes remotas/SW/partidas. Browser Shell156.0.8078.4 usa SwiftShader software; Edge156.0.4314.50 usa RTX3050/D3D11. Windows10.0.26300, Ryzen5600X/12 hilos. No se igualan como si fueran un solo entorno. No se perfiló producción, arranque/reconstrucción ni todas las resoluciones del juego.

Medianas acumuladas por ventana en día normal, ms. JS incluye observadores/rAF de medición, no es coste exclusivo de la página. Paint/Layerize son unión de intervalos del mismo evento/hilo renderer y no se suman con las otras columnas. Layerize es preparación de capas, **no composición final GPU**.

| Entorno / variante | JS | Estilo | Layout | Paint | Layerize | Mediana del P95 rAF |
| --- | --- | --- | --- | --- | --- | --- |
| Shell original | 4.07 | 15.67 | 9.95 | 25.77 | 11.41 | 16.8 |
| Shell A | 4.23 | 16.26 | 9.80 | 24.33 | 11.74 | 16.8 |
| Shell B | 4.23 | 16.69 | 10.47 | 27.25 | 12.21 | 16.8 |
| Edge original | 6.43 | 26.00 | 15.74 | 46.03 | 21.67 | 10.1 |
| Edge A | 7.42 | 30.19 | 19.45 | 52.13 | 25.04 | 10.1 |
| Edge B | 7.38 | 28.89 | 18.11 | 50.71 | 24.15 | 10.1 |

Variación/P95 de Paint entre tres ventanas: Shell original 24.35–26.50 ms, A23.79–26.26, B26.35–27.37; Edge original41.98–47.01, A50.57–57.88, B43.27–54.18. P95 entre tres muestras corresponde al extremo, no a una estimación estadística robusta. B aumenta Paint mediano diurno ~1.48ms Shell y ~4.69ms Edge por ventana de2.5s; A no fue siempre más barata por tener menos nodos. No se omiten esos aumentos ni se afirma una optimización de render.

Noche normal: Paint original/A/B Shell26.19/24.18/25.78ms y Edge55.90/48.35/52.16; variación del host/fases, no prueba de que el tema nocturno sea más rápido. Reducido y pausa: estilo/layout/Paint cero en las ventanas de las tres variantes, Layerize residual mediano ~0.22–0.25ms Shell/~0.42–0.45 Edge. Hubo **cero mutaciones DOM y cero long tasks** en las 72 ventanas. CSS puede seguir cambiando apariencia sin mutar atributos: no equiparar ambas cosas.

Se conservan cuatro trazas representativas gzip (534396 bytes), ignoradas en test-results/p3c1-traces; SHA256/tamaños en resumen. Las demás se procesan en memoria y conservan agregados. Los intervalos rAF de Shell (~16.7ms) y Edge (~10ms) no son FPS presentados ni medición física del monitor. No hay medición fiable de composición/presentación GPU, batería o Android. Tres repeticiones cortas con instrumentación no certifican estabilidad bajo carga o coste de integración.

## Validación y límites

- `npm test`: **317/317**; `npm run test`: **317/317**.
- `npm run test:e2e`: **175/175**, cero fallidas/omitidas/flaky, sin cambiar límites ni aserciones. N04 y navegación anteriores aprobados.
- Auditoría nueva fuera de la suite pública: 30/30 contratos, diez comprobaciones de movimiento y 72 ventanas; cero errores. Sin nuevas dependencias ni pruebas debilitadas.
- `npm run build`: **8b339d3b1c8d4048**, idéntico a B.11. Sintaxis de herramientas y `git diff --check` correctos. Arte/estilos/controladores públicos y guardado intactos; docs no añadidos a build/precache/workflow.
- Evidencias históricas regeneradas por E2E restauradas a los bytes de Git. MEMORIA conserva las entradas anteriores. Registro compacto: [validation.json](prototypes/river/evidence/validation.json).

No hubo pruebas Android físicas. La muestra no conecta eventos, rutas ni almacenamiento; las invariantes geométricas y la suite vigente no sustituyen probar interacciones del futuro piloto real. Noche es diseño nuevo aún no conectado al día del jardín. Movimiento de cámara se estudia solo como contrato de mundo intacto: no se simula una cámara alternativa en la actividad.

## Recomendación para integración piloto (no realizada)

Preferir **B diurna en una integración limitada y reversible**, tras revisión artística: agua/orillas aportan más que los microdetalles, con siete nodos añadidos y sin filtros/bucles/gradientes nuevos. Mantener A como alternativa mínima si el presupuesto del teléfono aconseja reducir detalle. No sustituir el mundo ni copiar la página/fixture/prefijos al juego. Revisar tablones/piedras a escala real antes de dar por valioso cada trazo.

La noche debe revisarse por separado: el consumidor actual no aporta tema al generador, aunque el controlador dispone de getData. Una futura conexión al tema existente exige un cambio localizado autorizado y medición en la actividad real; no requiere nuevo formato de guardado ni un motor visual. Conservar clip/capas/IDs/rutas y validar barcos/patos bajo el puente, avatar, pausa, teclado/táctil y N04 antes de promover nada. Perfil físico Android y una comparación real con riverLoop son condiciones pendientes, no resultados ya obtenidos.

Todo permanece **local, sin commit C.1, push ni publicación**. No se ha reemplazado el río de producción.
