# Evidencia integrada P4-B.2

Esta carpeta corresponde al piloto real de `phase-two-dialog`, no al demo B.1. Solo datos ficticios del origen QA. [Informe](../../P4-B2_PILOTO_CLARO_ALAS.md).

- `evidence/`: PNG del juego integrado (Shell).
- `evidence-edge/`: misma batería con Edge con ventana, conservada separadamente.
- `responsive-shell.json` / `responsive-edge.json`: tamaños medidos y estados por captura.
- `measure.mjs` / `performance.json`: medición integrada, tres repeticiones en Shell/Edge a 390×844; no Android ni FPS.
- `audit.mjs` / `source-audit.json`: 61 archivos protegidos comparados con B.1 y los tres assets públicos verificados.
- `collect.mjs`: extrae solo métricas responsive del reporte E2E.
- `validation.json`: resultados iniciales y finales; los logs/trazas locales detallados están en `test-results/` (ignorado).
- `prototype.config.mjs`: vuelve a ejecutar las 24 comprobaciones funcionales B.1 usando sus tests originales, sin regenerar sus 36 capturas históricas.

## Reproducir

Desde la raíz, con herramientas existentes:

```
npm test
npm run test:e2e
npm run test:e2e:headed
npm run test:e2e:known
npm run build
node --test docs/qa/p4b1/model.test.mjs
npx playwright test --config docs/qa/p4b2/prototype.config.mjs --grep-invert "Responsive evidence"
node docs/qa/p4b2/measure.mjs
node docs/qa/p4b2/audit.mjs
```

Ejecutar baterías de navegador y perfil en serie para evitar carga extra. El perfil inicia/cierra solo su servidor4342 y sus propios navegadores. Para revisión manual mantener aparte el servidor4340, siguiendo el informe; no reutilizar un origen con datos personales. Las capturas de seis estados × siete tamaños se generan en `evidence/`; archivar la primera batería antes de ejecutar otro canal. No sobrescribir referencias de fases previas.

## Android físico pendiente

Abrir/cerrar y volver a entrar; seleccionar cada flor y cambiar durante vuelo; Pausar/Reanudar; activar movimiento reducido; girar en ambos sentidos; aumentar texto; verificar notch/cierre/scroll; salir a otra app y regresar; navegar con TalkBack y comprobar anuncios/foco. Registrar modelo, versión Android/navegador, orientación y preferencia. Todas estas comprobaciones físicas permanecen **no ejecutadas** en B.2. Resize, hasTouch y eventos sintéticos no las sustituyen.
