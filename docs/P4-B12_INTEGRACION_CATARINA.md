# P4-B.12 — Integración local de El caminito de la catarina

02-11-2026, America/Mexico_City. Rama codex/p4-b12-integracion-catarina. B.11 revisada/validada y guardada exclusivamente en **b3605fe**, desde65f121a; no había cambios ajenos. B.12 sin commit, push, merge a main o publicación. AGENTS/MEMORIA, B.9/B.11, arquitectura, navegación/ciclo de vida/pruebas consultados. Skills jardin-arte-svg, jardin-qa-android y jardin-persistencia consultadas manualmente y aplicadas; sin dependencias nuevas.

## Aprobaciones humanas recibidas

B.10: arte/movimiento/patrones/variedad/edición/Deshacer/Reiniciar/experiencia aprobados, con comodidad de selección parcial. B.11 final recibido en esta solicitud:

| Aspecto | Respuesta |
|---|---|
|Seleccionar y cambiar cómodo|Sí|
|Mover/intercambiar claro|Sí|
|Cancelar fácil|Sí|
|Ubicación de controles|Sí|
|Catarina visible|Sí|

Sin observaciones adicionales. Aprobación artística y de usabilidad **para integración local**. No equivale a validación Android física ni autorización de publicación. La nueva integración de navegación se entrega para revisión.

## Acceso normal

[Guía local](http://127.0.0.1:4422/revision/) → Abrir jardín normal. La redirección va a `/`, sin flags QA, estados especiales o fixture. Entra al jardín; si aparecen las opciones Hola, Isis al volver, puedes cerrarlas o continuar con el acceso normal.

**Mochila → Mis cosas → Minijuegos: un ratito para mí → El caminito de la catarina.** La tarjeta es la quinta de la estantería, tras las cuatro existentes. Usa calm-game-card/calm-card-symbol y el generador catarinaSVG aprobado, con descripción «Compón un caminito de plantas y acompaña su paseo». Botón nativo con foco/activación y estilos existentes; min-height120px en móvil por calm-games.css. No se añade un destino, estación, colisión o desbloqueo en el mundo.

El acceso funciona con partida nueva y con progreso previo. Las fixtures son exclusivas de pruebas; no se requieren en el producto. El acceso QA anterior se conserva con preview=1 y clear-wings-pilot=1 en loopback, título QA y retorno a Ajustes. La ruta normal no necesita parámetros.

## Arquitectura reutilizada y archivos

- **calm-games.js**: recibe callback opcional onOpenCatarina y añade la tarjeta a home(). Reutiliza el SVG real, sin copiar prototipo/controlador. Las cuatro actividades existentes y GAMES/selector aleatorio no cambian: la catarina se ofrece mediante su tarjeta explícita.
- **phase-two.js**: coordina apertura de clearWings desde origen games o QA. El origen y scroll body/dialog son variables locales efímeras. Normal usa título sin QA y cierre/nombre accesible **Volver a Minijuegos**; QA conserva Volver a Ajustes. Se monta el mismo mountClearWings.
- Al salir normalmente por botón o Escape se reconstruye la estantería en el **mismo diálogo abierto**. Se localiza la tarjeta nueva por data-game=catarina, se enfoca con preventScroll y se restauran scrollTop de body/dialog. No se retiene una referencia al botón destruido ni se abre la mochila de Ajustes. Mis cosas permanece seleccionada.
- El evento cancel del diálogo solo se intercepta para catarina normal; las otras actividades conservan su comportamiento. Un cierre nativo externo también dispone el componente y vuelve a la estantería como respaldo.
- El callback genérico de cierre continúa con el guardado previo para otros paneles. El retorno de catarina usa stop({temporary:true}); evita un guardado añadido al volver a games. No hay navegación/router global nuevo.

**Componente aprobado íntegro:** clear-wings.js, clear-wings-core.js y clear-wings.css sin cambios. Siete plantas, nueve posiciones/seis patrones, edición/mover/intercambiar/retirar/undo, reinicio, curvas/velocidad/orientación/pausas, capas y movimiento reducido se conservan. Río/jardinería/mundo/normalizadores/restore/export están intactos.

Pruebas: tests/e2e/catarina-normal.spec.mjs nuevo (tres escenarios×5 proyectos); tests/helpers/persistence-fixtures.mjs enlaza catarinaSVG real al contexto VM, sin cambiar aserciones. Documentación: este informe, MEMORIA, ARQUITECTURA, MECANICAS, PERSISTENCIA, PRUEBAS y ROADMAP; herramienta/guía/evidencia en docs/qa/p4b12. Ningún recurso público nuevo: módulos ya incluidos en build/sw/workflow; docs/herramientas excluidas del build.

## Guardado y compatibilidad

No hay claves, campos, versiones o preferencias persistentes nuevos. Plantas/patrones/ruta/progreso de catarina siguen en memoria y se descartan al salir. No se llama a keep/onComplete para la nueva tarjeta, ni se crean recompensas o recuerdos.

La prueba compara **todos los valores de localStorage** y registra Storage.setItem desde la estantería ya abierta hasta el retorno: cero escrituras/valores diferentes durante catarina, tanto nueva como existente. Abrir la mochila/Minijuegos y cerrar otros paneles conserva sus guardados habituales anteriores; no se afirma que toda navegación general deje de guardar. Se revisaron stop, open y close reales para mantener ese límite.

La partida nueva se inicializa normalmente cuando no hay datos. El progreso ficticio previo contiene flores, recuerdo, diario, patos y rincón: se conserva byte a byte durante la actividad. Los formatos históricos de P1 no cambian; sus regresiones continúan en la suite. No hay migración necesaria. Los orígenes/puertos y el sitio público mantienen almacenamientos independientes.

## Ciclo de vida y recursos

No se monta la actividad en reposo del jardín ni al mostrar la tarjeta; solo se dibuja su ilustración estática al abrir la estantería. No se crea una animación o timer de tarjeta. El módulo ya era una dependencia de phase-two antes de esta integración.

Se reutiliza dispose antes de cambiar body, al cerrar o retornar. La señal AbortController/media listener y la única animación de cada tramo conservan su implementación. Origen/scroll no se guardan. Pausa manual/anfitrión/visibilidad siguen independientes; stop temporal no cambia motionPaused. Escape desde el componente y desde el botón de cierre cubre ambos recorridos. Reapertura vacía; navegación a otro minijuego y regreso funcionan.

Revisión de8 ciclos en seis contextos (3en390,1en los otros): al cerrar0 montajes/0 animaciones y listeners de window/document/dialog exactamente al baseline, sin filtros. Foco en tarjeta y scroll restaurado. No hay errores de página ni escrituras en las ventanas de actividad. Es una comprobación acotada de recursos, no una garantía de fugas a largo plazo o una auditoría FPS.

## Responsive y evidencia

Seis PNG seleccionadas, conservando todas las referencias anteriores:

| Tamaño | Estado |
|---|---|
|320×640|Estantería y tarjeta|
|390×844|Edición y safe areas sintéticas|
|412×915|Movimiento fijado/en pausa para captura|
|640×320|Movimiento reducido|
|844×390|Salida normal visible|
|768×1024|Regreso a tarjeta con foco/scroll|

Medidas en review-results.json: controles visibles≥44×44, cierre dentro del viewport, sin desbordamiento horizontal; scroll/foco, teclado y cleanup comprobados. En tamaños bajos sigue siendo necesario desplazarse; no se ocultan funcionalidades. Se mantienen contrastes/tipografía/clases de la estantería y componente aprobados. Safe areas sintéticas y captura no certifican notch/TalkBack/Android físico.

## Resultados iniciales y diagnóstico de pruebas

1. Primera unitaria: **347/351**. Cuatro pruebas de souvenirs fallaron con ReferenceError catarinaSVG: el adaptador VM elimina imports y no enlazaba el nuevo import real. Se añadió el símbolo real al import/contexto de la fixture. Ninguna aserción o regla de guardado cambió. Repetición **351/351**.
2. Primera focal390: **10/11**. El caso nuevo/QA no esperaba las opciones Hola, Isis al recargar una partida y quedó esperando la mochila detrás del diálogo.
3. Primera repetición normal: **1/2**. Se había supuesto incorrectamente que Hola también aparecía tras la primera entrada. Código game.js confirma que la preferencia de inicio se evalúa al cargar con entered=true, no al pulsar Entrar por primera vez. Test corregido: bienvenida inicial oculta tras Entrar y Hola esperado/cerrado solo al recargar. Sin cambio al onboarding del producto, flags/preferencias, sleeps o timeouts.
4. Repetición normal con ciclo de vida añadido: **3/3**. Partida nueva/existente, mezcla QA/normal, pausa/visibilidad/reducido, cierre nativo, foco/scroll y tres reaperturas.
5. Primera revisión responsive: **6/6**,8 ciclos, sin errores; archivada antes de reforzar medición de tarjeta/entrada por teclado. La revisión final y la suite se registran por separado.

| Validación final | Resultado |
|---|---|
|npm test tras enlazar dependencia VM real|351/351;15490.5816ms|
|npm run test:e2e · Shell|305/305;0 fallos/omitidas/flaky/retries;1020486.036ms (17.0min)|
|npm run test:e2e:known|5/5;13594.306ms|
|Edge focal320/390|22/22;144077.973ms; no completa305 Edge|
|Revisión final reforzada|6/6 tamaños,8 ciclos, incluida entrada de tarjeta con Enter; sin errores|
|npm run build|d25345c54fb3f994|
|Sintaxis JS, AST Python, JSON y git diff --check|Comprobados al cierre; validation.json|

Se conservan por separado347/351 iniciales, focal10/11, repetición1/2 y3/3. La completa305/305 y Edge22/22 aprobaron en su primera ejecución; no se convierten los fallos previos en aprobaciones iniciales. No se cambiaron timeouts, expect, workers, retries ni aserciones para aceptar regresiones. N04, mochila, mapa horizontal, río original/piloto B, jardinería, P1/persistencia y actividades previas aprueban en la suite.

135 fuentes protegidas sin cambios, incluido todo el componente de catarina. Las implementaciones restantes de calm-games y actividades de phase-two se compararon con B.11 y son idénticas. La única adaptación de pruebas previas enlaza el SVG real en la fixture VM; ningún assert anterior se elimina. Datos y trazas en results-summary.json/test-results/p4b12-*. Auditoría de fuentes/evidencias en source-audit.json/evidence-manifest.json.

Revisión reforzada: tarjeta entre264–376px de ancho y132.38–249.38px de alto según viewport; las8 salidas conservan foco/scroll, dejan0 raíces/0 animaciones y mantienen listeners de window/document/dialog exactamente al baseline. Seis PNG actuales; primera revisión archivada antes de regenerarlas, sin reemplazar catálogos históricos. Scroll medido con la misma geometría de estantería; si cambia la orientación el navegador acota el rango, y la rotación física permanece pendiente.


## Riesgos y recomendación

Android físico, TalkBack, navegación Atrás/suspensión/notch/escala de sistema, comportamiento SW instalado y rendimiento/batería reales siguen pendientes. No se instala ADB ni se expone LAN. Pruebas de navegador usan SW bloqueado/fuentes fallback; comprobaciones estáticas/PWA existentes se ejecutan con la suite/build. No se declara una publicación o cobertura física inexistente.

Los antecedentes C2/V01/renderer siguen documentados; una ejecución verde no resuelve su causa histórica. El acceso QA se conserva temporalmente por compatibilidad de diagnóstico, separado de la tarjeta normal. No hay recompensa, progreso o guardado nuevo.

Recomendación técnica: **conservar la integración local**, al no detectar regresiones en la validación final, y revisar el recorrido normal con la persona usuaria; registrar Android pendiente. Publicación requiere autorización posterior. No hacer commit de B.12 hasta revisar resultados, sin push/merge/despliegue.
