# P4-A.1 — diagnóstico focalizado de las E2E del río

30-10-2026, America/Mexico_City. Rama `codex/p4-a1-diagnostico-rio`, desde P4-A revisada y guardada exclusivamente en **536ef54** (documentación/prototipo/evidencias, sin fuentes de producción ni tests). Se comprobó Git; no había cambios ajenos. P4-A.1 sin commit/push/publicación.

Leídos AGENTS/MEMORIA, P4-A, PRUEBAS y antecedentes D.3/C.4; consultada manualmente jardin-qa-android y documentación visual pertinente. No se implementa mariposas ni se promueve B.

## Identificación exacta

Archivo tests/e2e/river-pilot.spec.mjs, generación for(refined) en línea14, proyecto chromium-1366x768:

1. **C2 controlador real original: teclado, toque o puntero, puente, hallazgo y reapertura**.
2. **C2 controlador real B: teclado, toque o puntero, puente, hallazgo y reapertura**.

Ambos abren fixture world, fijan posición ficticia de Isis junto a entrada del río, reabren preview QA, entran por game-interact; B activa el selector explícito. Foco river-map→ArrowRight, esperan x>140; observan posiciones mediante MutationObserver; click nativo equivalente(400,110), convierten punto con getScreenCTM/riverPoint; esperan distancia<2 (línea19). Comprueban trayectoria por puente y bancos; foco/Enter sobre concha, esperan phase2.riverFinds.shell (línea21). Cierran/reabren y verifican original por defecto/toggle false y hallazgo persistido. Las expectativas conservan5000ms, test30000ms, workers2/retries0 configurados. No se eliminan aserciones de geometría/teclado/guardado/reapertura.

P4-A no fue un único fallo homogéneo: original inicial falló en shell false, B en llegada6.981; repetición original y B fallaron en llegada84.993/60.981. No se presupone una única causa raíz para todos esos síntomas.

## Evidencia histórica y renderer

[Extracción de cuatro trazas P4-A con hashes](qa/p4a1/p4a-traces.json). Solo nodos explícitos en snapshots delta; no se expanden referencias ni se infiere un historial completo de rAF. Original inicial termina mostrado cerca de concha(217.492,318.490), aún sin llegar. B inicial alcanza(400,110) en una muestra posterior al fallo de llegada; no estaba permanentemente detenido. Repeticiones terminan en puente y avanzando: B(400,161), original(400,185.012). Las trazas no contienen crash; su silencio no prueba ausencia de cualquier error de GPU/OS.

Los diagnósticos de runner de las reproducciones nuevas no contienen pageerror/console-error/HTTP error/crash. [Registro](qa/p4a1/runner-diagnostics.json). En C.4 hubo un **Target crashed** real de vegetación390, durante lectura de #player, caso diferente; pasó al repetir, causa pendiente. No se atribuye a estas esperas ni se declara corregido por una ejecución verde. Los datos de P4-A no bastan para reconstruir eventos pendientes o closures de riverLoop en aquel instante: las sondas nuevas cubren ese límite, no lo rellenan retrospectivamente.

## Código y ciclo de vida inspeccionados

- phase-two.js open: stop, dispose de diario/minijuegos, cancelAnimationFrame anterior, route/arrival vacíos, instancia escena, previous=0, nuevo rAF. Cierre: dispose, cancelación, vacía ruta, restablece ambiente y save existente.
- riverLoop solo sale sin programar otra vuelta si diálogo cerrado/current distinto. Con ruta activa usa `dt=min((t-previous)/1000,.05)`, `step=dt*180`, consume segmentos de riverRoute y dibuja transform. Al terminar añade hallazgo y llama persistStatus. No existe una espera de cinco segundos dentro de producción.
- visibilitychange cancela rAF/reset de previous al ocultar, reanuda al volver. Pausa visual y reduced actúan sobre clases/animaciones; no se usan para explicar una cancelación que no se observó.
- El selector QA aplica decoración manteniendo nodos vivos/geometría, no cambia route/posición/previous ni guarda preferencia. No hay prueba de que B sea causa específica: original también falla.
- El test empieza el click después de x>140, no espera a terminar ArrowRight. Es un gesto permitido que sustituye destino; se registra start real en sonda, no se presupone que ya llegó a170. No se confirmó bug de selector, clipping o conversión del punto.

## Reproducción acotada

Todas las comparaciones se ejecutaron secuencialmente entre baterías, sin benchmark externo propio simultáneo. Datos ficticios, contexto/origen de QA, fuentes offline fallback, sin service worker. Shell156.0.8078.4; Edge con ventana156.0.4314.50 instalado y configurado por run-headed. Viewport1366×768/escala1 en pruebas focalizadas. No equivalen a Android físico ni a navegadores/hardware idénticos. [Procedimiento reproducible](qa/p4a1/README.md).

| Reproducción de tests reales, intactos | Resultado | Evidencia |
|---|---|---|
| Shell, original solo, workers1, repeat2, trace on |2/2 |p4a1-isolated-original-results.json |
| Shell, B solo, workers1, repeat2, trace on |2/2 |p4a1-isolated-b-results.json |
| Shell, original+B juntos, workers2, repeat2, trace on |1/4;3 fallos |p4a1-group-results.json; trazas preservadas p4a1-group-artifacts |
| Edge con ventana, original+B secuenciales, workers1, repeat2, trace on |4/4 |p4a1-edge-results.json y output headed |

En el grupo fallaron original141.981 y96.981, y B105.981 unidades restantes frente a<2 (línea19); la otra B pasó. No se confirma que acaben antes de5s. Los JSON/logs completos están en test-results (ignorados). Las trazas de las dos primeras baterías aisladas no se copiaron antes de que la siguiente reutilizara outputDir; se conserva su reporte/log, no se afirma disponibilidad de esos zip. Sí se conservan las trazas de grupo, las Edge y las sondas con tracing. Este límite no se oculta ni se compensa repitiendo hasta verde.

### Medición del mecanismo de retraso

La sonda envuelve únicamente el callback nativo llamado riverLoop, lo ejecuta con su timestamp original y lee pose/estado después; no inserta frames, fuerza posición ni cambia reloj. El límite es3000 muestras. No es profiler de self-time y añade observación. [Timestamps](qa/p4a1/probe.json), [grupo](qa/p4a1/probe-group.json), [grupo trazado](qa/p4a1/probe-group-trace.json), [resumen](qa/p4a1/timing-summary.json).

| Condición de sonda, etapa puente | Mediana intervalo nativo | P95 | Tiempo contabilizado con cap / tiempo entre callbacks | Resultado original/B |
|---|---|---|---|---|
| Shell secuencial |49.9–50.0ms |83.3–83.4ms |.878–.940 |Ambos puente+concha pasan |
| Edge con ventana secuencial |16.7ms |16.8ms |1.000 |Ambos puente+concha pasan |
| Shell dos contextos |83.3ms |133.3ms |.595–.608 |Original pasa, B falla puente |
| Shell dos contextos con tracing |100ms |166.6–166.7ms |.484–.508 |Ambos fallan puente |

En estas ventanas el diálogo permanece open, hidden=false, sin visibilitychange; riverLoop sigue ejecutándose y actualizando pose. Animaciones del río running, sin errores capturados. No se observó una transición a pausa, cancelación por visibilidad, cierre de actividad, congelación permanente o renderer crash. La sonda no enumera la cola nativa completa de eventos ni variables privadas route/frame: continuidad de callbacks y poses aporta evidencia de ciclo activo, no un listado exhaustivo de tareas pendientes.

No se ve fuga entre pruebas: contextos nuevos y variantes aisladas pasan; esto reduce sospecha de estado previo, no prueba ausencia universal de fugas.

**Mecanismo confirmado:** la simulación descarta parte del intervalo cuando supera50ms. Con callbacks de100ms contabiliza50ms, por lo que en cinco segundos reales puede avanzar alrededor de la mitad de tiempo simulado. El recorrido y el callback de hallazgo siguen pendientes cuando el predicado es falso. Las proporciones incluyen estabilización/polls y no son velocidad/FPS exactos. El origen CPU/GPU/compositor/planificador del host de esos intervalos no se ha aislado; no se asigna todo a JavaScript ni se convierte correlación con trazas en causa única. Una batería por condición no es ensayo causal exhaustivo.

Ejemplo cuantitativo de la sonda trazada: desde(150,300) hasta el punto convertido(400,109.019), riverRoute produce446.031 unidades; a180 unidades/s son al menos2477.95ms de tiempo simulado, sin contar el descarte de sobrante al cambiar segmento. Con cap por callback, una ventana de cinco segundos reales con proporción cercana a.5 queda muy próxima a ese mínimo o por debajo. Esto muestra por qué el deadline deja poco margen; no es un presupuesto garantizado ni FPS.

También se revisó la implementación local Playwright1.64.1: expect.poll usa intervalos100/250/500/1000ms; pollAgainstDeadline termina si la siguiente espera excedería el deadline. Puede dejar un hueco final de observación, sin cubrir exactamente cada instante de los5000ms. Eso ayuda a entender que una muestra posterior ya muestre llegada. **No demuestra** que los otros fallos hubieran llegado dentro de5s; no se cambió la cadencia para intentar ocultarlos.

## Diagnóstico y decisión de corrección

| Categoría | Evidencia / confianza |
|---|---|
| A defecto funcional de ruta, entrada, persistencia o selector |No confirmado. Ruta avanza, llega al aislar y en Edge; no pérdida de estado demostrada. No equivale a certificación universal |
| B sincronización de prueba |Alta confianza en dependencia de deadline real5s frente a avance por dt capped y polls espaciados; fragilidad observable, no aserción equivocada |
| C navegador/entorno |Condición de menor cadencia en Shell concurrente confirmada. Confianza media en contribución del entorno/tracing; componente responsable no aislado |
| D causa todavía indeterminada |La causa profunda de la cadencia y el cierre renderer histórico siguen indeterminados. No se atribuyen retroactivamente todos los fallos P4-A a un único bug |

**No se aplica corrección a producción ni tests.** El avance capped es comportamiento preexistente; cambiar su límite/velocidad para que pasen tests alteraría el contrato bajo baja cadencia. Aumentar timeout, añadir sleeps, desactivar trazas o bajar workers de la suite como «arreglo» escondería la condición sin resolverla. La investigación confirma el mecanismo de agotamiento, pero no un defecto funcional localizado cuya corrección sea segura dentro de esta fase. Se elige la alternativa conservadora autorizada: mantener fuentes/aserciones/configuración intactas y documentar el límite. No se declara resuelto el problema.

## Validación final

| Validación en configuración original | Resultado |
|---|---|
| npm test |324/324,0 fallos |
| npm run test:e2e |**209/210 iniciales**,1 fallo,0 omitidas;524.79s |
| npm run test:e2e:known |5/5;10.74s |
| npm run build |Correcto,77d6327a9f54559b |
| Sintaxis / git diff --check |Correctos; instrumento JS y Python AST |

El único fallo completo es **B1366**, línea21: riverFinds.shell sigue false en la espera5000ms; en esta pasada sí alcanzó el puente. Original1366 pasó. No se repitió nuevamente buscando verde: ya existen repeticiones aisladas y en grupo registradas arriba. Esto no es210/210 ni una corrección. Las210 pruebas y324 unitarias anteriores permanecen intactas. [Resumen con hashes de nueve trazas preservadas](qa/p4a1/validation.json), [210 reportes de navegador sin errores capturados](qa/p4a1/full-browser-summary.json).

N04 (mouse/touch, blur/foco, error/reintento y reducido), mapa horizontal, mochila, diario y selector/reversión del río aprobaron sus casos existentes. Original continúa predeterminado; piloto B conservado. No se reportó Target crashed en esta pasada; antecedente C.4 no declarado resuelto. La suite no demuestra ausencia universal de problemas de OS/GPU ni cobertura física.

**Contraste final de hipótesis:** repetir la sonda con tracing/dos contextos y ocultar solo .game-stage en QA dio dos fallos de puente, medianas83.3–83.4ms/P95 150ms y proporción contabilizada.503–.526. No eliminó la condición: no confirma que pintar el fondo sea causa única ni justifica ocultar el jardín en producción. Tampoco excluye coste de lógica/estilo de nodos ocultos. Datos en [probe-hidden-world.json](qa/p4a1/probe-hidden-world.json); no hubo cambio a código público. Se detiene la batería acotada aquí.

Limitación de retención del instrumento: el primer grupo trazado y el contraste oculto reutilizaron nombre de zip. Los JSON de ambos se conservan; zip instrumentado disponible corresponde al contraste oculto. Se corrigió únicamente el nombre de salida de la herramienta para futuras ejecuciones. Las trazas de runner grupo/Edge/full están preservadas por separado y no se sustituyeron. Los zip ignorados no se añaden a Git.

Referencias históricas regeneradas por suites archivadas en test-results/p4a1-regenerated-historical y repuestas a HEAD, sin sustituir catálogo. Fuentes, pruebas/configuración y toda la historia anterior de MEMORIA intactas. Instrumentos/documentación fuera del build/precaché. No se instalan herramientas ni se conecta Android. Actualizados este informe, MEMORIA, PRUEBAS, ROADMAP y docs/qa/p4a1; no hay corrección de producción ni del test pendiente de revisión.

## Criterio para P4-B

Puede revisarse el concepto P4-A, pero recomiendo no integrar aún la actividad nueva. Antes: acordar y comprobar el contrato de navegación frente a cadencia baja, aislar en diagnóstico pequeño el componente responsable (captura de renderer/host sobre un recorrido, sin nuevas ilustraciones) y obtener una pasada210/210 completa en la configuración que se adopte explícitamente. Si se decide cambiar sincronización del test, deberá conservar límites/semántica y demostrar con caso adverso que detecta ruta congelada; no decidirlo únicamente por verde. Cierre renderer continúa como incidencia separada; Android físico no ejecutado.

No hay cambios en río original/B, mecánicas, persistencia, arte, mariposas ni otras actividades. Los instrumentos son documentación/QA local y quedan fuera de build/worker. Sin dependencias ni publicación; P4-A.1 queda sin commit para revisión.
