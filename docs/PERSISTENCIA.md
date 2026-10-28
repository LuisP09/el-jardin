# Persistencia y compatibilidad

Fuentes: `game.js`, `daily-core.js`, `gardening-core.js`, `phase-two-core.js`, `journal-core.js`, `continuity-core.js`, `extras.js`, `app.js` y `audio.js`.

## Almacenamientos

| Clave local | Contenido y lectura |
| --- | --- |
| `isis-game-v2` | Partida principal. `game.js` lee esta clave o, solo si getItem devuelve null (clave ausente), `isis-game-v1`; normaliza los campos conocidos. |
| `isis-game-v1` | Partida anterior; se conserva como fuente de migración, no como nuevo destino de guardado. |
| `jardin-flores` | Flores de la actividad original de `app.js`; independiente de los parterres del mundo. |
| `isis-peliculas` | Lista de películas, con filtrado de nombres/notas y hasta 50 entradas al cargar. |
| `isis-audio` | Ambiente y volumen; no da permiso para reproducir al abrir la app. |

Datos locales al navegador y origen. `localhost`, `127.0.0.1`, diferentes puertos y el sitio público no comparten partidas. Borrar datos del sitio puede borrar el progreso. No hay cuenta, servidor ni sincronización automática.

## Contrato de la partida

- Raíz: entrada, posición/orientación, parterres (`plots`), indicadores heredados (`beds`), destinos recordados (`memories`), hallazgos diarios (`finds`), recuerdos permanentes (`keepsakes`), fecha (`gardenDate`), decoración, cartas heredadas y preferencias de día/movimiento.
- `phase2`: flores especiales, visitantes, hallazgos del río, momentos, clima, diseños/detalles, posición del río, contador de barcos, patos, recuerdos propios/colocados, diario, rincón y preferencia del menú de entrada.
- Los normalizadores filtran valores, limitan colecciones y acotan posiciones. No equivalen a una validación completa del archivo de importación antes de escribirlo.
- IDs de destinos, plantas y recuerdos son referencias persistentes: no renombrarlos o reutilizarlos sin una migración explícita y pruebas.

### Límites relevantes

| Dato | Regla actual |
| --- | --- |
| Parterres | Ocho espacios por parterre; tipos conocidos y etapas 1–3. Migración desde `beds` en `restorePlots`. |
| Decoración | Hasta 30 objetos de tipos reconocidos, coordenadas finitas y acotadas. |
| Diario | Hasta 80 notas, título 80 caracteres, texto 3000, ID hasta 100; elimina duplicados/entradas vacías al restaurar. Fechas normalizadas. |
| Borrador | `id` de una nota existente o `null`, título y texto; no exige cuerpo para conservar un borrador. |
| Patos | Entero entre 0 y 5. Contador de barcos: 0–999; no representa todos los flotantes visibles simultáneos. |
| Recuerdos colocados | Claves de `SOUVENIRS`, propiedad previa, un colocado por clave. Al colocar busca un punto transitable libre cercano. |
| Cartas heredadas | Se preserva una lista limitada para compatibilidad; no hay editor visible que envíe cartas. |

`renewDay` solo modifica fecha, `plots`, `beds` y `finds` si la fecha local avanza. No borra `keepsakes`, decoración ni `phase2`. La comprobación de día del controlador espera a no tener diálogos abiertos.

## Guardado y vida del diario

`save()` serializa la partida y devuelve éxito/fallo mostrando un estado. El paseo guarda en acciones y periódicamente durante movimiento. El diario actualiza el borrador en memoria al escribir, programa persistencia a 500 ms y vacía pendientes al salir/cambiar actividad, ocultarse la página y antes de actualizar la PWA.

### Carga segura P1-B.1 (local)

`game.js` distingue `new` (ambas claves ausentes), `loaded` (lectura, parseo y normalización terminados) y `blocked` (fallo de acceso, JSON, raíz incompatible o excepción al normalizar). El estado es solo de sesión, no se añade al formato guardado.

Una raíz null, array, escalar o cadena vacía no se considera ausencia. Si v2 existe pero falla, no se usa v1 para sobreescribirla. La migración v1 sigue disponible cuando v2 realmente falta. Se mantienen normalizadores tolerantes y sus ajustes de campos inválidos conocidos; no se añade un esquema profundo nuevo.

En `blocked`, todos los guardados delegados a `game.save()` devuelven false sin intentar setItem: arranque, autosave, acciones, diario y eventos de cierre. El texto original permanece en su clave; no se elimina ni se copia a otra clave. Si vuelven los permisos, esa misma sesión no se desbloquea con valores iniciales. Reabrir desde el nombre del jardín o recargar vuelve a ejecutar la carga antes de permitir guardado. No se fusionan cambios temporales con una partida recuperada.

Bienvenida, Luci y estado de guardado informan de paseo temporal. El aviso no contiene el JSON ni detalles personales. Si la carga fue válida pero falla una escritura por cuota/permisos, se conserva el mensaje de error anterior y se puede reintentar guardar el estado en memoria.

Esta protección se limita a la partida principal; no cambia escrituras directas de importación ni las claves auxiliares de flores/películas/audio. Detalle, pruebas y límites en [P1-B1_CARGA_SEGURA.md](P1-B1_CARGA_SEGURA.md).

Las notas usan texto literal mediante propiedades DOM, no interpretan el texto escrito como HTML. Quitar una nota conserva una única posibilidad de deshacer durante esa sección; no es una papelera. Recuperar no debe reemplazar un borrador nuevo ni tocar la nota activa debe recargar su versión guardada.

## Copia JSON

Contenedor actual, abreviado (no es un fixture completo):

```json
{"format":"isis-garden","version":1,"game":{},"extra":{"jardin-flores":"[]","isis-peliculas":"[]"}}
```

`game` debe incluir `plots.flowers` y `plots.daisies` como arrays para pasar `parseBackup`. `extra` contiene cadenas tomadas de las dos claves auxiliares; `isis-audio` no se exporta. Los datos de `phase2`, incluidas notas, pertenecen a `game`. Límite de importación en interfaz: 1.000.000 bytes.

Flujo: elegir archivo → validar contenedor → confirmación visible → suspender guardado anterior con `beforeRestore(true)` → escribir claves → recargar y normalizar. La suspensión evita que el estado previo sobrescriba la copia durante la recarga.

**Riesgo conocido pendiente:** las escrituras entre claves no son atómicas. Si falla una escritura posterior, puede haber importación parcial; el código actual informa el error pero no ofrece rollback transaccional. No documentar ese mecanismo como implementado. Exportar también lee claves auxiliares directamente, así que conviene probar almacenamiento denegado.

## Cambiar persistencia con seguridad

Usar datos inventados y probar partida antigua, nueva, incompleta, copia ida/vuelta, cambio de día y fallo de almacenamiento según el alcance. No transformar una partida real como prueba ni cambiar formato/versión por documentación. Consultar [PRUEBAS.md](PRUEBAS.md) y la skill `jardin-persistencia`.

## Auditoría P1-A (27-10-2026)

Inventario histórico de todos los accesos directos, guardados delegados, confirmaciones y normalizadores en [P1-A_ESTABILIDAD.md](P1-A_ESTABILIDAD.md). P1-A añadió 40 casos (25 de protección/comportamiento compatible y 15 que reproducían riesgos). En P1-B.1 los antiguos R07/R30 se adaptaron a protección de carga; quedan 13 caracterizaciones de riesgo. Importación parcial, exportación bloqueada y confirmaciones que no comprueban persistencia siguen pendientes. Las 70 pruebas previas se conservan.
