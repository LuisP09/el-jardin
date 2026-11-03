# P4-D.5 — Piloto QA de Impresiones de hojas

2 de noviembre de 2026, America/Mexico_City. Rama `codex/p4-d5-piloto-impresiones`. D.1 en317e8f0 y D.3 preservada tras revisar alcance y resultados en **d504830**. No cambios ajenos descartados. D.5 sin commit, push, merge ni publicación.

## Aceptación D.4 y alcance

Respuesta humana explícita: ocho sí (seleccionar/colocar, mover/intercambiar, cambiar tipo, quitar/cancelar, nueve suficientes, preferencia nueve frente a doce, huella clara/atractiva, tranquila/creativa/repetible), ninguna observación. Autoriza piloto QA local, no tarjeta normal ni publicación. Se conservan tres hojas, nueve lugares, tinta/escala/ángulos de D.3. Sin guardados, exportación, recompensas, nuevas especies o posiciones.

## Arquitectura y acceso

`leaf-prints-core.js`: único modelo; `leaf-prints-art.js`: adaptador aprobado de gardenIcon/bloomSVG; `leaf-prints.js`: renderer/controles/dispose; `leaf-prints.css`: reglas acotadas a componente y diálogo data-place=leafPrints. Los tres .mjs de D.3 reexportan canónicos y su CSS importa el compartido: ninguna segunda lógica. Launcher/landing/servidor del prototipo quedan de desarrollo. Doce permanece candidata exclusivamente en muestra; el host monta nueve sin leer layout por URL.

`phase-two.js` añade título, gate, montaje y cierre al diálogo existente. Acceso **Mochila → Ajustes → Probar Impresiones de hojas (QA)**, exclusivamente loopback con `preview=1&leaf-prints-pilot=1`. No destinos ni tarjeta en Minijuegos. Apertura temporal, scroll capturado de Ajustes/mochila; cierre o Escape dispone y retorna al mismo acceso, nombre «Volver a Ajustes», sin cerrar la mochila. game.js amplía únicamente los dos predicados de actividad temporal: evita guardados/blur incidentales durante el piloto; escritores/formatos intactos.

Recursos canónicos en listas de build/worker, índice, sintaxis de workflow y prueba offline; docs/prototipos fuera de precaché. Incluir archivos públicos para resolver imports no es desplegar el piloto.

## Interacción y accesibilidad

Vacío coloca y permite continuar; hoja ocupada selecciona con ✓/aria-pressed; destino vacío mueve o ocupado intercambia sin perder tipos. Paleta única cambia la seleccionada; Quitar libera y enfoca origen, Cancelar conserva composición. Mover/intercambiar vuelven a colocar. Imprimir con una hoja basta; mapa/transform se preservan y solo cambia arte a tinta. Volver a editar conserva todas; Reiniciar vacía, pincel oval y selección nula. Escape sale siempre; flechas/Home/End navegan sin colocar, Enter/Espacio actúan. Foco inicial en cierre; componente incrustado evita cabecera/cierre duplicados.

Estático: pausa/reducido/visibilidad no requieren otro bucle. Sin nuevos timers/rAF/MQL/listeners globales; dos eventos locales abortados por dispose. El anfitrión conserva sus eventos normales. La composición no se serializa y reabrir empieza vacía. No atribuir todos los timers del jardín al componente.

## Validación inicial y final

Primera unitaria:358/379,21 fallos ReferenceError por nueva dependencia ausente en fixture VM. Se añadió import/inyección real en tests/helpers/persistence-fixtures.mjs, sin tocar aserciones ni normalizadores. Segunda:380/380, incluida nueva regresión gate local. Se añade después una comprobación de identidad de exports para impedir duplicar modelo/renderer/arte. Primera focal Shell390:4/4,48.9s; incluye seis tamaños, touch/teclado, impresión, cierre/foco/scroll y recursos. Se conservan resultados iniciales y repeticiones separados. Resultados finales a continuación.

## Riesgos y decisión

Android físico, TalkBack, botón Atrás, ergonomía/escala de fuente del sistema no ejecutados; emulación e insets no los sustituyen. No instalar ADB ni exponer servidor. No declarar resuelta intermitencia histórica catarina/C2/V01/renderer por ejecuciones verdes. Aprobación D.4 del prototipo no equivale a aceptación de la integración: revisar retorno a Ajustes y ergonomía en host antes de proponer acceso normal. El río original sigue predeterminado y B solo QA, catarina/Miradas sin cambios.


## Ajustes verificados durante integración

Los estilos del diálogo anfitrión teñían los textos secundarios y el fondo respecto al prototipo. Se acotan fondo#e2e8d3 y texto#293f38 del taller, sin modificar estilos de otras actividades. La mochila desplaza .inventory-content: la primera instrumentación miraba pocket-settings (valor0), de modo que no demostraba preservar el scroll real. Se corrige captura/restauración y aserción para el contenedor efectivo. Se conserva el registro preliminar y se ejecuta de nuevo el estado final. Sin cambios de mecánicas o incremento de timeout.


## Registro adverso focalizado

Primera batería Shell20/20 (3.7min). Primera Edge15/20 (5.1min): edición en390,768,1366 y composición completa en768,1366 agotaron30s. No hubo aserciones funcionales fallidas previas. Traces archivadas en test-results/p4d5-edge-initial antes de volver a ejecutar; distintos puntos finales: screenshot/limpieza, click de selección o reset. Llamadas individuales más costosas observadas1.2–2.0s de navegación; no un único wait bloqueado. Se confirma presupuesto acumulado agotado, no causa raíz del enlentecimiento de entorno.

Test ajustado sin cambiar el timeout: gate/ausencia de tarjeta en caso independiente; detección touch una vez por página en lugar de por toque; composición completa agrupada por tipo, con los nueve toques reales y la misma composición final, evitando seis selecciones redundantes de pincel. Aserciones de estado/transform/limpieza/persistencia intactas. No se aceleró el juego ni se forzó estado. La primera Edge precede al cierre del ajuste CSS/scroll; las finales verifican el código congelado y no sustituyen el registro adverso.


## Límites de los instrumentos

El observer de reposo cubre solo el componente durante300ms; no mide todas las mutaciones del jardín. CDP inspecciona una raíz separada que el test retiene intencionadamente antes de desmontar: cero listeners/niños en ella no equivale a medir heap liberado. El contexto se descarta al acabar. Animaciones se enumeran con getAnimations(subtree); ausencia de timers propios se comprueba en las fuentes del componente, sin atribuirle rAF/timers del anfitrión. No se midieron FPS, memoria de dispositivo ni TalkBack. Eventos garden-motion/blur/visibilitychange son simulados, no suspensión Android real.


En horizontales cortas el papel conserva scroll vertical propio: los nueve lugares son operables sin encoger targets/hojas, pero no siempre caben todos simultáneamente con cabecera y herramientas. La huella conserva toda la geometría dentro del papel; eso no significa que todo el papel esté visible a la vez en320px de altura. Las acciones esenciales quedan en el lateral. Se documenta este compromiso, no se rediseña la distribución aprobada.


## Primera validación completa (antes del ajuste de orientación)

|Comprobación|Primera ejecución / resultado final|
|---|---|
|Unitarias|358/379 por fixture VM incompleto →380/380 →**381/381** tras añadir la identidad de reexports|
|Piloto Shell|Focal inicial4/4 en390; preliminar20/20; final **25/25 dentro de la suite completa**, código y aserciones finales|
|Piloto Edge|15/20 inicial →**25/25** con recorridos del test ajustados y mismas aserciones/30s|
|Juego Shell completo|**353/360** inicial,37.8min; siete timeouts existentes de catarina, no una suite completamente verde|
|Repetición exacta de esos siete|**7/7**, sin cambiar producción, tests existentes, retries o timeouts|
|Regresiones conocidas|**5/5**|
|Prototipo compartido|**36/36 Shell**,43.5s; **36/36 Edge**,55.9s|
|Build|**82eba22ffee44aac**, local; muestra/docs fuera de _site/precaché|
|Sintaxis/diff|15 módulos Node y Python válidos; git diff --check sin errores|

Los25 casos integrados finales son cinco escenarios×cinco proyectos del runner. El escenario responsive de390 recorre también640×320 y844×390, además de320/390/412/768; no se presenta como seis dispositivos físicos. Fuentes fallback, escala1, dos workers, cero retries. Edge es el canal msedge instalado en ejecución automatizada sin ventana; no Android.

### Siete casos originales que agotaron el presupuesto

|Proyecto|Test exacto|Repetición|
|---|---|---|
|chromium-320x640|B9 seven plants, new previews, one-step undo and restart preserve composition|Aprobada, mismo test|
|chromium-320x640|B2 responsive real-dialog evidence, safe layout and long text|Aprobada, mismo test|
|chromium-320x640|B7 horizontal 640x320: same states and tactile controls|Aprobada, mismo test|
|chromium-390x844|B7 horizontal 640x320: same states and tactile controls|Aprobada, mismo test|
|chromium-412x915|B7 horizontal 640x320: same states and tactile controls|Aprobada, mismo test|
|chromium-412x915|B7 horizontal 844x390: same states and tactile controls|Aprobada, mismo test|
|chromium-768x1024|B7 horizontal 640x320: same states and tactile controls|Aprobada, mismo test|

Diagnóstico acotado: los siete mensajes son de presupuesto30s; browser-diagnostics no registró errores en ninguno. Sus archivos existentes y producción de catarina permanecen intactos. Se observó variabilidad entre suite y grupo, no se determinó la causa del enlentecimiento ni se declaró resuelto el antecedente C2/V01/renderer. Repetir satisfactoriamente no transforma353/360 en360/360. Traces iniciales y repetidas conservadas en test-results/p4d5-game-initial-artifacts y p4d5-repeat-final-*-artifacts, fuera de Git.

El primer intento de repetición seleccionó0 tests en cuatro grupos por rutas Windows interpretadas como expresiones regulares. Se conservaron sus logs y se corrigieron los argumentos a barras normales; no se contabiliza como pruebas aprobadas. Después se ejecutaron realmente3+1+2+1=7 casos, todos aprobados. Ningún timeout/aserción del juego se relajó.

N04, mapa horizontal, mochila, Minijuegos, Miradas, río original/piloto, jardinería, guardado y restauración aprobaron sus escenarios de la suite. Las siete excepciones se limitan a catarina y quedan separadas del piloto nuevo. No hubo correcciones de otras actividades.

## Métricas y evidencia

Solo componente: vacío **33 nodos SVG/85 descendientes DOM**; una hoja **34/86**; impresión completa **42/94**. Tres definiciones compartidas y un use por hoja;0 filtros/animaciones,0 mutaciones en300ms de reposo, raíz desconectada vacía y0 listeners locales tras cerrar. Fuentes sin timers/rAF propios. Launcher QA y eventos normales del anfitrión permanecen, registrados una vez.

Ocho clicks reales medidos en revisión local: dispatch desde captura hasta último listener bubble, mediana **0.75ms**, rango **0.2–1.2ms**, en Shell156. Se excluyen esperas de actionability de Playwright, Paint/Layout/composición asíncronos; no es FPS ni benchmark Android ni comparación de optimización. Registros de mutación por acción disponibles, no se afirman mejores tiempos generales.

[Validación estructurada](qa/p4d5/validation.json), [focales y medidas responsive Edge](qa/p4d5/focused-results.json), [repeticiones](qa/p4d5/repetitions.json), [timeouts iniciales](qa/p4d5/initial-timeouts.json), [auditoría de fuentes](qa/p4d5/source-audit.json), [mediciones de revisión](qa/p4d5/review.json).

Doce capturas nuevas en [evidence](qa/p4d5/evidence/): [entrada](qa/p4d5/evidence/entry-settings.png), [vacío](qa/p4d5/evidence/empty.png), [selección](qa/p4d5/evidence/selected.png), [parcial](qa/p4d5/evidence/partial.png), [mover](qa/p4d5/evidence/moved.png), [intercambio](qa/p4d5/evidence/swapped.png), [tinta](qa/p4d5/evidence/impression.png), [editar](qa/p4d5/evidence/back-edit.png), [retorno](qa/p4d5/evidence/returned-settings.png), horizontales[640](qa/p4d5/evidence/640x320-horizontal.png)/[844](qa/p4d5/evidence/844x390-horizontal.png) y [papel desplazado640](qa/p4d5/evidence/640x320-impression-scroll.png). Se verificó por controles reales llenar nueve en horizontal y alcanzar el último lugar, y que layout=12 no cambia los nueve del host.

27 referencias históricas regeneradas por los tests se archivaron en test-results/p4d5-regenerated-historical y repusieron por bytes Git exactos. No se modifican catálogos anteriores.46 de50 fuentes anteriores idénticas; solo game.js/phase-two.js/index.html/sw.js cambian para conexión y recursos. Model/arte aprobados iguales (rutas de import en arte adaptadas); catarina/Miradas/río y escritores de persistencia sin cambios. No nuevas dependencias.

## Archivos y revisión

Nuevos: leaf-prints-core.js, leaf-prints-art.js, leaf-prints.js, leaf-prints.css; tests/e2e/leaf-prints-pilot.spec.mjs; informe y docs/qa/p4d5 (evidencia, métricas y review.mjs). Modificados: phase-two.js/game.js para conexión/guardas, index/build/worker/workflow para recursos, wrappers/CSS/allowlist/README del demo, fixture VM y pruebas unitarias/offline. Documentación temática y MEMORIA actualizadas. No se copia la página de demostración a producción.

[Revisar piloto](http://127.0.0.1:4482/?preview=1&qa=world&leaf-prints-pilot=1). Si aparece bienvenida, entrar al jardín; **Mochila → Ajustes → Probar Impresiones de hojas (QA)**. Elegir tipo/tocar, seleccionar/mover/intercambiar, paleta/Quitar/Cancelar, imprimir/editar/reset, Volver a Ajustes o Escape. Servidor loopback: `python -u -X utf8 docs/qa/serve-baseline.py --port 4482` tras build. Prueba ficticia aislada opcional: abrir primero /qa/world en ese origen y después la URL del piloto; esto solo debe hacerse en un contexto de prueba, nunca sobre partidas reales. review.mjs crea su propio contexto efímero.

**Decisión recomendada: conservar como piloto QA local.** La aceptación humana D.4 cubre diseño/experiencia del prototipo; falta aceptar su navegación integrada y Android/TalkBack físicos. Antes de proponer una tarjeta normal, revisar estas condiciones y la intermitencia general; no atribuir los siete timeouts a una causa nueva sin evidencia. D.5 no se commitea ni publica.


## Regresión confirmada y corregida: retorno después de rotar

La revisión suplementaria390×844→640×320 comprobó un fallo real: cerrar devolvía el foco a qa-leaf-prints, pero su ratio de viewport era0. Restaurar el scroll antiguo no siempre era viable con la nueva altura. Registro original en test-results/p4d5-rotation-return.txt, build82eba22ffee44aac. Corrección única en la rama wasPrints del cierre: después de restaurar foco/scroll, scrollIntoView nearest/instant para garantizar visibilidad sin animar. No cambia otros cierres ni el modelo/arte.

Unitarias después del ajuste381/381; build local **4d1189f500bbcc92**. Primera focal Edge reforzada24/25: en320 con nuevas safe areas el botón ya era visible, pero la aserción antigua exigía el mismo scroll numérico pese a que el espacio útil había cambiado. Se conserva la traza en test-results/p4d5-rotation-exact-scroll-initial. La regresión ahora calcula el scroll más próximo al anterior que deja el botón totalmente dentro del panel: exacto cuando es viable, mínimo ajuste si no. También exige foco y visibilidad en viewport, sin excepciones por proyecto ni eliminación de acciones.

Comprobación específica de insets320:1/1. Focal actual Edge **25/25**,2.8min, con retorno tras rotación/insets y el resto de aserciones originales. Nueva suite completa sobre4d1189f500bbcc92 cerrada con360/360; los resultados previos353/360+7/7 se conservan y no se presentan como su resultado. El prototipo36/36 por navegador sigue correspondiendo a los mismos tres módulos canónicos/CSS, que no cambiaron con la corrección del cierre del host.

Para Android físico queda revisar touch de nueve lugares/Quitar/Cancelar, safe areas y escala de texto del sistema, abrir en vertical/cerrar tras girar, suspensión/reanudación, botón Atrás y nombres con TalkBack. [Guía física existente](../REVISION_CON_ISIS.md). No ejecutado ni sustituido por emulación.


## Cierre actual — código4d1189f500bbcc92

La última corrección se validó de nuevo con la suite completa, no solo con la focal. Resultado final:

|Validación|Resultado|
|---|---|
|npm test después de la corrección|**381/381**|
|npm run test:e2e, código actual|**360/360**,25.9min, cero retries|
|Piloto Shell actual, incluido en completa|**25/25**|
|Piloto Edge actual, focal reforzada|**25/25**,2.8min|
|npm run test:e2e:known actual|**5/5**,13.6s|
|Prototipo compartido, mismos módulos/CSS|**36/36 Shell y36/36 Edge**|
|Build actual|**4d1189f500bbcc92**, exclusivamente local|
|Retorno tras rotación|Foco y acceso visibles; mínimo scroll necesario; ver [captura640](qa/p4d5/evidence/640x320-returned-settings.png)|

Se mantienen381 unitarias:379 anteriores más gate y prueba de identidad de reexports.360 E2E:335 anteriores más25 integradas. Los resultados antiguos353/360, siete repeticiones aprobadas, primera Edge15/20 y comprobación24/25 por expectativa de scroll no viable siguen documentados. La última360/360 no prueba resuelta la causa histórica del enlentecimiento. Sin cambios en los tests antiguos, timeouts o cantidad global de workers. No atribuir la diferencia37.8→25.9min a una optimización del juego.

La evidencia final contiene13 capturas, incluida devolución visible en horizontal. El helper verifica además llenar e imprimir nueve por touch en640 y que layout=12 no cambie el host de nueve. La revisión humana de D.4 sigue siendo aprobación del prototipo, no aceptación automática de la integración. Android/TalkBack físicos pendientes.

Medición acotada actual:33/85 SVG/DOM en vacío,34/86 con una hoja y42/94 en impresión completa;0 filtros/animaciones y limpieza sin raíces/listeners. Ocho dispatch de edición: mediana0.6ms, rango0.3–1.5ms en Shell156. No Paint/Layout/FPS ni Android. Los registros anteriores se conservan en validation.json.

URL actual para recargar la revisión: [piloto QA](http://127.0.0.1:4482/?preview=1&qa=world&leaf-prints-pilot=1&review=d5-focus). Sin commit D.5, push, merge o publicación. Mantener QA y revisar integración humana/Android antes de proponer acceso normal.

Comprobación final de entrega:15 módulos JavaScript y servidor Python con sintaxis válida, git diff --check limpio, memoria histórica íntegra y staging vacío. Las19 referencias históricas regeneradas en la última completa se archivaron aparte en test-results/p4d5-final-regenerated-historical y repusieron por bytes Git; las27 del ciclo anterior siguen preservadas. Dependencias sin cambios y recursos actuales de _site coinciden con las fuentes. HEAD continúa en d504830; rama codex/p4-d5-piloto-impresiones, sin commit D.5.
