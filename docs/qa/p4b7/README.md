# P4-B.7 · catarina y caminos, solo QA

[Informe](../../P4-B7_CATARINA_CAMINOS.md). Base7297f4f contiene la mariposa anterior y B.6 completa; sus imágenes se reutilizan, no se regeneran ni eliminan. La evaluación humana recibida fue6sí/1no(salida). Esa respuesta autoriza el cambio solicitado, no es aprobación automática del nuevo arte.

## Vista de revisión

```powershell
npm run build
python -u -X utf8 docs/qa/p4b7/serve.py --port 4382
```

http://127.0.0.1:4382/revision/ → Abrir el piloto → Mochila → Ajustes → Probar El caminito de la catarina (QA).

El inicializador de B.6 crea solo datos ficticios si el origen está vacío; conserva cualquier valor existente. No importar partidas personales al puerto de QA. Enlace final usa los flags preview=1/clear-wings-pilot=1 y loopback. No tiene acceso desde otro teléfono sin preparar una conexión de prueba autorizada; no expone LAN ni publica.

Nueve lugares, cuatro tipos. Elegir tipo y tocar coloca/cambia. Mover planta usa origen y destino; un destino ocupado intercambia las plantas. Retirar planta vacía el lugar. El orden de colocación forma el camino; Ideas de camino permite línea/curva/zigzag/círculo aproximado. La catarina recorre una vez, con420ms de descanso en cada planta. Editar replantea desde su posición visible. Reducido usa Siguiente planta. Salida textual y Escape vuelven a Ajustes; no se guarda composición ni se añaden recompensas.

## Validación funcional

344 unitarias (329 anteriores+15 nuevas). La suite final aprobó270/270 y tiene270 E2E:250 originales con8 escenarios del piloto adaptados;2 escenarios nuevos×5 proyectos;2 orientaciones independientes×5 proyectos. El helper responsive comparte las mismas aserciones; separar orientaciones evita agregar tres recorridos bajo un único límite30s, sin elevar límites o reducir workers. No hay skips vacíos.

```powershell
npm test
npm run test:e2e
npm run test:e2e:known
npm run build
git diff --check
```

Guardar resultados antes de otra ejecución. Historial de pruebas por separado en test-results/p4b7-* y runner-summary.json. Primera focal9/10 encontró foco reducido, corregido en el controlador con render antes del aterrizaje instantáneo. Focal posterior18/20 tenía expectativa de tabulación del orden anterior; ahora se comprueba tipo→lugar. Primera completa259/260 y Edge19/20 fallaron en el caso de tres viewports por timeout global; sus trazas se preservan y no se convierten en aprobación inicial. Consultar el informe para resultados finales.

Las capturas controlan únicamente la animación del actor de QA mediante playbackRate/finish para obtener estados repetibles; no fuerza posiciones del modelo ni guardado. Un caso separado usa movimiento nativo y teclado. Los checkpoints comparan bytes de todas las claves y Storage.setItem desde antes de abrir el piloto hasta su cierre. Normalizar la muestra y abrir mochila conservan sus guardados habituales del origen ficticio.

Solo6 PNG seleccionadas en evidence:320 reposo,390 plantas,412 camino,640 reducido,844 salida y768 movimiento pausado. Los casos adicionales miden sin duplicar capturas. El comparador muestra referencias B.4/B.6 de otros estados: no es un diff de píxeles en condiciones idénticas.

## Medición acotada de escritorio

Con4380 libre y sin otra batería/benchmark propia:

```powershell
node docs/qa/p4b7/profile.mjs
node docs/qa/p4b7/profile.mjs --edge --foreground
```

Cada ejecución inicia/cierra su propio servidor y navegador;390×844, escala1, touch simulado, fuentes fallback, SW bloqueado. Tres repeticiones por estado: vacío, nueve girasoles y caminata nativa. Ventanas nominales500ms. No se altera clock/playbackRate/currentTime para medir. Se conserva el fondo real del jardín, por lo que CDP/timeline son de página completa, no tiempo propio del componente.

Registra nodos DOM/SVG/filtros/gradientes, mutaciones locales, animaciones, contadores/duraciones de estilo/layout/JS y eventos completos X de Paint/Layerize/Layout/UpdateLayoutTree. Eventos pueden solaparse: sus sumas no son CPU ni FPS. Memoria es una muestra global sujeta a GC, no prueba de fuga/consumo físico. Raw traces ignoradas en test-results/p4b7-profile-*. JSON compacto por canal en profile-*.json. Cerrar debe vaciar montaje/animaciones y devolver listeners al baseline.

Python summarize.py solo extrae los reportes ya guardados, no ejecuta tests. source-audit.json acredita las126 fuentes restantes intactas, incluidos mundo/río/partidas/build/worker/dependencias. No se añaden archivos públicos porque se reutilizan los tres recursos clear-wings existentes. Herramientas/docs quedan fuera del build.

## Límites

Android físico, TalkBack, notch/escala/suspensión/BFCache reales y rendimiento del teléfono pendientes. Históricos C2/V01/renderer abiertos. Aceptación humana nueva pendiente, especialmente catarina, edición, ritmo y claridad de salida. Piloto QA; sin commit B.7, push o despliegue.

## Cierre de medición

344/344 unitarias,270/270 Shell,5/5 conocidas,24/24 Edge focalizadas; no completa270 Edge. Iniciales/repeticiones separadas en runner-summary.json. El profiler calibra tracing/utility con componente cerrado antes del baseline para incluir los13 listeners inyectados por Playwright; compara después todos sin filtros. Se conservan resúmenes de abortos iniciales. Edge sin control de foco tuvo7/9 ventanas sin Paint; el seguimiento foreground registra visibilidad/foco/avance de animación y no se interpreta como FPS. Consultar el informe para límites y retención parcial de trazas iniciales Shell.

Capturas finales320/390/640/844: Edge;412/768: Shell. Se comparan con historia artística, no diff idéntico por píxel.
