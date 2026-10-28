# QA de interfaz

Este directorio contiene herramientas y evidencia de desarrollo; no se publica ni se añade al service worker. No instala dependencias.

Desde la raíz, en PowerShell:

```powershell
npm test
npm run build
python -X utf8 docs/qa/serve-baseline.py --port 4203
```

Usar un puerto libre y exclusivo para datos ficticios. El servidor se limita a 127.0.0.1 y falla si el puerto está ocupado. Las rutas /qa/initial, /qa/world, /qa/river, /qa/blocked, /qa/reduced y /qa/home escriben tres claves de prueba en ese origen y redirigen a ?preview=1. No abrir esas rutas sobre un origen con partidas personales. No usar este servidor para Pages o para jugar con datos reales. Ctrl+C lo detiene.

[Recorridos declarativos](recorridos.json), [catálogo de capturas](visual-baseline/README.md), [auditoría P2-A](../P2-A_AUDITORIA_VISUAL.md).

El navegador conectado permite repetir los recorridos con roles/etiquetas/IDs observados. No se ha instalado Playwright CLI, @playwright/test ni un runner de capturas. La configuración futura de P2-B requiere aprobación de dependencias; el navegador conectado no equivale a esa integración.

El servidor requiere solo la biblioteca estándar de Python. Una emulación de viewport no activa hasTouch, no abre teclado virtual Android y no acredita instalación PWA, audio físico o cierres reales.


## Actualización P2-B (28-10-2026)

Las afirmaciones anteriores sobre ausencia de runner describen P2-A. P2-B instala, con autorización, @playwright/test 1.64.1 de desarrollo. `npm run test:e2e` construye el juego e inicia automáticamente este mismo servidor en 4210 con una cola ampliada para concurrencia; no reutiliza procesos ajenos. Solo datos ficticios y contextos efímeros.

[Instrucciones y canales en Windows](../../tests/e2e/README.md), [informe P2-B](../P2-B_PRUEBAS_E2E.md). La suite estable usa Chromium Headless Shell; el helper headed elige Edge existente en Windows. Android real sigue pendiente. No usar estas rutas de siembra sobre perfiles o partidas personales.
