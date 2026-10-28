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
| `isis-restore-pending-v1` | Registro privado temporal de recuperación: versión interna 1 y valores previos exactos (string/null) de las tres claves restauradas. No forma parte de la copia pública. Solo se retira tras verificación. |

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

La fase B.1 se limitó a la partida principal. B.2 añade una barrera anterior a los scripts para recuperar restauraciones pendientes y proteger también los escritores auxiliares mientras la recuperación esté bloqueada. El comportamiento histórico de B.1 se conserva en [P1-B1_CARGA_SEGURA.md](P1-B1_CARGA_SEGURA.md).

Las notas usan texto literal mediante propiedades DOM, no interpretan el texto escrito como HTML. Quitar una nota conserva una única posibilidad de deshacer durante esa sección; no es una papelera. Recuperar no debe reemplazar un borrador nuevo ni tocar la nota activa debe recargar su versión guardada.

## Copia JSON

Contenedor actual, abreviado (no es un fixture completo):

```json
{"format":"isis-garden","version":1,"game":{},"extra":{"jardin-flores":"[]","isis-peliculas":"[]"}}
```

`game` debe incluir `plots.flowers` y `plots.daisies` como arrays para pasar `parseBackup`. En B.2 también se comprueban tipos, IDs y límites de los campos conocidos, incluidos progreso permanente y diario. `extra` contiene cadenas JSON de listas compatibles o null; `isis-audio` no se exporta. Los datos de `phase2`, incluidas notas, pertenecen a `game`. Límite de importación en interfaz: 1.000.000 bytes.

Copias históricas compatibles: contenedor versión 1 sin phase2 y/o sin extras; no se admite una supuesta versión 0 ni contenedores futuros. Extras omitidos o null conservan la lista del receptor; cadenas presentes deben contener listas válidas. Se explica antes de confirmar. No se normaliza silenciosamente una lista incompatible a vacío al importarla.

### Restauración recuperable P1-B.2 (local)

Flujo: elegir y validar sin escribir → confirmar → suspender guardado anterior → capturar los tres valores previos → escribir/verificar un único registro privado → aplicar y verificar cada destino → verificar conjunto → retirar/comprobar ausencia del registro → confirmar y recargar. Un éxito deja la sesión previa bloqueada hasta recargar.

Si falla antes de verificar el conjunto, se intenta rollback de los valores previos, incluida ausencia mediante removeItem solo donde antes no existía clave. Se verifica el conjunto previo antes de retirar evidencia. Si falla recuperación/verificación/limpieza, se conserva el bloqueo y el registro que siga presente; nunca se usa clear(). Si el error ocurre después de retirar evidencia con destino ya verificado, no se hace rollback ciego: el reinicio comprueba si queda registro y el destino sigue consistente.

`restore-storage.js` se carga síncronamente antes de app/game/audio: recupera un registro válido pendiente antes de que se lean datos; si no puede, bloquea guardado principal y escritores de flores/películas/audio. Un registro corrupto/incompatible se conserva intacto y bloquea. Las sesiones que detectan una operación posterior también se bloquean hasta reabrir. No es un bloqueo atómico entre pestañas.

La escritura real del registro comprueba capacidad para una copia previa, no garantiza espacio para el candidato ni rollback futuro. No son transacciones atómicas multiclave. Exportación de rescate, coordinación fuerte entre pestañas, corrupción física y borrado del sitio quedan fuera de alcance. Protocolo, diagnóstico y pruebas en [P1-B2_RESTAURACION_SEGURA.md](P1-B2_RESTAURACION_SEGURA.md).

## Cambiar persistencia con seguridad

Usar datos inventados y probar partida antigua, nueva, incompleta, copia ida/vuelta, cambio de día y fallo de almacenamiento según el alcance. No transformar una partida real como prueba ni cambiar formato/versión por documentación. Consultar [PRUEBAS.md](PRUEBAS.md) y la skill `jardin-persistencia`.

## Auditoría P1-A (27-10-2026)

Inventario histórico en [P1-A_ESTABILIDAD.md](P1-A_ESTABILIDAD.md). P1-A añadió 40 casos (25 de protección/comportamiento compatible y 15 que reproducían riesgos). B.1 adaptó R07/R30 y B.2 adapta R12 (dos casos), R14, R16 y explicita como política compatible S17. Quedan ocho casos R (audio, flores originales, exportación bloqueada, confirmaciones de decoración/diario y ventana de borrador). Las pruebas previas siguen presentes; fixtures y pruebas positivas de importación/offline se ajustan al nuevo protocolo sin omitir escenarios.
