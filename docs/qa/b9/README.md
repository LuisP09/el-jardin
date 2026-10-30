# Evidencia B.9

Desde la raíz: `npm run build`, después `node docs/qa/b9/capture.mjs`. Ejecutar tras las E2E, sin otro proceso de pruebas. Requiere únicamente Node/Playwright/Chromium y Python ya disponibles; no instala herramientas.

Antes: fuentes world-map.js y world-map.css del commit B.8 9710904 interceptadas en contextos ficticios aislados. Después: build normal. Servicio temporal loopback 4230; no se reutilizan servidores ajenos ni datos reales. Capturas y comparación de ocho tamaños en evidence/, sin sobrescribir B.8.

Regresiones nuevas: `npm run test:e2e -- tests/e2e/mobile-usability.spec.mjs`. Las pruebas originales se mantienen. «Touch» significa simulación en Chromium, no Android físico.

[Informe](../../P3-B9_USABILIDAD_MOVIL.md).
