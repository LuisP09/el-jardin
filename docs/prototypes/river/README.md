# Estudio local C.1 — río

Solo prototipo. No entra en build, precaché, partida ni ruta pública del juego. Usa riverSceneSVG/floatingArt/riverArt existentes y una derivación DOM/SVG, sin librerías ni renderer nuevo. Los controles de esta página no son controles del juego: no invitan patos reales, no caminan ni guardan datos.

Desde la raíz del repo, con Python/Node/Playwright ya instalados:

```powershell
python docs/prototypes/river/serve.py --port 4240
```

Abrir `http://127.0.0.1:4240/docs/prototypes/river/`. Servidor de solo lectura en loopback, con rutas de prototipo/módulos JS permitidas; no usar LAN ni un origen con datos personales. Cerrar con Ctrl+C. No instala dependencias. El puerto debe estar libre.

Para reproducir la auditoría (después de E2E, en serie):

```powershell
node docs/prototypes/river/audit.mjs --smoke
node docs/prototypes/river/audit.mjs
node docs/prototypes/river/summarize.mjs
```

El runner usa su propio servidor 4238 y lo detiene al terminar. Shell y Edge con ventana se registran por separado; no minimizar Edge mientras mide. Contextos nuevos, SW bloqueados, sin partidas ni fuentes remotas. Consulta result/summary/validation en evidence; los crudos de traza quedan comprimidos en test-results/p3c1-traces, ignorado por Git. Smoke no es una repetición final.

`node docs/prototypes/river/audit.mjs --captures-only` renueva capturas/contratos/estados manteniendo las muestras de rendimiento existentes. Se utilizó tras acortar solo los nombres de selectores a 320; captureRefresh registra motivo/fecha, sin cambiar arte, estilos o tamaño de la escena. source-metrics.json es una lectura adicional de riverSceneSVG sin fixture (114 nodos), tres iconos SVG anidados por panel y cero claves locales en un contexto nuevo.

Comparador: A añade profundidad con un stop; B añade bordes, reflejo ancho muy tenue, sombra de tablones y luces de piedras. Misma geometría funcional. Día/noche: el original se conserva idéntico porque no posee paleta nocturna; el tema de noche existe solo como propuesta. Normal usa los viajeros/reflejos actuales, con reflejo propuesto de menor amplitud y duración mayor. Pausa conserva el cuadro y reducido deja una postura estática. Se respeta también prefers-reduced-motion y segundo plano.

Los IDs de cada instancia se prefijan para evitar que defs/url de un panel resuelvan en el otro. data-river-id conserva el identificador original para assertions. **No copiar esos prefijos ni el fixture a producción.** Barco, dos patos, avatar (110,300) y tres hallazgos se agregan en posiciones extraídas del controlador real. El canal, clip, puente y orden de capas son los existentes.

Capturas a 320×640, 390×844 y 768×1024: ambas imágenes en cada PNG. Normal se comprueba activo y luego se congela a 10000 ms mediante WAAPI solo para la captura comparativa; no son snapshots del estado en vivo en ese instante. Reducido/pausa tienen verificaciones de tiempo detenido. Catálogos anteriores no se reemplazan.

Rendimiento: escena única visible a 390×844, misma anchura efectiva (364 px), normal día/noche, reducido día y pausa noche; original/A/B, tres repeticiones en orden directo/inverso/directo, 600 ms de estabilización y ventanas de 2500 ms. La otra tarjeta se oculta para no sumar su render; sus nodos pueden seguir en DOM. 72 ventanas, idéntica instrumentación por variante. Solo se cronometra el dibujo aislado: **excluye riverLoop, movimiento, audio, cámara, UI y persistencia del juego**. La reconstrucción al cambiar selectores es deliberada y no ocurre por frame; no se perfiló su coste de arranque.

MutationObserver mide escrituras DOM, no cambios de estilo computado de animaciones CSS. Performance timeTicks incluye instrumentación/protocolo; Paint/Layerize se unen por evento/hilo renderer y recortan a la envolvente CDP. Las categorías siguen sin ser aditivas. rAF no equivale a FPS presentado y Layerize no equivale a tiempo de composición GPU. Tres repeticiones cortas no certifican Android, batería ni significación estadística. La integración futura exige medición en el controlador real y teléfono físico.
