# P4-B.6 — revisión final de aceptación de Un claro de alas

01-11-2026, America/Mexico_City. **Recomendación provisional: conservar QA hasta obtener una respuesta humana explícita.** Esta fase prepara la decisión, no la toma en nombre de Isis. Sin promoción, persistencia nueva, recompensas, push o despliegue.

## Base revisada y commits locales

AGENTS/MEMORIA, B.2/B.3/B.4/B.5, sistema visual, arquitectura, pruebas y referencias de arte consultados. Skills jardin-arte-svg y jardin-qa-android consultadas manualmente y aplicadas; no se instalaron herramientas. Se revisaron status, diff y la evidencia B.5:329 unitarias/250 E2E iniciales por navegador, con límites históricos abiertos.

B.4 seguía pendiente junto a B.5. Para que el commit solicitado de B.5 fuera exclusivo y reproducible se reconstruyó **solo su predecesora B.4 en el índice** desde la copia preservada en B.5, sin cambiar el working tree:89 archivos, tres fuentes visuales, sus tests/docs/evidencias. Verificados los82 archivos nuevos byte a byte y MEMORIA B.4 exacta. Commit B.4 **e9d5d78**. Luego B.5 quedó aislada en19 archivos de tests/docs/telemetría, sin producción: commit **a0ffbb4**. No se mezclan fases ni se presentan los timeouts B.4 como una validación verde histórica.

Rama nueva `codex/p4-b6-aceptacion-claro-alas`, desde a0ffbb4, limpia antes de añadir B.6. Los informes anteriores conservan su estado al cerrar cada fase; este apartado registra los commits posteriores. No había cambios ajenos. B.6 no se commitea hasta revisión.

## URL y uso

Servidor dedicado loopback, puerto4372:

```powershell
npm run build
python -u -X utf8 docs/qa/p4b6/serve.py --port 4372
```

**Guía y seis referencias:** http://127.0.0.1:4372/revision/

**Abrir el jardín de revisión:** http://127.0.0.1:4372/revision/iniciar

El segundo enlace crea únicamente una muestra ficticia mínima **si ese origen está vacío**, conservando cualquier valor existente. No borra, restaura ni importa datos. Las partidas del sitio publicado y otros puertos pertenecen a orígenes distintos. No importar una copia personal a este puerto; no es sincronización ni traslado a otro celular. Si Storage está bloqueado, muestra el error sin borrar datos. La guía y el servidor son herramientas de desarrollo fuera de build/precaché.

Destino final del enlace: `/?preview=1&qa=world&clear-wings-pilot=1`; el gate de producción sigue exigiendo loopback + preview + flag explícito. No se añade un acceso al menú normal, no se alteran las mecánicas del juego.

1. Abrir el jardín de revisión.
2. Mochila → Ajustes.
3. «Probar Un claro de alas (QA)».
4. Elegir Girasol.
5. Invitar a la mariposa.
6. Durante el vuelo, elegir Margarita.
7. Al posarse, probar «Solo observar».
8. «Volver a empezar».
9. Elegir una flor, invitar, Pausar → Reanudar.
10. Cerrar con × o Escape; volver a Ajustes con foco en el acceso QA.

No hace falta terminar una secuencia para salir. Se conservan el sonido voluntario del jardín y la ausencia de audio propio del claro.

## Validación técnica y visual de navegador

| Comprobación B.6 | Resultado inicial |
|---|---|
|npm test|329/329,0 fallos/omitidas;10.27s|
|npm run test|329/329,0 fallos/omitidas;10.22s|
|npm run test:e2e, Shell|**250/250**,600.49s,0 fallos/omitidas/flaky/retries|
|npm run test:e2e:known, Shell|5/5;8.26s|
|Recorrido/revisión focal Shell|10/10;6 PNG nuevas;0 errores de navegador|
|Misma revisión focal Edge|10/10;sin duplicar capturas;0 errores de navegador|
|npm run build|Correcto;9a18b9c7c4b84cec, idéntico a B.5|
|Sintaxis / git diff --check|Correctos, JS y Python AST;0 cambios de producción|

No hubo fallos iniciales ni repeticiones en las baterías unitarias/E2E y las revisiones10/10 de B.6. Una verificación HTTP auxiliar tuvo primero una expresión mal escapada en el comando y luego un EACCES del sandbox; corregido el comando y autorizado el acceso local de lectura, los9 recursos respondieron200 y el script del enlace compiló. No fueron fallos del juego ni requirieron modificar archivos de producción. Se conservan exactamente los250 casos anteriores y329 unitarias; no se agrega ni debilita un test. La completa Edge250/250 pertenece a B.5: **no se ha ejecutado otra completa Edge en B.6**. Su comprobación actual es la revisión focal10/10. Fuentes remotas sustituidas por fallback en las pruebas; service workers bloqueados. Shell156.0.8078.4, Edge156.0.4314.58; escala1/localees-MX/zonareferenciaAmerica/Mexico_City, touch simulado. No equivalen a Android real.

Dentro de la completa Shell aprobaron20/20 C2,30/30 N04,40/40 del claro y5/5 V01, además de mochila, mapa horizontal y persistencia. No se capturaron errores en los diagnósticos de sus250 casos. No se reportó Target crashed. Las incidencias históricas conservan causa raíz abierta; este verde no las resuelve. Resultados/trazas iniciales guardados bajo test-results/p4b6-shell-full-evidence y JSON/logs propios, fuera de Git. [Validación](qa/p4b6/validation.json).

### Recorrido y accesibilidad actuales

[Shell](qa/p4b6/shell/review.json), [Edge](qa/p4b6/edge/review.json), [guion](qa/p4b6/review.mjs). Ambos recorren la actividad real sin controlar clock, playbackRate, currentTime o finalización de animación. Un listener de lectura registra antes del tap a Margarita que el estado era approaching y la selección Girasol; no se interpreta un cambio ya posado como retarget de vuelo.

Foco inicial en cierre; al deshabilitar Invitar pasa al posadero elegido. Cambio a Margarita, posado, Solo observar, reinicio, pausa/reanudación, teclado Tab/Enter/Espacio, Escape y salida nativa comprobados. Cierre aria-label «Volver a Ajustes» y retorno real a tab Ajustes/accesso QA enfocado. Movimiento reducido aterriza sin animación de vuelo. Checkpoints de bytes de todas las claves y Storage.setItem desde dentro del piloto hasta cerrar:0 escrituras/diferencias en esos recorridos. Preparar la muestra y abrir normalmente mochila mantienen sus guardados habituales en un origen ficticio, no una promesa de cero escrituras en todo el juego.

Seis tamaños:320×640,390×844,412×915,640×320,844×390 y768×1024. Cierre44×44 en todos, sin overlap con título ni overflow horizontal. Controles propios≥44px, alcanzables por scroll y hit test de habilitados. En horizontal Pausar/Volver a empezar pueden requerir desplazar el cuerpo; no se ocultan ni se eliminan acciones para hacerlas caber. Introducción14px, estado17–18px, nota12px, acciones14px; fuentes fallback de navegador, no escala de texto Android.

| Viewport | Mariposa dibujada CSSpx, reposo sin insets |
|---|---|
|320×640|24.36×16.54|
|390×844|30.87×20.96|
|412×915|32.91×22.35|
|640×320|26.31×17.86|
|844×390|36.24×24.60|
|768×1024|52.30×35.51|

Con insets390 top40/bottom24: cierre(x325,y71.875,w44,h44). Con844 left/right44/bottom21: cierre(x735,y23.719,w44,h44), extremo derecho779≤800. Los valores de env coinciden con los solicitados mediante Emulation.setSafeAreaInsetsOverride. La mariposa sigue dentro del SVG en las seis referencias. Las medidas coinciden entre canales. No sustituye un notch físico.

Pares nominales de colores existentes: tinta de botón#3c5745/papel#f1ecd9≈6.72:1; alas#d7b991/campo#b1c298≈1.02:1; cuerpo#69775b/campo≈2.51:1. Son pares opacos declarados, no certificación de todos los fondos, estados, transparencias o píxeles. **Las alas siguen con contraste bajo**; el cuerpo/trazo y mayor tamaño aportan definición, pero la apreciación personal continúa pendiente. No se cambia el arte ni se declara cumplido un contraste gráfico global.

### Seis referencias revisadas

[Guía de capturas](http://127.0.0.1:4372/revision/), [reproducción](qa/p4b6/README.md). Solo6 PNG nuevas, inspeccionadas visualmente por el agente:

- [Reposo320](qa/p4b6/evidence/320-idle.png): título usa dos líneas; cierre reservado, escena y botones accesibles.
- [Selección390](qa/p4b6/evidence/390-selected.png): marca/check/anillo de Girasol, flores canónicas reconocibles en revisión del agente.
- [Posado390](qa/p4b6/evidence/390-perched.png): Margarita elegida tras retarget, mariposa posada sin recorte.
- [Pausa390](qa/p4b6/evidence/390-paused.png): pausa nativa cerca del inicio del vuelo, controles deshabilitados y Reanudar distinguible.
- [Safe area390](qa/p4b6/evidence/390-safe.png): rectángulo seguro vertical simulado.
- [Horizontal844 reducido](qa/p4b6/evidence/844-safe-reduced.png): escena/controles en dos columnas y cierre dentro de insets laterales; herramientas inferiores por scroll.

Sin solapamientos involuntarios observados en esas imágenes; aterrizar sobre la flor es intencional. La ilustración conserva su lenguaje natural. Es valoración del agente, no respuesta de Isis. La quietud, agrado y deseo de repetir no se infieren de las capturas.

[Auditoría](qa/p4b6/source-audit.json):132 fuentes/tests/skills/configuración/dependencias intactos desde a0ffbb4; ningún archivo público nuevo ni edición del build/worker.61 referencias históricas regeneradas por la suite archivadas en test-results/p4b6-regenerated-historical y repuestas a HEAD sin reset/borrado. Las imágenes B.4 y el catálogo previo no se sustituyen.

## Juicio artístico y límites

La evaluación del agente distingue la identidad ilustrada (papel, verdes suaves, Girasol/Margarita canónicos, SVG de mariposa existente) de la aprobación personal. No se cambian colores, siluetas, trayectoria ni duración1800ms para esta fase. La ampliación1.4× y la salida «Volver a Ajustes» de B.4 se conservan.

La legibilidad del texto y la comodidad de los controles se revisan mediante tamaños, foco y alcance real por scroll. No se exige que todos los controles quepan simultáneamente en horizontal. Las comparaciones de color son pares declarados, no un examen exhaustivo de píxeles ni una certificación de accesibilidad. El contraste suave de las alas sobre el campo sigue siendo un punto para la valoración humana; mayor tamaño no implica que Isis ya las distinga satisfactoriamente.

No se mide FPS, energía, memoria prolongada ni fluidez Android en B.6. Se verifica flujo nativo, pausa y reducido, y se conservan contadores acotados de estructura. Las imágenes de pausa representan el instante alcanzado: no constituyen un baseline de píxeles reproducible entre ejecuciones. La variante B del río continúa QA y el original predeterminado.

## Aceptación humana — todas las respuestas pendientes

| Pregunta para la persona que revisa | Respuesta |
|---|---|
|¿Se entiende qué hacer?|Pendiente|
|¿La mariposa se distingue bien?|Pendiente|
|¿El movimiento resulta agradable?|Pendiente|
|¿Las flores se reconocen?|Pendiente|
|¿La experiencia se siente tranquila?|Pendiente|
|¿Se entiende cómo salir?|Pendiente|
|¿La repetirías?|Pendiente|

No se contestan por inferencia, por el resultado de las pruebas ni por la autorización de trabajar en B.6. El antecedente explícito del usuario fue «Aún no lo hemos revisado; dejar pendiente». No hay una respuesta posterior que lo revoque. La guía no envía ni guarda una encuesta; las respuestas pueden compartirse voluntariamente en el chat, sin notas personales ni información sensible.

## Android físico — no ejecutado

Sin una sesión de dispositivo accesible/autorizada; ADB no encontrado en PATH en esta revisión. Esto no prueba que físicamente no exista un teléfono conectado. No se instala ADB, conecta un dispositivo ni expone el servidor a la LAN. Los insets CDP, touch y resize no equivalen a notch, TalkBack, escala del sistema o suspensión reales. Esta URL solo sirve en el ordenador; hace falta acordar un acceso de prueba al dispositivo antes de ejecutar escenarios físicos.

Lista breve pendiente en un origen de QA autorizado: leer y actuar en vertical/horizontal; comprobar cierre con notch/safe areas; gesto táctil y retorno; escala de texto y TalkBack; pausa/reanudar y movimiento reducido; salir y regresar después de segundo plano. Registrar modelo/Android/navegador/condiciones y resultado sin datos personales. No afirmar rendimiento físico ni aceptación por emulación.

## Riesgos históricos y decisión

Los timeouts C2/V01 y el cierre histórico de renderer conservan los límites de B.5. Una nueva pasada verde no identifica su causa ni elimina el historial. No se modifican timeouts, workers, aserciones, driver o producción para esta aceptación.

- Técnica: registrar resultados actuales, incluso cualquier fallo inicial.
- Artística humana: pendiente de respuesta explícita a las siete preguntas.
- Android físico: pendiente; no sustituido por esta revisión.
- Rendimiento: sin nuevo benchmark ni promesa de FPS.
- Publicación: sin push/despliegue; el jardín publicado no cambia.

**Conservar el piloto QA.** Si la persona revisora lo aprueba y las comprobaciones físicas pendientes no identifican bloqueos, una fase posterior podrá proponer una entrada natural del claro al jardín, con autorización separada. No diseñar esa integración ni nuevas recompensas en esta fase. No confundir aceptación técnica de los recorridos con disfrute, tranquilidad o eficacia terapéutica.

MEMORIA/PRUEBAS/ROADMAP actualizados con el resultado observado. No hay commit B.6 ni publicación.
