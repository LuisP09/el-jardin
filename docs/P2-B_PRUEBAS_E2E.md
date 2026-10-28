# P2-B — pruebas E2E con Playwright

28-10-2026. Base P2-A `bbb669b`, guardada exclusivamente después de repetir 305 pruebas y build. Rama `codex/p2-b-playwright-e2e`; fase local, **sin commit de P2-B, push ni despliegue**. Skill aplicada: jardin-qa-android, con instalación autorizada expresamente por el usuario en esta fase.

## Dependencias y navegadores

Única dependencia directa añadida: **@playwright/test 1.64.1**, exacta y dev-only. Lockfile v3 conserva integridad/versiones; instala transitivamente playwright y playwright-core de la misma versión. No hay dependencias de producción. Node del equipo: 24.14.1, npm/npx 11.11.0. El paquete declara Node >=20, compatible con el mínimo Node 22 del proyecto.

Se instaló solo la familia Chromium: Chrome for Testing y Headless Shell **156.0.8078.4, revisión Playwright 1248**. Su instalador gestionó en caché FFmpeg 1013 y Winldd 1007, componentes de soporte de Playwright en Windows, no herramientas globales ni librerías del juego. No Firefox, WebKit, @playwright/cli independiente, frameworks o motores.

El Chrome completo descargado no inicia en este equipo: Windows informa configuración side-by-side incorrecta y Node spawn UNKNOWN. No se instaló/reparó un runtime del SO ni se desactivaron protecciones. Se probó Edge existente con contextos temporales durante diagnóstico y se comprobó después que **Chromium Headless Shell sí inicia**; por eso es el ejecutable predeterminado del runner final.

El comando headed elige Edge existente en Windows para ofrecer ventana sin depender del Chrome completo bloqueado. Es también motor Chromium, pero otro canal/versionado: no se mezclan sus PNG con los de Headless Shell. Este límite de Chrome con ventana sigue documentado, no se declara resuelto. Las cinco referencias Edge de la comprobación inicial se conservaron bajo su canal, junto a las cinco nativas del runner final.

## Configuración y aislamiento

- `playwright.config.mjs`: tests/e2e, 2 workers, contextos nuevos por prueba, timeout 30 s y expect 5 s, cero retries, forbidOnly. Cinco viewports exactos: 320×640, 390×844, 412×915, 768×1024, 1366×768. Teléfonos con isMobile/hasTouch, DPR 1, es-MX y America/Mexico_City.
- `server.mjs`: ejecuta el build antes de arrancar el servidor de P2-A en 127.0.0.1:4210. reuseExistingServer false impide reutilizar un servicio ajeno. El proceso hijo se inicia sin ventana adicional y queda bajo el ciclo de vida de Playwright.
- Único cambio al servidor de P2-A: subclase QAServer con cola de conexiones 128. La cola corta original produjo ERR_CONNECTION_REFUSED de módulos/estilos bajo contextos concurrentes. Se corrige infraestructura de prueba, no el juego ni sus aserciones. Las rutas/fixtures/formatos se conservan.
- Cada prueba usa origen QA y datos ficticios. No perfil personal, storageState real, clear ni llamadas al sitio público. Service workers bloqueados y preview=1: esta suite no acredita PWA instalada/offline.
- `fixtures.mjs`: espera la redirección del fixture, load y la construcción de Luci antes de interactuar. Un HTML visible antes de tener manejadores conectados no se toma como arranque completo. Selectores por roles/labels/IDs existentes; no se añadieron test IDs al juego.
- Captura PNG y trace retenidos cuando falla, video desactivado. HTML/JSON y artefactos separados por stable/known/headed, ignorados en Git. Se conserva código de salida real del runner, incluido 1 de incidencias pendientes.

Los [web servers de Playwright](https://playwright.dev/docs/test-webserver) gestionan el servidor desde la configuración. Los tags permiten separar los casos conocidos; no se usó test.fail para convertirlos en verdes ni test.skip para evitar ejecutarlos ([anotaciones oficiales](https://playwright.dev/docs/test-annotations)).

## Cobertura estable implementada

16 escenarios, ejecutados en cinco viewports = **80 pruebas de navegador**:

| Archivo | Escenarios |
| --- | --- |
| navigation.spec.mjs (5) | Bienvenida/entrada/jardín; mapa y mochila; diario/minijuego/ayuda con salida; pulsación real de cruceta y posición guardada; selección de destino con ruta y movimiento observables. |
| persistence.spec.mjs (5) | Crear nota activando el botón por teclado y conservar tras reload; borrador al cerrar; decoración tras reload y descarga analizable con parseBackup; JSON corrupto protegido; QuotaExceededError y reintento. |
| presentation.spec.mjs (3) | Diario sin overflow horizontal, editor desplazable y cierre alcanzable; reducedMotion del contexto; PNG estático del diálogo de ayuda. |
| protection.spec.mjs (3) | Tap/clic de jardinería y progreso; SecurityError de lectura preservando bytes; registro de recuperación incompatible con bloqueo y evidencia conservada. |

La prueba de descarga espera el evento real, verifica nombre, lee el archivo temporal, valida el formato público con parseBackup y contrasta decoración. No confirma una descarga por un texto de interfaz solamente. No se descargan/copias partidas reales.

La cruceta usa mouse down/up reales y observa coordenadas antes/después; jardinería usa locator.tap en los tres proyectos con hasTouch. Los dos tamaños grandes usan clic. Esto acredita emisión táctil de Playwright, no teclado/gestos/hardware Android.

La nota estable mantiene las aserciones de confirmación, contenido y recarga, pero activa el mismo botón con Enter. El clic durante borrador pendiente se conserva por separado como incidencia N04: no se cuenta la ruta de teclado como prueba de que ese fallo de puntero esté corregido.

## Presentación y referencias

Se conservaron las 90 referencias JPEG de P2-A. Continúan siendo inspección humana, no golden tests importados automáticamente.

Los PNG nuevos solo comparan el elemento estático help-dialog. Fuentes remotas opcionales sustituidas por una hoja vacía explícita, respaldo local del juego, movimiento reducido, animaciones CSS desactivadas y caret oculto. Se espera estabilidad del elemento y recursos mediante la aserción de screenshot. No se comparan píxeles de hora, paseo, río, azar o personajes animados.

Las referencias están en snapshots/win32/{canal}/{proyecto}/presentation.spec.mjs/ayuda.png. No se trasladan a _site ni a precaché. Se revisó la legibilidad/encuadre y se exige revisión de diferencias antes de actualizar. Otros SO o canales necesitan referencias propias; no aceptar automáticamente la imagen de otra plataforma para aparentar éxito.

## Incidencias conocidas: aserciones esperadas sin correcciones

| Caso | Resultado observado en diagnóstico | Interpretación |
| --- | --- | --- |
| V01, phone.known, 320 | Falla la expectativa de no intersección entre HUD y título. | Reproduce la superposición de bienvenida. No se ocultó el HUD en los tests. |
| V02, phone.known, 320 | Pasa: cierre íntegro en viewport, centro recibe eventos y el botón cierra. | Hallazgo visual P2-A no reproducido en este entorno con fuentes de respaldo. No se fabricó un fallo; revisar con fuentes originales/proveedor antes de concluir causa o corrección. |
| V03, targets.known, 768 y 1366 | Dos ejecuciones fallan con altura 40, esperado >=44. | Se conservan las aserciones de ambos controles; no se rebaja el objetivo a 40. |
| N04, notes.known, 768 | Falla la creación/confirmación al pulsar Guardar con borrador pendiente. | Incidencia adicional descubierta por la suite; borrador persiste, pero el gesto no crea la nota. Se adjuntan límites del botón antes/después de mouse down y trace. Posible desplazamiento al ocultar reintento durante blur; P2-C debe comprobar causa antes de corregir. |

N04 se detectó en la primera ejecución amplia (79 aprobadas y 1 fallida). Se reprodujo aparte con un gesto de puntero y las mismas expectativas de nota guardada. Se mantuvo la comprobación estricta y se separó su propósito del escenario estable de persistencia por teclado. No se modificaron código de producción, estilos ni guardado para hacer pasar el caso.

Evidencia final de N04 en Chromium: antes de mouse down, Guardar ocupa x=272, y=295.625, ancho=224, alto=48; después ocupa x=388.5, y=296.625, ancho=340.5, alto=48. El centro original x=384 queda fuera del nuevo botón al soltar. Se confirma el desplazamiento durante el gesto; la causa interna exacta sigue pendiente de corrección/investigación en P2-C.

Resultado final del grupo known: **1 aprobada, 4 fallidas, 0 omitidas; repetido con Chromium Headless Shell 156.0.8078.4**. Este grupo devuelve salida 1 cuando hay fallos; no se presenta como suite de incidencias corregidas. Cero casos omitidos o marcados expected-failure.

## Diagnóstico y privacidad

El fixture automático escucha pageerror, console error/warning, requestfailed y HTTP >=400. Un init script detecta unhandledrejection mediante binding. Cualquier error inesperado hace fallar la prueba; warnings se adjuntan por separado. Se registran tipo/nombre de error, path/status y código de red, sin mensajes de consola, cuerpos de respuesta ni contenido de notas.

Se prueba el respaldo offline de fuentes de forma explícita; no se ignoran los fallos de recursos restantes. En los intentos iniciales los errores de conexión del servidor hicieron fallar las pruebas y no se filtraron para obtener verde. Las advertencias NO_COLOR/FORCE_COLOR de Node son del entorno de terminal, no errores del navegador del juego.

Traces, HTML y screenshots pueden contener todo el DOM aunque el JSON sea mínimo: por eso toda la suite es exclusivamente ficticia. Los informes/traces van a carpetas ignoradas, nunca a commits o Pages. Política sugerida para una futura CI: retención breve (7 días), video apagado y artefactos de fallo; no se crea ni ejecuta CI en esta fase.

## Ejecución en Windows PowerShell

```powershell
npm ci
npx --no-install playwright install chromium --no-remove
npm test
npm run test:e2e
npm run test:e2e:headed -- --project=chromium-390x844
npm run test:e2e:report
npm run test:e2e:known
npx --no-install playwright show-report playwright-report/known
npm run build
git diff --check
```

No hay dependencia cross-env. Los lanzadores run-known y run-headed seleccionan explícitamente suite/canal de forma portable. Un puerto 4210 ocupado falla sin cerrar servicios ajenos. El comando con ventana utiliza Edge ya instalado en Windows; no se validó una sesión completa headed ni hardware real al crear este informe.

Actualización visual dirigida, solo tras revisar el cambio:

```powershell
npx --no-install playwright test presentation.spec.mjs --project=chromium-390x844 --grep 'Referencia PNG' --update-snapshots
```

El catálogo P2-A y la documentación indican cómo repetir los recorridos. npm test conserva su glob tests/*.test.mjs: nunca descubre tests/e2e/*.spec.mjs. El build mantiene su lista explícita de recursos y no incluye dependencias de desarrollo, herramientas ni snapshots.

## Archivos y validación

Creados: package-lock.json, playwright.config.mjs, tests/e2e/ (fixtures, servidor/lanzadores, siete archivos de escenarios y diez referencias PNG por canal/tamaño), este informe. Modificados: package.json, .gitignore, servidor QA de P2-A, memoria, pruebas, roadmap y README del catálogo; se aclaran también instrucciones de QA existentes.

- Unitarias: **305/305**, sin modificaciones a tests anteriores ni producción.
- Suite estable final: **80 aprobadas, 0 fallidas, 0 omitidas; Chromium Headless Shell 156.0.8078.4**.
- Known: resultado separado arriba, con capturas/traces de fallos.
- Build: `39d7b7aa70a4a2a4`, igual a P2-A. Sintaxis de configuración/helpers/tests y servidor Python correcta; git diff --check, lockfile, exclusión de artefactos e integridad comprobados.
- Código/estilos/ilustraciones/mecánicas/persistencia/exportación/restauración y workflows originales intactos contra bbb669b. Memoria histórica preservada. Sin commit de P2-B, push ni publicación.

## Límites y recomendación P2-C

Android físico sigue pendiente: teclado/IME/Atrás, suspensión real, instalación/offline/actualización PWA, descargas recibidas por el dispositivo, audio físico, rendimiento y comodidad. hasTouch/reducedMotion del navegador no sustituyen esas pruebas. R21 (cierre forzado sin eventos antes del debounce) no desaparece por añadir E2E.

P2-C: reproducir y corregir de forma localizada N04 y V01, después V03, con las pruebas conocidas conservadas. Investigar V02 con fuentes originales y comprobar controles/contraste en Android antes de etiquetarlo corregido. Cuando una incidencia esté realmente solucionada, trasladar su prueba a la suite estable sin bajar sus aserciones. No se implementa ninguna de esas correcciones aquí.
