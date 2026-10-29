# P2-D — QA Android físico

28-10-2026. Rama codex/p2-d-qa-android, base P2-C 12de9ff. Diagnóstico y guía local; sin cambios de producción, instalaciones, push o despliegues. Skill: jardin-qa-android.

## Entorno y alcance comprobado

Windows NT 10.0.26300.0. ADB no encontrado en PATH ni en las rutas habituales C:/Android/platform-tools y C:/Users/pache/AppData/Local/Android/Sdk/platform-tools. No se instaló ni activó depuración. La ausencia de ADB no prueba ausencia física de teléfonos: no hay un Android accesible confirmado para esta sesión. Android, modelo, Chrome móvil y versión: no determinados. No se ejecutó adb devices al no disponer del binario. No se accedió a partidas personales.

Node, Playwright y Chromium Headless Shell disponibles en Windows permiten repetir las pruebas existentes, pero no aportan IME/Atrás/audio/dispositivo Android real. Inspección remota Chrome queda bloqueada hasta disponer de teléfono y depuración autorizada. No se abrió el sitio público para probar P2-C.

## Preparar acceso manual sin publicar

1. Usar teléfono/perfil dedicado exclusivamente a pruebas; nunca borrar datos del jugador para preparar la sesión. Registrar modelo, Android, Chrome, IME, orientación, escala de texto/zoom, modo ahorro y modo navegador/PWA. No registrar número de serie, cuentas o notas personales.
2. Ejecutar npm run build y servir únicamente _site en loopback de Windows, en puerto libre: `python -m http.server 4220 --bind 127.0.0.1 --directory _site`. Detener solo ese servidor con Ctrl+C al acabar.
3. Si ADB ya está disponible y el teléfono autorizado: comprobar `adb devices` localmente, aceptar depuración USB en el teléfono y usar `adb reverse tcp:4220 tcp:4220`. Si hay varios dispositivos, elegir explícitamente el dispositivo de pruebas. No compartir identificadores en el informe. Abrir Chrome Android en `http://localhost:4220/`. Al terminar retirar únicamente ese reverse con `adb reverse --remove tcp:4220`; no usar remove-all ni kill-server.
4. Loopback mediante USB evita exponer red/Internet y puede proporcionar un origen considerado seguro; comprobar isSecureContext y la elegibilidad real en Chrome. Una URL LAN HTTP no acredita instalación PWA. Sin ADB, no habilitar bind 0.0.0.0, túneles o certificados nuevos automáticamente: solicitar un método de acceso autorizado. localhost del teléfono por sí solo no apunta al PC.
5. Para diagnóstico funcional aislado puede usarse ?preview=1, pero las pruebas PWA requieren un origen dedicado distinto sin preview y verificar worker/controlador. No limpiar caché/almacenamiento personal. Chrome escritorio chrome://inspect/#devices puede inspeccionar el teléfono tras autorizar USB; consultar Application/Service Workers y Console, sin volcar contenidos del diario.
6. No modificar worker ni publicar para crear un test de actualización. Si no hay dos builds de prueba verificables y un origen elegible, D09 sigue no ejecutada.

## Matriz manual

Todas las filas siguientes corresponden a **Android físico**, no simulación. Dispositivo/Android y navegador/versión: **no determinados** en cada fila. Condición común: teléfono accesible y perfil ficticio aislado. Observado común: no hay sesión Android accesible confirmada. Evidencia común: pendiente; no se fabrican capturas Android. Estado común: **no ejecutado**. La severidad indicada es condicional si se reproduce un fallo, no una incidencia confirmada.

| ID | Área | Pasos | Esperado | Observado | Estado | Evidencia | Severidad potencial |
| --- | --- | --- | --- | --- | --- | --- | --- |
| D01 | Teclado y nota | Abrir diario; escribir «Nota ficticia D01»; alternar título/texto; ocultar IME; pulsar Guardar; cerrar/reabrir; recargar. | Controles alcanzables y nota confirmada conservada. | Sin dispositivo accesible confirmado | No ejecutado | Pendiente | Alta si falla |
| D02 | Atrás y navegación | Abrir mochila, mapa y actividad; cerrar y repetir con botón/gesto Atrás. Registrar si sale de la app y volver. | Salida comprensible y progreso conservado; no exigir una intercepción global nueva. | Sin dispositivo accesible confirmado | No ejecutado | Pendiente | Alta si pierde progreso |
| D03 | Suspensión breve | Escribir borrador ficticio; cambiar de app 30 s; volver; bloquear/desbloquear; revisar borrador y estado. | Contenido y mensajes coherentes; sin confirmación falsa. | Sin dispositivo accesible confirmado | No ejecutado | Pendiente | Alta si pierde datos confirmados |
| D04 | Orientación y cierre normal | Rotar vertical/horizontal con IME abierto/cerrado; cerrar normalmente y reabrir. | Sin controles tapados; notas guardadas permanecen. | Sin dispositivo accesible confirmado | No ejecutado | Pendiente | Media/alta |
| D05 | Terminación forzada | Solo perfil Chrome de prueba sin datos personales: escribir; comparar cierre inmediato antes de 500 ms y después de confirmación; terminar exclusivamente ese proceso de prueba. | Documentar R21 sin prometer conservación antes de eventos/flush; conservar datos confirmados. | Sin dispositivo accesible confirmado | No ejecutado | Pendiente | Alta si pierde datos confirmados |
| D06 | Audio | Activar voluntariamente; silenciar; cambiar de app; volver; cerrar/reabrir y revisar preferencias. | Sin reproducción espontánea; pausa/retorno y controles coherentes. | Sin dispositivo accesible confirmado | No ejecutado | Pendiente | Media |
| D07 | Descarga/restauración | Crear nota/decoración ficticias; descargar JSON; localizar archivo en Descargas; validar JSON y formato isis-garden versión 1; restaurar por Mi copia y recargar. | Archivo real en dispositivo y progreso coincidente, no solo aviso de descarga. | Sin dispositivo accesible confirmado | No ejecutado | Pendiente | Alta |
| D08 | PWA/offline | Desde origen elegible sin preview instalar si Chrome ofrece instalación; abrir independiente; esperar worker activo; cerrar, desconectar red y reabrir. | App instalada y recursos disponibles offline; documentar límites del navegador. | Sin dispositivo accesible confirmado | No ejecutado | Pendiente | Alta |
| D09 | Actualización | Preparar dos builds locales distinguibles y validados en el mismo origen de prueba; activar actualización voluntaria; volver a abrir. | Actualización comprobada y datos ficticios conservados. No usar dos orígenes distintos como prueba de actualización. | Sin dispositivo accesible confirmado | No ejecutado | Pendiente | Alta |
| D10 | Visual y controles | Recorrer bienvenida/HUD, mapa, diario, mochila, minijuegos y río; pulsar controles; rotar; probar zoom real, fuentes y movimiento reducido del sistema si existe. | Sin solapamientos, salida accesible, texto legible; registrar escala real. | Sin dispositivo accesible confirmado | No ejecutado | Pendiente | Media/alta |

Para cada ejecución copiar la fila y completar dispositivo/Android, navegador/versión, condiciones específicas, pasos efectivamente realizados, esperado, observado, estado aprobado/fallido/bloqueado/no ejecutado y evidencia. No marcar aprobado por disponibilidad de la guía. Si una función es inaccesible por HTTPS/instalación, registrar bloqueado y su causa; una función aún no probada sigue no ejecutada.

## Evidencias y triaje

Capturar solo datos ficticios, pantalla sin notificaciones/cuentas personales. Anotar build 51aff814bef4f650 y origen exacto, modo Chrome/PWA, red y secuencia. Guardar evidencia física por ID fuera de Git hasta revisarla. Para descargas, comprobar archivo físico y contenido válido, no solo el mensaje. Para cada fallo registrar reproducibilidad, pasos mínimos, esperado/observado, impacto y módulo sospechado sin inventar causa.

No hay incidencias Android nuevas confirmadas. R21 sigue como riesgo conocido: terminar sin eventos antes del debounce no garantiza conservar el último borrador. No ejecutar force-stop sobre Chrome personal; si no se puede aislar de forma segura, D05 permanece pendiente.

## Validación de escritorio separada

305/305 unitarias aprobadas; 110/110 E2E aprobadas, 0 fallidas, 0 omitidas. Build 51aff814bef4f650 correcto; git diff --check correcto. Informes locales: test-results/stable/results.json y playwright-report/stable; unitarias en test-results/p2d-unit.txt (ignorados en Git). Consulta Get-PnpDevice sin coincidencias Android/ADB/MTP; no acredita ausencia física de teléfono, solo falta de acceso confirmado.

Estos resultados son Windows/Chromium con contextos aislados y entrada táctil simulada. No aprueban ninguna fila D01–D10. Se conservan las 90 referencias P2-A y snapshots, pruebas, producción y contratos de P2-C. Informe físico sin fotografías porque no se obtuvo una sesión física.

## Siguiente etapa

No aplicar correcciones funcionales durante este diagnóstico. Priorizar fallos confirmados de pérdida de datos/guardado, después salida/IME/Atrás, y después audio/legibilidad. Proponer un cambio localizado con regresión antes de implementarlo y pedir autorización posterior para correcciones.

Antes de iniciar la implementación artística P3, ejecutar al menos D01–D04, D06–D08 y D10 en un Android real, clasificar D05/D09 según condiciones y resolver bloqueos críticos. Puede prepararse una propuesta artística, pero no declarar cerrada P2-D ni validada Android. P2-D queda sin commit y sin publicación.
