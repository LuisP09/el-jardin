# P4-B.9 — ampliación de catarina, solo QA

Guía: http://127.0.0.1:4392/revision/ . Inicializador ficticio: /revision/iniciar; Mochila → Ajustes → Probar El caminito de la catarina (QA).

```powershell
npm run build
python -u -X utf8 docs/qa/p4b9/serve.py --port 4392
```

El servidor hereda el lanzador B.6 y conserva claves existentes del origen; no importar partidas personales a QA. Solo loopback. El gate preview/clear-wings-pilot permanece, sin destinos ordinarios o publicación. Datos de composición exclusivamente en memoria.

Siete plantas, nueve posiciones. Tipo → lugar coloca/cambia. Mover planta → origen → destino (intercambia si está ocupado). Retirar planta → lugar. Deshacer edición recupera un único cambio válido. Ideas de camino muestra seis patrones con resumen/guía antes de invitar. Reiniciar recorrido conserva plantas y vuelve al primer destino desde la posición actual; Vaciar tablero borra la composición y coloca catarina en inicio. Movimiento reducido ofrece Siguiente planta; salida Volver a Ajustes/Escape.

Evidencia: seis PNG elegidas; comparación con B.7 histórica, sin sobrescribirla. Las capturas con animación controlada prueban disposición/estados, no fluidez/FPS. Control de foco, touch y tamaño no certifica Android físico/TalkBack.

Medición reproducible (ejecutar sin otra batería propia en paralelo):

```powershell
node docs/qa/p4b9/profile.mjs
node docs/qa/p4b9/profile.mjs --edge --foreground
```

Tres repeticiones de vacío, nueve girasoles, siete plantas mezcladas y caminata por canal,390×844, escala1, SW bloqueado, fuentes fallback. Ventanas locales nominales500ms. CDP/trazas incluyen fondo del jardín e instrumentación, no tiempo propio del componente ni FPS. Calibración de listeners de Playwright mientras componente cerrado antes de comparar sin filtros. Raw traces en test-results/p4b9-profile-*; resultados compactos por canal. No se instala nada.

Los reportes iniciales y repeticiones se conservan por separado en test-results y results-summary.json. Los primeros dos fallos E2E fueron comprobación de texto SVG y orden antiguo de cuatro opciones; repetición2/2 tras corregir únicamente esas aserciones. Los primeros raw traces fueron sobrescritos por el runner antes de archivarlos; se conservan JSON y logs, no se afirma retención completa. Las trazas finales se archivan separadamente.

Ver [informe](../../P4-B9_EXPANSION_CATARINA.md). Aceptación humana nueva y Android físico pendientes. No commit B.9/push/despliegue.
