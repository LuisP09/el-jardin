# P5-B — QA físico Android y TalkBack

Preparado el 3 de noviembre de 2026, America/Mexico_City. Rama `codex/p5-b-validacion-android`, desde P5-A `9b3cc6b`; P4 en `b3660d4` y `8325932`. Fase de ejecución y registro: sin correcciones de producción, commit P5-B, push ni publicación. [Plan y matriz completa](P5-A_PLAN_QA_ANDROID.md).

## Estado del entorno y conexión

Windows NT 10.0.26300; Python 3.12.10, Node 24.14.1; ADB no se encontró en PATH, sin concluir que no exista en otra ubicación. No se habilitó depuración USB ni se conectó o identificó un dispositivo. Build existente `_site/` preparado por `npm run build` con versión `33081c26483f9b1f` en P5-A.

El usuario confirmó red privada de confianza y autorizó la escucha limitada. La interfaz Ethernet activa tiene IPv4 `192.168.1.74` y se inició desde la raíz del proyecto:

```powershell
python -u -m http.server 4493 --bind 192.168.1.74 --directory _site
```

Escucha verificada solo en `192.168.1.74:4493`, proceso 12412 al momento del arranque; una petición desde el ordenador devolvió HTTP 200 y POST recibió HTTP 501 (método no admitido). El usuario confirmó que la URL abre desde su teléfono; falta precisar en cuál de sus navegadores. URL para el teléfono en esa misma red: [jardín de prueba](http://192.168.1.74:4493/?preview=1). Es un servidor estático: no ofrece formularios de escritura de archivos ni rutas `/qa/`. El proceso está en la sesión local del agente; se detiene interrumpiendo dicha sesión o, tras comprobar que PID y puerto aún corresponden al servidor, con `Stop-Process -Id 12412`. El PID puede cambiar y no debe matarse otro proceso. Para reiniciar, ejecutar el comando en una terminal y detenerlo con Ctrl+C.

Si cambia la IP, ejecutar `ipconfig` y seleccionar IPv4 del adaptador conectado, comprobar la dirección y actualizar `--bind` y URL. Si no conecta: confirmar misma red, aislamiento Wi-Fi, IP y puerto; no cambiar firewall o router sin autorización. No se abrieron puertos del router ni se cambiaron reglas del firewall. `127.0.0.1` del teléfono apunta al teléfono. Una IP privada es un origen distinto de localhost o del sitio publicado: no sincroniza partidas. Usar solo datos ficticios y no abrir rutas `/qa/` sobre datos reales.

| Prueba | HTTP local por IP | Origen seguro apropiado |
|---|---|---|
| Interfaz, touch, orientación, teclado, foco, minijuegos y almacenamiento si el navegador lo permite | Posibles, pendientes de ejecución física | Posibles |
| Instalación, service worker, offline mediado por service worker y funciones restringidas | No queda validado; `?preview=1` evita nuevo registro de worker | Necesario; comprobar `isSecureContext` y método exacto |

Para PWA puede evaluarse localhost en teléfono mediante reenvío USB con herramientas existentes y autorización, o HTTPS privado confiable con configuración aprobada. Ambos requieren preparación posterior. No se instala ADB ni certificados, no se despliega y no se equipara el sitio público a esta versión local. Una conexión HTTP no debe usarse para información personal.

## Ficha del dispositivo

- Fecha: 3 de noviembre de 2026; hora no registrada.
- Marca y modelo: Infinix GT 20 Pro, informado por el usuario.
- Android y versión: Android 15, informado por el usuario.
- Navegadores indicados: Chrome y Opera; versiones y navegador de la comprobación de apertura pendientes.
- Viewport/resolución útil, escala y fuente: pendientes.
- Orientación y tipo de navegación del sistema: pendientes.
- TalkBack y versión/configuración: pendientes.
- Método de conexión/origen: HTTP por IP privada; el usuario confirmó que la URL abre en el teléfono.

No registrar números de serie, cuentas, notas personales o identificadores innecesarios. Una respuesta del usuario debe registrar únicamente lo observado.

## Primera pasada física: resultados sin ejecutar

Todas las filas tienen **resultado real: pendiente; evidencia: ninguna; observaciones: pendientes**. Añadir fecha, dispositivo, navegador y orientación al registrar cada una. No convertir una simulación o resultado de escritorio en aprobación física.

| # | Pasos | Esperado | Estado |
|---|---|---|---|
| F01 | Abrir URL y entrar al jardín. | Carga y controles visibles. | Pendiente |
| F02 | Abrir mochila, cambiar pestañas y cerrar. | Controles accesibles y salida clara. | Pendiente |
| F03 | Mis cosas → Minijuegos; recorrer tarjetas. | Se ven y responden sin desbordar. | Pendiente |
| F04 | Impresiones: colocar, mover/intercambiar, quitar, imprimir y regresar. | Nueve lugares operables; vuelta a tarjeta. | Pendiente |
| F05 | Catarina: colocar planta, invitar, pausar y cerrar. | Camino y retorno responden. | Pendiente |
| F06 | Miradas: cambiar detalle, ampliar y regresar. | Detalle visible y retorno correcto. | Pendiente |
| F07 | Río: caminar, usar puente y soltar barco/pato. | Interacción accesible y flotantes bajo puente. | Pendiente |
| F08 | Girar vertical→horizontal→vertical en mochila y actividad. | Controles y retorno visibles, safe areas y barras respetadas. | Pendiente |
| F09 | Diario: escribir texto ficticio; abrir/cerrar teclado. | Campo y botones accesibles; foco y texto coherentes. | Pendiente |
| F10 | Guardar partida ficticia, esperar confirmación, recargar y comprobar. | Progreso confirmado vuelve en el mismo origen. | Pendiente |
| F11 | En origen de prueba aislado, exportar y restaurar una copia ficticia. | Recuperación sin sustituir partida valiosa. | Pendiente |
| F12 | Cerrar/volver entre actividades y usar Atrás del sistema cuando corresponda. | Salida y foco comprensibles; anotar comportamiento real. | Pendiente |
| F13 | Recorrer pantallas y probar scroll con barras y gestos del sistema. | Sin desbordamiento ni objetivos inaccesibles. | Pendiente |

## Segunda pasada TalkBack: pendiente

En el dispositivo, activar TalkBack por los ajustes de accesibilidad y conocer cómo desactivarlo. Con los gestos habituales, localizar Mochila → Mis cosas → Minijuegos y escuchar las tres tarjetas. Abrir Impresiones; registrar foco inicial, orden y nombres anunciados; seleccionar una hoja y una posición, colocar y retirar, crear huella y cerrar. Comprobar estado seleccionado y destino del foco. Abrir Miradas, elegir y ampliar detalle; abrir Catarina e identificar sus controles y regresar. Registrar anuncios, etiquetas ausentes, controles SVG inaccesibles, gestos, modales y pérdida de foco. **Todo pendiente**; pruebas de teclado no prueban TalkBack.

## Registro de incidencias

Para cada incidencia usar `P5B-01`, etc.: fecha; modelo/Android/navegador/orientación; categoría (accesibilidad, navegación, persistencia, rendimiento o visual); severidad (crítica: pérdida de datos o bloqueo principal; alta: función importante inaccesible; media: hay alternativa; baja: detalle); pasos y frecuencia; esperado y observado; evidencia ficticia y estado. No corregir producción en la primera pasada. Para una incidencia crítica, detener el caso y proponer una fase focalizada.

## Persistencia y riesgos abiertos

Usar origen de prueba y datos inventados; confirmar guardado antes de recargar. No borrar localStorage ni restaurar sobre una partida real. Fallos de cuota/bloqueo solo si hay método seguro; en otro caso pendientes. R21 permanece abierto: terminación abrupta antes de los 500 ms del debounce del diario, sin evento de ciclo de vida, puede perder el borrador pendiente. No forzarla en datos valiosos ni modificar guardado aquí.

Continúan sin causa confirmada los timeouts históricos de catarina y río, C2/V01 y renderer. En D.8, el SVG del río permanece oculto hasta la siguiente actividad; la inspección no certificó liberación de heap ni todos los listeners globales. P4-D.8: 381/381 unitarias, 390/390 E2E, 55/55 por navegador, 5/5 conocidas y 11/11 independientes: antecedentes automatizados, no resultados físicos.

## Registro de ejecución

- Conectividad HTTP desde ordenador: **aprobada**, HTTP 200; escucha IP privada comprobada.
- Conectividad desde Android: **aprobada por confirmación del usuario** en Infinix GT 20 Pro con Android 15; navegador concreto y versiones sin registrar. El usuario exploró las actividades y reportó dificultades móviles e incidencia de notas; TalkBack **pendiente**. Ver incidencias siguientes.
- Incidencias físicas registradas según el relato del usuario; detalles y condiciones pendientes abajo.
- No se modificó producción, persistencia, arte ni componentes. No se publicaron cambios.

- Validación de apoyo P5-B: npm test **381/381**, npm run build **33081c26483f9b1f** y diff-check correcto; suite E2E no repetida.

## Primera retroalimentación física e incidencias

Usuario: Infinix GT 20 Pro, Android 15; probó Chrome y Opera, versiones no registradas. Indicó funcionamiento general en las actividades, pero en horizontal la aplicación no se ve bien y las tres experiencias resultan incómodas de manipular en móvil, especialmente por la cantidad de botones de Impresiones. No se adjudican métricas ni pasos adicionales que no hayan sido observados. TalkBack no se probó.

- **P5B-01 — diario no crea nota (alta, persistencia, confirmada en el escenario de prueba):** en ambos navegadores del teléfono, escribir, tocar «Guardar nota» no produce resultado y «Nueva nota» pide guardar primero. Se reprodujo con datos ficticios en contextos nuevos de Chromium Shell y Edge de escritorio sobre HTTP por IP; no es una prueba adicional en Android. En la comparación controlada Shell sobre `http://192.168.1.74:4493`, `isSecureContext=false`, `crypto.randomUUID` ausente, excepción `globalThis.crypto.randomUUID is not a function`, cero entradas y borrador presente; en localhost `http://127.0.0.1:4492` con el mismo build, contexto seguro y `randomUUID` disponible, se creó una entrada. `journal-core.js:14` evalúa esa función al crear/editar nota. Esto explica la reproducción bajo HTTP por IP; no demuestra comportamiento de todos los navegadores ni garantiza recuperación del borrador tras cierre. No se probó en HTTPS Android. Priorizar corrección en fase autorizada y evitar usar notas valiosas durante esta sesión. La causa es distinta de R21 y no la resuelve.
- **P5B-02 — presentación horizontal general (media provisional, visual/navegación):** el usuario indica que al girar la pantalla la aplicación no se ve bien. Pantallas concretas, dimensiones, solapamientos y frecuencia pendientes; no se presenta como defecto técnico localizado.
- **P5B-03 — controles de tres minijuegos (media provisional, usabilidad móvil):** usuario reporta que Impresiones tiene demasiados botones y es tedioso manipularla; también catarina y Miradas se sienten poco optimizados en celular. Identificar acciones y orientación concretas antes de rediseñar. No atribuir a rendimiento medido ni agrupar con P5B-02 como una misma causa.

Pruebas de escritorio con datos ficticios y logs locales `test-results/p5b-journal-probe.mjs`, `p5b-journal-cause.mjs` y `p5b-journal-comparison.mjs`; sin datos personales, sin modificación de producción. La matriz detallada sigue pendiente salvo apertura y observaciones arriba; guardado de nota en LAN reportado fallido en ambos navegadores. El objetivo de esta fase excluye correcciones de producción sin autorización posterior.
