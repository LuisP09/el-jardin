# P4-A · Un claro de alas

Guion visual aislado de cinco viñetas, no juego nuevo. Imports puros desde garden-art.js y phase-two-art.js (con sus dependencias de reglas sin efectos de arranque). No carga game/app/audio/restore ni datos personales; no hace almacenamiento, red externa, audio, timer ni rAF. No registra service worker.

Desde la raíz, solo loopback y sin instalar nada:

```powershell
python -X utf8 docs/prototypes/experiences/serve.py --port 4300
```

Abrir http://127.0.0.1:4300/docs/prototypes/experiences/. No exponer la raíz por LAN ni usar un origen de partidas reales. Las pestañas de arriba cambian viñetas estáticas. Las acciones interiores son ilustrativas/deshabilitadas; no prueban la futura interacción, pausa, reanudación, movimiento ni accesibilidad del juego. El tamaño y layout son decisiones nuevas de muestra, no cambios al menú consolidado.

Paleta tomada de game-menus.css/style.css, terreno de river-scene.js; iconos/ilustración originales reutilizados sin editar generadores. No introduce arte en producción. Movimiento reducido está definido y la muestra ya es estática por defecto. Foco en controles de viñetas y texto alternativo de escena; no se afirma cobertura TalkBack.

Capturas y revisión en evidence/ cuando estén disponibles. El script de revisión es herramienta local, fuera de las210 E2E del juego. Build y worker no incluyen esta carpeta; no copiarla a precaché. El informe docs/P4-A_NUEVAS_EXPERIENCIAS.md describe la propuesta, los solapamientos y las decisiones pendientes.

## Revisión reproducible del guion

Con el puerto4300 libre y sin otra suite/benchmark simultáneo:

```powershell
node docs/prototypes/experiences/review.mjs
```

Inicia y cierra su propio servidor loopback, recorre cinco viñetas en seis tamaños, mide overflow/controles y verifica ausencia de llamadas a Storage y animaciones. Captura entrada/posada en todos los tamaños y las otras viñetas en390px (15 PNG de página completa). Verifica foco/Enter y preferencia reduce. No añade ni reemplaza las pruebas del juego. Después se puede iniciar el servidor manual para revisar las imágenes; detenerlo antes de repetir el instrumento.

El servidor define MIME .mjs explícito: http.server genérico puede heredar text/plain del registro de Windows y bloquear ES modules. No se cambian extensiones ni archivos de producción para resolverlo.
