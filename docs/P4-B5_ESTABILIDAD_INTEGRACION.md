# P4-B.5 — estabilidad de integración y regresiones C2

01-11-2026, America/Mexico_City. Rama `codex/p4-b5-estabilidad-integracion`, HEAD `0c15344`. B.4 permanece sin commit y se conserva íntegra. Antes de editar se revisaron status/diff, informes A.1/A.2/B.2/B.3/B.4, PRUEBAS, memoria y skill jardin-qa-android. No había cambios ajenos. No se hace commit automático de una fase cuya suite general no estaba aprobada.

Copia de seguridad local: `test-results/p4b5-b4-snapshot/tracked.patch` y copias de todos los archivos no versionados presentes al inicio. La nueva rama conserva el working tree sin reset/stash/limpieza. No hay push ni publicación. Esta fase no aprueba personalmente el piloto.

## Fallos históricos exactos

Los diez resultados iniciales de B.4 **no son diez fallos de navegación C2**. [Registro original preservado](qa/p4b5/historical-incidents.json) y [extracción de diez trazas, con SHA-256](qa/p4b5/historical-traces.json).

| Canal | Proyecto | Test | Evidencia / clasificación |
|---|---|---|---|
|Shell|412×915|C2 controlador real original|Timeout global30s; último avatar explícito camino de concha; última lectura persistida shell=false. No excepción del presupuesto virtual.|
|Shell|412×915|C2 controlador real B|Mismo tipo de timeout, en otro avance de concha; no se deduce una ruta rota.|
|Shell|1366×768|C2 controlador real original|Timeout global; pendiente una lectura de página, con concha todavía no registrada en última lectura.|
|Shell|1366×768|C2 controlador real B|Timeout global; pendiente runFor160, con ruta de concha sin completar en última observación.|
|Shell|412×915|V01 bienvenida/carga protegida|Timeout global del escenario de cuatro entradas; independiente del reloj del río.|
|Edge|412×915|C2 selector explícito|Falla únicamente igualdad exacta currentTime. Identidad, geometría, nodos y almacenamiento sí coincidían.|
|Edge|1366×768|C2 controlador real original|**Concha persistida=true**, avatar(170,322); luego queda pendiente click en cierre. No es fallo de llegada/guardado.|
|Edge|1366×768|C2 controlador real B|**Concha persistida=true**, avatar(170,322); después queda pendiente click en game-interact para reabrir.|
|Edge|768×1024|V01 bienvenida/carga protegida|Timeout global; no controlador del río.|
|Edge|1366×768|V01 bienvenida/carga protegida|Timeout global; no controlador del río.|

La asociación original/B se conserva según los reportes y hashes de carpetas; no se infiere del orden del filesystem. Los snapshots son deltas: «último explícito» no garantiza pose terminal. Las lecturas del guardado pueden reflejar la posición del guardado anterior, distinta de la pose viva. Solo se extraen booleano shell, coordenadas y contadores ficticios; no se copian diarios.

Shell solicitó4480/4800ms virtuales en esas cuatro trazas; se distingue solicitud de llamada completada en JSON. Edge completó5280ms solicitados y sí guardó la concha. runFor160 tuvo medianas históricas de~284–318ms Shell y~207–260ms Edge en los recorridos fallidos. Es tiempo de API, **no self-time JS ni FPS**. Hay también navegación, localizadores, evaluaciones y fixtures lentos. Los logs de las acciones Edge pendientes terminan esperando visibilidad/estabilidad, sin una aserción que confirme qué condición concreta faltaba.

B.4 ya registró repeticiones Shell5/6 y Edge4/5, con C2 original412 y B1366 aún fallidos. No se sustituyen por los resultados de esta fase. No aparece Target crashed ni pageerror/console-error en esos diagnósticos; el antecedente de cierre de renderer sigue sin causa conocida.

## Comparación con P4-A.2

Referencia `91a5e78`:

- `river-clock.mjs` permanece idéntico: install previo a navegar, pauseAt sin ruta activa, lotes160ms mediante runFor, máximo6000ms por acción, predicados observables y reloj por contexto.
- Antes de esta fase, **river-pilot.spec y playwright.config también eran idénticos a A.2**. Ningún avance posterior había quitado el reloj controlado.
- Cap de producción50ms,180 unidades/s, go/riverLoop, rutas, canales y hallazgos no se han cambiado. Se conservan las aserciones de llegada real, recorrido por puente, guardado y reapertura.
- Dos workers, fullyParallel, test30s, expect5s, retries0; contextos nuevos por test. No se reduce concurrencia ni se incrementa un plazo.
- Desde A.2 aumentó la suite de210 a250 casos, incluidos40 del claro; se añadieron imports y guardas acotadas de integración. No hay evidencia que atribuya a esas incorporaciones el componente de host responsable de las demoras.
- Los C2 usan preview/qa/river-pilot sin clear-wings-pilot: no montan el claro ni su botón QA. Las reglas CSS B.4 exigen data-place=clearWings y no aplican al río. Las guardas de foco/guardado permanecen inactivas fuera del piloto. Esto delimita rutas funcionales; no descarta por sí solo un coste de carga/imports.
- Las APIs de posición del test siguen efectuando consultas repetidas; su coste aparece en trazas. No se reescriben por intuición ni se presenta su reducción como corrección demostrada.

## Causa comprobada y corrección

**Sincronización insuficiente del test del selector.** Cambiar animation-play-state puede devolver playState='paused' mientras pending=true; el tiempo aún puede asentarse al resolver Animation.ready. Una muestra tomada entonces no es una línea base estable para exigir que el selector no cambie el tiempo.

Sonda nativa en412×915:

|Canal|Misma tarea: currentTime antes de ready|Después de ready|pending|
|---|---|---|---|
|Shell|516.718ms|533.318ms|true→false|
|Edge|599.928ms|616.728ms|true→false|

El avance ocurrió **sin activar el selector**. Después de ready, una lectura en el frame siguiente y el cambio de variante conservaron el tiempo exacto y la identidad. La interacción inicial del mismo probe mediante click Playwright ya encontraba la pausa asentada: confirma que la ventana es de sincronización y no aparece siempre. El click programático de la segunda parte solo construye el instante adverso dentro de una tarea; no sustituye el flujo funcional de los C2.

Corrección localizada en `tests/e2e/river-pilot.spec.mjs`: después del botón nativo de pausa, obtener las animaciones reales, esperar sus promesas ready y exigir conjunto no vacío/paused/pending=false **antes** de registrar la línea base. Después se conserva literalmente el `time:true`, identidad, geometría, DOM, almacenamiento y reversión exactos. No se asigna currentTime, no se pausa por fuerza, no se añade sleep ni tolerancia temporal. Un selector que cambie el tiempo después de la línea base seguirá fallando.

La precondición ausente está confirmada; las trazas B.4 no contienen pending/los dos tiempos numéricos, por lo que la atribución retrospectiva de aquella única igualdad sigue siendo compatible y fuertemente sustentada, no una medición retroactiva inexistente.

**Recorridos y V01: causa raíz no confirmada.** Se observa agotamiento del presupuesto real bajo operaciones lentas, con etapas diferentes; no se ha aislado CPU/GPU/planificador/memoria, ni un defecto funcional que justifique modificar juego o driver. Un verde nuevo no resuelve esa incidencia. Se conservan intactos esos escenarios y producción.

## Instrumentación y reproducibilidad

[Guía](qa/p4b5/README.md), [runner](qa/p4b5/runner-summary.json), [telemetría](qa/p4b5/probe-summary.json). Fixture opcional solo con JARDIN_INTEGRATION_DIAGNOSTICS y títulos C2/V01; sin variable no instala sondas ni intercepta módulos. El helper de reloj no se modifica.

La sonda intercepta **solo en el contexto ficticio instrumentado** la respuesta de phase-two.js: añade lectura de closure route/arrival/previous/posición y una llamada de observación al comienzo de riverLoop. No asigna esas variables ni altera timestamps/velocidad/controlador. Ninguna fuente de producción ni el build contiene esos hooks. Cada lote guarda JSONL incremental bajo test-results con tiempo real Node, solicitud virtual, callbacks del helper, deltas/cap, posición/ruta, shell persistida, visibilidad, long tasks y contadores de errores/requests. No copia ninguna partida completa. No registra claves o textos de diario.

Límites: observación y routing añaden coste; no es benchmark de FPS. Primera revisión intentó reconocer el nombre riverLoop envolviendo rAF, pero otro wrapper lo hacía anónimo: sus contadores independientes0 **no son datos válidos**. Los330 callbacks del helper y los estados sí son válidos. La revisión siguiente observa la función directamente; sus acumulados iniciales incluyen el salto pauseAt con ruta vacía, por lo que no se interpretan como desplazamiento. La versión final reinicia los acumulados diagnósticos después de ese salto. Se conservan versiones/resultados iniciales y no se convierten ceros de instrumento en ausencia de actividad.

El probe de pausa tuvo inicialmente dos errores de arranque por cwd de su configuración local; ejecutó0 tests, no fue una regresión del juego. Se corrigió únicamente cwd; luego pasó1/1 por navegador. No se oculta esa incidencia en el resumen.

Entorno: Windows10.0.26300, Node24.14.1, Playwright1.64.1 instalado, AMD Ryzen5 5600X/12 lógicos, RAM~17.1GB disponible al host (libre~3.6GB en una muestra). Son lecturas del host, no medición de presión por proceso. Shell156.0.8078.4 y Edge156.0.4314.58, versiones registradas en anotaciones de reportes. A.2 registró Edge156.0.4314.50; B.4 y esta fase usan156.0.4314.58: no atribuir diferencias entre fases exclusivamente al código. Shell y Edge con ventana se ejecutan secuencialmente; no se comparan como motores/hardware equivalentes. Fuentes externas sustituidas por fallback y service workers bloqueados, como la suite existente. No se detienen procesos ajenos.

## Resultados

| Batería | Shell | Edge |
|---|---|---|
|Inicial sin cambios del test, C2/V01 agrupados en412/1366|8/8,51.82s|No se ejecutó un grupo equivalente sin sonda|
|Recorridos instrumentados originales, workers1|2/2,21.44s|2/2,25.60s|
|Mismos recorridos, workers2|2/2,15.32s|2/2,22.64s|
|Sonda nativa de pausa tras corregir cwd|1/1,3.96s|1/1,4.52s|
|Selector corregido,3 repeticiones por412/1366|6/6,23.22s|6/6,29.00s|
|Suite completa inicial después de corrección|**250/250,616.18s**|**250/250,762.82s**|
|Sonda final con acumulados activos corregidos|2/2,15.04s|2/2,22.76s|
|Adversas existentes A.2|3/3|3/3|
|Regresiones conocidas|5/5|5/5|

npm test y npm run test: **329/329 en cada comando**,10.34s/10.28s,0 fallos/omitidas. Las dos completas tienen0 fallos/omitidas/retries/flaky y conservan exactamente los mismos250 pares proyecto/test de B.4. No hubo reejecución completa ni repetición de fallidos para obtener esos resultados. Las únicas repeticiones del selector siguieron a una corrección comprobada; las sondas finales corrigieron exclusivamente el instrumento, no el juego.

En cada completa:20/20 C2 (10 de recorrido),40/40 del claro,30/30 N04 y5/5 V01, además de mochila, mapa horizontal, audio/ayuda, persistencia, movimiento reducido, pausa/visibilidad y retorno de foco. Los10 attachments del reloj por navegador confirman callbacks y concha guardada. Diagnósticos de los250 casos por canal sin errores de navegador capturados. No se observó Target crashed; no se declara resuelto el antecedente histórico.

Sonda final1366, original/B, dos workers por canal:33 lotes/5280ms virtuales solicitados,330 callbacks,delta máxima16ms,0ms descartados en el tramo activo. La lectura del helper acumula5264ms porque omite su primera delta desconocida; la sonda conoce previous y contabiliza5280ms. No son FPS. Ruta vacía/arrival=null, posición(170,322),shell persistida=true y hidden=false;0crashes/pageerrors/requests fallidas en esas ventanas. Tiempo real total de ventana de sonda:Shell12.06–12.28s;Edge15.01–16.13s. Tiempo agregado de API runFor:Shell2.82–2.84s;Edge4.65–4.70s. Valores con overhead y sin control causal de carga del sistema; no equivalen a CPU ni se extrapolan a Android.

Las adversas conservadas verifican desplazamiento≤9 unidades tras callback tardío200ms (cap50ms×180), rechazo de loop congelado y rechazo de llegada visual sin guardado. No se fuerzan posición/concha ni se omite interacción para lograr verde. Los fallos inyectados tienen rechazo esperado; no son tests inesperadamente fallidos.

Build final/sintaxis de los dos módulos de tests y herramientas JS/Python AST/diff verificados en el cierre. Ningún módulo de producción nuevo o modificado por B.5. [Registro de validación](qa/p4b5/validation.json).

## Protección, decisión y pendientes

B.5 modifica únicamente tests/telemetría y documentación; las tres correcciones visuales de B.4 y todos sus archivos nuevos se preservan. No cambia arte del río ni mariposa, mecánicas, normalizadores, restauración, exportación, dependencias, listas públicas o worker. El hash de build se mantiene9a18b9c7c4b84cec. Catálogo histórico preservado:91 artefactos regenerados archivados y repuestos a HEAD, sin reset/limpieza. [Auditoría de fuentes](qa/p4b5/source-audit.json):126 fuentes restantes intactas, parches de las tres fuentes B.4 idénticos al inicio y82 archivos nuevos B.4 conservados byte a byte.

Conservar la espera semántica de pausa, sin promover ningún piloto. Río original predeterminado, B exclusivamente QA y claro accesible únicamente por su gate local. Aceptación humana del claro y Android físico/TalkBack/suspensión real continúan pendientes. No se afirma fluidez, rendimiento físico ni efecto terapéutico.

Antes de considerar cerrada la estabilidad global: mantener abiertos timeouts C2/V01 y renderer; si reaparecen, recoger telemetría con la misma versión/carga para aislar el recurso, sin ampliar baterías indiscriminadamente ni reducir workers como arreglo. P4 puede continuar con revisión humana/prototipos acotados, sin declarar resueltas causas no aisladas ni promover la actividad por una repetición favorable.

Sin commit B.5, push o publicación.
