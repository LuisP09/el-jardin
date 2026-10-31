# D.3 — consolidación sin nuevo diseño

Producción idéntica al commit D.2 a8b7566. No instalar herramientas ni usar partidas reales.

```powershell
npm run build
python -X utf8 docs/qa/d3/serve.py --port 4290
```

Galería actual: http://127.0.0.1:4290/comparison/. El servidor /qa/world siembra exclusivamente datos ficticios en origen aislado; no usarlo en un origen con partidas reales. El juego local abre con preview=1, sin registro de worker nuevo. La referencia antes/después permanece en docs/qa/d2, no se sobrescribe.

Después de las suites y sin otro benchmark simultáneo:

```powershell
node docs/qa/d3/review.mjs
python docs/qa/d3/trace-review.py
```

Revisión: cuatro pestañas×seis tamaños=24 capturas actuales, foco390 y scroll/texto200/zoom2/safe area adicional. Cada viewport comprueba cuatro pestañas por tap, preferencia reduce, nombre accesible Mi mochila, paneles no activos ocultos, foco cierre→tab activo→destinos y Escape. No modifica DOM funcional ni fuentes del juego; las alteraciones temporales de escala/env son QA, no Android físico.

La traza D.2 se lee desde test-results/p3d2-first-failure/river-original-1366/trace.zip (ignorada). Se extraen solo tuplas explícitas de nodos DOM cambiados; referencias delta no expandidas. No son todos los fotogramas, no calcular FPS con ellas. El resumen conserva SHA256, posiciones ficticias y límites de atribución; la traza original no se cambia.

Android físico/TalkBack/notch/IME siguen pendientes si no existe sesión autorizada y accesible. La inspección PnP no muestra identificadores ni instala ADB. No exponer LAN ni publicar como efecto de ejecutar esta revisión.
