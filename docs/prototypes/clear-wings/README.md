# Un claro de alas · prototipo funcional P4-B.1

Desde la raíz del repositorio, sin instalar nada:

```powershell
python -X utf8 docs/prototypes/clear-wings/serve.py --port 4330
```

Abrir http://127.0.0.1:4330/docs/prototypes/clear-wings/. Servidor solo127.0.0.1, sin publicar ni exponer LAN. No registra service worker; no importa game/app/audio/pwa/restore ni lee partidas. El build público no incluye esta carpeta. El guion P4-A anterior sigue intacto en docs/prototypes/experiences.

Elegir tarjeta Girasol/Margarita → Invitar → posado. Cambiar de flor durante el vuelo redirige la única mariposa. Otra invitación repite; Solo observar, Pausar/Reanudar, Volver a empezar, botón× o Escape. Salir devuelve una entrada con foco para volver. No hay puntuación, guardado, sonido ni cuidados.

Archivos:

- clear-model.mjs: estado puro de sesión, tokens de llegada, pausa/ocultación/preferencia. Sin DOM/timers/storage.
- clear-wings.mjs: mountClearWings(root,{onExit,onState}) y controlador con dispose/close/getState. Root debe ser propio y el dueño debe dispose antes de volver a montarlo; demo cumple ese contrato. No copiar la página para integrar la lógica.
- clear-wings.css: componente y bases globales de demo (body/button), fuera de CSS público; separar/escopar antes de integrar, no copiar toda la hoja al juego.
- demo.mjs/index.html: entrada/salida de muestra, sin mundo.
- serve.py: MIME .mjs explícito en Windows, sin caché.

Arte: bloomSVG de gardening.js, etapa3 B.2 sin cambios; encounterArt('butterfly') de phase-two-art.js; hojas gardenIcon. Imports contienen reglas/generadores sin ejecutar sus controladores de juego. Fondo de composición local con paleta existente. No imágenes externas/filtros/audio.

Vuelo: una WAAPI finita de1800ms, nueve posiciones sobre curva cuadrática y easing suave, sin bucle rAF propio. Cambiar selección captura postura actual y cancela animación anterior; token invalida su llegada. Pausa/ocultación conservan currentTime. Reduced cambia al posadero sin vuelo; si estaba pausado espera reanudación. pagehide/pageshow pausan/restauran (BFCache), y dispose cancela/retira listeners/DOM. Pruebas de visibilidad son simuladas, no Android físico.

## Pruebas aisladas

Con puerto4330 libre (detener antes servidor manual):

```powershell
node --test docs/qa/p4b1/model.test.mjs
npx playwright test --config docs/qa/p4b1/playwright.config.mjs
```

8 casos puros y30 casos de navegador en seis tamaños, separados de324 unitarias/210 E2E de producción. Ningún test usa sleeps fijos. Capturas deterministas detienen solo playbackRate de la animación en contexto de test y finalizan WAAPI explícitamente; seis casos adicionales dentro de los30 observan aterrizaje nativo sin intervenir tiempo. Se conservan tiempos/aserciones normales. Storage instrumentado confirma cero llamadas; pageerror/console/crash se registran por tipos.

36 capturas en evidence: reposo, selección, posado, pausa, reducido y texto ficticio largo, a320×640/390×844/412×915/640×320/844×390/768×1024. Son viewport PNG (no fullPage): horizontal y textos largos necesitan scroll, con salida sticky; no se afirma que todo quepa a la vez. metrics.json y validation.json documentan límites. No sobrescribir referencias de fases previas.

El primer pase completo dio28/30 por foco perdido al deshabilitar Invitar. Corregido moviendo foco a la flor elegida antes de deshabilitar;6/6 focalizadas y30/30 finales. Traces iniciales y PNG previos en test-results/p4b1-prototype-first-failures y p4b1-prototype-before-focus-fix (ignorados). No se ocultan esos fallos con timeouts.

Antes de integración: adaptar cabecera/salida al contenedor real sin duplicarlas, puente con pausa/preferencia del juego, entrada optativa y pruebas físicas Android. No publicar este prototipo ni añadir docs a build/worker.

Galería local: http://127.0.0.1:4330/docs/prototypes/clear-wings/evidence/.
