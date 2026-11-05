# P6-A — Revisión general de El jardín de Isis

Fecha: 4 de noviembre de 2026. Rama `codex/p6-a-revision-jardin`, desde cierre documental P5-D `e5ab6aa` y versión funcional local P5-C.5 `83995db`. **Revisión y propuestas, no implementación ni publicación.** Fuentes: `AGENTS.md`, `MEMORIA.md`, arquitectura, mecánicas, persistencia, P5-B, P5-C.5, P5-D, pruebas y roadmap, contrastadas con módulos del repositorio. El worktree P5-C.1 permanece separado y no fue modificado. No se revisaron notas ni partidas reales.

## Estado funcional

- **Experiencia y exploración:** jardín ilustrado en español con mundo 3000 × 2000, seis regiones, Luci, caminos, navegación al tocar, mapa y rincones. El recorrido directo y los destinos usan reglas diferentes. Una prueba humana en Infinix aprobó los escenarios horizontales enumerados en P5-C.2b; no equivale a cobertura universal.
- **Jardinería y continuidad:** dos parterres de ocho lugares para girasoles y margaritas; el día nuevo renueva parterres y hallazgos según fecha local, mientras recuerdos, flores especiales, decoración y notas se conservan según el contrato. Invernadero y encuentros aportan variedad sin obligaciones ni castigos.
- **Mochila:** acceso a rincones, paseos, objetos y ajustes; tarjetas de minijuegos y retornos controlados por los módulos actuales. El mapa horizontal y las etiquetas se trabajaron antes; sus garantías se limitan a pruebas y dispositivos documentados.
- **Actividades:** además de los juegos de observación, memoria y creación existentes, están disponibles localmente **El caminito de la catarina**, **Miradas de cerca** e **Impresiones de hojas** desde Minijuegos. El usuario indicó que funcionan bien en el Infinix para la revisión general solicitada; no se inventa una aprobación por cada acción. Río y sus barcos/patos conservan su comportamiento. El río refinado B continúa como piloto QA, no predeterminado.
- **Diario:** permite notas persistentes locales, pero P5B-01 permanece abierto: el usuario reportó que guardar no respondía en Chrome y Opera del teléfono durante las pruebas. La reproducción controlada en HTTP por IP indicó ausencia de `crypto.randomUUID`; no demuestra el comportamiento de todos los orígenes ni valida HTTPS. P5-C.1 está en pausa y en otro worktree. R21 es un riesgo distinto de pérdida de borrador por cierre abrupto antes del guardado diferido.
- **Diseño y sonido:** identidad natural, SVG, girasoles, margaritas y controles con pausa/movimiento reducido; audio voluntario. Las flores y doce copas refinadas ya forman parte de la versión local. No hay evidencia para rediseñar las experiencias aprobadas.
- **Tecnología:** web estática/PWA sin backend ni sincronización; JavaScript, CSS y SVG nativos. Node y Playwright son herramientas de desarrollo. Datos locales al origen y dispositivo; una copia no equivale a sincronización.

## Validación disponible y límites

P5-C.5 reportó **381/381 unitarias, 425/425 E2E Shell, 3/3 focales Shell, 3/3 Edge y 5/5 conocidas**, build local `36584f015fbe4758`. Son antecedentes, no pruebas ejecutadas en P6-A. La confirmación física «funcionan bien» fue general y corresponde al teléfono y recorrido indicados, no garantiza TalkBack, otros dispositivos o acciones no detalladas.

P5-D se cierra por decisión del usuario: USB/DevTools y reenvío no completados, TalkBack omitido, instalación y offline de la PWA no validados. No se propone reintentar esas pruebas ni instalar herramientas como parte de P6-A. No se debe inferir comportamiento del build publicado a partir del build local.

## Oportunidades priorizadas

Las prioridades distinguen riesgo confirmado, hipótesis y trabajo propuesto. Beneficio estimado no es garantía de resultado.

| Prioridad | Propuesta | Beneficio y fundamento | Complejidad / riesgo | Dependencias / validación física |
| --- | --- | --- | --- | --- |
| 1 · Bloqueada por alcance | Retomar P5B-01 únicamente cuando el usuario decida hacerlo: revisar el trabajo aislado P5-C.1 y comparar escenarios antes de proponer una corrección. | Alto: una nota que no se guarda frustra una función importante. Existe reporte físico y reproducción en HTTP de prueba; no extrapolar al origen público. | Media / alto por persistencia y datos existentes. | Autorización y fase específica; datos ficticios, compatibilidad y revisión física del mismo escenario. R21 se analiza por separado. |
| 2 · Próximo estudio | Revisar descubribilidad de actividades y carga de elección en Mochila: observar si Isis encuentra un lugar o actividad que busca, antes de cambiar tarjetas u orden. | Medio: puede facilitar la exploración sin añadir actividades. Es una hipótesis; la última valoración general fue positiva. | Baja para revisión / bajo; cualquier cambio de navegación requiere regresión. | Recorrido humano voluntario en teléfono, sin registrar contenido personal. Conservar las tres actividades aprobadas. |
| 3 · Próximo estudio | Auditar claridad de estados y mensajes de guardado en recorridos existentes, sin tocar el diario ni persistencia en esta fase. | Medio: permite identificar avisos ambiguos o que tapen el juego; no implica que exista un fallo nuevo. | Baja para auditoría / medio si después se interviene. | Datos ficticios y pruebas de foco/errores; revisión física si cambia interfaz. No presentar sincronización entre teléfonos. |
| 4 · Mantenimiento | Separar en el informe y en futuras ejecuciones los timeouts históricos de catarina/río, C2/V01 y renderer; investigar solo si reaparecen con evidencia. | Medio: evita confundir inestabilidad de pruebas con fallos del juego. No hay causa raíz confirmada. | Baja para registro / media si hay diagnóstico; riesgo bajo mientras no se cambie producción. | Conservar trazas, condiciones y resultados iniciales; no ampliar esperas ni debilitar aserciones. Android no es necesario para diagnóstico de runner de escritorio. |
| 5 · Rendimiento basado en evidencia | Si se reporta lentitud nueva, medir antes de cambiar arte o bucles; comparar una zona y recorrido equivalentes con la versión actual. | Potencial medio, condicionado a un problema observado. P3-B.10 identificó costes de pintura/capas en escritorio y B.11 redujo siete escrituras redundantes; no demostró FPS Android. | Media / medio si se implementa. | Reproducción y medición antes/después; validación física si se pretende afirmar mejora móvil. Sin reducir calidad por intuición. |
| 6 · Accesibilidad y disponibilidad | Conservar las limitaciones de lector de pantalla, PWA instalada y offline visibles en la documentación; revisar nombres/foco mediante pruebas existentes cuando una tarea los afecte. | Medio para no dar garantías no verificadas. | Baja / bajo para documentación. | TalkBack fue omitido por decisión del usuario; no ejecutarlo ni reintentar USB. Simulaciones no sustituyen validación física. |

No se propone añadir juegos, recompensas, rachas, nuevos sistemas de guardado ni efectos visuales. Los tres minijuegos aprobados y el río quedan protegidos. Si la revisión de descubribilidad no revela dificultad, conservar la navegación actual.

## Riesgos pendientes y distinciones

- **P5B-01:** fallo de guardar nota reportado en el teléfono durante prueba HTTP; no declarado resuelto ni demostrado en todos los contextos.
- **P5-C.1:** cambios del diario aislados, en pausa y fuera del alcance de esta revisión.
- **R21:** riesgo de cierre abrupto durante debounce; independiente de P5B-01.
- **Catarina/río, C2/V01 y renderer:** historial de intermitencia, sin causa raíz global confirmada; una suite verde no demuestra eliminación definitiva.
- **TalkBack:** omitido; accesibilidad física no aprobada. **PWA instalada/offline:** sin validar. No interpretar acceso directo o navegación HTTP como prueba de instalación.
- **Rendimiento:** datos antiguos de escritorio no son FPS ni batería de Android. Las 41 referencias históricas regeneradas en C.5 se archivaron por separado y se restituyeron según el informe C.5.

## Recomendación y validación P6-A

Recomiendo una **P6-B de observación de descubribilidad y claridad**, con recorridos breves y sin rediseño previo, preservando las actividades aprobadas. Mantener la incidencia de notas como la prioridad funcional más alta en espera de autorización específica; no trabajar el diario durante P6-B. Si la observación no muestra problemas, no introducir cambios solo por completar una fase.

P6-A modifica exclusivamente este informe, MEMORIA, PRUEBAS y ROADMAP; no modifica producción, herramientas o pruebas. Se verifica `git diff --check` y se contrastan archivos cambiados con HEAD. No se repite la suite E2E ni se presentan los antecedentes como una ejecución nueva. Sin commit P6-A, push, merge ni publicación.
