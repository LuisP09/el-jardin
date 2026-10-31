# P4-A.2 · pruebas de recorrido con reloj controlado

Sin hooks de producción. Helper exclusivo tests/e2e/river-clock.mjs, importado solo por los dos tests C2 de recorrido. El resto de C2 (selector/pausa/reducido/visibilidad) sigue usando reloj nativo, igual que la suite restante.

- Clock de Playwright1.64.1 ya instalado, consultado en types.d.ts local. Se instala antes de navegar; arranque normal y pauseAt sobre fixture sin ruta activa. Fecha fija de prueba30-10-2026, no fecha de una partida real.
- runFor ejecuta todos los callbacks debidos. No se usa fastForward para completar los viajes.
- Observables: x>140, distancia real<2 al click transformado y shell en partida persistida. Se conservan las aserciones originales después de cada avance.
- Batches160ms de tiempo virtual, se comprueba condición tras cada batch y se para al cumplir. No sleep real ni nuevas tolerancias/timeouts globales.
- Límite6000ms virtuales por acción. El rectángulo transitable y ruta por puente acotan el viaje más largo a menos de~930 unidades: a180 unidades/s, más margen de segmentación/primer callback, cabe bajo6s virtuales. Una ruta congelada no puede esperar indefinidamente; falla este presupuesto y también sigue vigente test30s real.
- Instrumento local cuenta callbacks de nombre riverLoop y acumula min(delta,50ms) después de la pausa inicial. No modifica timestamp ni movimiento. Adjunta solo contadores y shell true, sin notas ni partida completa.

## Repeticiones del runner original

Antes de la siguiente ejecución copiar test-results/stable/results.json a nombre propio; --trace=on retiene trazas en carpeta reutilizable. Archivarlas bajo test-results, nunca Git.

```powershell
npx playwright test tests/e2e/river-pilot.spec.mjs --project=chromium-1366x768 --grep 'C2 controlador real' --repeat-each=10 --trace=on
npm run test:e2e:headed -- tests/e2e/river-pilot.spec.mjs --project=chromium-1366x768 --grep 'C2 controlador real' --repeat-each=10 --trace=on
```

Dos workers originales. Diez grupos/veinte casos por navegador; no ejecutar concurrentemente con la suite ni benchmarks. Ejecutar variantes individuales con --grep específico y --workers=1 para contraste aislado. Los clocks pertenecen a contextos independientes, no a un reloj compartido entre workers.

## Validaciones adversas, separadas de las210 E2E

```powershell
npx playwright test --config docs/qa/p4a2/playwright.config.mjs
```

Tres casos ficticios: callback tardío200ms conserva desplazamiento≤9 unidades (50ms×180), loop congelado no satisface helper y llegada visual sin guardar no satisface shell. Solo el primer caso usa fastForward, para inyectar retraso y verificar protección, no para completar la interacción positiva. Freeze y cuota se inyectan en contexto de prueba; no escriben shell ni añaden rutas QA al juego. Salida bajo test-results/p4a2-adversarial.

No es validación de FPS, velocidad Android ni causa del renderer. La baja cadencia nativa sigue siendo una incidencia de rendimiento separada. Mantener fuentes públicas, formato y build sin módulos de tests/documentación.

## Resumen de evidencia

`python docs/qa/p4a2/summarize.py` lee exclusivamente los JSON de runner archivados bajo test-results y genera validation.json, con métricas de cada caso y hashes de trazas agrupadas. No reejecuta tests ni altera resultados. Si falta una batería, aparece como no registrada; no la cuenta como pasada. Las muestras agrupadas también están separadas en shell-repetitions.json y edge-repetitions.json.
