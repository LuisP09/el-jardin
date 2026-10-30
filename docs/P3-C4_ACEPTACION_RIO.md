# P3-C.4 — aceptación del río refinado

30-10-2026, America/Mexico_City. Rama codex/p3-c4-aceptacion-rio. C.3 revisada y guardada exclusivamente en **e8a5fbf** (generador acotado, pruebas, documentos y evidencias). C.4 no modifica producción ni promueve el piloto. Sin commit C.4, push ni publicación.

Preparación: AGENTS/MEMORIA, skills jardin-arte-svg y jardin-qa-android consultadas manualmente; informes C.1/C.2/C.3, sistema visual, arquitectura, pruebas, escenarios reales del río y catálogo comparativo. Se conserva el estado de Android pendiente de P2-D. No se instalan herramientas.

## Base de aceptación

Solo **original frente a B simplificada**, sin B anterior como candidato ni variante nueva. Misma actividad800×400, datos ficticios, capas/IDs/clip, coordenadas y comportamiento de C.3. El original sigue predeterminado, B solo mediante botón QA temporal y explícito; no guarda preferencias.159 descendientes SVG frente a154, mismos3 gradientes y cero filtros. No cambia ribera del mundo, persistencia, CSS, mecánicas, accesibilidad ni movimiento reducido.

La diferencia visual buscada es agua con borde y profundidad suave, manteniendo lenguaje ilustrado, terreno verde, madera y reflejos discretos. No se evalúa como una mejora demostrada de FPS.

## Evidencia previa y pregunta focalizada

En C.3 Edge pausa, original/B antigua/simplificada, medianas por3s:

| Métrica | Original | B antigua7 nodos | Simplificada5 nodos |
|---|---:|---:|---:|
| JS ms |27.912|27.890|29.256|
| Estilo ms |.856|.379|.640|
| Layout ms |2.936|1.081|2.568|
| Paint ms |30.964|12.450|27.396|
| Layerize ms |62.481|25.931|46.470|

El incremento señalado existió **frente a B antigua**, con rangos no solapados en varias métricas; no se borra ese hallazgo. No equivale automáticamente a una regresión frente al original, cuyas medianas de layout/Paint/Layerize fueron mayores que las de la simplificada. C.2 también muestra mayor variabilidad de pausa original que B antigua. Los archivos crudos y sus hashes se conservan.

Las trazas disponibles C.2/C.3 corresponden a marcha, no a pausa: muestran eventos de Layout con raíces game-map y river-map en el mismo evento, y Paint del documento. Eso confirma que la métrica del renderer no aísla al río; no atribuye el incremento de pausa a un elemento concreto. No se usa una traza de marcha para afirmar una causa de pausa.

Se fija un límite previo:18 ventanas Edge pausa (tres condiciones ×dos variantes ×tres pares), sin repetir toda la batería. Condiciones nativa C.3, foco/estabilización controlados y exclusión visual temporal del mundo de fondo; [método](qa/c4/README.md). La tercera condición es exclusivamente diagnóstica y no modifica fuentes, partidas ni comportamiento publicado.

## Android físico

Comprobación local: Get-Command adb sin resultado; ruta estándar de Android SDK/platform-tools/adb.exe ausente. Get-PnpDevice -PresentOnly disponible, sin coincidencias Android/ADB/MTP/Samsung/Pixel/Motorola/Xiaomi. No acredita que no exista un teléfono cerca: **no hay una sesión física accesible y autorizada confirmada**. No se instala ADB, no se inicia servidor ADB, no se solicita depuración USB ni se abre LAN.

| Comprobación manual con original y simplificada | Estado físico |
|---|---|
| Anotar modelo, Android, navegador/PWA, resolución/orientación, versión y condiciones | No ejecutada |
| Entrar, caminar, cruzar puente y observar fluidez durante30–60s | No ejecutada |
| Tocar hallazgos; verificar avatar/patos/barcos delante/detrás del puente según capa | No ejecutada |
| Pausar/reanudar y preferencia de movimiento reducido | No ejecutada |
| Girar vertical/horizontal; comprobar controles, textos y superposición | No ejecutada |
| Cambiar de app/bloquear pantalla y volver; comprobar estado y reanudación | No ejecutada |
| Cerrar/reabrir actividad y confirmar original predeterminado | No ejecutada |

Usar un origen de QA con datos ficticios o sesión ya autorizada; conservar partidas reales. Registrar incidencias sin notas personales. Una futura prueba física puede desbloquear una decisión de integración, pero su ausencia no se convierte en aprobación. Las pruebas táctiles/visibilidad sintética se registran separadas.

## Evaluación artística final

Se reutilizan las referencias C.3 porque los hashes de producción no cambian y se añaden **tres pares** (320×640,390×844,768×1024), seis capturas completas y seis recortes, a fase6000ms para mostrar el barco antes del puente. C.3 a10000ms conserva la evidencia de ocultación bajo el puente. Todos los pares usan la actividad real, mismo fondo, escala, avatar y dos patos; no se cambian coordenadas ni se crean fixtures visuales alternativos. [Galería de aceptación](qa/c4/index.html), [datos](qa/c4/evidence/visual.json).

| Aspecto | Evaluación original→simplificada |
|---|---|
| Profundidad del agua | Mejora moderada por banda interior/tono intermedio, sin oscurecer en exceso |
| Agua-terreno | Borde más definido e integrado en verdes; menos franja clara aislada |
| Reflejos | Más finos/discretos; se conserva la lectura de superficie tranquila |
| Puente | Misma silueta, tablones y contraste; los cinco nodos no lo tapan |
| Avatar | Misma forma/capa; sigue distinguible en las tres escalas |
| Patos/barco | Siluetas claras sobre agua; un pato puede quedar bajo el puente según fase, correctamente |
| Hallazgos | Misma ilustración, posición y alternativas HTML; no se ocultan |
| Coherencia | Verdes/teal y madera suaves compatibles con jardín y flores; sin lenguaje visual nuevo |

Juicio artístico favorable, **no un rediseño importante**: diferencia sutil pero identificable a320/390; más clara a768. Es una evaluación profesional de estas capturas, no una aprobación de Isis ni un resultado de uso físico Android.

## Estado funcional y suite

`npm test`324/324; `npm run test`324/324. No se añaden ni modifican pruebas unitarias/E2E, aserciones, timeouts o retries. Las195 E2E se conservan.

Pasada completa **194/195**, con veinte escenarios del río aprobados y N04 aprobado. Un fallo en tests/e2e/vegetation-pilot.spec.mjs:41, proyecto chromium-390x844, durante lectura de #player en línea60: **locator.getAttribute: Target crashed** a18.586s. No fue un timeout de30s ni una aserción de arte del río. Se conserva JSON/traza/screenshot en test-results/p3c4-full-results.json y p3c4-first-failure/vegetation-390. El resumen preliminar de tiempo límite se corrigió al leer el error original.

Repetición exclusiva e inalterada del caso: **1/1 aprobada**,12.9s de test (14.8s runner). Esto no convierte el primer run en195/195 ni demuestra resuelta la causa. No se atribuye automáticamente al juego, al río ni a carga de host: causa del cierre de renderer pendiente. Riesgo confirmado de inestabilidad en la ejecución automatizada; fuera del alcance correctivo de C.4. Las fallas históricas B.10/C.3 también se conservan.

`npm run test:e2e:known`: **5/5** adicionales. N04 correcto. Movimiento, cruce central/ruta, hallazgos, apertura/cierre/reapertura, pausa/reanudación, reducido, teclado y touch simulado pasan en los escenarios existentes original/simplificada. Visibilidad simulada ejecuta listeners reales, no suspensión de Android ni evidencia nativa de segundo plano.

Las capturas de aceptación no registraron errores; selector no escribió almacenamiento y todos los pares mantienen avatar/dimensiones. Las referencias históricas regeneradas por suites se guardaron aparte y restauraron exactamente a Git; no se reemplazan C.1/C.2/C.3 ni el catálogo anterior.

## Resultado focalizado de pausa Edge

18/18 ventanas completas,54.024s observados; sin errores, sin long tasks, ninguna mutación de atributos/childList en el río. Animaciones pausadas con tiempo10000ms estable antes/después, avatar/clip/viewBox preservados. Misma Edge156.0.4314.50 con RTX3050 D3D11, Windows10.0.26300, Ryzen55600X/15.93GiB,390×844/escala1, fuentes offline, SW bloqueado y sin throttling. No se ejecutaron benchmarks adicionales de Shell: se conservan los datos previos sin mezclarlos con Edge.

| Condición | Variante | JS ms | Estilo ms | Layout ms | Paint ms | Layerize ms |
|---|---|---:|---:|---:|---:|---:|
| Nativa C.3,1.8s | Original |23.178|.822|2.922|34.511|68.453|
| Nativa C.3,1.8s | Simplificada |22.511|.681|2.412|27.367|53.658|
| Foco mapa+4s | Original |20.705|0|0|0|.417|
| Foco mapa+4s | Simplificada |21.274|0|0|0|.413|
| Foco mapa+4s+mundo invisible QA | Original |21.411|0|0|0|.399|
| Foco mapa+4s+mundo invisible QA | Simplificada |20.732|0|0|0|.402|

Medianas acumuladas por ventana de3s. [Rangos completos](qa/c4/evidence/METRICAS.md), [resumen](qa/c4/evidence/summary.json), [datos](qa/c4/evidence/results.json). Seis trazas representativas gzip (~1.11MB), hashes en manifiesto, permanecen ignoradas en test-results/p3c4-traces. No se incorporan trazas grandes a Git. No hay self-time del río ni FPS/GPU presentada; tres repeticiones no son una estimación estadística robusta.

### Qué se reprodujo y qué no

- **Sí se reprodujo trabajo residual** de layout/Paint en la condición nativa con1.8s. **No se reprodujo una regresión de la simplificada respecto al original**: layout2.707–3.837 frente a1.943–3.474 y Paint29.031–46.024 frente a21.824–42.215, rangos solapados. Se conserva el aumento histórico frente a B antigua, pero no es el candidato base de aceptación.
- Las seis ventanas nativas muestran Layout con raíz **game-map** y Paint en **#document/game-map**, no river-map. Es evidencia de trabajo de la escena de fondo durante esas ventanas, no de los cinco nodos decorativos del río. No permite asignar toda la duración de JS/Layerize a una función ni prueba que nunca exista coste del río en otros estados.
- Con foco en river-map y4s de estabilización, estilo/layout/Paint son0 en las seis ventanas. El foco queda igualado; los scrolls originales0 y simplificados9px siguen registrados. No se cambió el arte. El coste observado depende de las condiciones transitorias de preparación y del fondo, no demuestra una carga continua impuesta por B.
- El control de mundo invisible también da0 en estilo/layout/Paint. Como la condición anterior ya era0, **no aporta una atribución causal adicional** ni demuestra que ocultar el mundo sea una optimización necesaria. Esa alteración solo existió en las páginas QA; no se implementa.
- **No se separaron foco y tiempo de espera** ni se midió el instante exacto de inicio de cada transición de fondo. La hipótesis de preparación/estabilización está respaldada por el control conjunto y las raíces de traza; no se presenta como un bug demostrado de Edge o del reloj CDP. No hay evidencia suficiente para culpar a la decoración. Se cierra esta investigación sin abrir otra batería para aislar cada subfactor.

P95 rAF mediano~10.1ms por condición/variante; en nativa el extremo de P95 por run llega10.3ms original/10.2ms simplificada. Cero long tasks; ninguna de estas cifras certifica FPS efectivos o Android. JS se mantiene~20–23ms/3s aun sin layout: los bucles reales y el instrumento siguen activos. Resultados adversos menores no ocultos: JS estabilizado20.705→21.274ms (+.569ms), con rangos solapados20.377–26.381 frente a20.356–21.417; no se vende una mejora general de rendimiento.

## Criterios y decisión

| Criterio | Estado de aceptación |
|---|---|
| Mejora visual perceptible | Favorable moderada; comprobada a escala real en capturas, sin aprobación personal de Isis |
| Sin regresiones funcionales del río | Veinte E2E del río aprobadas; contratos/controles conservados |
| Accesibilidad, pausa y movimiento reducido | Escenarios existentes aprobados; no auditoría exhaustiva ni Android físico |
| Sin regresión de rendimiento reproducible e importante | No identificada frente a original en el alcance Windows; coste residual de pausa acotado |
| Riesgos documentados | Sí: cierre de renderer en otra prueba, entorno/instrumento y Android físico pendiente |
| Aceptación completa para dispositivo objetivo | Pendiente: no hay sesión Android confirmada y la pasada global tuvo una incidencia |

**Decisión recomendada: CONSERVAR COMO PILOTO. No descartarla ni promoverla en C.4.** El arte es candidato válido y el diagnóstico no justifica seguir microoptimizando el río. La aceptación de escritorio es favorable en sus escenarios, pero no se declara completa para el Android destinatario ni se oculta el cierre de renderer de la suite. El original permanece predeterminado; ninguna integración automática ni cambio a preferencias.

**Se cierra la optimización del río en esta fase.** No proponer C.5 con más variantes/benchmarks por defecto. Para una futura promoción basta una revisión explícita del candidato congelado, la lista física breve si hay dispositivo y el tratamiento separado de la incidencia automatizada; si el usuario acepta riesgos pendientes, debe documentarse como tal, no como prueba ejecutada. No hace falta rediseñar el agua otra vez para continuar.

## Continuación priorizada

1. Registrar/estabilizar el cierre de renderer de vegetación como incidencia de QA independiente, conservando límites y trazas; sin mezclarlo con arte del río ni ajustar timeouts para pasar.
2. Próxima fase de interfaces: revisar una pantalla a la vez en móvil (jerarquía, textos, acceso/salida, foco y44px), usando catálogo existente y datos ficticios. No rediseñar todo el menú de golpe.
3. Para nuevas actividades, consultar MECANICAS y catálogo antes de elegir una propuesta para evitar duplicidades. Priorizar variaciones voluntarias con sesiones cortas y salida libre, sin rachas/puntuación obligatoria ni promesas terapéuticas. Prototipar una sola actividad después de revisar las interfaces, con autorización propia.
4. Android físico: realizar la lista anterior cuando haya acceso autorizado; el trabajo de interfaces puede prepararse mientras tanto, conservando su estado pendiente.

## Integridad y entrega

Producción, pruebas y estilos sin cambios frente a e8a5fbf; formatos, IDs, geometría, cámara y capas intactos. Build8ca09afdb2efaf2f idéntico a C.3. Solo se añaden documentación/instrumentos de aceptación y se actualizan MEMORIA, PRUEBAS y ROADMAP. [Registro de validación](qa/c4/evidence/validation.json). C.4 queda sin commit/push/publicación, con historia y evidencias previas conservadas.
