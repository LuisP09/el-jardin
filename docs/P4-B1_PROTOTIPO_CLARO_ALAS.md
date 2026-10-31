# P4-B.1 — prototipo funcional de «Un claro de alas»

30-10-2026, America/Mexico_City. Rama codex/p4-b1-prototipo-claro-alas desde P4-A.2 revisada y guardada exclusivamente en **91a5e78**. No había cambios ajenos en Git. Leídos AGENTS/MEMORIA, P4-A y P4-A2, ARQUITECTURA/SISTEMA_VISUAL y skills jardin-arte-svg/jardin-qa-android con referencias pertinentes. P4-B.1 queda sin commit/push/publicación.

## Abrir y jugar

[Instrucciones locales](prototypes/clear-wings/README.md). URL con servidor activo: http://127.0.0.1:4330/docs/prototypes/clear-wings/.

Dos flores-posadero, una mariposa, elección libre. Tarjeta Girasol/Margarita y «Invitar a la mariposa» muestran aproximación y posado. Se separa elección e invitación para que el estado seleccionado sea comprensible y observable, sin un estado fugaz automático. Cambiar tarjeta durante vuelo redirige desde la postura actual; repetir o mirar no da premio ni penaliza. Ninguna flor se toma de parterres. Salida×/Escape y reinicio siempre disponibles, sin cuidados pendientes, texto personal, sonido o guardado.

## Estados y transiciones

| Estado / evento | Comportamiento |
|---|---|
| idle / reposo | Mariposa en punto inicial; se puede mirar sin seleccionar |
| selected | Una tarjeta/aro elegido; invita solo por acción voluntaria |
| approaching | Única animación hacia flor seleccionada; tarjeta nueva reemplaza destino/token desde postura actual |
| perched | Callback terminado válido; mariposa junto a pétalos, invitación repetible |
| observing | Observar desde reposo/selección/posado, sin animación nueva ni objetivo |
| Nueva elección | Desde estado quieto pasa a selected; durante aproximación conserva approaching y cancela la anterior; no hay dos viajes competidores |
| paused (vista) | Overlay lógico sobre fase base; pausa manual y ocultación independientes, conserva tiempo/selección |
| reduced | Preferencia separada: no vuelo, cambio al posadero; si está pausado lo aplica al reanudar, sin contenido eliminado |
| closed | Cancela animación, aborta listeners, retira media listener y DOM propios; callbacks antiguos no afectan siguiente montaje |

Modelo puro de sesión clear-model.mjs; ningún almacenamiento. Token monotónico para invalidar llegadas tras cambio/reset/salida. Pause no cambia la fase base. Reinicio vuelve a reposo y conserva preferencia/pausa vigentes; no reanuda por sorpresa.

## Arquitectura reutilizable

[Modelo](prototypes/clear-wings/clear-model.mjs) y [componente](prototypes/clear-wings/clear-wings.mjs) separados del [demo](prototypes/clear-wings/demo.mjs). mountClearWings recibe root propio y callbacks onExit/onState, devuelve dispose/close/getState. El propietario dispone la instancia anterior antes de montar otra. No es un módulo registrado en phase-two ni un destino del mundo.

El componente importa generadores existentes, no sus controladores: bloomSVG etapa3 (girasol/margarita B.2), encounterArt butterfly y gardenIcon leaf. No se editaron generadores, CSS del juego, game.js, phase-two.js, río, vegetación, Clock C2 o formatos. Cabecera/estilos de muestra no son propuestas de reemplazo de interfaces consolidadas.

Animación finita WAAPI de1800ms, transform con nueve muestras de curva cuadrática y easing. Sin timer ni rAF global propio, partículas, filtros o recursos externos. Solo existe una animación activa, cancelada al redirigir/reset/salir. finished rechazado por cancelación está manejado; token y referencia evitan callback viejo. Retarget lee matriz actual solo al cambiar, no consulta layout por frame.

Prefers-reduced-motion se observa dinámicamente; no genera vuelo largo. Pausa detiene WAAPI y reanuda el mismo efecto/currentTime; reducir mientras está pausado conserva estado hasta reanudar. visibilitychange y pagehide/pageshow conservan pausa/selección, evitan recuperar tiempo oculto y permiten retorno BFCache. Cierre explícito dispone eventos con AbortController; no se crean workers ni preferencias QA persistentes. Android real no queda aprobado por eventos sintéticos.

## Arte, lectura y controles

Identidad existente: verdes #3c5745/#b1c298/#92ae85, papel #f1ecd9, borde #b6a482 y crema #f5e8c6. No son nuevos tokens del juego; las proporciones de pétalos B.2 se importan sin copiar/reescribir paths. Fondo nuevo de muestra con loma/círculo/hojas discretas, sin iluminación del mundo ni gradientes SVG. Tipografía de respaldo Arial/Georgia; no descarga Google Fonts.

SVG decorativo aria-hidden, interacción por tarjetas HTML grandes en vez de tocar la mariposa pequeña. Dos botones aria-pressed con nombre/check visible/aro, no solo color. Status textual equivalente al resultado, rol status polite/atomic y sin anunciar cada cuadro. Texto operativo14–18px, etiquetas principales15px, notas secundarias12px. Foco3px distinguible (crema sobre cabecera, tinta sobre papel); controles medidos mínimo48×48px en los36 estados capturados. Escape/cierre devuelven foco a Entrar de nuevo. Cabecera sticky y safe-area env; sin inputs/teclado virtual ni sonido obligatorio.

En320×640 la captura normal muestra todos los controles. Horizontal usa grid/scroll, no oculta acciones; texto largo también necesita scroll y se comprueba salida visible. No se certifican notch, TalkBack, escala del sistema, gesto Atrás, tacto/suspensión/fluidez físicos. La mariposa es ilustración pequeña: claridad perceptiva a320 debe revisarse con Isis, sin exigir tocarla.

## Evidencia y complejidad medida

[Galería de36 capturas](prototypes/clear-wings/evidence/index.html) y [medidas](prototypes/clear-wings/evidence/metrics.json): seis tamaños pedidos×reposo/selección/posado/pausa/reducido/texto largo. PNG de viewport, sin sustituir catálogo histórico.

- [320 posada](prototypes/clear-wings/evidence/320x640-perched.png), [390 pausa](prototypes/clear-wings/evidence/390x844-paused.png), [412 selección](prototypes/clear-wings/evidence/412x915-selected.png).
- [640 horizontal](prototypes/clear-wings/evidence/640x320-perched.png), [844 reducido](prototypes/clear-wings/evidence/844x390-reduced.png), [768 reposo](prototypes/clear-wings/evidence/768x1024-idle.png).
- [390 texto largo](prototypes/clear-wings/evidence/390x844-long-text.png).

100 elementos descendientes del componente en cada muestra;4 SVG (escena, dos hojas, mariposa),0 filtros. Dos flores maduras, una mariposa;0 animaciones en reposo/posado/reducido y1 WAAPI durante vuelo/pausa. No reconstruye SVG por frame ni añade actores al repetir. Coste de integración estimado acotado a un componente temporal, pero no hay benchmark FPS/heap/composición ni Android; no se extrapola el coste a toda la escena del jardín.

## Pruebas y defecto corregido

8/8 pruebas puras aisladas del modelo: selección, llegada/token, retarget, pausa/ocultación, reducido, observar, reset/repetir y cierre. Se ejecutan fuera de las324 unitarias originales.

Primer pase de navegador390×844:5/5. Primer pase completo del prototipo: **28/30**, fallos de teclado en412×915 y844×390, esperando entrada visible tras Escape. El botón Invitar se deshabilitaba con foco; el navegador podía llevarlo fuera de root antes de Escape. Defecto reproducible de foco, no renderer ni timeout de vuelo. Corrección mínima del componente: mover foco a la flor seleccionada **antes** de deshabilitar Invitar, con preventScroll. La regresión exige ahora ese foco y salida/reapertura; no se relajaron aserciones/timeouts. Traces iniciales preservados y PNG previos archivados en test-results.

Repetición focalizada de teclado6/6; pase completo posterior **30/30**. Misma cobertura funcional más regresión de foco.30 son5 casos×6 tamaños: flujo/retarget/repetición, pausa/visibilidad/reducido, teclado/salida/reentrada, evidencia responsive/texto largo y animación nativa. Capturas y estados deterministas controlan playbackRate de WAAPI solo en contexto de test, sin sleeps fijos; seis casos prueban final de animación real sin ese control. Finalización programada en tests no se presenta como medida de tiempo nativo. Storage instrumentado: cero llamadas; cero pageerror/console-error/crash recogidos por fixture final. No se instalaron dependencias.

| Validación de esta fase | Resultado inicial / repetición |
|---|---|
| npm test (juego existente) |324/324,0 fallos |
| npm run test:e2e (juego existente) |210/210 iniciales,0 omitidas/flaky;501.40s |
| npm run test:e2e:known |5/5;8.56s |
| npm run build |Correcto,77d6327a9f54559b, idéntico en producción |
| Modelo aislado |8/8 |
| Prototipo primera revisión390 |5/5 |
| Prototipo primera completa |28/30;2 fallos de foco preservados |
| Foco después de corregir |6/6 |
| Prototipo completa posterior |30/30,0 omitidas/flaky;24.19s |
| Sintaxis / git diff --check |Correctos; JS nuevo y Python AST |

N04, mochila, mapa horizontal y selector/piloto del río aprobados por la suite existente; no se cambian sus pruebas ni el Clock C2 de P4-A2. Los tests del prototipo están fuera de las210 E2E/324 unitarias: no se suman para aparentar más cobertura del juego publicado. Las30 pruebas aisladas ejercitan el nuevo código sin integración. [Resumen, métricas y trazas](prototypes/clear-wings/evidence/validation.json).

No se reportó Target crashed en estas baterías; la causa histórica del renderer y baja cadencia nativa no se considera resuelta. Los dos fallos de foco son propios del prototipo y se clasifican separados. Reportes y logs ignorados conservan resultados originales, repetición y final. No se modificaron referencias de fases previas: las que regeneraron E2E se archivaron y repusieron a HEAD, sin publicar. Evidencia de esta fase anterior a foco conservada en test-results, sin sustituirla por una afirmación de30/30 iniciales.

## Integración propuesta para P4-B.2

Tras revisión visual de Isis, preparar piloto optativo desde encuentro de mariposa existente, conservando ID/registro/trail y mundo. Promover solo modelo/componente/estilo autorizado, adaptar cabecera/cierre a un único contenedor real (evitar doble encabezado), y conectar explícitamente pausa/preferencia del juego además de matchMedia. No copiar demo completo ni introducir preferencias guardadas. La hoja actual incluye bases de la muestra como body/button: antes de promoverla, separar esas reglas y escopar el componente al contenedor real; no cargarla globalmente en el juego. Incluir nuevo módulo público en build/worker y offline solo cuando se autorice esa integración, nunca esta carpeta docs.

Mantener primera integración de sesión: dos posaderos, una mariposa, sin premios, consumo de flores, audio nuevo ni campos persistidos. Probar foco/retarget/entrada/salida/limpieza en jardín real y repetir regresiones C2/N04/mochila/mapa. Riesgos pendientes: coste en escena real, compatibilidad física Android/BFCache, semántica de pausa del anfitrión y legibilidad de silueta a320. No se afirma integración o publicación por tener prototipo funcional.
