# P4-A.2 — estabilización de recorridos E2E del río

30-10-2026, America/Mexico_City. Rama `codex/p4-a2-estabilizacion-rio`; P4-A.1 revisada y guardada exclusivamente en **c844f8c**. Se revisó Git y no había cambios ajenos. P4-A.2 no se commitea ni publica para permitir revisión.

## Contrato temporal real

Se leyeron AGENTS/MEMORIA, P4-A1, PRUEBAS, trazas y controladores riverLoop/riverPoint/riverRoute/C2. Se conservan las evidencias adversas de P4-A/P4-A1: no se sustituyen por nuevas pasadas verdes. La interfaz Clock se consultó en types.d.ts de Playwright1.64.1 ya instalado; no se añadieron dependencias.

riverLoop limita `dt=min((t-previous)/1000,.05)` y avanza a180 unidades por segundo simulado. Así un callback tardío desplaza como máximo9 unidades en su segmento; no recupera de golpe una pausa larga. El límite está presente desde el módulo histórico; no se encontró una justificación autoral del número exacto50ms. Su efecto protector es comprobable, no se presupone un defecto.

Callbacks tardíos pierden el exceso de intervalo:100ms reales cuentan50ms. Ocultación cancela rAF y reinicia previous; volver programa otro callback. La navegación avanza por riverRoute, se acota por riverPoint y solo consume un waypoint cuando `d<=step`. Al vaciar route, si arrival referencia la concha, la añade al estado de fase2 y solicita persistencia. Una posición cercana o una animación terminada por sí solas no prueban que shell se haya registrado/guardado.

**Causa E2E corregida:** el avance del controlador dependía de callbacks con dt acotado, mientras el deadline del predicado usaba cinco segundos reales del runner. Los casos C2 no tenían sleeps ni contadores de frames explícitos, pero suponían implícitamente suficiente cadencia nativa para completar navegación antes de ese deadline. P4-A1 midió loop visible/activo, ratio de tiempo contabilizado~.48–.61 en Shell concurrente, sin constancia de una ruta rota; mismo caso aislado y Edge pasaban. El espaciado de expect.poll también deja intervalos sin observar al final. Se corrige esa dependencia temporal de los recorridos funcionales; **no se resuelve ni explica la causa profunda de la baja cadencia**.

## Estrategia aplicada solo a tests

Archivos:

- tests/e2e/river-clock.mjs: driver de reloj y contadores de callbacks.
- tests/e2e/river-pilot.spec.mjs: instalación/avance solo en C2 original y B, más attachment de métricas. Ningún test/título eliminado.
- docs/qa/p4a2: validación adversa, configuración aislada, instrucciones y resúmenes. No es parte de las210 E2E ni del build público.
- Este informe y MEMORIA/PRUEBAS/ROADMAP.

Clock de Playwright se instala antes de navegar en el contexto ficticio de cada test. Se deja arrancar y después se pausa sobre una fecha fija, antes de iniciar cualquier ruta. El salto inicial de pauseAt se realiza con ruta vacía: no se usa para transportar al avatar. La fecha ficticia solo existe en ese contexto y no se aplica a partidas reales ni a otros tests.

`advanceRiverUntil` consulta un predicado observable, usa `clock.runFor` para ejecutar **todos** los callbacks debidos por lotes de160ms virtuales y vuelve a consultar. Se detiene al cumplir condición. No hay una cantidad fija de tiempo dormido antes de dar por buena la acción. No se usa fastForward para los recorridos positivos ni se inyecta posición, ruta, shell o un evento de llegada.

Tres condiciones de los C2: x real>140 tras ArrowRight; distancia<2 al punto de click convertido por getScreenCTM/riverPoint; shell presente en partida persistida tras foco/Enter real de concha. Las aserciones originales se mantienen después de sincronizar, incluyendo punto/canales, trayectoria por puente, concha y reapertura con original/toggle false. Se añade comprobación de que se observaron callbacks reales del controlador.

Presupuesto máximo:6000ms **virtuales** por acción, sin cambiar expect5000ms/test30000ms, tolerancias, retries0 o workers2. No es un nuevo plazo de rendimiento real. El canal acotado y desvío por puente tienen viaje máximo menor que~930 unidades; a180 unidades/s, con margen de primer callback/segmentación, cabe bajo6s virtuales. Una acción que no termina produce error explícito del driver, sin espera infinita. El watchdog real30s sigue detectando bloqueo de navegador/runner.

El clock afecta a Date/timers/rAF/performance del contexto, no solo riverLoop: por eso se instala exclusivamente en los dos casos C2 de recorrido, nunca en fixtures generales o producción. El helper añade observación local de callbacks cuyo nombre es riverLoop, sin cambiar sus timestamps/resultados. Mide frames ejecutados y sum(min(delta,50)), no FPS. La primera delta tras reiniciar contadores no se conoce y no se suma; el primer tramo puede registrar304ms frente a320ms de reloj. Lotes pueden incluir un breve resto en reposo tras llegada; no se presentan como self-time o velocidad exacta.

No se cambia riverLoop, el cap, la velocidad, riverRoute/riverPoint, geometría, arte ni persistencia. No se añaden hooks públicos/selector persistente. B permanece QA y original predeterminado. Clock/contadores desaparecen con el contexto del test.

## Verificación adversa del driver

[Configuración separada y comandos](qa/p4a2/README.md). Tres casos sobre actividad real/origen ficticio390×844, sin instalar nada:

1. Callback tardío200ms con fastForward **solo en esta inyección adversa**: desplaza>0 y≤9.001, conserva cap50ms×180. No completa concha artificialmente.
2. Loop del río congelado en contexto de prueba: entrada/foco/Enter reales, driver rechaza su presupuesto virtual reducido640ms, posición sin avance y shell ausente. No puede convertir un loop muerto en éxito.
3. Escritura bloqueada por QuotaExceededError ficticio: avatar llega visualmente a concha mediante controlador, pero la condición de shell persistida no se cumple; driver rechaza640ms y reintento de guardado visible. No confunde visualización o estado en memoria con persistencia.

**3/3 comprobaciones adversas iniciales aprobadas**; son rechazos esperados, no fallos ocultados de la suite. Las fuentes de almacenamiento no cambian: solo se simula excepción en un contexto desechable. No hay datos personales. Las210 pruebas principales conservan sus casos y cobertura; las3 de diagnóstico se ejecutan por configuración explícita fuera de ellas.

## Repeticiones y evidencias

Primera prueba de desarrollo secuencial Shell2/2; baterías definitivas Shell20/20 y Edge20/20 agrupadas, con diez repeticiones por variante/navegador y trazas. Aisladas: original1/1 y B1/1 en cada navegador. Todas son ejecuciones iniciales de sus baterías, sin retries. No se reinterpretan los fallos históricos.

[Shell por ejecución](qa/p4a2/shell-repetitions.json), [Edge por ejecución](qa/p4a2/edge-repetitions.json). En las40 agrupadas, shell=true después de interacción/guardado/reapertura, sin diferencias de recuento entre variantes o navegadores:

| Acción | Callbacks observados | Reloj avanzado | Delta acotada acumulada |
|---|---|---|---|
| Teclado x>140 |20 |320ms |304ms (primera delta desconocida no sumada) |
| Puente hasta punto de click |160 |2560ms |2560ms |
| Hallazgo persistido |150 |2400ms |2400ms |

Máxima delta registrada en los viajes controlados16ms, inferior al cap50ms; la prueba adversa comprueba el comportamiento con200ms. No es FPS ni tiempo de pintura. Los lotes se detienen según condición, no se escriben estos recuentos como resultados esperados para forzar éxito.

Se archivaron las40 trazas de grupos bajo test-results/p4a2-group-artifacts y p4a2-edge-group-artifacts, además de JSON/logs separados de desarrollo/aisladas/adversas. Los zip son ignorados por Git. El outputDir se reutiliza entre ejecuciones: no se promete conservar cada zip de aisladas, sí sus reportes y las40 trazas agrupadas. La evidencia adversa3/3 mantiene sus rechazos esperados; no hay fallos inesperados en estas baterías.

## Validación final y aceptación

Windows; escala1, fuentes offline fallback, contextos/orígenes ficticios aislados, sin service worker. Shell156.0.8078.4 y Edge con ventana156.0.4314.50 instalados/configurados. Baterías secuenciales entre sí, sin benchmark propio concurrente. Repeticiones focalizadas1366×768; suites completas320×640,390×844,412×915,768×1024,1366×768. No es Android físico.

| Ejecución inicial | Resultado | Duración runner |
|---|---|---|
| Desarrollo secuencial Shell |2/2 |18.44s |
| Shell agrupada repeat-each10 |20/20 |150.43s |
| Edge agrupada repeat-each10 |20/20 |200.89s |
| Shell original aislado / B aislado |1/1 +1/1 |10.80s /11.07s |
| Edge original aislado / B aislado |1/1 +1/1 |13.39s /12.63s |
| Diagnóstico adverso separado |3/3 |9.45s |
| npm test |324/324,0 fallos |11.61s |
| npm run test:e2e — Shell completa |**210/210** |498.94s |
| npm run test:e2e:headed — Edge completa |**210/210** |604.48s |
| npm run test:e2e:known |5/5 |8.56s |
| npm run build |Correcto,77d6327a9f54559b | Fuentes públicas sin cambios |
| Sintaxis / git diff --check |Correctos | JS modificado/nuevo y Python AST |

Cero fallos inesperados, omitidas o flaky en las dos pasadas completas iniciales. No se repitieron completas para obtener verde ni se relajaron aserciones, snapshots, timeouts o workers. La primera prueba de desarrollo antecede al reinicio de contadores de medición y aserción de callbacks no vacíos; las baterías definitivas usan la misma versión final de código. Ningún adverso inesperado se borró: los históricos P4-A/P4-A1 siguen registrados y los tres adversos actuales fueron fallos inyectados con rechazo esperado verificado.

[Resumen reproducible con métricas por caso y hashes de40 trazas](qa/p4a2/validation.json). JSON/logs separados p4a2-first/group/edge-group/isolated-*/edge-isolated-*/full/edge-full/known en test-results; adversas bajo p4a2-adversarial. Las dos completas adjuntan diez registros de reloj cada una y cero errores de navegador de fixtures. No se reporta Target crashed en estas ejecuciones; no se declara corregido el antecedente de renderer.

N04 mouse/touch/blur/foco/error-reintento, mochila, mapa horizontal y las regresiones conocidas aprobados. Los C2 nativos de selector/reversión, geometría/capas/nodos vivos, barcos/patos, pausa/reanudación, visibilidad sintética y reducido pasaron en cinco tamaños y ambos navegadores. Original continúa predeterminado y B solo QA. La ocultación de documento de esas pruebas sigue siendo sintética, no suspensión Android real.

Referencias históricas que regeneran las suites repuestas a HEAD; última regeneración conservada en test-results/p4a2-regenerated-historical. No se reemplaza catálogo ni se atribuye una captura nueva a una referencia anterior. Toda la historia previa de MEMORIA se conserva; no se modifican fuentes públicas, formatos, backup/restore, main config, package/lock ni build/worker.

| Criterio pedido | Estado dentro de la cobertura E2E |
|---|---|
| Original/B completan interacción real y concha persistida |Sí, agrupadas/aisladas y diez casos por completa |
| Repeticiones agrupadas estables |Sí, diez por variante en cada navegador;40/40 |
| Primera suite completa aprobada |Sí,210/210 Shell y210/210 Edge |
| Sin regresión funcional detectada |324 unitarias,210 E2E por navegador,5 conocidas,3 adversas |
| Sin alterar experiencia del jugador |Ninguna fuente de producción cambiada; build idéntico |
| Causa corregida documentada |Dependencia de cadencia nativa para sincronizar recorridos; causa de baja cadencia no corregida |

**Aceptación recomendada: conservar el driver y dar por estabilizadas estas esperas C2 dentro del contrato funcional controlado.** No se certifica latencia nativa ni FPS; se mantiene diagnóstico de rendimiento/renderer y Android por separado. P4-B puede comenzar localmente tras revisión de estos resultados, sin publicación automática.

## Alcance de aceptación y riesgos

La aceptación se limita a sincronización funcional E2E: llegada/interacción real, grupos estables y primera suite completa aprobada. No es una validación de latencia de paseo o rendimiento Android. Las pruebas de selector, barcos/patos, pausa/reanudación, visibilidad y reducido de C2 continúan con reloj nativo; no se han sustituido por clock. N04/mochila/mapa comprobados en ambas suites finales.

Pendientes independientes: componente responsable de baja cadencia Shell, cierre renderer histórico y Android físico (incluyendo suspensión/táctil/TalkBack/fluidez). No se certifican por reloj controlado. Si cambia API/callback del controlador, sus contadores pueden necesitar adaptación; la aserción de callbacks no vacíos evita silencios. Si cambia geometría/velocidad autorizadamente, revisar límite virtual en vez de subirlo automáticamente.

P4-B podrá comenzar localmente tras revisar esta fase si los criterios pedidos se cumplen; conservar incidencia de rendimiento/Android y no convertir una aprobación E2E en autorización de publicar.
