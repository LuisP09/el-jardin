# P4-C.4 — Corrección de Elegir detalle e integración local de Miradas

02-11-2026, America/Mexico_City. Preparación: AGENTS/MEMORIA, informes C.1/C.2/B.12, arquitectura de Minijuegos, código y skills jardin-arte-svg/jardin-qa-android consultadas manualmente. C.2 revisada contra su alcance y resultados, guardada exclusivamente en **9855a13**, desde1936362. Sin cambios ajenos ni staging previo. Rama `codex/p4-c4-integracion-miradas`. C.4 sin commit/push/merge/publicación.

## Revisión humana C.3 recibida

Encontrar/abrir desde Ajustes: parcialmente. Arte de los cuatro detalles, conjunto/ampliación móvil, interacción general, cierre/Escape, continuidad de mochila y deseo de entrada en Minijuegos: sí. Observación literal: **«Elegir detalle no hace nada»**. Esta observación prevalece sobre la aprobación general; no se interpretan tests previos como prueba suficiente de claridad.

## Diagnóstico reproducido antes de modificar

`miradas.js`, callback `[data-look-choose]` → `chooseFocus()`: enfoca la opción actual y ejecuta scrollIntoView nearest. No modifica modelo, DOM, SVG ni mensaje. En390×844 las cuatro opciones ya eran visibles. Mouse, touch y teclado entregan el evento y cambian el foco al girasol actual, pero HTML, selección, viewBox y estado visible permanecen idénticos. No hay evidencia de superposición ni de evento perdido; es una falta de respuesta perceptible coherente con lo reportado. Prototipo C.1 y piloto C.2 comparten este controlador, por lo que la causa es común.

[Evidencia estructurada original](qa/p4c4/diagnosis.json), [antes](qa/p4c4/evidence/choose-before-c2.png), [tras activar C.2](qa/p4c4/evidence/choose-after-c2.png). Los tests anteriores solo exigían foco al seleccionar; no demostraban un efecto visible del botón.

## Corrección localizada

El mismo botón abre un **modo explícito de selección**, con las cuatro opciones existentes, selección activa, instrucción visible y aria-pressed/aria-controls. Oculta temporalmente la observación y cambia su etiqueta a Volver a observar. No altera selección/encuadre hasta que se elige una opción. Acercar queda deshabilitado únicamente durante esa elección. Seleccionar restaura la observación, refleja el SVG/aria-pressed, conserva la vista elegida y enfoca Acercar/Volver al conjunto para acceso directo. El botón permite cancelar la elección sin cambiar datos; Reiniciar sale del modo y restaura el girasol/conjunto. Escape conserva la salida de la actividad. Ningún cambio de arte, catálogo, encuadres, recompensas o datos persistentes.

El estado choosing pertenece al renderer de sesión, no a la partida ni al modelo de detalle. Dos listeners locales existentes y AbortController; no nuevos listeners globales, bucles o temporizadores. La regla CSS nueva solo comunica el botón deshabilitado, con colores/estilo existentes.

[Después de corregir](qa/p4c4/evidence/choose-after-c4.png), [datos posteriores](qa/p4c4/diagnosis-c4.json). Prueba de aceptación nueva: abrir QA → activar selector → comprobar data-choosing/aria-pressed, mensaje y observación oculta → elegir hoja diferente → comprobar selección/SVG/imagen accesible/foco → ampliar con contexto → volver → Escape y foco Ajustes; mouse, touch y teclado. No se limita a verificar clic.

## Punto de decisión

**Superado antes de editar la navegación normal:** prueba nueva2/2 Shell390/768; después regresiones QA + aceptación8/8 (1.3min), sin fallos. Capturas antes/después y revisión visual confirman el cambio explícito. Solo después se implementó la tarjeta normal local. No se considera promoción pública ni aprobación humana del comportamiento nuevo.

## Límites

Android físico y TalkBack pendientes; no hay dispositivo accesible/autorizado proporcionado y no se instala ADB. Simulación de orientación/safe areas/touch/reducido no sustituye pruebas físicas. Históricos C2/V01/cierre de renderer conservan sus límites. No hay publicación autorizada.

El botón declara `aria-pressed` para el modo de elección, no una expansión/collapse de opciones ya visibles; `aria-controls` apunta al selector existente. La aserción de la prueba nueva acompaña esa semántica sin reducir las comprobaciones de efecto visible, selección, SVG o foco.

## Integración y rutas

Añadida una tarjeta mediante callback opcional `onOpenMiradas`, con icono margarita existente, nombre/etiqueta accesible, descripción y los estilos táctiles/foco existentes. No se alteran GAMES, accesos aleatorios ni tarjetas previas. Origen games/QA efímero en phase-two, sin guardarlo. Desde normal no requiere flags y el título omite QA; salida por botón, Escape o cierre nativo retorna a Minijuegos, enfoca la tarjeta nueva y restaura scroll. Desde QA conserva Ajustes y su etiqueta. El retorno existente de catarina mantiene su valor predeterminado; no cambia su componente ni tarjeta.

[Auditoría de fuentes](qa/p4c4/source-audit.json):21 módulos protegidos idénticos a9855a13, incluido game.js y todo el núcleo de persistencia, arte de Miradas, catarina, río y jardinería. La tarjeta original de catarina también es idéntica. Cambios de producción limitados a `miradas.js`, una regla de `miradas.css`, `calm-games.js` y `phase-two.js`. Sin recursos públicos nuevos; las cuatro rutas de C.2 ya constan en build, worker y cobertura offline.

## Uso local

`npm run build`, después `python -u -X utf8 docs/qa/p4c4/serve.py --port 4452`.

[Revisión normal](http://127.0.0.1:4452/revision/iniciar) → Mochila → Mis cosas → Minijuegos → Miradas de cerca. El iniciador solo rellena una clave principal ausente con datos ficticios. Nunca reemplaza un valor existente. La navegación normal sirve `/`, sin parámetros QA.

[Revisión QA](http://127.0.0.1:4452/revision/qa) → Mochila → Ajustes → Probar Miradas de cerca(QA). Activa preview y gate QA solo en ese origen. No sincroniza datos ni permite abrir el loopback desde otro teléfono.

## Validación previa y final

Unitarias362/362 iniciales y finales tras integración. Aceptación previa del selector2/2; QA+selector8/8 antes de integración; navegación normal4/4 iniciales. Resultados completos y focalizados cerrados en las secciones siguientes. No se cambian aserciones funcionales anteriores ni timeouts.

## Primera suite completa: conservar resultados adversos

`npm run test:e2e`: **312/335 aprobadas,23 fallos,0 omitidas,0 retries**,45.0min, Shell instalado y dos workers originales. Las30 pruebas de Miradas (15 anteriores +15 nuevas) aprobaron. Todos los23 fallos registran agotamiento del límite de30s; algunos se serializan como failed y otros timedOut. No se modifica ese límite.

Distribución: catarina16 (composición B9×4, limpieza de vuelo/teclado×2, responsive×3, horizontal640×4 y844×3), río5 (original320/390, B320/390/412), bienvenida V01×2 (320/390). La lista exacta de títulos/proyectos/mensajes está en [shell-initial.json](qa/p4c4/shell-initial.json); trazas completas preservadas en `test-results/p4c4-shell-initial-evidence/` (ignoradas, no publicadas).

Confirmado:23 timeouts en escenarios anteriores; no hay fallos de Miradas en esa ejecución. **No confirmada:** causa raíz ni independencia causal completa respecto a C.4. La inspección de fuentes delimita cambios, pero no sustituye una comparación controlada con la versión base. No se atribuyen automáticamente al entorno ni se declara resuelto el renderer histórico. Se repiten únicamente los23 casos sin cambios en producción, aserciones, timeout o workers; se registrará el resultado aparte.

Tras cerrar la suite se reforzó la prueba nueva de selección con comparación del HTML artístico de defs: además de viewBox/nombre/estado, exige que cambie el SVG real al pasar de girasol a hoja. Es una aserción adicional, no una relajación; su ejecución focal final se registra separadamente. Sin cambios de producción posteriores a la suite.

## Repetición de fallos, sin correcciones ajenas

Solo los23 casos fallidos mediante `npm run test:e2e -- --last-failed`: **17/23 aprobados,6 timeouts persistentes**,5.9min, sin retries automáticos, cambios de timeout, workers o aserciones. [Resultado](qa/p4c4/shell-repeat.json). Persisten B9 composición en390/412/768; B7 horizontal640 en390/412 y horizontal844 en412. Los5 del río y2 de V01 aprobaron al repetir; su fallo inicial no se oculta ni se declara resuelto.

Causa raíz de los seis persistentes no determinada en C.4. No se ha probado una relación causal con la tarjeta o el selector nuevos. Catarina y sus reglas/arte/componentes/tarjeta permanecen idénticos en la auditoría; eso delimita el alcance, pero no demuestra que la suite global esté estable. No se modifica catarina/río para facilitar esta integración. Prioridad antes de una futura publicación: diagnóstico focal de esos seis casos y comparación controlada con9855a13, sin ampliar arte ni nuevas actividades.

## Cierre técnico

| Comprobación | Resultado |
|---|---|
|npm test, inicial y final|362/362 cada una|
|npm run test:e2e, primera completa|312/335;23 timeouts;30/30 Miradas|
|Repetición solo fallos|17/23;6 timeouts persistentes|
|Miradas focal Shell, selector/QA/normal|12/12 iniciales,1.5min|
|Miradas focal Edge, selector/QA/normal|12/12 iniciales,1.7min|
|npm run test:e2e:known|5/5 iniciales,17.1s; N04 incluido|
|Siete escenarios de evidencia/lifecycle|7/7 iniciales|
|npm run build|bffab96fb44b5ad6, correcto|
|Sintaxis JS/Python y git diff --check|Correctos|

[Resumen estructurado](qa/p4c4/validation.json). No se ejecutó una segunda suite completa verde; no se suman las repeticiones para afirmar335/335. La batería focal final conserva y refuerza todas las aserciones de selección; no aumenta timeouts ni oculta errores. Los23 iniciales y6 persistentes están identificados con nombres/proyectos en los JSON separados. La suite global **no está aceptada como estable**.

## Evidencias responsive y recursos

[Herramienta e instrucciones](qa/p4c4/README.md), [siete escenarios](qa/p4c4/lifecycle.json). Shell156.0.8078.4, escala1, fuentes fallback, worker bloqueado, datos ficticios en origen4452. Sin suites simultáneas durante el probe. Seis tamaños320×640,390×844,412×915,640×320,844×390,768×1024; QA adicional390.

- [Selector explícito320](qa/p4c4/evidence/320x640-selector.png).
- [Tarjeta normal390](qa/p4c4/evidence/390x844-shelf.png).
- [Selección y ampliación412](qa/p4c4/evidence/412x915-close.png).
- [Horizontal640](qa/p4c4/evidence/640x320-horizontal.png).
- [Retorno a estantería844](qa/p4c4/evidence/844x390-returned.png).
- [Actividad normal768](qa/p4c4/evidence/768x1024-normal.png).
- [QA conservado390](qa/p4c4/evidence/390x844-qa.png).

Comparación del control en390: [antes de corregir](qa/p4c4/evidence/choose-after-c2.png) y [selector corregido](qa/p4c4/evidence/choose-after-c4.png). Las capturas nuevas están separadas de las referencias históricas.

Geometría comprobada: sin desbordamiento horizontal; botones activos≥44×44 y acciones principales/cierre dentro del viewport. Cuerpo desplazable en horizontal; no se ocultan opciones de selección por falta de espacio. Pruebas QA existentes mantienen safe areas simuladas, texto largo/escala y movimiento reducido. Ambas rutas restauran el foco: tarjeta normal o acceso QA. El scroll de estantería se conserva en las pruebas normales.

Tras cerrar y repetir montajes: **0 raíces,0 animaciones,0 listeners locales**, almacenamiento idéntico y0 setItem/removeItem/clear en siete escenarios. Conteo de listeners de aplicación constante25→25 en normal,24→24 en QA; se conservan totales brutos38/37 y se distinguen los13 del script identificado por __playwright_global_listeners_check__. No se confunden esos listeners de Playwright con fugas del componente. No nuevos timers/rAF (inspección del código); no se midió heap/FPS ni se afirma rendimiento Android.

## Decisión y próximos pasos

**Entrada normal local activada** tras superar el punto previo y validada técnicamente en Miradas. Conserva QA, ambos retornos, arte, encuadres y compatibilidad de partidas sin migraciones ni campos nuevos. C.3 acepta arte/observación e intención de integrar, pero la corrección concreta y esta navegación se entregan para nueva revisión humana.

Conservar el trabajo local para revisar Elegir detalle/Volver a observar, cambio/ampliación y salida desde ambos orígenes. Antes de publicar o ampliar actividades: diagnosticar los seis timeouts persistentes con comparación controlada de la base9855a13 y el estado actual. Android físico/TalkBack pendientes. No se publica ni se hace commit de C.4.

Se archivaron las25 referencias históricas regeneradas en `test-results/p4c4-regenerated-historical/` y se restauraron byte a byte desde blobs9855a13, sin conversión CRLF ni sustitución de originales.
