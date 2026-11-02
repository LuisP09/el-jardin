# P4-B.11 — Pulido de controles de la catarina

02-11-2026, America/Mexico_City. Rama codex/p4-b11-pulido-catarina. B.9 revisada y guardada exclusivamente en **65f121a**, desde cf5abc7; sus cambios estaban documentados/validados y no había trabajo ajeno. B.11 permanece local sin commit, push o publicación. AGENTS/MEMORIA, informes B.7/B.9, código/pruebas y skills jardin-arte-svg/jardin-qa-android consultados manualmente. Sin dependencias nuevas.

## Valoración humana P4-B.10

| Aspecto | Respuesta recibida |
|---|---|
|Giro natural|Sí|
|Patrones distinguibles|Sí|
|Variedad suficiente|Sí|
|Seleccionar/mover/intercambiar cómodo|Parcialmente|
|Deshacer intuitivo|Sí|
|Reiniciar comprensible|Sí|
|Editar durante marcha natural|Sí|
|Tranquila y repetible|Sí|

Sin observaciones adicionales. **Aprobación artística recibida**, con usabilidad de controles pendiente de revisión focalizada. No se transforma en autorización de integración normal ni publicación. La evaluación nueva de B.11 sigue pendiente.

## Diagnóstico comprobado

- En móvil, las herramientas de edición estaban después de tablero, caminar/pausa/reinicio, estado y resumen; la separación vertical medida fue342.09px en320 y232.89px en390/412. No implica que el diseño paralelo de escritorio tuviese ese mismo problema: allí estaban en otra columna.
- El intercambio se explicaba genéricamente; los destinos no indicaban antes de tocar si se movería o intercambiaría.
- Elegir origen destacaba el anillo, pero aria-pressed seguía indicando el lugar de la última edición, no necesariamente el origen.
- Tras mover se volvía a colocar sin una confirmación que nombrase la próxima herramienta.
- Reproducción B.9 desde Git: Deshacer deshabilitaba el botón enfocado y document.activeElement terminaba fuera de los lugares (null en las6 medidas). El historial era correcto; el problema era el foco.
- El tamaño de botones no fue causa confirmada: los controles medidos ya alcanzaban44×44. No se inventa necesidad de drag o reducción del número de clics.

## Cambios pequeños implementados

1. Herramientas y guía de edición directamente bajo el tablero, a8px en los seis tamaños. La selección de tipos se conserva antes del tablero en móvil.
2. Mismo flujo: **Mover o intercambiar → origen → destino**. Los destinos vacíos muestran Mover aquí; los ocupados Intercambiar; el origen muestra Origen y aria-pressed coherente. Nombres accesibles describen planta/lugar de origen y operación.
3. Cancelar selección explícito, además de volver a tocar el origen; no cambia composición ni historial. Elegir otra herramienta cancela selección anterior.
4. Confirmación tras mover/intercambiar y próxima acción: «Planta movida. Margarita · toca un lugar…». El regreso automático a colocar ya existía; se conserva, ahora visible. La nota polite cambia solo cuando cambia su texto.
5. Activar la herramienta enfoca la primera planta existente. Flechas navegan entre lugares del tablero, sin saltar de fila lateralmente; Tab y Enter/Espacio continúan disponibles. No se interceptan flechas fuera del componente.
6. Deshacer mantiene exactamente una edición y devuelve foco a un lugar válido antes de continuar. No se modifica su modelo/historial.

La inspección posterior identificó que las etiquetas podían tapar parte de la catarina. Se movió el **mismo grupo SVG** a un viewport superpuesto de idéntico viewBox/escala (un nodo SVG adicional), encima de las ayudas con pointer-events:none. No cambia contenido, pose, coordenadas ni cálculos de movimiento; las casillas siguen recibiendo los toques. Se añadió una regresión de orden de capas y paso de entrada. El personaje puede cubrir una parte de una ayuda al cruzarla: prioridad deliberada a su visibilidad, con nombres accesibles/guía completa conservados; comodidad pendiente de revisión humana.

Sin confirmación adicional obligatoria, gestos nuevos, arrastre, atajos globales o mecánicas nuevas. Los marcadores son texto HTML dentro de botones ya existentes, sin alterar hitboxes/posiciones.

## Contratos preservados y archivos

Producción modificada únicamente: **clear-wings.js y clear-wings.css**. clear-wings-core.js íntegro, incluidas siete plantas/nueve posiciones/seis patrones, reglas de edición/undo, walkPath/walkFrames. Arte de catarina/plantas y funciones de animación/pausa/reducido conservados. phase-two.js, acceso QA, retorno a Ajustes, mundo, río, jardinería, dependencias, formatos de guardado, build/sw/workflow intactos. Ningún archivo público nuevo.

Documentación actualizada: MEMORIA.md, docs/MECANICAS.md, docs/PRUEBAS.md y docs/ROADMAP.md, además de este informe.

Pruebas: nuevo tests/e2e/catarina-controls.spec.mjs (dos escenarios×5 proyectos); tests/e2e/catarina-responsive.mjs cambia solo el directorio de PNG a test-results, sin modificar aserciones. El resto de cobertura se conserva. Herramientas/evidencia: docs/qa/p4b11/{serve.py,review.mjs,index.html,README.md},12 PNG y JSON de auditoría/resultados. Fuera del build público.

## Comparaciones y medidas

[Guía local](http://127.0.0.1:4412/revision/) → Abrir piloto → Mochila → Ajustes → Probar El caminito de la catarina (QA).

review.mjs recorre la actividad real con fixtures ficticias y6 tamaños:320×640,390×844,412×915,640×320,844×390,768×1024. Antes suministra el JS/CSS B.9 desde Git al navegador; no modifica archivos del repositorio. Después usa la versión B.11. Fuente4 seleccionada, girasol4/margarita6, mismo navegador/escala y fuentes fallback.12/12 escenarios aprobados,12 PNG, sin errores de página. Se preservan referencias anteriores.

Todos los objetivos visibles medidos ≥44×44, sin overflow horizontal ni desbordamiento del texto de las ayudas; cierre dentro del viewport. Nueve indicaciones contextuales en después. Foco tras Deshacer: null antes, lugar4 después en los seis tamaños. Herramientas a8px del tablero en después. Cierre deja0 montajes/0 animaciones; reapertura vacía y Escape/foco a Ajustes, bytes/escrituras intactos. Ver review-results.json.

En horizontal320px de alto y otros tamaños cortos sigue siendo necesario scroll; no se ocultan funciones para hacerlas caber. Movimiento reducido/pausa y safe areas sintéticas se cubren además con las pruebas existentes; no son Android/TalkBack reales. La nueva asociación visual necesita revisión humana de comodidad.

## Validación

- npm test inicial: **351/351**, sin cambios al modelo o pruebas unitarias.
- Primera focal390: **16/16**, sin fallos/repeticiones.
- Revisión comparativa: **12/12**, sin fallos/repeticiones.

| Primera validación completa anterior a la corrección de capa | Resultado |
|---|---|
|npm test|351/351;10314.1853ms|
|npm run test:e2e · Shell|290/290;0 fallos/omitidas/flaky/retries;781221.429ms (13.0min)|
|npm run test:e2e:known|5/5;7147ms|
|Edge focal320/390|16/16;94752.268ms; no completa290 Edge|
|npm run build|14ccd2fd73f18a13|
|Sintaxis JS, AST Python, JSON, git diff --check|Comprobados al cierre; validation.json|

No fallos iniciales en esas baterías. La detección visual de superposición motivó una nueva validación, sin debilitar aserciones. Los resultados se conservan por separado en results-summary.json y test-results/p4b11-*. N04, mochila, mapa horizontal, ambos ríos, guardado protegido y piloto aprueban en la completa Shell. No se modificaron timeouts, workers, retries o aserciones de comportamiento. Las nuevas regresiones se limitan a contexto/cancelación/foco/flechas/edición de controles. Comparaciones y apertura/cierre no escriben almacenamiento.

Auditoría:134 fuentes protegidas intactas. Se compararon además segmentos completos de arte, animación/pausa y gate con B.9; sin diferencias. El modelo y la integración anfitriona están íntegros. No se instala nada ni se cambian archivos públicos listados: JS/CSS existentes ya forman parte del build. Seis comparaciones antes/después se conservan sin reemplazar referencias históricas. No se midió FPS ni se extrapola a Android. La corrección añade un viewport SVG decorativo; su coste de composición en Android físico no se ha medido.


### Corrección de superposición y validación definitiva

La primera revisión geométrica12/12 no detectaba oclusión del personaje; la inspección visual sí. Tras corregir la capa: focal de controles/tamaño/safe areas **5/5** y comparación responsive **12/12**, sin errores. Las doce PNG actuales muestran la corrección. Las PNG B.11 previas a la capa se regeneraron antes de archivarlas completas (0/12 coinciden con su manifiesto inicial); se conservan sus hashes/logs y la limitación en test-results/p4b11-pre-layer-review. No se presenta esa carpeta como un catálogo inicial recuperable. Las referencias históricas B.7/B.9 se conservan desde Git sin diferencias.

| Validación definitiva posterior a la corrección | Resultado |
|---|---|
|npm test|351/351;10237.9912ms|
|npm run test:e2e · Shell|290/290;0 fallos/omitidas/flaky/retries;759833.502ms (12.7min)|
|npm run test:e2e:known|5/5;8826.762ms|
|Edge focal320/390|16/16;101339.514ms; no completa290 Edge|
|npm run build|6a94ecdb91ed469c|
|Sintaxis, AST Python, JSON, git diff --check|Comprobados al cierre, ver validation.json|

Se repitieron las baterías por un defecto detectado visualmente, no para convertir fallos en aprobaciones. Ambos resultados completos se mantienen separados. La repetición definitiva no registra fallos, retries o aserciones suavizadas. N04, mochila, mapa horizontal, ambos ríos, guardado y cierre/reapertura siguen aprobando. La actividad continúa como QA. Recursos locales al cerrar:0 montajes/0 animaciones; no se afirma ausencia de fugas a largo plazo o rendimiento Android.


## Plan de integración normal — NO implementado

**Entrada recomendada:** Mochila → Mis cosas → Minijuegos: un ratito para mí → tarjeta El caminito de la catarina. El acceso existente data-phase-open=games de index.html y la estantería calm-game-shelf de calm-games.js permiten presentarla como otra actividad opcional sin crear un destino/obstáculo del mundo. No añadir una entrada de WORLD ni progreso/desbloqueo.

**Propietarios:** phase-two.js coordina dialog/montaje/cierre, calm-games.js es dueño de la estantería y navegación de minijuegos, clear-wings.js/core/css siguen dueños de la actividad. Preferir un callback explícito de acceso en createCalmGames, sin acoplar el modelo a DOM global ni duplicar renderer. No basta añadir una clave a GAMES: open(id) necesita un manejador y una política de retorno coherentes.

**Retorno:** conservar origen de apertura solo en memoria (QA Ajustes frente a normal Minijuegos). Un acceso normal debe volver a la estantería y enfocar su tarjeta; Escape/salida QA continúan regresando a Ajustes. Hoy el cierre clearWings está acoplado a qaWings y solo reabre mochila si existe ese botón: es un riesgo concreto a resolver en esa fase. Definir copy normal de salida y título sin «QA» solo para esa entrada; conservar el título/retorno QA aprobado.

**Ciclo de vida:** dispose antes de vaciar body, al cambiar de actividad y al cerrar; mantener pausa/manual/anfitrión/visibilidad y media listener. Preservar una animación y la limpieza de rutas/tickets. No reutilizar un root viejo ni abrir dos dialogs. Evitar onComplete/recompensa: createCalmGames recibe onComplete para reacción, pero esta actividad no necesita completado obligatorio o trofeo.

**Persistencia/partidas:** no se necesita guardar composición o preferencia QA para integrar el acceso. Mantener sesión vacía al volver a entrar. Así no hay migración ni claves/versiones nuevas. Revisar stop/save/close: phase-two.open usa stop({temporary:true}) para el piloto y close evita save; conectar el nuevo acceso no debe convertir la composición en progreso ni sobrescribir guardados. Si en futuro se desea conservar composiciones, requiere alcance y diseño de persistencia separados, no se asume aquí.

**Gate y recursos:** mantener el gate QA ahora. Una fase autorizada podrá separar acceso QA/normal con retorno específico; no eliminarlo por inercia. Los módulos/CSS ya forman parte de build/precaché/workflow; cualquier recurso nuevo futuro debe revisarse. Integración local y publicación son autorizaciones distintas.

**Criterios previos:** revisión humana focal de seleccionar/mover/intercambiar; Android real (touch, orientación, notch, escala, Atrás/suspensión) explícitamente pendiente; mantener N04/río/mochila/mapa y fixtures históricas. Después, integración mínima con pruebas de ambos orígenes/retornos, cierre sin residuos/no escrituras y compatibilidad offline. Sin ampliar contenido o mecánicas.

## Riesgos y decisión

Aprobación artística B.10 conservada. B.11 requiere valorar si el contexto y herramientas cercanas resuelven la respuesta parcial. La ayuda sobrepuesta a las casillas y el personaje comparten área durante la selección; la capa del personaje tiene prioridad y no toma entrada, sin alterar arte ni geometría; revisar su comodidad en móvil real. Android físico/TalkBack no ejecutados. Los antecedentes C2/V01/renderer permanecen documentados, no se declaran resueltos por una pasada verde. Conservar acceso QA; no publicar ni commitear B.11 hasta revisar resultados.
