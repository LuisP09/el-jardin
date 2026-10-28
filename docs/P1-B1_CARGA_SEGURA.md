# P1-B.1 — carga segura de partidas

27-10-2026. Rama `codex/p1-b1-carga-segura`, desde P1-A `371eb64`. **Cambios locales sin commit, push ni despliegue.** P1-A se guardó en commit exclusivo tras verificar alcance y 110 pruebas aprobadas.

## Cambio localizado

Solo `game.js` cambia producción: lectura inicial, estado de carga en memoria, guardia de save y mensajes imprescindibles. No cambian HTML, CSS, normalizadores, mecánicas, formatos, claves, ciclo diario, importación ni exportación. No hay nuevos archivos públicos ni dependencias.

| Resultado de carga | Comportamiento |
| --- | --- |
| `new` | v2 y v1 devolvieron null: se puede inicializar y guardar una partida nueva como antes. |
| `loaded` | Se leyó una partida con raíz objeto, se parseó y normalizó completamente: se permite guardar, con la gestión previa de errores de escritura. Si v2 falta, sigue migrando v1 sin borrar la antigua. |
| `blocked` | Error al obtener/leer almacenamiento, JSON inválido, raíz null/array/escalar o excepción de normalización: paseo temporal, save devuelve false sin llamar setItem. Se conservan las claves y sus bytes originales. |

Una cadena vacía almacenada no es una clave ausente. V2 dañada no activa migración automática desde v1: evita sustituir una partida por otra quizá más antigua. El estado de carga no se serializa ni cambia la versión de copias. Los normalizadores conservan sus ajustes tolerantes de campos conocidos, no se interpreta cada ajuste esperado como un error.

## Reintento e información al jugador

El estado blocked dura toda esa sesión, incluso si vuelven los permisos o si otro contexto logra cargar la partida. Así un autosave tardío del paseo temporal no pisa el progreso previo. El reintento es volver a abrir/recargar desde el enlace existente del nombre del jardín: se lee otra vez antes de permitir guardar. No hay relectura dentro de save ni mezcla de cambios temporales con datos recuperados.

La bienvenida, Luci (incluido anuncio accesible existente) y `game-saved` explican el fallo y el paseo temporal, sin imprimir JSON, excepción o contenido personal. Se reemplaza el texto de bienvenida que afirmaba guardado local para no contradecir el aviso. No se añadieron botones ni estilos.

Si sigue corrupta la misma clave, reabrir mantiene protección; no repara ni elimina el JSON. Si falla una escritura después de cargar correctamente, save informa el error, mantiene el estado en memoria y permite reintentar sin bloquear por un error de carga inexistente.

## Pruebas y riesgos corregidos

- **R07 → S07:** JSON v2 corrupto, con v1 válida presente. Ninguna escritura sustituye el contenido original; no se lee v1 en ese caso.
- **R30 → S30:** SecurityError de lectura y permisos recuperados después. La sesión fallida sigue sin poder escribir valores iniciales.
- **17 casos nuevos** en `tests/safe-load.test.mjs`: partida nueva/válida, raíces inválidas y vacías, v1 corrupta, fallo al leer v1, fallo del getter de localStorage, normalizador que lanza, recuperación al reabrir, cuota tras carga válida y mensajes/no mensajes. La migración histórica sigue cubierta por S08 y las suites previas.
- Fixtures: VM/almacenamiento simulado y datos ficticios. La modificación de los adaptadores añade observación del estado y render del aviso, sin introducir lógica de recuperación alternativa.
- `npm test`: **127/127** (70 originales intactos + 40 de P1-A con dos expectativas corregidas + 17 nuevas). Las suites de jardinería, recuerdos, notas y progreso permanente siguen pasando.
- `npm run build`: correcto, hash local `30e8840a01504e06`. Comprobada sintaxis de `game.js`, fixtures y ambos archivos de pruebas afectados; diff sin errores.
- Navegador: origen aislado 127.0.0.1:4185 con una clave ficticia corrupta; aviso visible a 390×844, sin desbordamiento horizontal a 320×640 y aviso de nuevo al pulsar el nombre del jardín. Consola sin errores. Captura `carga-segura-aviso-android.png` en artefactos de la tarea. Se cerró la pestaña de prueba y el servidor propio. No se borró almacenamiento ni se probó Android real.

## Archivos y límites

Modificados: `game.js`, `tests/helpers/persistence-fixtures.mjs`, `tests/persistence-stability.test.mjs`; nuevo `tests/safe-load.test.mjs`. Se actualizan memoria y documentación de persistencia, pruebas, roadmap y nota histórica P1-A; este informe es nuevo.

- Protección aplicada a la partida principal a través de save; no altera escrituras directas de copias ni almacenamiento auxiliar de flores originales, películas o preferencias de audio.
- No recupera automáticamente JSON dañado ni guarda un duplicado de rescate. No implementa validación de esquema profunda, fusión entre sesiones o coordinación de pestañas.
- Quedan 13 casos R de caracterización en la suite de estabilidad, frente a 15 en P1-A. Restauración parcial, exportación con lectura denegada, confirmaciones del diario/decoración, extras corruptos/ausentes y ventana de borrador siguen pendientes. Un bloqueo de carga tampoco convierte la importación explícita en una operación transaccional.
- La prueba de normalización inyecta una excepción controlada; no demuestra compatibilidad con cualquier estructura futura ni mide almacenamiento Android real.

## Recomendación para P1-B.2

Abordar exclusivamente restauración multiclave recuperable: validar candidato antes de escribir, definir política compatible de extras ausentes, conservar los valores/presencia previos, controlar la reactivación del guardado y probar fallo de rollback. No prometer atomicidad que localStorage no ofrece. Mantener exportación de rescate para una fase separada y revisar autorización antes de implementar. No se aplicó esa propuesta aquí.
