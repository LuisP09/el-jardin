# P5-A — Plan de QA Android y accesibilidad

Preparado el 3 de noviembre de 2026 para revisión local. Rama `codex/p5-a-qa-android`, desde D.7 `b3660d4` y D.8/D.9 `8325932`. P4 queda cerrado documentalmente: el usuario confirmó ocho criterios de navegación y coherencia sin observaciones. No se ha autorizado publicación.

## Estado y alcance

- **Automatizado anteriormente:** D.8 registró 381/381 unitarias, 390/390 E2E, 55/55 focales por navegador, 5/5 conocidas y 11/11 repeticiones independientes. Los recorridos cruzados tienen límites de scroll, memoria y listeners descritos en [D.8](P4-D8_ESTABILIZACION_IMPRESIONES.md). Son pruebas de escritorio, no físicas.
- **Aprobación humana:** D.9 aceptó navegación y experiencias; no se dispone aquí de una ficha física de dispositivo ni una prueba de TalkBack.
- **Físico:** todos los escenarios de abajo están **pendientes**. Registrar resultados individuales; una simulación no convierte un pendiente en aprobado.

## Primera pasada breve

En un teléfono de prueba, primero realizar las filas 1, 2, 4, 6–9, 10, 12 y 14. Después comprobar TalkBack y persistencia con datos ficticios. No borrar datos del sitio ni usar notas reales. Parar ante pérdida de progreso, control inaccesible o cierre inesperado y registrar cómo reproducirlo.

## Acceso local sin publicación

1. En el ordenador, desde la raíz del proyecto, ejecutar `npm run build`. El servidor de `docs/qa/serve-baseline.py` se enlaza exclusivamente a `127.0.0.1`: es útil en el ordenador, pero **el 127.0.0.1 del teléfono es el propio teléfono**. Sus rutas `/qa/` escriben fixtures; nunca abrirlas en un origen con datos reales.
2. Cuando el usuario decida probar, conectar ambos equipos a una red privada de confianza. En Windows, obtener la IPv4 de la interfaz activa con `ipconfig`; no compartir direcciones ni habilitar red pública innecesariamente. Revisar que la red permita comunicación entre dispositivos y que no exista aislamiento de clientes.
3. En la raíz, servir solamente el build con `python -m http.server 4493 --bind 0.0.0.0 --directory _site`. Esto escucha en todas las interfaces del ordenador, no solo Wi-Fi: usarlo solo temporalmente en red confiable, con el puerto accesible únicamente desde la LAN; terminar con Ctrl+C. No abrir router, reenvío de puertos ni Internet. Si el puerto está ocupado, elegir otro. El firewall podría bloquear conexiones entrantes: revisar sus reglas con el usuario, sin desactivarlo globalmente.
4. En el teléfono abrir `http://IP_DEL_ORDENADOR:4493/?preview=1`, sustituyendo IP y puerto. Es un **origen distinto** de localhost, del sitio publicado y de cualquier otro puerto: no contiene ni sincroniza sus partidas. Usar solo datos inventados. El servidor estático no ofrece `/qa/`.
5. HTTP por IP privada normalmente **no es un contexto seguro**. No sirve para concluir que instalación PWA, service worker u otras funciones restringidas funcionan. Verificar la condición en el navegador (`window.isSecureContext` mediante herramientas de desarrollo cuando se disponga). `?preview=1` evita registrar un worker nuevo; no demuestra funcionamiento offline, y un worker ya existente del mismo origen puede afectar resultados.
6. Para pruebas de PWA/worker se necesita un origen seguro autorizado: por ejemplo localhost del teléfono mediante reenvío USB con herramientas ya disponibles y permiso del usuario, o HTTPS privado con certificado confiable y configuración aprobada. No instalar ADB, certificados ni cambiar red en esta fase. Documentar origen y método; una revisión del sitio ya publicado evalúa otra versión y no sustituye esta rama local.

## Registro mínimo por ejecución

Fecha/hora, identificador del dispositivo sin datos personales, modelo, versión Android, navegador/versión, orientación, resolución/escala o tamaño de texto si se conocen, origen/versión de build, escenario, resultado (**pendiente / aprobado / fallido / no aplicable**), pasos, resultado esperado/observado y evidencia. Grabar capturas sin notificaciones, cuentas, notas o archivos personales. No adjuntar copias de partidas reales. Los campos no medidos se dejan sin dato.

## Matriz física

Cada fila empieza en **pendiente**, con evidencia, dispositivo, navegador, Android, orientación y observaciones **sin registrar**; duplicar una fila por dispositivo/orientación cuando cambien las condiciones. Usar una nota y datos inventados.

| # | Escenario y pasos | Resultado esperado | Estado |
|---|---|---|---|
| 1 | Inicio: abrir origen local y entrar al jardín. | La bienvenida se cierra y se distinguen controles. | Pendiente |
| 2 | Mochila: abrir, recorrer pestañas, cerrar. | Acciones accesibles, sin quedar bajo barras o gestos. | Pendiente |
| 3 | Jardinería: plantar y regar girasol y margarita. | Cada etapa responde y se conserva al volver. | Pendiente |
| 4 | Mundo: tocar zonas libres, caminar y abrir mapa. | Personaje y cámara responden, sin rodeos o bloqueos evidentes. | Pendiente |
| 5 | Minijuegos: abrir Mis cosas, explorar tarjetas y regresar. | Tarjetas visibles, desplazamiento y cierre cómodos. | Pendiente |
| 6 | Catarina: componer camino, invitar, pausar y cerrar. | Controles responden; retorno a la tarjeta. | Pendiente |
| 7 | Miradas: elegir otro detalle, ampliar y volver. | Cambio reconocible y retorno a su tarjeta. | Pendiente |
| 8 | Impresiones: colocar, mover/intercambiar y quitar hojas; imprimir, editar, reiniciar y salir. | Nueve lugares operables; acciones y regreso claros. | Pendiente |
| 9 | Río: entrar, moverse, usar puente y soltar barco/pato, salir. | Controles responden, flotantes bajo puente y regreso correcto. | Pendiente |
| 10 | Diario: escribir título y texto ficticios; cambiar campo y cerrar. | Texto visible ante teclado, estado de guardado coherente. | Pendiente |
| 11 | Guardado y recuperación: guardar datos ficticios, exportar copia de rescate y restaurarla en un origen de prueba aislado. | Progreso se recupera, sin sustituir datos personales. | Pendiente |
| 12 | Rotar vertical → horizontal → vertical durante juego y una actividad. | Sin controles fuera de área utilizable; foco y retorno coherentes. | Pendiente |
| 13 | Teclado virtual: escribir en diario y desplazarse. | Campo y acciones disponibles sobre teclado; texto conservado. | Pendiente |
| 14 | Cerrar pestaña y reabrir el mismo origen. | Se recupera el progreso guardado confirmado. | Pendiente |
| 15 | Activar movimiento reducido, pausar/reanudar y pasar a segundo plano. | Experiencia usable y movimiento respetado al regresar. | Pendiente |
| 16 | TalkBack: ejecutar protocolo siguiente. | Orden, nombres, estados y retornos comprensibles. | Pendiente |
| 17 | Botón/gesto Atrás: desde actividad, mochila y jardín, según soporte del navegador. | Comportamiento observable y salida sin pérdida silenciosa; documentar resultado, no presumir contrato. | Pendiente |

Para fallo de almacenamiento o cuota, usar exclusivamente un perfil/origen de prueba y un método controlado disponible; si no es posible reproducirlo de manera segura, registrar **no ejecutado**, no alterar una partida. Los avisos de guardado pendiente/fallido y la copia de rescate deben revisarse cuando pueda provocarse el fallo sin riesgo. Pruebas manuales de suspensión o cierre abrupto no garantizan reproducir todas las interrupciones.

## TalkBack: procedimiento físico

Activar TalkBack en los ajustes de accesibilidad de Android (la ruta exacta depende del dispositivo); conocer el gesto de salida antes de empezar. Registrar versión y configuración. Con deslizamientos de lectura y activación habitual de TalkBack:

1. Identificar entrada al jardín y abrir Mochila. Recorrer pestañas y comprobar nombre, rol y selección anunciada.
2. Abrir Mis cosas → Minijuegos → Impresiones. Confirmar título, foco inicial en cierre y que el modal no haga recorrer controles del fondo.
3. Elegir un tipo de hoja; localizar una posición, activarla para colocar, seleccionar la hoja y usar Quitar. Comprobar anuncios de selección, posición y cambio sin depender solo del color o del SVG.
4. Colocar otra hoja, crear impresión y regresar a editar. Cerrar y comprobar que el foco retorna a la tarjeta reconocible.
5. Repetir navegación básica de catarina y Miradas: seleccionar planta/detalle, iniciar o ampliar, salir y comprobar foco de retorno. Revisar orden, etiquetas de SVG interactivos y anuncios de estados.
6. Registrar cada fallo y la secuencia exacta. No asumir que foco de teclado de escritorio equivale a foco de accesibilidad de TalkBack. Restaurar ajustes si la persona lo desea.

## Riesgos y diagnóstico

- Tacto, orientación, safe areas/notch, barras/gestos, botón Atrás, teclado virtual, escala de texto y rendimiento perceptible requieren Android real; resize y touch simulados no los certifican.
- **R21 abierto:** un cierre abrupto antes de terminar el debounce del diario, sin evento de ciclo de vida, podría perder el borrador pendiente. No modificar persistencia en esta fase ni declarar solucionado.
- Timeouts históricos de catarina y río, C2/V01 y cierres de renderer conservan causa indeterminada. Una suite verde no prueba que desaparecieron ni mide rendimiento Android.
- El río conserva su SVG oculto al cerrar hasta que se abre otra actividad; D.8 no certificó liberación de heap o todos los listeners globales.
- Los fixtures E2E y sus diagnósticos de navegador, el informe D.8 y `docs/qa/p4d8` permiten pasos, errores, foco y una inspección limitada de recursos en escritorio. Estado de guardado se observa en interfaz. Consola remota de Android y heap requieren herramientas ya disponibles, autorización y método documentado; no introducir telemetría, listeners permanentes o datos sensibles.

## Criterios para P5-B

Abrir una fase correctiva separada si hay fallo físico reproducible o riesgo documentado: identificar dispositivo, pasos, frecuencia, evidencia ficticia, impacto y área afectada; priorizar pérdida de datos y bloqueos accesibles. Si no hay dispositivo o no se reproduce, conservar pendiente sin inventar causa. R21 requiere una propuesta específica y pruebas de compatibilidad antes de modificar guardado. Una evaluación física favorable no autoriza publicación.

## Validación de esta preparación

`npm test`: 381/381. `npm run build`: correcto, versión local `33081c26483f9b1f`. `git diff --check`: correcto. No se modificaron herramientas ni producción en P5-A; no se repitió la batería E2E histórica. No se inició servidor en red ni se conectó dispositivo. Archivos históricos grandes de trazas y logs permanecen en `test-results/`, ignorados por Git; las evidencias seleccionadas de P4 están en sus commits.
