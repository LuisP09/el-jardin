# B.8 — exploración y observación de rendimiento

Diagnóstico de desarrollo; no se importa por el juego ni se incluye en build/precaché.

Desde la raíz, con dependencias y Chromium existentes:

```powershell
npm run build
node docs/qa/b8/explore.mjs
node docs/qa/b8/details.mjs
node docs/qa/b8/summarize.mjs
```

No ejecutar junto a E2E, build u otros benchmarks. Usa únicamente loopback `127.0.0.1:4228`, servidor Python de QA ya existente y contextos Playwright nuevos con partidas ficticias. Si el puerto está ocupado, termina sin reutilizar servicios ajenos. Al finalizar cierra su navegador y servidor. No instala herramientas, borra datos del jugador o modifica producción.

`--smoke`: un viewport/zona y dos ventanas para comprobar el instrumento. `--actions`: solo controles/actividades a 390. No son la matriz final. Sus salidas se separan de `evidence/results.json`. Las comprobaciones iniciales conservan dos incidencias de autoría del ensayo: destino fuera del encuadre y comparación con coordenada solicitada antes del redondeo del evento. La versión final exige un toque visible y compara contra las coordenadas reales del evento y la normalización existente; no se corrigió el juego ni se relajaron pruebas existentes.

Matriz final: 320×640, 390×844, 768×1024; parterre (470,540), copas (850,340), pradera (1800,1400); día/noche; tres repeticiones. Reposo y marcha de 1.5 s, tras cargar estado y esperar 1.8 s. Se añaden tres repeticiones reducidas por tema en zona de copas, reiniciando posición en cada repetición. Capturas adicionales a 844×390 y 1280×800 no constituyen Android físico.

Intervalos entre callbacks rAF, percentiles, long tasks y mutaciones DOM. El intervalo rAF mide cadencia de callbacks del navegador, **no duración de trabajo GPU ni cuadros presentados**. No se convierte automáticamente a FPS. MutationObserver observa tipos/conteos, nunca valores de notas. Capturas se realizan fuera de las ventanas cronometradas. El instrumento añade carga y el sistema operativo no está controlado. Sin throttling ni navegador Android.

Datos completos y PNG nuevos en `evidence/`. Progreso local en `test-results/p3b8-progress.json`. Una interrupción conserva `partial.json`; no se interpreta como una ejecución final aprobada. Resultados funcionales fallidos quedan en `checks` aunque el script concluya: el código de salida no sustituye su lectura.

[Informe](../../P3-B8_REVISION_EXPLORACION.md) · [Guía Android pendiente](ANDROID_MANUAL.md).

`details.mjs` completa tamaños efectivos de etiquetas y transición desde día estabilizado 1900 ms, además de capturas/validación de girasol y margarita. Ejecutarlo después del ensayo principal, nunca a la vez. `summarize.mjs` agrega percentiles y genera el índice de PNG; no modifica las mediciones.

Las comparaciones `both-flowers` esperan dos segundos tras crecer y usan pose fija solo para la foto; las capturas de exploración conservan animación real. El chequeo de centros de controles mide los visibles: no detecta por sí solo funciones cuyo botón se oculta por CSS, como B8-04 en horizontal; esa limitación se identificó revisando captura y fuente.
