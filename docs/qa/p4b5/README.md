# P4-B.5 · diagnóstico de integración

Todo se ejecuta desde la raíz del repositorio, con Playwright1.64.1 y navegadores ya instalados. No instalar paquetes. Solo fixtures del servidor4210: nunca apuntar a un origen con partidas personales. [Informe](../../P4-B5_ESTABILIDAD_INTEGRACION.md).

## Evidencia conservada

- `historical-incidents.json`: diez fallos iniciales B.4 y sus repeticiones, sin agrupar V01 bajo C2.
- `historical-traces.json`: hashes/operaciones de diez zip históricos; únicamente browser streams, no mezclar callId de test.trace. Distingue ticks solicitados/completados, última pose explícita y última lectura de concha.
- `a2-comparison.json`: comparación normalizadaLF con91a5e78; helper/config/river/go/riverLoop/scene/core y dependencias.
- `runner-summary.json`: resultados iniciales y repetidos por separado, duración, errores y attachments seleccionados. No agrega repeticiones a una pasada inicial.
- `probe-summary.json`: tiempos por lote, callbacks del driver, estados de ruta/posición/guardado y límites de cada instrumento.
- JSONL, logs, reportes completos y trazas grandes permanecen bajo test-results/p4b5-* (ignorados). No copiar su contenido al precaché.

`python docs/qa/p4b5/summarize.py` solo lee resultados guardados, no ejecuta ni corrige pruebas. Si falta una batería, no aparece como aprobada. Los errores iniciales del probe local por cwd tienen0 tests; consultar logs, no contarlos como éxitos.

## Reproducción sin instrumentación

```powershell
node node_modules/@playwright/test/cli.js test tests/e2e/river-pilot.spec.mjs tests/e2e/ui-regressions.spec.mjs --project=chromium-412x915 --project=chromium-1366x768 --grep 'C2 controlador real|C2 selector explícito|V01:' --trace=on --output=test-results/p4b5-baseline-group
npm run test:e2e
npm run test:e2e:headed
```

Archivar results.json y outputDir antes de otra ejecución. No lanzar dos runners contra4210 ni ejecutar benchmarks mientras se mide. Los dos últimos comandos conservan workers2, retries0, test30s/expect5s. No repetir completas hasta verde.

## Telemetría optativa

```powershell
$env:JARDIN_INTEGRATION_DIAGNOSTICS='test-results/p4b5-probe-local'
node node_modules/@playwright/test/cli.js test tests/e2e/river-pilot.spec.mjs --project=chromium-1366x768 --grep 'C2 controlador real' --workers=1 --trace=on --output=test-results/p4b5-probe-local
$env:JARDIN_INTEGRATION_DIAGNOSTICS=$null
```

Cambiar --workers=1 por2 **solo en la reproducción comparativa**, no en la configuración global. Para Edge usar npm run test:e2e:headed con los mismos argumentos. La fixture instala sondas solo con variable definida y títulosC2/V01. Sin variable el flujo original no intercepta ningún módulo.

`diagnostics.mjs` intercepta la respuesta QA de phase-two.js y añade lecturas de closure, nunca escrituras de route/arrival/posición/guardado. Intercepta runFor para registrar antes/después de cada lote160. Sus hooks no existen en fuentes ni build. Guarda incrementalmente datos ficticios, tiempo real Node y contadores, sin textos de notas. Hay overhead de la instrumentación; no usarla como medida de FPS o causa única de latencia.

Las primeras sondas intentaron envolver rAF por nombre y no vieron callbacks porque el helper ya los envolvía: sus ceros propios son inválidos; usar __riverClock. La versión final observa la entrada real del controlador y reinicia acumulados después de pauseAt (salto con ruta vacía). No interpretar el salto inicial como desplazamiento ni los tiempos virtuales como tiempo real.

## Pausa nativa y aserción conservada

```powershell
node node_modules/@playwright/test/cli.js test --config docs/qa/p4b5/playwright.config.mjs
$env:JARDIN_E2E_CHANNEL='msedge'
node node_modules/@playwright/test/cli.js test --config docs/qa/p4b5/playwright.config.mjs --headed
$env:JARDIN_E2E_CHANNEL=$null
```

Probe412 con click nativo y, después, pausa en la misma tarea para observar pending/ready sin activar el selector. No cambia el tiempo por asignación ni usa sleeps. La nueva sincronización del test productivo espera ready, exige paused/no pending y mantiene igualdad exacta tras toggle.

Solo después de esta corrección se ejecutaron tres repeticiones por tamaño412/1366 y navegador. No repetir indefinidamente recorridos cuya causa no se confirmó. La suite adversa existente docs/qa/p4a2 sigue comprobando cap50ms, rechazo de loop congelado y llegada sin guardado.

## Límites

No certifica Android físico, TalkBack, suspensión/BFCache reales ni aceptación personal de Isis. No aprueba «Un claro de alas» ni ríoB por defecto. No modifica arte, mecánicas o persistencia; no publica. B.4 tiene copia local sin commit; B.5 tampoco se commitea hasta revisión.
