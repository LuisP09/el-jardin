# P1-B.4 — confirmaciones fiables de guardado

Fecha: 28-10-2026. Estado: implementado solo en local, sin commit de esta fase, push ni despliegue. Base P1-B.3 `bd87d75`, guardada exclusivamente tras repetir sus 217 pruebas. Rama `codex/p1-b4-confirmaciones`.

## Auditoría y alcance

Se revisaron AGENTS, memoria, contrato de persistencia, informes P1-A/B.1/B.2/B.3, controladores y pruebas. El historial anterior permanece intacto. R20 y R31 reproducían confirmaciones sin comprobar la escritura; se priorizan esos dos casos y los mensajes equivalentes identificados en el controlador de segunda fase. No se migran todos los escritores del proyecto.

| Operación real | Antes de B.4 | Garantía actual / alcance |
| --- | --- | --- |
| `game.js:save` / nuevo `saveWithResult` | true/false; undefined al suspender restauración. Mensaje global sobre setItem. | `saveWithResult` distingue saved/failed/blocked. `save` mantiene API booleana y devuelve false también al suspender. No cambia carga, datos ni barreras. |
| `journal.js:persist`, input, flush | Borrador en memoria; timer 500 ms; cualquier retorno distinto de false se tomaba por éxito. | Input pending antes de escribir. Timer/flush comprueban resultado explícito. Fallo/bloqueo dejan texto y reintento, sin confirmar durabilidad. |
| Diario: guardar, quitar y deshacer | Guardar comprobaba false; deshacer ignoraba resultado y decía «guardada» (R31); quitar confirmaba sin comprobar. | Confirmación condicionada; entradas/draft siguen en memoria tras fallo; deshacer respeta borrador nuevo. Reintento no vuelve a crear la nota. |
| Diario: nueva página / elegir nota | Escritura sin comprobar resultado. | Se informa el resultado al cambiar selección. Se mantiene la protección del borrador no confirmado y los límites originales. |
| `extras.js`: colocar/mover/quitar | Mutación visual y save ignorado; R20 confirma colocación tras false. | Mensaje de guardado solo tras saved; failed/blocked advierten sesión temporal. Botón de reintento guarda el estado actual sin repetir colocación. |
| `phase-two.js:keep` y recoger recuerdo | Propiedad/posición en memoria; éxito en cuaderno/Luci sin comprobar save. | Ambos canales comprueban resultado. Guardar, colocar o recoger mantienen IDs, reglas y propiedad. |
| Composiciones: guardar, colores/detalles | Mensaje de página en cuaderno aunque save fallara; editar después podía dejar el éxito anterior. | Confirmación condicionada, reintento; edición actualiza el mensaje para no conservar un éxito obsoleto. |
| Rincón: ubicación, reunir recuerdos, tema/detalles | Promesa de conservar al volver sin comprobar escritura. | Resultado comprobado para esos cambios. Vista y cambios siguen en memoria si falla. Apertura conserva su guardado previo, sin nuevo mensaje de éxito de edición. |
| Invernadero: combinar semillas | Promesa de lugar en cuaderno sin comprobar escritura. | Solo confirma persistencia con saved. Mezcla, crecimiento y recompensas no cambian. |
| Río: llegada a hallazgo | Mensaje «queda en tu cuaderno» antes del save. | Página guardada solo tras saved; hallazgo sigue en memoria si falla. Ruta y contador no cambian. |
| Riego, visitantes, barcos/patos, clima, preferencia de entrada, cierres | Delegan save; textos de acción, no confirmación específica de escritura. | Se conservan. Mensaje global de game informa del intento, pero no todos esos paneles tienen confirmación local detallada. No afirmar cobertura universal de cada escritor. |
| Mundo: remember, descubrimientos, jardinería, movimiento y renovación diaria | Delegan save. | API booleana mantenida; reglas y mensajes de acompañamiento no se reescriben. Se conserva progreso permanente en memoria; la durabilidad exige escritura exitosa. |
| `app.js`: flores originales / películas | setItem directo con barrera de restauración; flores silencian fallo (R05); películas ya informan error. | Sin cambios. No pertenecen a la partida principal ni al diario. |
| `audio.js:remember` | setItem directo con barrera; fallo silencioso (R04). | Sin cambios. Panel confirma reproducción, no guardado de preferencias. |
| `restore-storage.js:restore/recover`, exportación | Verificación de registro/destinos y snapshot readonly de B.2/B.3. | Lógica intacta; B.4 solo reutiliza su bloqueo. No se eliminan claves, no clear, no cambios de copia pública. |

Los accesos directos a almacenamiento siguen en game, app, audio y el coordinador de restauración. Diario, decoración y segunda fase delegan; sus resultados no crean claves nuevas.

## Contrato utilizado

Resultado síncrono y solo de sesión: `{status: 'saved' | 'pending' | 'failed' | 'blocked'}`. Nunca entra en JSON de partida o copia.

- **saved:** stringify/setItem de la partida principal terminaron sin excepción. El controlador puede confirmar la escritura de ese intento. No equivale a una transacción multiclave, fsync, garantía de disco o exclusión entre pestañas.
- **pending:** borrador actualizado en memoria y persistencia todavía programada. El timer sigue en 500 ms. `journal.getResult()` permite observar este estado; `flush()` devuelve el resultado real del intento.
- **failed:** serialización/escritura fallida o callback sin resultado fiable. La memoria no se revierte y se ofrece reintento/rescate parcial explícito.
- **blocked:** carga fallida, protocolo no disponible/bloqueado o suspensión por restauración. Reintentar no desactiva la protección; reabrir exige volver a cargar. El cambio temporal no se fusiona automáticamente.

`saveOutcome` y `saveFeedback`, funciones pequeñas en el módulo existente daily-core, centralizan comprobación y texto. Aceptan true explícito para callbacks booleanos históricos; false, undefined, null, objetos desconocidos, promesas o excepciones no prueban éxito. No se añade una capa de almacenamiento ni un framework.

`saveWithResult` se inyecta únicamente en diario/segunda fase y extras. Las acciones ordinarias conservan `save()`. Esto evita tratar el antiguo undefined durante restauración como guardado correcto. La única adaptación de API booleana es false al suspender; no cambia las escrituras rechazadas.

## Comportamiento de interfaz

Se reutilizan estilos y regiones de estado. Borrador pending y fallos tienen texto propio; el hint corto evita repetir todo el aviso. La lista se llama «Mis notas de este paseo» porque puede contener entradas aún no persistidas. Guardar muestra la nota en sesión incluso si falla; no la oculta ni la llama guardada.

Reintento explícito en diario, decoración y segunda fase: guarda el estado en memoria actual, no repite recompensas/colocaciones ni crea otra nota. Solo confirma al obtener saved. Los controles se ocultan tras éxito en su flujo; no se ofrecen alertas modales ni reintentos automáticos en bucle. Un bloqueo sigue siendo bloqueo aunque se pulse reintentar.

Los mensajes fallidos remiten al **rescate parcial** de Mi copia, no a la copia completa persistida de B.3. Esa exportación no cambia aquí. Si antes de recargar se desea conservar cambios temporales, hay que solicitar ese archivo explícitamente. No se promete que el navegador lo haya guardado físicamente.

## Pruebas y validación

- **41 pruebas nuevas** en `tests/save-confirmations.test.mjs`, node:test con datos ficticios y almacenamiento/DOM/timers simulados. Incluyen diario nuevo/edición, timer y flush, reintento sin duplicar, borrar/deshacer con borrador nuevo, decoración colocar/mover/quitar, recuerdos creativos/colocados, composiciones y edición posterior, rincón, mezcla de semillas, hallazgo del río, carga histórica y progreso permanente.
- QuotaExceededError y SecurityError verifican bytes previos, estado en memoria y texto mostrado. Barreras reales de carga, suspensión y registro pendiente verifican cero escrituras, incluso al reintentar.
- Los fixtures ejecutan los controladores originales. El fixture de segunda fase carga también diario, minijuegos y menús reales en su mismo contexto VM. Se normalizan finales de línea al leer bloques para que las delimitaciones funcionen tanto con LF como CRLF en Windows.
- R20 → S20 y R31 → S31 ahora exigen aviso de fallo y memoria conservada; no se elimina ningún caso. S24 comprueba false en vez de undefined durante suspensión: ambas variantes impedían escribir, pero solo false es un resultado booleano seguro. Las demás 217 pruebas se conservan.
- Suite final: **258/258 aprobadas**, cero fallos/omitidas. Build correcto: `788a1df78b7ef807`. Sintaxis de cinco JS de producción y tres archivos de pruebas modificados comprobada; diff sin errores.
- QA con jardin-qa-android: origen aislado 127.0.0.1:4199, fixtures ficticios inyectados por servidor de QA, sin modificar _site como fuente. Diario: fallo visible, nota en memoria y reintento exitoso después de habilitar escritura. Decoración: maceta temporal y reintento exitoso. Consola sin errores/avisos registrados. Diario medido en 320×640, 390×844, 844×390 y 1280×800, sin desbordamiento horizontal de página o diálogo; reintento 48 px. Decoración a 320×640 sin desbordamiento, reintento 44 px. Captura `confirmaciones-notas-390.png` en artefactos, con control de simulación QA visible.
- El primer servidor aislado no fue accesible al navegador; se detuvo y se repitió con el servidor local autorizado. Pestaña de prueba útil cerrada, viewport restablecido y servidor propio detenido. Una pestaña inicial de error quedó inaccesible a la herramienta por política de URL data; es temporal, sin datos personales. No se cambió ninguna configuración de seguridad del navegador.

## Archivos modificados

Producción: game.js, daily-core.js, journal.js, extras.js, phase-two.js, index.html. Pruebas: helpers/persistence-fixtures.mjs, persistence-stability.test.mjs y nueva save-confirmations.test.mjs. Documentación: MEMORIA.md, PERSISTENCIA.md, PRUEBAS.md, ROADMAP.md y este informe.

restore-storage.js y los bloques de importación/exportación de extras permanecen intactos. No cambian normalizadores, formatos, mundo, riego, recompensas, progreso diario ni CSS. Sin dependencias nuevas, servicios o datos reales. B.4 queda sin commit para revisión.

## Límites y propuesta P1-B.5

Quedan **cinco casos R** históricos: dos de preferencias de audio (R04), dos de flores originales (R05) y la ventana de borrador antes de 500 ms (R21). Que pasen caracteriza el riesgo; no son correcciones. El resto de escritores delegados sin confirmación específica se enumera arriba, no se considera automáticamente corregido por este contrato.

La sesión conserva cambios tras error, no tras muerte del proceso o borrado del sitio. Los eventos de cierre/ocultación/actualización intentan flush, pero Android puede no entregarlos. Otra pestaña puede sobrescribir un estado; no se implementa coordinación atómica. Un estado conservador de error puede seguir visible si otro autosave guarda luego: reintentar permite obtener una confirmación nueva, no se añade un bus global de notificaciones.

P1-B.5 propuesta, sin implementar: priorizar la ventana R21 y una política explícita de confirmación/borradores ante interrupción; revisar después resultados auxiliares de flores/audio, incluidas sus cargas tolerantes antes de permitir reintentos que puedan sustituir datos inaccesibles. Mantener cambios por escritor con regresión y sin cambiar formatos. Android real debe comprobar teclado, Atrás, suspensión, retorno y claridad de avisos. No prometer durabilidad física ni solución de concurrencia sin diseñarlas y probarlas por separado.
