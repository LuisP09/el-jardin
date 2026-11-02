# Revisión local C2

Desde la raíz: `npm run build`, después `python -u -X utf8 docs/qa/p4c2/serve.py --port 4442`.

Abrir http://127.0.0.1:4442/revision/iniciar → Mochila → Ajustes → Probar Miradas de cerca (QA). El iniciador solo crea datos ficticios cuando la clave principal no existe; no reemplaza una partida. Puerto/origen de revisión separado del sitio público. No exponer este servidor a red.

Con el servidor activo, sin otras suites/benchmarks: `node docs/qa/p4c2/review.mjs`. Genera seis capturas y measurements.json; datos ficticios, Shell desktop, escala1, fuentes fallback y sin service worker. Tres muestras de500ms en reposo y ocho cambios forzando layout: coste agregado del host/instrumentación, no FPS. CDP cuenta listeners window/document/dialog antes y después; el componente solo escucha su raíz y aborta al cerrar. La simulación hidden/reducido/pausa no equivale a Android físico.

Regresiones integradas: `npx playwright test tests/e2e/miradas.spec.mjs`. Edge: `$env:JARDIN_E2E_CHANNEL='msedge'` y mismo comando, proyectos390/768; retirar variable al terminar. Prototipo independiente original: `npx playwright test --config docs/prototypes/miradas/playwright.config.mjs`.

Revisión humana integrada pendiente: selección/lectura/contexto/salida cómodos; tablet y horizontal. Física pendiente: touch real, safe areas/notch, escala de texto Android, Atrás, suspensión y TalkBack. No marcar aprobaciones sin respuestas explícitas.
