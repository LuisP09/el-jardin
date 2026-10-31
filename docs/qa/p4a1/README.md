# P4-A.1 · diagnóstico del río

Producción y210 E2E sin modificaciones. Datos ficticios en orígenes loopback, workers/retries/timeouts de configuración sin cambiar. No instala ni publica. Consultar docs/P4-A1_DIAGNOSTICO_RIO.md para separar cada ejecución y sus límites.

## Reproducción de casos reales

```powershell
npx playwright test tests/e2e/river-pilot.spec.mjs --project=chromium-1366x768 --grep 'C2 controlador real original' --repeat-each=2 --workers=1 --trace=on
npx playwright test tests/e2e/river-pilot.spec.mjs --project=chromium-1366x768 --grep 'C2 controlador real B:' --repeat-each=2 --workers=1 --trace=on
npx playwright test tests/e2e/river-pilot.spec.mjs --project=chromium-1366x768 --grep 'C2 controlador real' --repeat-each=2 --trace=on
npm run test:e2e:headed -- tests/e2e/river-pilot.spec.mjs --project=chromium-1366x768 --grep 'C2 controlador real' --repeat-each=2 --workers=1 --trace=on
```

Copiar results.json y traces antes de otra ejecución de la misma suite: Playwright reutiliza outputDir. No ejecutar simultáneamente estas comparaciones, otro benchmark ni la suite completa. Edge es el canal instalado/configurado; no se instala uno nuevo. No comparar números Shell/Edge como hardware Android.

## Sonda nativa (separada de las210 E2E)

Ejecutar build primero, puerto4310 libre:

```powershell
node docs/qa/p4a1/probe.mjs
node docs/qa/p4a1/probe.mjs --group --shell-only
node docs/qa/p4a1/probe.mjs --group --shell-only --trace
```

Inicia/cierra servidor propio. Reproduce entrada, ArrowRight, click del puente, foco/Enter de concha. Conserva expect5s de la librería sin config global en este script. Envuelve únicamente callbacks cuyo nombre es riverLoop, registra después del callback y no modifica timestamps, posiciones ni reloj. Guarda hasta3000 muestras por contexto, sin crear rAF auxiliar. Observa visibilidad/foco/open/animaciones/pageerror/crash/console-error (solo tipos). Su coste de observación no es cero. No accede a notas personales: siembra fixture en contexto nuevo de origen4310. Anterior prueba de trazas y sonda no comparten navegador/contexto.

probe.json: secuencial Shell/Edge. probe-group.json: dos contextos Shell. probe-group-trace.json: mismo grupo con tracing activado, zip ignorado en test-results. La combinación --group reproduce concurrencia, no es la suite exacta con fixtures del runner. No afirmar que sus tiempos son el self-time de riverLoop o FPS.

timing-summary.json aplica min(intervalo,50ms) a los timestamps recogidos según el código real. Incluye intervalos mientras se estabiliza/pollear, no aísla solo distancia recorrida; no usarlo como velocidad media exacta. p4a-traces.json usa exclusivamente nodos explícitos de snapshots delta históricos, no todos los frames ni estado interno de closures. runner-diagnostics.json conserva diagnósticos ficticios del runner sin mensajes de usuario.

Los fallos y repeticiones no se combinan en una pasada verde. No tocar umbrales, sleeps, preferencias QA persistentes ni arte para resolver el diagnóstico. Las trazas originales anteriores siguen ignoradas, con SHA256 en resúmenes. Android real y el cierre renderer histórico permanecen separados.

Para verificar los nodos explícitos históricos sin sobreescribir evidencia: `python docs/qa/p4a1/trace-review.py`. Requiere los cuatro zip ignorados de P4-A; imprime resumen sin alterar originales. Los diagnósticos completos se leen del JSON del runner, no de snapshots.

Contraste adicional acotado después de la suite: `node docs/qa/p4a1/probe.mjs --group --shell-only --trace --hide-world`. Oculta .game-stage solo en contextos ficticios, sin fuente de producción ni valor persistente. Resultado en probe-hidden-world.json; no resolvió la condición y no autoriza ocultar el mundo en producción. Los zip de la primera sonda trazada reutilizaron nombre al ejecutar el contraste oculto: permanecen JSON/timestamps de ambas, pero los zip instrumentados conservados corresponden al contraste oculto. El instrumento ahora usa nombres distintos para futuras ejecuciones. Las trazas del runner real de grupo/Edge/full están archivadas por separado.
