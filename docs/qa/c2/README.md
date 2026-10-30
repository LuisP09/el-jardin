# C.2 — piloto real del río

Solo desarrollo local, sin push ni despliegue. El arte original sigue predeterminado. No se copian el fixture ni los IDs prefijados de C.1 al juego.

Para revisión desde la raíz, con herramientas existentes:

```powershell
npm run build
python -X utf8 docs/qa/serve-baseline.py --port 4242
```

Abrir `http://127.0.0.1:4242/qa/river?river-pilot=1`. **Ese endpoint siembra exclusivamente datos ficticios en este origen local nuevo**, igual que los fixtures QA existentes; no abrirlo en un origen con una partida real. Redirige a preview=1&qa=river&river-pilot=1 cerca de la estación. Entrar al río con el botón normal del jardín, desplazarse por el cuerpo del diálogo a «Pequeños compañeros del río» y pulsar **Río B · QA**. Fondo seleccionado/aria-pressed=true indica B. Pulsar otra vez devuelve el original.

El parámetro solo habilita el control, no elige B: cada apertura arranca original. Cerrar/reabrir o recargar no conserva la selección. Quitar river-pilot=1 y recargar elimina el control. Solo funciona con preview=1 y hostname localhost/127.0.0.1/[::1]; GitHub Pages/LAN no lo habilitan. No hay preferencia, campo de partida, localStorage ni sessionStorage para el piloto. Detener solo el servidor propio con Ctrl+C. No exponer LAN ni instalar ADB/navegadores.

Automatización (después de unitarias/E2E/known, en serie):

```powershell
node docs/qa/c2/run.mjs --smoke
node docs/qa/c2/run.mjs
node docs/qa/c2/summarize.mjs
```

El runner inicia su propio servidor loopback 4244 y lo detiene. Falla si el puerto está ocupado; no termina servicios ajenos. Shell headless y Edge con ventana medidos por separado, sin instalaciones. Fuentes opcionales sustituidas por CSS vacío, SW bloqueados, contexto nuevo, viewport390×844/escala1. No minimizar ni cubrir Edge durante las medidas; las aplicaciones ajenas no se controlan.

**Se usa el controlador real**: entrar desde el jardín, soltar un barco con el botón existente y conservar dos patos del fixture QA. B se activa con el botón real, sin importar un renderer de C.1 ni escribir una escena alternativa en el DOM desde el instrumento. Cinco condiciones: normal quieto/caminando, pausa quieto, reducido quieto/caminando. Tres pares en orden original-B/B-original/original-B, 60 ventanas de3s. Espera1.8s para apartar la transición de color de1.6s del jardín de fondo. CSS de viajeros/reflejos se coloca en fase10000ms para comparabilidad; no se modifica su trayectoria/duración ni riverLoop. Para marcha se realiza un clic real hacia la orilla superior y se registra el punto efectivo entregado.

Mutaciones observadas solo dentro de river-map; ScriptDuration es del renderer total, incluidos loop del mundo detrás del modal, controlador y observadores, no self-time de riverLoop. CDP timeTicks rodea el timer; Paint/Layerize se unen por nombre/hilo y recortan a esa envolvente. Columnas no aditivas; Layerize no es GPU/presentación final. rAF no es FPS. Misma instrumentación en ambas variantes, sobrecoste incluido. No inferir rendimiento Android ni batería; tres pares cortos no constituyen significación estadística.

24 capturas de la actividad real: original/B en 320×640,390×844,768×1024, pausa y reducido, en Shell/Edge. Se congelan animaciones CSS al mismo tiempo10s solo para capturar; avatar en(110,300). Se comprueba que el selector no cambia el almacenamiento. Los screenshots animados no son un pixel-diff fiable sin esta estabilización; referencias de fases anteriores conservadas.

Las E2E prueban visibilidad mediante document.hidden/evento sintético y lo anotan explícitamente. El runner intenta también cambiar de pestaña nativamente y registra si el navegador realmente oculta el documento; no afirmar que se ejecutó si nativeHiddenObserved=false. Android físico/Atrás/suspensión siguen pendientes.

Crudos representativos gzip en test-results/p3c2-traces ignorado; manifiesto SHA256/tamaño en summary. Las demás trazas se procesan en memoria y mantienen agregados. Resultados iniciales de preparación y repeticiones se conservan separadamente en validation/informe; no se suben notas reales ni partidas.
