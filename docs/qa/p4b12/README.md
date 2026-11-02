# P4-B.12 — integración normal local

Guía http://127.0.0.1:4422/revision/ . Abrir jardín normal → Mochila → Mis cosas → Minijuegos → El caminito de la catarina. La redirección /revision/iniciar va a / sin flags o fixture; no requiere QA. Si hay bienvenida/inicio se recorre normalmente. Un origen nuevo tiene partida nueva; conserva cualquier progreso local existente de ese puerto.

```powershell
npm run build
python -u -X utf8 docs/qa/p4b12/serve.py --port 4422
```

Solo loopback. No expone LAN ni publica. Datos por origen; no importar partidas personales para QA.

## Revisión reproducible

```powershell
node docs/qa/p4b12/review.mjs
```

Con4420 libre, usa Chromium y servidor ya instalados. Seis tamaños/estados, tres ciclos en390 y uno en los otros cinco (8montajes). Las fixtures ficticias solo preparan contextos aislados de prueba; después se navega a / sin flags y se entra por la estantería. Compara bytes de todas las claves y registra Storage.setItem desde la estantería hasta el retorno, foco, scroll, cajas, entrada por teclado y limpieza de elementos/animaciones/listeners de window/document/dialog. No analiza FPS. Safe areas sintéticas en390, fuentes fallback, SW bloqueado, touch simulado. Las animaciones del actor se fijan solo para evidencia. Primera revisión se archivó en test-results/p4b12-review-first antes de reforzar medidas de tarjeta/teclado.

Las seis PNG cubren estantería/tarjeta, edición, movimiento, reducido, salida y retorno. Las capturas históricas se conservan; el helper responsive anterior continúa en test-results. [Informe](../../P4-B12_INTEGRACION_CATARINA.md), resultados iniciales/repeticiones separados en results-summary.json. El acceso QA se mantiene con sus flags y retorno a Ajustes; el normal vuelve a Minijuegos. Sin nuevos guardados, recompensas o cambios al componente aprobado. Sin commit B.12/push/despliegue. Android físico/TalkBack pendientes.
