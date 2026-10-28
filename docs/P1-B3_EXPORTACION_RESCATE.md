# P1-B.3 — exportación de rescate

27-10-2026. Estrategia previa a cambios: fase local en `codex/p1-b3-exportacion-rescate`, sin autorización de push, despliegue o commit de B.3. B.2 se guarda tras verificar sus 174 pruebas.

Cierre de fase: B.2 guardada exclusivamente en `8e8495f`; B.3 implementada, validada y **sin commit ni publicación**. El análisis/decisiones previos se conservan a continuación; el resultado real se añade después.

## Auditoría inicial

- `extras.js:#export-garden` llama save, toma game de memoria y lee `jardin-flores`/`isis-peliculas`. No valida el conjunto exportado; un SecurityError se propaga y un fallo de escritura puede dejar una copia distinta de lo persistido.
- `isis-game-v2` (o v1 histórica) es la fuente de partida persistida; las dos claves auxiliares completan el contenedor público. `isis-audio` no pertenece a esa copia.
- `isis-restore-pending-v1` conserva una imagen previa exacta de tres claves y puede seguir presente tras recuperación fallida. No deben usarse destinos actuales parcialmente sustituidos para una copia completa.
- El coordinador actual solo expone restore/blocked/notice/message. Se añadirá una consulta de snapshot **solo de lectura**, sin cambiar recover/restore, escribir claves, retirar evidencia ni desbloquear sesiones.
- La exportación normal validará bytes de almacenamiento antes de generar el archivo. QuotaExceededError de escritura no debe impedir rescate si hay lecturas válidas; no se intentará guardar primero.
- El paseo solo en memoria es útil para rescatar borradores, pero no equivale a toda la partida persistida ni incluye las listas auxiliares en memoria de otros controladores.

## Decisión de fuentes

| Escenario | Salida prevista |
| --- | --- |
| Almacenamiento legible, sin operación pendiente | Copia pública versión 1 desde partida/listas leídas de forma estable y validadas; no se llama save. |
| Escrituras fallidas, lecturas válidas | La misma copia persistida, sin intentar escrituras ni incluir cambios temporales como si estuvieran guardados. |
| Registro pendiente válido con imagen previa completa y compatible | Copia pública del estado anterior registrado, nunca mezcla con destinos actuales. Se explica su origen y que no resuelve la recuperación pendiente. |
| Registro inválido, inaccesible, anterior incompleto o bloqueo sin fuente verificable | No se inicia copia completa. Mensaje y opción explícita de rescate parcial del paseo en memoria. |
| Sin partida persistida | No se fabrica una partida guardada a partir de defaults. Se ofrece solo el rescate parcial si hay memoria serializable. |
| v1 histórica válida, v2 ausente | Exportación compatible convirtiendo únicamente beds heredados a plots mediante la función existente; no se escribe migración. |

El rescate parcial tendrá nombre y etiqueta propios y un formato distinto `isis-garden-rescue`, marcado incomplete/solo memoria. No es una nueva versión del formato público de copias y parseBackup debe rechazarlo. No incluirá extras dudosos ni evidencia privada automáticamente. Un archivo completo mantendrá `format: isis-garden`, `version: 1`.

## Límites de garantía

Leer dos veces y comprobar el registro detecta cambios observados, pero localStorage no ofrece un snapshot atómico entre pestañas. No se promete coherencia frente a cualquier carrera externa. Los datos siguen en el dispositivo; no hay red, telemetría o logs de contenido. Se confirmará solo la solicitud de descarga iniciada, nunca que el archivo se guardó físicamente.

## Implementación real

| Archivo | Cambio |
| --- | --- |
| `restore-storage.js` | Añade readSnapshot de solo lectura a la API. No cambia recover, ready, restore, escritura, borrado ni desbloqueo del protocolo. |
| `daily-core.js` | Añade backupFromSnapshot: construcción/validación pura de copia pública, incluida conversión conocida de beds históricos usando restorePlots. parseBackup y el protocolo de restauración no cambian. |
| `extras.js` | Elimina save y lectura directa mezclada de exportación. Usa snapshot validado, captura errores, comparte solicitud/limpieza de URL e incorpora rescate parcial explícito. |
| `index.html` | Texto previo a descarga y control mínimo de rescate parcial. Sin cambios CSS o de mecánicas. |
| Tests | Nueva suite export-rescue, adaptaciones de exportación en extras/stability y fixtures de generación/solicitud. |

No hay archivos públicos nuevos, por lo que build/precaché conservan su lista. No se tocan mundo, jardinería, audio, diario ni guardado de game.

### Consulta de snapshot

La consulta lee primero el registro privado. Si existe, usa el mismo decoder del protocolo y comprueba que los bytes del registro no cambian durante la lectura; nunca consulta destinos actuales para combinar con ellos. Si falta, exige que la sesión del protocolo no siga bloqueada y compara dos lecturas de partida/listas, terminando con ausencia de registro. V2 tiene prioridad y v1 solo se lee si v2 está ausente, sin fallback silencioso sobre JSON v2 dañado.

Una imagen previa con partida null, inválida o extras corruptos no se puede etiquetar completa. La copia válida conserva todos sus valores semánticos, incluidos progreso permanente, notas y borrador guardado; no añade datos procedentes de getData. Null en extras refleja ausencia comprobada y conserva el formato público compatible.

El rescate parcial se solicita por separado: `format: isis-garden-rescue`, `version: 1`, `complete: false`, `source: memory`, `game`. No incluye extra ni el registro privado, no realiza lecturas y el importador lo rechaza. Puede conservar el borrador actual aunque no haya acceso a localStorage, pero no asegura que la memoria sea todo el jardín ni fusiona con lo persistido.

### Matriz de recuperación comprobada

| Estado | Qué se recupera realmente |
| --- | --- |
| Lecturas válidas, escritura permitida o denegada | Snapshot persistido validado; nunca se intenta guardar primero. |
| Memoria más reciente que disco | La copia completa lleva disco; la opción parcial lleva solo game en memoria con identificación distinta. |
| Recuperación pendiente y registro válido/completo | Estado previo de las tres claves tal como quedó registrado, validado como copia pública. Evidencia y bloqueo siguen intactos. |
| Rollback fallido por cuota, registro aún legible | Puede rescatarse ese estado previo sin intentar resolver el rollback. |
| Registro inválido/incompatible, imagen previa incompleta, bloqueo sin fuente segura o SecurityError | No se genera copia completa; rescate parcial solo si getData es serializable. |
| No hay partida persistida | No se fabrican defaults como copia guardada. Solo rescate parcial explícito de la sesión. |
| Registro ya recuperado durante arranque | Copia del conjunto recuperado que ahora está persistido. El exportador no causó esa recuperación. |
| Generación o click falla | Mensaje sin afirmar solicitud exitosa, sin modificar claves; URL temporal liberada cuando corresponda. |

## Pruebas y validación

**217/217 aprobadas**: 174 escenarios anteriores más 43 nuevos. Ninguna prueba omitida. R18 → S18 exige error de lectura informado sin excepción ni copia completa. S19 conserva rescate de memoria cuando save falla, ahora con control/archivo parcial explícito y sin invocar save. La prueba original de copia incorpora datos persistidos en su mock para comprobar la nueva fuente; no se elimina ningún escenario previo de restauración/carga.

La suite verifica contenido completo o ausencia de payload/solicitud, snapshot original de claves, cero setItem/removeItem, cero llamadas a save, formato público importable y rechazo del parcial. Hay errores inyectados por clave, getter de almacenamiento, Blob, URL, click, lectura de memoria y serialización circular. También se comprueban cambios entre lecturas, registro aparecido/modificado, evidencia intacta y bloqueo no alterado por lectura. Las mutaciones externas simuladas en carreras se distinguen de escrituras del exportador.

Build correcto: `e05a71ad30a0010e`. Sintaxis de restore-storage, daily-core, extras y archivos de pruebas afectados comprobada. Diff, enlaces e integridad del resto verificados. La memoria previa se conserva añadiendo esta entrega.

QA con `jardin-qa-android`, navegador en origen aislado 127.0.0.1:4198: datos ficticios, Storage.setItem simulado con QuotaExceededError, copia normal y parcial solicitan descarga sin error de consola. Controles y mensajes revisados a 390×844, sin desbordamiento horizontal a 320×640. Captura `exportacion-rescate-android.png` en artefactos. Se cerraron pestaña, override y servidor propios. No se usó selector ni se verificó el archivo físico descargado; Node verifica el contenido de Blob. No Android real.

## Garantías y límites

- La ruta de exportación no escribe claves, no llama save, no ejecuta recuperación y no limpia evidencia. El arranque puede recuperar por su cuenta antes de abrir el panel; otros eventos normales de la app siguen teniendo su ciclo de vida. No se promete congelar todas las pestañas o manejadores externos durante una descarga.
- Una doble lectura no es transacción atómica. Detecta cambios observados y registros presentes, pero no garantiza todas las intercalaciones de otra pestaña/versión antigua que ignore el protocolo. Recomendable revisar copias sin otras instancias editando.
- La validación comprueba el esquema actual y límites conocidos; no autentica el origen de un archivo ni reconstruye datos borrados o corruptos. No se exportan automáticamente registros privados corruptos para aparentar que son una copia normal.
- Solicitar descarga no confirma guardado físico, permisos de descarga, carpeta elegida, espacio en disco o recepción por Android. El texto exige comprobar el archivo en el navegador y evita «archivo guardado».
- El archivo parcial puede contener notas y otros datos personales en memoria; permanece local y el jugador decide guardarlo/compartirlo. No es restaurable ni incluye listas auxiliares en memoria de sus otros controladores. No pegar archivos reales en incidencias, repositorio o memoria del proyecto.

## Pendiente y recomendación P1-B.4

Quedan siete casos R de caracterización fuera de esta fase: fallos silenciosos de preferencias de audio y flores originales, confirmaciones de decoración/recuperación de notas aunque falle persistencia y ventana de borrador antes del timer.

Proponer B.4 para revisar resultados de save y mensajes de diario/decoración, conservar recuperación en memoria cuando falle la escritura y añadir regresiones acotadas. Android real debe comprobar recepción de descargas, apertura de archivo y claridad de los dos controles; no añadir sincronización, telemetría ni servicios externos para ello. Nada de esa propuesta se implementó aquí.
