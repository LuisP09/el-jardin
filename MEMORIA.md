# Memoria de El jardín de Isis

Última actualización: 3 de noviembre de 2026, zona de referencia America/Mexico_City.

Este archivo conserva la historia del proyecto y su estado comprobado.

Estado histórico P5-A: prepara QA Android en rama codex/p5-a-qa-android; D.7 b3660d4 y D.8/D.9 8325932 cerrados localmente. Plan físico y TalkBack pendientes; sin publicación. Véase docs/P5-A_PLAN_QA_ANDROID.md.

Estado histórico de D.7 (véase el cierre D.9 al final): **P4-D.7**, rama `codex/p4-d7-integracion-impresiones` desde **b9dada7** (commit exclusivo de D.5); D.3 en d504830. D.6 aprobó ocho criterios sin observaciones y autoriza integración normal local. [Informe](docs/P4-D7_INTEGRACION_IMPRESIONES.md), [revisión4492](http://127.0.0.1:4492/?preview=1&review=d7): Mochila → Mis cosas → Minijuegos → Impresiones de hojas. Misma implementación de D.5, tres hojas/nueve lugares/arte/tinta/controles intactos, sin persistencia/recompensas/exportación nuevas. Botón/Escape normal mantienen estantería abierta y restauran tarjeta/scroll; QA sigue en Ajustes con su propio retorno. Helper de Impresiones respeta scroll-padding existente75/20 y enfoca el nombre si la tarjeta no cabe.381/381 unitarias,55/55 focales Shell y55/55 Edge; completa **366/390** inicial,24 timeouts. Repetición **13/24**:persisten11 escenarios anteriores en768; caso nuevo de impresión que falló aprobó al repetir, no se borra su antecedente.5/5 conocidas; build **33081c26483f9b1f** local, sintaxis/diff verificados. **Validación global no aprobada**, causa del enlentecimiento pendiente; no cambios especulativos de actividades o timeouts. CPU agregada100% en una muestra1s es contexto, no causalidad. Navegación normal lista para revisión humana; Android/TalkBack físicos pendientes. D.7 sin commit/push/merge/publicación.

## Proyecto y destinataria

- Juego web y PWA personal para Isis, la novia del usuario.
- Le gustan los jardines, especialmente girasoles y margaritas; también las estrellas, el arte, el cine y la naturaleza.
- Frase personal: **«Besito en tu pollollo»**.
- Idioma: español. Dispositivo principal: teléfono Android.
- Intención: ofrecer un pequeño mundo acogedor para explorar y acompañar momentos de ansiedad, sin prometer efectos terapéuticos.
- Se busca una experiencia de juego, con personaje, paseos y descubrimientos. Evitar que se sienta como una página de información.
- No hay derrotas, cronómetros, rachas ni obligaciones de alimentar animales. El sonido comienza por decisión de la persona y se respeta el movimiento reducido.

## Estado de publicación

- Pulido de notas y cuaderno publicado con autorización el 25-10-2026; Actions y los cuatro módulos modificados comprobados en la versión pública.
- Repositorio: https://github.com/LuisP09/el-jardin
- Sitio público: https://luisp09.github.io/el-jardin/
- Rama de publicación: `main`; un push activa `.github/workflows/pages.yml`.
- Versión funcional publicada y verificada: `8504a86c8edcdb038e98ef847a81a584c86e3a4f`. Los commits posteriores de documentación no cambian esa versión funcional.
- Despliegue verificado: https://github.com/LuisP09/el-jardin/actions/runs/40276246941 (completado correctamente).
- **Segunda fase, menús de juego, mapa ampliado y correcciones de caminos publicados con autorización del usuario. GitHub Actions y archivos públicos verificados.**
- Caché offline publicada: `bd59f848b13cfee7`; incluye mapa, menús, segunda fase, minijuegos, postales y pulido de notas/cuaderno. El hash de CI puede diferir del local por los finales de línea de los archivos.
- No hacer commit/push para publicar ni activar despliegues sin autorización del usuario.
- Vista previa de la segunda fase: http://localhost:4176/?preview=1&review=phase-two
- La vista previa requiere el servidor local activo; el enlace no es accesible desde el celular de Isis como si fuera un sitio público.

## Qué contiene la versión publicada

### Mundo y actividades

- Personaje de Isis que camina tocando el mapa, con flechas/WASD o controles táctiles; acción mediante botón o tecla E.
- Luci acompaña al personaje, señala encuentros cercanos y tiene mensajes plegables fuera del mapa para no tapar la vista.
- Girasoles y margaritas: dos parterres con ocho espacios cada uno. Elegir semilla y regar para pasar de semilla a brote y flor.
- Estanque con ondas y propuestas opcionales para observar el entorno.
- Buzón con **24 notas** incluidas en el código.
- Observatorio de estrellas, taller de dibujo, pequeño cine, lista de películas y creación de postales.
- Decoración: macetas, farolitos, bancas y piedras; colocar junto a Isis, mover y quitar. Hasta 30 objetos.
- Diez encuentros: mariposa de miel, hoja viajera, piedrita de luna, deseo entre ramas, caracol, pluma, pétalos, constelación, paseo de mariposa y sobre escondido.
- Actividades de componer pétalos, conectar estrellas y seguir una mariposa hasta un claro.
- Pistas opcionales en la mochila para caminar hacia los encuentros.
- Día/noche, animaciones ambientales, pausa y movimiento reducido.
- Sonidos sintetizados de lluvia, arroyo y brisa, con volumen y pausa al pasar a segundo plano.

### Continuidad y ciclo diario

- Guarda posición, orientación, plantas, decoración, preferencias y recuerdos en el dispositivo.
- En cada nueva fecha local del teléfono se vacían los parterres y se reinician los hallazgos del día.
- Los encuentros cambian de lugar al cambiar de día, con distribución estable durante ese mismo día.
- Se conservan la decoración y los recuerdos permanentes. El cambio no interrumpe un diálogo abierto.
- La primera migración al ciclo diario conserva las flores existentes; retroceder el reloj no provoca otro reinicio.
- La mochila muestra una sola lista de hallazgos diarios: se retiró la lista visual duplicada de recuerdos.
- Exportación e importación de una copia JSON para trasladar el jardín a otro dispositivo.

### Decisión sobre cartas personales

- Se retiró el editor de cartas personales: no existe sincronización entre el teléfono del usuario y el de Isis.
- El buzón y el sobre escondido conservan textos incluidos en el juego. No reintroducir un formulario que parezca enviar cartas entre teléfonos.
- Las estructuras antiguas de cartas pueden seguir preservándose internamente por compatibilidad con copias; no constituyen una función visible activa.

## Segunda fase: publicada

1. **Invernadero:** tres semillas (girasol, margarita y luz de estrella), seis mezclas independientes del orden y tres etapas de crecimiento. Repetir una mezcla no duplica ni reinicia la planta. Las flores especiales permanecen entre días.
2. **Visitantes:** Miso, el gatito, siempre disponible; Nube, el conejito, con flores abiertas; Brisa, el petirrojo, con macetas o farolitos. Se pueden acompañar y acariciar. Las visitas se registran en el cuaderno.
3. **Río:** zona propia con dos orillas, puente, personaje, controles táctiles/teclado, tres hallazgos y barquitos de papel. Las rutas cruzan por el puente; se conserva la posición dentro de la zona.
4. **Cuaderno ilustrado:** reúne flores especiales, animales conocidos, hallazgos del jardín y río, y momentos creados. Ilustraciones SVG locales; recuerdos permanentes.
5. **Momentos compartidos:** picnic, cine exterior y ramo; tres paletas y detalles elegibles. Té/fruta/libro, luces/palomitas/manta y lazo/tarjeta/ramas. Guardado en el cuaderno y descarga de postal PNG.
6. **Clima:** despejado, atardecer, neblina y lluvia. Transiciones visuales, adaptación del audio que ya esté activo y respeto al movimiento reducido. No enciende el sonido por sí solo.

- Nuevos destinos: invernadero, claro de visitantes, sendero del río y rincón compartido.
- Cuaderno y clima se abren desde la mochila.
- El progreso nuevo vive en `phase2` dentro de la partida existente y se incluye en las copias JSON.
- El botón de regreso de estos paneles permanece disponible al desplazarse.

## Menús de juego (publicados)

- Petición del usuario: que los menús se sientan parte del juego, en lugar de páginas web.
- Mochila convertida en inventario con cuatro compartimentos: Rincones, Paseos, Mis cosas y Ajustes. Cada compartimento muestra solo sus controles.
- Destinos con iconos ilustrados; cuaderno, decoración, postales y clima como objetos visuales de la mochila.
- Cuaderno y visitantes con un recuerdo/animal por página y flechas de navegación; no son listas largas de tarjetas.
- Paneles de la segunda fase con marco, cabecera y salida fijas, área de juego desplazable y mensajes en una bandeja inferior.
- Instrucciones opcionales desplegables. Decoración y copias separadas en dos pestañas.
- Pestañas accesibles con roles, controles asociados y navegación por flechas/Home/End.
- Implementación: `game-menus.js` y `game-menus.css`, integrados en el build y la caché offline.
- Verificado en navegador: cambiar página del cuaderno, abrir las herramientas, separar decoración/copia, navegar por teclado; inventario a 320×640, 390×844, 844×390 y 1280×800, sin desbordamiento horizontal y con botones visibles de al menos 44 px de alto.
- Vista previa: http://localhost:4176/?preview=1&review=game-menus
- Estado: **publicado** con la segunda fase, tras autorización del usuario.

## Mapa ampliado (publicado)

- Mundo ampliado de 1400×900 a **3000×2000**, más de cuatro veces el área anterior. Se conservan las coordenadas válidas de las partidas antiguas y los parterres de la zona inicial.
- Seis regiones: jardín de los comienzos, colina de estrellas, valle del invernadero, bosque de visitantes, pradera compartida y ribera de sauces.
- Destinos repartidos por el mundo con nuevas ilustraciones de edificios y claros. Identificadores de plantas, recuerdos y destinos permanecen iguales.
- Senderos conectados, señales, cercas, vegetación, faroles, estanque y ribera. Los árboles se distribuyen evitando caminos y destinos.
- Al elegir un rincón se pueden seguir los senderos, con ruta visible y señal en el destino. Tocar un área libre usa una línea directa sin límite de distancia; si hay agua en medio, busca un rodeo local corto. Movimiento y destinos se acotan para evitar caminar sobre el estanque o entrar en el cauce de la ribera.
- Minimap visible en vertical, mapa general con destinos seleccionables y botón para alejar/acercar la cámara. En horizontal corto se conserva el control de cámara; el minimapa se oculta para liberar espacio.
- Los encuentros diarios se distribuyen por 24 puntos del mundo ampliado. Las decoraciones de las nuevas zonas se conservan en partidas y copias.
- Nuevos archivos: `world-layout.js` (regiones/rutas), `world-art.js` (paisaje), `world-map.js` y `world-map.css` (orientación e interfaz).
- Pruebas automatizadas: **32 aprobadas**, con cobertura de conectividad, seguridad de rutas, migración de posiciones/objetos y cámara en cuatro tamaños.
- Revisión de navegador: llegada al invernadero mediante los senderos, cámara alejada, minimapa y mapa general. La vista general no desborda horizontalmente a 320×640, 390×844, 844×390 y 1280×800; botones HTML de al menos 44 px.
- Vista previa: http://localhost:4176/?preview=1&review=expanded-world
- Publicado con autorización del usuario; continuar las nuevas mejoras en local.

## Pulido de senderos y desplazamiento (publicado)

- Corregidas las uniones superpuestas: la red completa se pinta en tres capas continuas, en lugar de dibujar bordes y transparencias por cada tramo. Se retiró la línea central punteada decorativa.
- Eliminado el umbral de 200 unidades que enviaba un toque lejano a la red de caminos. Los toques al terreno libre van directamente cuando hay paso.
- Si el estanque interrumpe el paso, una búsqueda local de visibilidad rodea su borde; no obliga a volver a un cruce distante.
- La selección de destinos conserva la navegación por senderos. Los controles manuales y la prevención de entrar al agua se mantienen.
- Validación: 35 pruebas aprobadas, incluyendo toques largos, rodeo corto del estanque, llegada simulada sin atascarse y distinción entre terreno libre y destinos. Compilación y revisión visual de las uniones. Publicado y verificado.
- Vista previa: http://localhost:4176/?preview=1&review=paths

## Archivos principales

| Archivo | Función |
| --- | --- |
| `index.html` | Mapa, interfaz, paneles y diálogos |
| `game.js` | Movimiento, Luci, destinos, encuentros, guardado e integración |
| `game-core.js`, `motion.js`, `illustration.js` | Movimiento/cámara, animación y arte del personaje/iconos |
| `gardening.js`, `gardening-core.js`, `gardening.css` | Parterres y herramientas de jardinería |
| `daily-core.js`, `extras.js` | Renovación diaria, decoración y copias |
| `app.js` | Notas del buzón y actividades de estrellas, arte, cine y postales |
| `phase-two-core.js` | Estado, mezclas, visitantes y rutas del río |
| `phase-two-art.js` | Ilustraciones de la segunda fase y postales |
| `phase-two.js`, `phase-two.css` | Interacciones y diseño de la segunda fase |
| `game-menus.js`, `game-menus.css` | Inventario, pestañas, paginación y aspecto de los menús |
| `world-layout.js`, `world-art.js`, `world-map.js`, `world-map.css` | Mundo ampliado, rutas, paisaje, minimapa y mapa general |
| `style.css`, `game.css`, `atmosphere.css` | Estilos generales, móvil y ambiente |
| `audio.js`, `soundscape.js` | Controles y generación del sonido |
| `pwa.js`, `sw.js`, `manifest.webmanifest` | Instalación, actualizaciones y funcionamiento sin conexión |
| `scripts/build.mjs` | Validación, copia de archivos públicos y hash de caché |
| `.github/workflows/pages.yml` | Comprobaciones y despliegue en Pages |
| `tests/` | Pruebas de lógica, audio, persistencia y caché |

## Desarrollo y comprobaciones

- JavaScript/HTML/CSS sin dependencias de npm; Node.js 22 o posterior.
- `npm test`: última ejecución verificada con **70 pruebas aprobadas** (incluye el pulido local posterior a la publicación).
- `npm run build`: genera `_site/` y valida archivos públicos e iconos.
- Servidor usado: `python -m http.server 4176 --bind 127.0.0.1 --directory _site`.
- Añadir cada nuevo módulo/estilo público a `scripts/build.mjs` y `sw.js`; ampliar la cobertura de archivos offline de `tests/pwa.test.mjs` y las comprobaciones del workflow cuando corresponda.
- No editar `_site/` como fuente: se regenera al compilar.
- Partida principal: clave local `isis-game-v2`, con migración desde `isis-game-v1`.
- Copias: formato `isis-garden`, versión 1. La restauración suspende el guardado previo antes de recargar para no sobrescribir la copia recién importada.
- Los datos son locales al navegador y al origen. `localhost`, `127.0.0.1` y el sitio público tienen almacenamientos separados.
- Se detectó una caché antigua en la vista previa de `127.0.0.1`; la revisión reciente usa `localhost` con `?preview=1`. Este parámetro evita registrar un nuevo service worker en la vista previa, pero no garantiza eliminar uno que ya estuviera activo.
- En Android, una PWA instalada se actualiza desde **Mi mochila → Ajustes → Instalar / actualizar → Actualizar jardín**, cuando la actualización esté disponible.

## Validación de la segunda fase

- Pruebas de seis combinaciones, crecimiento permanente, conservación entre días, requisitos de visitas, migración/copia, composiciones y rutas seguras del río.
- Se comprobó en navegador: mezclar y regar, persistencia al recargar, caricias, clima, hallazgo en la otra orilla, barquito, cuaderno y generación de postal.
- Río revisado a 320×640, 390×844, 844×390 y 1280×800: sin desbordamiento horizontal y con botones HTML de al menos 44 px de alto.
- Las comprobaciones de navegador son emulación de tamaños; falta la revisión del usuario y, preferiblemente, una prueba en el Android real.

## Movimiento móvil (publicado)

- **Ajuste publicado y verificado:** movimiento de Isis a 205 unidades/s (antes 145), aceleración más ágil y render sin límite artificial de 30 FPS. Los cuadros lentos se recuperan en pasos pequeños de hasta 1/120 s, con límite de 150 ms para evitar saltos tras pausas. En dispositivos táctiles se desactiva el balanceo masivo de árboles y flores; Luci y fauna conservan sus animaciones. Publicado con autorización del usuario en `01657c6`; Actions `40173485762` correcto y archivos públicos verificados.
- Validación del ajuste: 37 pruebas y build correctos; simulación de avance equivalente entre 10 y 120 FPS y recorrido por teclado en navegador. Falta confirmar fluidez en Android real; las pruebas no sustituyen una medición en ese teléfono.
## Minijuegos y variedad (publicados)

- Acceso: **Mi mochila → Mis cosas → Minijuegos**. Selector ilustrado «Un ratito para mí», integrado en el panel de actividades. Sin relojes, puntos, rachas, derrotas ni recompensas obligatorias. No promete efectos terapéuticos.
- Selector ampliado con accesos «Algo sencillo», «Ocupar mi atención» y «Dejar una idea aquí». Son elecciones de actividad; no se pregunta, registra ni infiere el estado emocional. El texto de bienvenida permite estar triste o sin energía sin exigir cambiar cómo se siente.
- **Ventanas del jardín:** cuarto minijuego. Apartar hasta doce hojas para descubrir una ilustración SVG local. Tres paisajes (girasoles, margaritas bajo la luna y atardecer junto al agua) con tema distinto al anterior. Se puede ver la postal entera desde el principio, salir o descubrir otra. Sin porcentaje de progreso ni obligación de terminar. Arte en `calm-postcards.js`, integrado también en precaché y workflow.
- Ramos: modos «Poquitas flores» (9 objetivos) y «Jardín completo» (16), siempre con tres coincidencias y cuatro tipos. Nubes: tras dejarlas pasar se ofrecen paisaje, búsqueda pequeña o regreso al jardín; texto temporal sigue descartándose al salir. Luci: modo **Con Luci** predeterminado deja el camino visible; **De memoria** permite ocultarlo. Cambiar la ayuda conserva el avance y, al terminar, puede elegirse otro camino.
- **Un ramo escondido:** buscar tres flores/hojas de un tipo entre 16 objetivos, cuatro clases distinguibles por símbolo, texto y color. Distribución nueva en cada ronda y objetivo distinto al anterior; elegir otra flor no resta nada. Ramo visual y opción de cambiar de paisaje.
- **El sendero de Luci:** recordar secuencias de tres, cuatro o cinco luces con nombre y símbolo. Sin repeticiones consecutivas; se puede volver a mirar. Una elección diferente ofrece una pista y conserva todo el avance. Nuevas secuencias al repetir, sin temporizadores ni destellos.
- **Nubes de paso:** nube con nombre opcional de hasta 80 caracteres. Se puede dejar pasar sin escribir, crear otra o salir en cualquier momento. El texto se inserta con `textContent`, no se guarda ni se envía, y se vacía al soltar la nube, cambiar de juego o cerrar el panel. No forma parte de la partida ni las copias.
- Selector «Luci, elige uno para mí» evita elegir el último minijuego usado. El nivel de luces se conserva solo durante la sesión. Las animaciones respetan movimiento reducido y pausa del ambiente.
- Variedad existente: pétalos y constelaciones generan posiciones nuevas con separación táctil, propuestas creativas distintas sin repetir la anterior y botón «Otra composición» / «Otro cielo». Estanque con propuestas barajadas que rotan, en vez de quedar atascado en la última frase.
- Archivos: `calm-games.js`, `calm-games-core.js`, `calm-games.css`, integrados en build, precaché offline, pruebas y workflow. No se modifica el formato de las partidas.
- Validación: **46 pruebas**, build y sintaxis correctos. Navegador: completar ramo y secuencia, elegir otra luz sin perder avance, poner/soltar nube y descartar texto al cerrar; consola sin errores. Selector en 320×640, 390×844, 844×390 y 1280×800 sin desbordamiento y botones de al menos 44 px; objetivos del ramo verificados también a 320 px. Falta prueba en Android real. Vista previa: http://localhost:4176/?preview=1&review=minigames.
- Estado: **publicado** con autorización del usuario en `a72400b`; Actions `40175729661` correcto y archivos públicos verificados. Las mejoras de actualizaciones PWA también están publicadas.
- Validación de esta ampliación: **48 pruebas**, build, sintaxis y diff correctos. Navegador: revelar hojas y postal completa, tema nuevo, seguir luces alternando ayuda sin perder avance, pasar de nubes a ramo de nueve flores. A 320 px: sin desbordamiento del ramo, objetivos y hojas de al menos 44 px. Captura de postal completa a 390×844; consola sin errores. Pendiente Android real.

## Actualizaciones PWA (publicadas)

- El usuario confirmó que borrar la caché resolvió la lentitud en celulares sin la optimización gráfica pendiente. Se retiró por completo el experimento de paisaje como textura; se conserva el paisaje vectorial publicado.
- **Actualizaciones PWA publicadas:** búsqueda al iniciar, recuperar foco/visibilidad/conexión y cada 15 minutos mientras esté visible, con límite de una consulta automática por minuto. Botón «Buscar actualización» y aviso inferior «Nueva versión disponible» que abre el panel. Se guarda el paseo antes de activar/recargar; nunca se recarga por sorpresa. Gestiona activaciones desde otra pestaña y fallos sin conexión. Registro con `updateViaCache:none` e instalación de recursos con `cache:reload` para evitar reutilizar archivos HTTP antiguos.
- Validación: 41 pruebas y build correctos. Ciclo real en servidor local separado: primera instalación sin aviso falso, detección de un worker nuevo, aviso móvil a 390×844, actualización elegida por botón, recarga y regreso al paseo, sin errores de consola. Pruebas automatizadas cubren offline, limitación de consultas, guardado, recarga única y otras pestañas. Publicado en `a72400b`; Actions y archivos públicos verificados.
## Cinco mejoras de continuidad y personalidad (publicadas)

- Petición: trabajar los cinco puntos de presencia de Isis/Luci, conectar actividades con el mundo, variar encuentros, unificar arte y conocer la experiencia de Isis sin seguimiento automático. Publicado con autorización del usuario en ff2d645.
- **Presencia:** botón «Sentarme con Luci» en el mapa, postura sentada y Luci cerca. Volver a caminar levanta al personaje. Pequeñas reacciones ilustradas al descubrir, conservar recuerdos y volver de actividades. Sin bucle de animación adicional; se respeta movimiento reducido y pausa del ambiente.
- **Continuidad:** al descubrir una postal, terminar un ramo o un sendero de luces se puede elegir «Guardar en mi cuaderno» o «Poner junto a Isis». Ocho recuerdos posibles (cuatro ramos, tres postales y un farol), sin contadores de colección ni requisitos diarios. Cuaderno permite colocar/mover o recoger; recoger conserva el recuerdo. La postal guardada muestra su ilustración original.
- Datos nuevos en `phase2.souvenirs`: `owned` admite solo claves conocidas; `placed` conserva clave y posición, sin duplicados. Migración vacía para partidas anteriores; persiste al cambiar de día y en las copias JSON existentes. Colocación busca espacio cercano para evitar encimar recuerdos y evita agua/bordes. No se guardan textos de nubes ni comentarios en este campo.
- **Encuentros:** mariposa, hoja, caracol y pluma tienen dos situaciones cada uno, dos elecciones opcionales y respuestas de Luci. La variante depende de fecha y visita de la sesión; volver ofrece otra situación. No modifica identificadores de hallazgos ni los diez encuentros diarios.
- **Arte:** ilustraciones SVG compartidas para flores, hojas, luna, estrellas, nube, postales y reacciones; sustituyen símbolos de los botones de minijuegos y se reutilizan en recuerdos. Transiciones discretas, contenedores táctiles conservados. No se recuperó el experimento de textura móvil descartado.
- **Opinión voluntaria:** Mi mochila → Ajustes → «Contar qué me gustó». Elegir un rincón y escribir hasta 400 caracteres. Se puede mostrar la pantalla o descargar un TXT para compartir manualmente. No hay envío, analítica, registro de ánimo ni almacenamiento del comentario en la partida; se limpia al cerrar. Falta recibir la opinión real de Isis.
- Archivos nuevos: `continuity-core.js`, `garden-art.js`, `garden-life.js`; añadidos a build, caché offline y workflow. Pruebas en `tests/continuity.test.mjs`.
- Validación: **55 pruebas**, build y diff correctos. Navegador: sentarse/levantarse al caminar, guardar/colocar postal, conservarla tras recargar y verla en el cuaderno; completar/conservar ramo y farol; dos variantes de hoja y sus elecciones; descargar comentario y verificar que se vacía al salir. Selector a 320×640, 390×844, 844×390 y 1280×800 sin desbordamiento y controles de al menos 44 px; consola sin errores. Emulación de tamaño, no prueba en Android real.
- Vista previa: http://127.0.0.1:4176/?preview=1&review=continuity. Estado: **publicado** en ff2d645; Actions 40272462002 y archivos públicos verificados.

## Notas personales y río renovado (publicados)

- Petición nueva: escribir notas/pensamientos permanentes, invitar patos al río, hacer que barcos y patos pasen debajo del puente y mejorar el diseño de la ribera. Publicado junto con las cinco mejoras de continuidad, tras autorización del usuario.
- **Mis notas:** acceso en Mi mochila → Mis cosas → Mis notas. Libreta con títulos opcionales, fechas, lista de notas y edición. Hasta 80 notas de 3000 caracteres, con títulos de hasta 80. Guardar actualiza la nota sin duplicarla. Se puede quitar una y deshacer la última eliminación antes de salir de la sección.
- Borrador automático con demora de 500 ms, actualizado también en memoria al escribir; se vacía el temporizador y se guarda al cerrar, pasar a segundo plano, actualizar la PWA o salir de la página. Borrador y notas sobreviven al cambio de día y se incluyen en la copia JSON existente. No se envían ni sincronizan con otro teléfono. Son notas personales de quien usa el jardín; esto no reintroduce el editor de cartas entre teléfonos retirado anteriormente. Las nubes y los comentarios voluntarios siguen siendo temporales.
- Datos nuevos `phase2.journal = {entries,draft}` y `phase2.ducks` (0–5). Partidas anteriores migran sin borrar los campos previos. Texto de notas se muestra como texto/valor de formulario, sin interpretar HTML. Si falla guardar en el dispositivo, la libreta indica el fallo en vez de confirmar un guardado inexistente.
- **Río:** nuevo arte SVG local con senderos, vegetación, piedras, una banca, orillas y puente de madera. Los flotantes se dibujan dentro de una capa recortada al cauce, antes del puente; Isis sigue encima de la pasarela. Se corrige el fallo de los barcos que pasaban por arriba.
- «Invitar un pato» añade hasta cinco sin reiniciar el recorrido de los otros. Los patos permanecen elegidos al volver a entrar; «Dejar ir a los patos» permite retirarlos sin obligaciones de cuidado. Barquitos temporales con límite de cinco simultáneos y limpieza al terminar el recorrido. Animaciones CSS, con pausa local, movimiento reducido y pausa al pasar a segundo plano; no se añade otro bucle de animación JS.
- Archivos nuevos `journal-core.js`, `journal.js`, `river-scene.js`, integrados en build, caché offline, pruebas y workflow. `tests/journal-river.test.mjs` comprueba creación/edición, límites, migración, copia, renovación diaria, patos y orden de capas del puente.
- Validación: **61 pruebas aprobadas**, build y sintaxis correctos. Navegador: recarga inmediata conserva borrador; guardar dos notas, editar, quitar y deshacer; patos conservados al recargar, límite de cinco y pausa de animaciones. Orden de capas comprobado en DOM y captura con un pato bajo la pasarela. Notas y río revisados a 320×640, 390×844, 844×390 y 1280×800, sin desbordamiento horizontal y con botones HTML de al menos 44 px. Consola sin errores. Falta Android real.
- Vista previa limpia: http://127.0.0.1:4178/?preview=1&review=river-notes (servidor local activo). Se usó 4178 porque la pestaña previa de 4176 reutilizaba un CSS antiguo; los datos de estos orígenes son independientes. Capturas en artefactos: `notas-persistentes-android.png` y `rio-patos-bajo-puente.png`.
- Estado: **publicado** en `ff2d645`; Actions `40272462002` correcto. Archivos públicos de notas, patos, puente, recuerdos y caché offline verificados; caché `6dec94104f3c8abe`.

## Entrada, rincón y revisión con Isis (publicados)

- Petición: implementar cinco mejoras propuestas tras la publicación de notas/río: entrada sencilla, personalidad contextual de Luci, rincón propio, pulido Android y revisión con Isis. La revisión humana no se da por realizada: se prepararon herramientas y guía; siguen pendientes el teléfono real y su opinión.
- **Inicio:** botón Inicio en la cabecera y menú de vuelta con «Seguir mi paseo», «Jugar un ratito» y «Escribir», sin pasar por la mochila. La posición se conserva. Opción de no mostrar ese menú al volver; se puede abrir manualmente. Primera visita también tiene accesos directos a juegos y notas.
- **Luci:** frases de contexto según clima, día/noche, región del río, recuerdos cercanos y rincón propio. Evita repetir la última frase. Se activan al volver, sentarse y pulsar «Hablar con Luci» en su panel; no se añadieron avisos periódicos ni interpretación de ánimo/notas.
- **Mi rincón:** elegir un claro, banca con tres paletas, flores y farolitos opcionales, todo disponible desde el principio. Se dibuja en el mundo y tiene acceso desde Inicio/Mis cosas. Isis camina hasta él y se sienta con Luci. Ubicación se ajusta para dar espacio frente al estanque, río y bordes. «Reunir mis recuerdos aquí» mueve únicamente recuerdos ya guardados; se siguen pudiendo colocar individualmente desde el cuaderno.
- Estado nuevo en `phase2.retreat` (anchor, theme, flowers, lights) y `phase2.entryMenu`. Migración por defecto sin ubicación y con menú de entrada activo; conservados en renovación diaria y copias. No se cambian los formatos de copia ni las notas existentes.
- **Android:** cabecera compacta para cuatro botones, tamaños táctiles y formularios de 16 px. Altura de panel según viewport visible durante edición, anclaje superior si el teclado reduce el área visible, y desplazamiento al campo enfocado. Sin bucle de animación adicional. Teclado físico/virtual de Android real aún no comprobado.
- **Probar juntos:** acceso en Inicio y Mi mochila → Ajustes. Paseo opcional para revisar accesos, nota de prueba y rincón, con preguntas para conversar; sin seguimiento de pasos o respuestas. `REVISION_CON_ISIS.md` documenta la prueba real pendiente y evita copiar notas personales a la memoria. Se reutiliza el comentario voluntario de envío manual.
- Archivos nuevos: `arrival-core.js`, `arrival.css`, `mobile-layout.js`, `retreat-art.js`, integrados en build, precaché y workflow. Pruebas `tests/arrival.test.mjs` cubren migración, copia/día, contexto de Luci, altura del teclado y arte.
- Validación: **66 pruebas aprobadas**, build, sintaxis y diff correctos. Navegador: primera visita → Escribir; retorno con menú, entrada directa opcional tras recargar, juego y notas desde Inicio; guardar tema/ubicación del rincón, caminar y sentarse; Luci reconoce el rincón sin repetir la frase; reunir una postal; abrir Probar juntos. Inicio en 320×640, 390×844, 844×390 y 1280×800 sin desbordamiento ni botones de menos de 44 px. Consola sin errores. No equivale a una prueba con Isis ni con teclado Android real.
- Capturas: `inicio-sencillo-android.png`, `rincon-personal-isis-android.png` en artefactos de la tarea. Estado: **publicado** en 78e0241 con autorización del usuario; Actions 40274720899 correcto y archivos públicos/caché 3ff998775d09b033 verificados. La revisión con Isis y el teclado Android real sigue pendiente.

## Revisión y pulido de notas/cuaderno (publicado)

- Revisión solicitada tras publicar el inicio y rincón. Publicación posterior autorizada y verificada en `8504a86`, Actions `40276246941` correcto y caché pública `bd59f848b13cfee7`. Los cuatro módulos públicos coinciden con el código revisado, normalizando finales de línea.
- Corregido: tocar la nota que se está editando ya no reemplaza la edición con el texto guardado.
- Corregido: deshacer una eliminación recupera la nota sin sobrescribir un borrador nuevo, incluso si solo tiene título. Nueva nota y cambiar de nota también protegen los borradores con título sin cuerpo; los mensajes explican cómo conservarlos o vaciarlos.
- Corregido: el cuaderno conserva la página dentro de la sesión al recoger un recuerdo y al volver a abrirlo. La confirmación de recogida permanece visible. El recuerdo sigue disponible para colocarlo de nuevo.
- No cambia el formato de partidas ni copias. Se añadieron cuatro regresiones en `tests/polish.test.mjs` sobre los eventos reales del editor y la paginación.
- Validación: **70 pruebas aprobadas**, build, sintaxis de `journal.js` y diff correctos. Navegador en origen aislado `127.0.0.1:4179` con texto inventado: edición sobre la misma nota, recuperación sin sustituir borrador, segunda página del cuaderno al recoger y reabrir; pantallas de 320 y 390 px sin desbordamiento horizontal, consola sin errores. Capturas `notas-borrador-protegido.png` y `cuaderno-pagina-conservada.png` en artefactos de la tarea. No se usaron notas personales.
- Prioridades propuestas, todavía sin implementar: reducir opciones visibles en la mochila, enriquecer las variaciones de los juegos existentes y probar teclado, audio y movimiento en Android real con Isis.

## Pendiente

- Revisar los minijuegos y la actualización en el Android real de Isis cuando sea posible.
- Continuar cualquier nueva mejora en local y publicar únicamente con autorización del usuario.
- Mantener esta memoria actualizada en cada entrega.

## Historial resumido

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 25-10-2026 | Publicación autorizada del pulido de notas y cuaderno | 70 pruebas; versión funcional 8504a86; Actions 40276246941 correcto, cuatro módulos públicos y caché bd59f848b13cfee7 verificados |
| 25-10-2026 | Revisión de notas y cuaderno: proteger ediciones y borradores al recuperar notas; conservar página y confirmación del cuaderno | 70 pruebas, build y flujos móviles con datos inventados; **solo local**, sin publicar; Android real pendiente |
| 25-10-2026 | Publicación autorizada del inicio, rincón, Luci contextual, ajustes móviles y Probar juntos | 66 pruebas; versión funcional 78e0241; Actions 40274720899 correcto y archivos/caché 3ff998775d09b033 verificados; prueba con Isis y Android real pendiente |
| 25-10-2026 | Inicio directo, Luci contextual, rincón personal, ajustes para teclado móvil y guía Probar juntos | 66 pruebas, build y flujos en navegador; **solo local**, revisión con Isis y Android real pendiente |
| 25-10-2026 | Publicación autorizada de continuidad, notas persistentes y río renovado con patos | 61 pruebas; versión funcional ff2d645; Actions 40272462002 correcto, archivos públicos y caché 6dec94104f3c8abe verificados |
| 25-10-2026 | Libreta personal con borrador y notas persistentes, patos y nuevo arte del río; flotantes debajo del puente | 61 pruebas, build, persistencia y cuatro tamaños de navegador; **solo local**, pendiente Android real |
| 25-10-2026 | Cinco mejoras: presencia de Isis/Luci, recuerdos de minijuegos en jardín/cuaderno, encuentros con elecciones, arte SVG compartido y comentario voluntario | 55 pruebas, build, persistencia y revisión móvil en navegador; **solo local**, pendiente Android real y opinión de Isis |
| 25-10-2026 | Publicación autorizada de cuatro minijuegos, variedad y actualizaciones PWA | 48 pruebas; versión funcional a72400b; Actions 40175729661 correcto, archivos públicos y caché a4048f811c3acd3b verificados |
| 25-10-2026 | Ventanas del jardín con tres ilustraciones, accesos según actividad deseada, ramos pequeños, Luci con ayuda visible y pasos opcionales tras las nubes | 48 pruebas, build y partidas verificadas en navegador; **solo local**, pendiente Android real |
| 25-10-2026 | Tres minijuegos: ramos, secuencias de Luci y nubes temporales; variedad en pétalos, constelaciones y estanque | 46 pruebas, build, partidas y tamaños revisados en navegador; **solo local**, pendiente Android real |
| 25-10-2026 | Retirado el experimento de textura; detección y aviso de actualizaciones PWA, búsqueda manual y descarga sin caché HTTP | 41 pruebas, build y ciclo real de actualización en navegador; **solo local**, sin publicar |
| 25-10-2026 | Paisaje móvil convertido en textura, conservando capas interactivas; menos efectos de composición en controles y clima | 37 pruebas, build y navegador 390×844; textura, día/noche y movimiento verificados; **retirado** tras confirmar el usuario que borrar caché resolvió la lentitud |
| 25-10-2026 | Corrección de lentitud en móvil: velocidad 205, respuesta más rápida, recuperación de cuadros lentos y menos animación de vegetación en pantallas táctiles | 37 pruebas, build y movimiento por teclado en navegador; **publicado en `01657c6`**, Actions y archivos públicos verificados; pendiente Android real |
| Previo al 25-10-2026 | PWA, mundo explorable, móvil, audio, jardinería, Luci y continuidad | Publicaciones previas; commits `f6d4bf7` y `3d80bb7` |
| 25-10-2026 | Decoración, diez encuentros, renovación diaria, copias, 24 notas y correcciones de botones; retirada del editor de cartas y lista duplicada | 20 pruebas; publicado en `bb6d31d`, Actions correcto |
| 25-10-2026 | Segunda fase: invernadero, visitantes, río, cuaderno, momentos y clima | 28 pruebas; compilación y revisión móvil; **solo local** |
| 25-10-2026 | Menús convertidos en inventario visual, cuaderno y visitantes paginados, paneles con cabecera fija y herramientas separadas | 28 pruebas existentes, compilación y revisión de teclado/tamaños; **solo local** |
| 25-10-2026 | Ampliación del mundo, seis regiones, nuevos paisajes, senderos, minimapa, mapa general y cámara ajustable | 32 pruebas y compilación; **solo local** |
| 25-10-2026 | Uniones continuas de caminos y desplazamiento directo en terreno libre, con rodeos locales del agua | 35 pruebas, compilación y revisión visual; **solo local** |
| 25-10-2026 | Creación de `MEMORIA.md` y `AGENTS.md` para mantener el contexto actualizado | Documentación; sin publicación |

| 25-10-2026 | Publicación integral de segunda fase, menús, mapa y navegación corregida | 35 pruebas; versión funcional `75f9a3a`; Actions `40172945161` correcto y archivos públicos/caché verificados |

Al añadir una entrada, indicar lo que realmente se comprobó y cualquier pendiente. Evitar copiar conversaciones completas, datos sensibles o resultados de pruebas que no se hayan ejecutado.


## Estado vigente de organización Codex — P0 (27-10-2026)

- Fase P0 aprobada e implementada solo en local en `codex/documentacion-p0`, desde `ca233f9`. La versión funcional publicada de referencia no cambia; no se comprobó un nuevo despliegue porque no se realizó ninguno.
- AGENTS ampliado conservando acuerdos previos: proteger juego/partidas/estilo, validar cambios, mantener documentación y no publicar sin autorización.
- Nueva documentación: [arquitectura](docs/ARQUITECTURA.md), [mecánicas](docs/MECANICAS.md), [persistencia](docs/PERSISTENCIA.md), [sistema visual](docs/SISTEMA_VISUAL.md), [pruebas](docs/PRUEBAS.md), [publicación](docs/PUBLICACION.md) y [roadmap](docs/ROADMAP.md). [Skills externas](docs/SKILLS_EXTERNAS.md) evalúa OpenAI Playwright, Skill Creator y Anthropic Frontend Design con condiciones para Windows, sin instalarlas.
- Tres skills locales en `.agents/skills/`: `jardin-persistencia`, `jardin-qa-android`, `jardin-publicacion-pwa`. Son instrucciones de desarrollo, no nuevas capacidades del juego. No autorizan instalaciones ni publicaciones.
- Validación: 70 pruebas aprobadas, build correcto con hash local `4416b9ee39a6017e`, enlaces/metadatos comprobados y descubrimiento real mediante `skills/list` del Codex instalado: tres habilitadas, sin errores. El helper de Skill Creator no arrancó por faltar PyYAML; se verificaron formato simple y descubrimiento con herramientas existentes sin instalar paquetes.
- Integridad: 69 archivos originales, excluyendo AGENTS y esta actualización de memoria, conservan sus hashes previos. No se modificaron JS, CSS, HTML, tests, workflow, build ni README. Se conservó toda la memoria anterior salvo la fecha de actualización de cabecera; se añadió esta continuación.
- P1 y siguientes siguen siendo propuestas, no implementaciones. No se realizó prueba Android nueva, push a main, merge, despliegue ni instalación. P0 queda para revisión local.

### Historial adicional (continuación)

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 27-10-2026 | P0: instrucciones, ocho documentos (siete temáticos y evaluación externa), tres skills propias y memoria actualizada | 70/70 pruebas, build, integridad de originales e historial, metadatos/enlaces y skills/list correctos; solo local en codex/documentacion-p0, sin publicar; helper YAML limitado por PyYAML ausente |


## P1-A — estabilidad y protección de persistencia (27-10-2026)

- Preparación: P0 coincidía con su alcance y se guardó exclusivamente en `75d322a`, rama `codex/documentacion-p0`. Se creó `codex/p1-estabilidad` desde ese commit; no hubo push ni despliegue.
- Auditoría de accesos localStorage, normalización, copias, mensajes y permanencia en [P1-A_ESTABILIDAD.md](docs/P1-A_ESTABILIDAD.md). Solo se añadieron pruebas/documentación; ningún cambio de mecánicas, formatos, estilos ni producción.
- Nueva suite `tests/persistence-stability.test.mjs` y adaptadores de pruebas `tests/helpers/persistence-fixtures.mjs`: 40 casos con almacenamiento, DOM y temporizadores simulados y datos ficticios. Ejecutan controladores o bloques originales delimitados; no prueban el arranque completo ni un dispositivo.
- Validación: 70 originales aprobadas por separado; 40 nuevas aprobadas; `npm test` 110/110; build correcto, hash local `4416b9ee39a6017e`; sintaxis de archivos nuevos y diff correctos. Código y tests previos comprobados contra el commit P0 sin cambios; memoria anterior preservada.
- Importante: 15 casos R pasan al reproducir comportamientos de riesgo; no son correcciones. 25 S comprueban protecciones/compatibilidad. Confirmados en simulación: importación parcial y reactivación del guardado anterior, sustitución después de carga fallida, extras corruptos/ausentes, exportación con lectura bloqueada y mensajes que no comprueban persistencia. También se caracteriza la ventana del borrador antes de 500 ms.
- P1-B sigue pendiente de revisión/autorización. Prioridades propuestas: carga fallida segura, importación validada/recuperable, exportación de rescate y confirmaciones de guardado. No se añadieron dependencias ni se usaron datos personales. Estado: solo local, sin correcciones ni publicación.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 27-10-2026 | P1-A: auditoría de persistencia y 40 caracterizaciones; P0 guardada en commit exclusivo | 70 originales + 40 nuevas = 110 aprobadas; build y producción intactos; 15 casos reproducen riesgos; solo local en codex/p1-estabilidad, sin corregir ni publicar |


## P1-B.1 — carga segura de partidas (27-10-2026)

- P1-A revisada y guardada exclusivamente en `371eb64`. Rama nueva `codex/p1-b1-carga-segura` creada desde ese commit. P1-B.1 queda sin commit para revisión, sin push ni despliegue.
- Producción: solo `game.js`. Estado de carga de sesión new/loaded/blocked; ausencia exige getItem null en ambas claves. Acceso/lectura fallida, JSON corrupto, raíz incompatible o excepción al normalizar bloquean save sin sustituir los bytes existentes. No se borran claves ni se cambia el formato.
- Sigue migrando v1 cuando falta v2. Si v2 existe y falla, se preserva y no se sustituye con v1. Una sesión fallida no se desbloquea porque vuelvan los permisos: reabrir desde el nombre del jardín/recargar intenta cargar de nuevo antes de guardar. El paseo temporal no se fusiona con el recuperado.
- Mensajes de protección en bienvenida, Luci y estado de guardado; sin estilos/componentes nuevos. Las escrituras fallidas después de una carga válida conservan el manejo previo y permiten reintento.
- Pruebas: R07/R30 adaptadas a S07/S30 de protección; 17 nuevas en `tests/safe-load.test.mjs`; 127/127 total. Las 70 originales y normalizadores no cambian. Build correcto, hash local `30e8840a01504e06`; sintaxis de game y archivos de prueba afectados correcta. Integridad de otros archivos comprobada contra P1-A.
- QA con datos ficticios en origen aislado: aviso a 390×844, sin desbordamiento horizontal a 320×640, reabrir repite aviso; consola sin errores. Captura `carga-segura-aviso-android.png` en artefactos; pestaña y servidor propios cerrados. No Android real ni notas personales.
- Detalle y límites: [P1-B1_CARGA_SEGURA.md](docs/P1-B1_CARGA_SEGURA.md). Se conservan normalizadores tolerantes; no se implementan validación profunda, recuperación automática de JSON ni coordinación entre pestañas. Protección del guardado principal, no de las escrituras directas de importación ni claves auxiliares.
- Pendientes: 13 caracterizaciones de riesgo de P1-A, restauración multiclave, exportación de rescate y confirmaciones que ignoran errores. Recomendación P1-B.2: restauración validada y recuperable con pruebas de fallo/rollback, pendiente de aprobación.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 27-10-2026 | P1-B.1: protección de carga y guardado principal tras fallo; aviso y reintento al reabrir | 127 pruebas, build, sintaxis, compatibilidad y QA de aviso en navegador; local en codex/p1-b1-carga-segura, sin commit ni publicación; Android real pendiente |


## P1-B.2 — restauración segura y recuperable (27-10-2026)

- Base: P1-B.1 verificada con 127 pruebas y guardada exclusivamente en `e42d5f5`; rama nueva `codex/p1-b2-restauracion`. Esta fase queda sin commit, push ni despliegue.
- Estrategia documentada antes de modificar lógica en [P1-B2_RESTAURACION_SEGURA.md](docs/P1-B2_RESTAURACION_SEGURA.md): un registro privado previo exacto para las tres claves restauradas, sin cambiar formatos públicos ni guardar candidatos completos extra.
- `restore-storage.js` centraliza reserva/verificación, aplicación, rollback, recuperación idempotente al reiniciar y bloqueo. Registro privado `isis-restore-pending-v1`: valores anteriores de `isis-game-v2`, `jardin-flores`, `isis-peliculas`; nunca se borra v1/audio ni se usa clear. No comienza sustitución si no se puede registrar/verificar la recuperación.
- `parseBackup` valida contenedor y campos conocidos, progreso permanente y JSON de extras antes de escribir. Copias históricas versión 1 sin phase2/extras admitidas; extras ausentes/null conservan datos receptores y se explica en interfaz. Errores genéricos no revelan contenido.
- Barrera síncrona previa en index y guardas mínimas de game/app/audio necesarias para evitar escritores anteriores a game o sobre recuperación incompleta. Nuevo recurso integrado en build, precaché, prueba offline y sintaxis CI. Sin modificar mecánicas, mundo, jardinería o CSS.
- Validación: 174/174 pruebas (127 escenarios previos adaptados justificadamente + 47 nuevos). R12 (dos), R14, R16 ahora verifican corrección; S17 formaliza política compatible. Quedan ocho casos R fuera de alcance. Se comprueban bytes finales, evidencia y ausencia, bloqueo, reinicio/reintento y mensajes, no solo retornos. Build correcto `abedca038e2b5ac1`; sintaxis de todos los JS afectados y diff comprobados.
- QA en navegador aislado con datos ficticios: aviso bloqueado a 390×844, recuperación válida al abrir y mensaje de Luci, selección/confirmación de copia seguida de recarga normal; consola sin errores. Captura `restauracion-bloqueada-android.png` y fixture ficticio en artefactos fuera del repositorio. Selector de archivos demoró por herramienta. Pestaña/viewport/servidor propios cerrados; no se afirma Android real ni crash físico.
- Límites: localStorage no es transacción multiclave; cuota/permisos pueden impedir rollback. Se conserva evidencia/bloqueo para reintento, pero no garantiza concurrencia con versiones/pestañas ajenas, corrupción física, contenido solo en memoria o borrado del sitio. Si registro corrupto, no se elimina automáticamente. Recuperación privada no se exporta todavía.
- Recomendación P1-B.3: exportación de rescate y confirmaciones honestas de persistencia; valorar soporte de evidencia pendiente y coordinación entre pestañas por separado. No implementadas ni publicadas.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 27-10-2026 | P1-B.2: validación previa, registro de recuperación, rollback y barrera de arranque | 174 pruebas, build abedca038e2b5ac1, sintaxis, integridad y QA en navegador; solo local en codex/p1-b2-restauracion, sin commit ni despliegue; límites de localStorage documentados |

## P1-B.3 — exportación de rescate (27-10-2026)

- Estado vigente local: P1-B.2 validada y guardada exclusivamente en `8e8495f`. Se creó `codex/p1-b3-exportacion-rescate` desde esa base. P1-B.3 queda sin commit para revisión, sin push ni despliegue. La versión pública indicada arriba no cambia.
- La copia completa consulta un snapshot persistido validado, sin llamar save ni escribir claves. Si existe recuperación pendiente, solo permite el estado anterior completo y válido del registro; no mezcla destinos parciales, no limpia evidencia ni desbloquea la sesión. La lógica de restauración de B.2 se conserva.
- Compatibilidad pública `isis-garden` versión 1 intacta; conversión pura de parterres históricos v1 cuando corresponde. JSON corrupto, lecturas bloqueadas o fuente incompleta impiden la copia completa y muestran una alternativa tranquila.
- Opción explícita «Rescatar solo este paseo»: archivo `isis-garden-rescue`, parcial, obtenido solo de memoria. No contiene listas auxiliares ni puede restaurarse accidentalmente como copia completa. No sustituye el jardín guardado ni promete recuperar información inaccesible.
- Descargas: se capturan errores de lectura, generación y solicitud; el mensaje solo confirma solicitud enviada al navegador y pide comprobar el archivo. No confirma guardado físico. Sin servicios, telemetría, dependencias ni datos personales en pruebas/documentación.
- Validación: 43 pruebas nuevas; 217/217 aprobadas. Los 174 escenarios previos se conservan con adaptaciones justificadas de copia original, S18 y S19. Build correcto `e05a71ad30a0010e`; sintaxis y diff comprobados. Módulos de juego, mecánicas y estilos ajenos al alcance intactos.
- QA de navegador con datos ficticios y escrituras bloqueadas: controles a 390×844, sin desbordamiento horizontal a 320×640; solicitudes normal y parcial sin errores de consola. Captura `exportacion-rescate-android.png` en artefactos externos al repositorio. Pestaña y servidor propios cerrados. No se comprobó Android real ni recepción física del archivo.
- Informe y límites: [P1-B3_EXPORTACION_RESCATE.md](docs/P1-B3_EXPORTACION_RESCATE.md). Las lecturas dobles detectan cambios observables, no aportan transacciones entre pestañas. Quedan siete caracterizaciones de riesgo fuera de alcance. Recomendación B.4: confirmaciones honestas de guardado en diario/decoración y conservación en memoria ante escritura fallida; pendiente de aprobación.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 27-10-2026 | P1-B.3: copia persistida sin escrituras, rescate anterior verificado y archivo parcial de memoria explícito | 217 pruebas, build e05a71ad30a0010e, sintaxis, integridad y QA móvil simulado; local en codex/p1-b3-exportacion-rescate, sin commit ni publicación; Android real pendiente |


## P1-B.4 — confirmaciones fiables (28-10-2026)

- Estado vigente: B.3 verificada de nuevo con 217 pruebas y guardada exclusivamente en `bd87d75`. Rama nueva `codex/p1-b4-confirmaciones`; B.4 queda sin commit para revisión, sin push ni despliegue. La versión pública no cambia.
- `saveWithResult` distingue saved/failed/blocked; adaptador booleano de acciones ordinarias conservado, false al suspender restauración. `saveOutcome` rechaza retornos indefinidos como éxito. Contrato solo en sesión, sin cambiar partidas/copias ni claves.
- Diario: pending durante debounce de 500 ms, resultado comprobado al guardar/quitar/deshacer/cambiar selección; texto y entradas siguen en memoria si falla, con reintento sin duplicar notas. Lista identificada como notas del paseo, no como garantía de persistencia. Rescate parcial explícito indicado antes de salir.
- Decoración: colocar/mover/quitar distinguen aplicación visual y escritura. Recuerdos creativos/colocados, composiciones, rincón, mezcla y hallazgos del río ya no prometen cuaderno/permanencia tras fallo. Editar colores/detalles actualiza una confirmación anterior. Reintento no repite recompensas ni desactiva barreras.
- Producción limitada a game, daily-core, journal, extras, phase-two e index; coordinador de restauración y bloques de copia intactos. Sin cambios de mecánicas, normalizadores, formatos, CSS, dependencias o servicios.
- Validación: 41 pruebas nuevas; 258/258 aprobadas. R20/R31 adaptadas a S20/S31, S24 exige false durante suspensión; escenarios anteriores conservados. Build `788a1df78b7ef807`; sintaxis, diff, integridad y enlaces comprobados. Historial previo conservado.
- QA de navegador con almacenamiento ficticio bloqueado y reintento habilitado: notas y decoración informan fallo/éxito correctamente, consola sin errores/avisos registrados. Diario sin desbordamiento horizontal a 320×640, 390×844, 844×390 y 1280×800; reintento 48 px. Decoración a 320×640, reintento 44 px. Captura `confirmaciones-notas-390.png` en artefactos, con control de simulación. Viewport restablecido y pestaña útil/servidores propios cerrados; primera pestaña de error inaccesible a la herramienta por política de URL, temporal. Sin Android real.
- Alcance y auditoría en [P1-B4_CONFIRMACIONES_GUARDADO.md](docs/P1-B4_CONFIRMACIONES_GUARDADO.md). Quedan cinco casos R: dos audio, dos flores originales y ventana de borrador antes de timer. No se garantiza supervivencia a cierre abrupto ni coordinación entre pestañas. Propuesta B.5: priorizar borrador/interrupción y después escritores auxiliares con protección de carga; no implementada.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 28-10-2026 | P1-B.4: resultados explícitos y confirmaciones condicionadas de diario/decoración/recuerdos, con reintento | 258 pruebas, build 788a1df78b7ef807, sintaxis/integridad y QA responsive; local en codex/p1-b4-confirmaciones, sin commit ni publicación; Android real pendiente |


## P1-B.5 — borradores y persistencia auxiliar (28-10-2026)

- Estado vigente: B.4 repetida con 258 pruebas y guardada exclusivamente en `171a9f1`. Rama nueva `codex/p1-b5-borradores`. B.5 queda sin commit para revisión, sin push ni despliegue; la versión pública no cambia.
- Diario conserva debounce de 500 ms; añade flush al perder foco de campos/ventana y reutiliza salidas/pagehide/ocultación/actualización existentes. Generación/revisión invalidan callbacks antiguos. Solo intenta flush si hay trabajo pendiente; fallo conserva memoria y pendiente al reabrir, con reintento.
- game compara bytes persistidos antes de guardar; un cambio externo detectable bloquea la sesión antigua sin pisarlo. No es compare-and-swap atómico ni cambia formato. Restauración/exportación intactas.
- Audio, flores originales y películas protegen sus cargas fallidas y comparan la clave antes de escribir; informan resultado y permiten reintento sin repetir acción. Aviso de preferencias separado de reproducción. No cambian reglas, sonido, normalizadores de partida ni CSS. Sin dependencias, servicios o datos personales.
- Validación: 47 pruebas nuevas; 305/305 aprobadas. R04/R05 adaptadas a S04/S05 (cuatro casos). Las 258 anteriores se mantienen, incluido R21. Build `39d7b7aa70a4a2a4`; sintaxis, diff, enlaces e integridad comprobados. Historial previo intacto.
- QA de navegador en origen aislado con datos ficticios: preferencias fallidas/reintento correcto sin reproducir; diario guarda al salir del campo y conserva texto al volver. DOM sin desbordamiento horizontal a 320/390 px; captura transitoria recortada al redimensionar con foco, encuadre correcto al reabrir. Captura final `borrador-foco-390.png` en artefactos, consola sin errores/avisos. Tras recuperar la herramienta se restableció viewport y cerró pestaña propia; servidor detenido. Android físico pendiente.
- Informe: [P1-B5_BORRADORES_PERSISTENCIA.md](docs/P1-B5_BORRADORES_PERSISTENCIA.md). Persiste R21 si el proceso termina sin eventos antes del timer; no se garantiza durabilidad física o concurrencia atómica. Auxiliares temporales no entran en rescate parcial de game. P2 recomendada: validar teclado/Atrás/suspensión, avisos y navegación en Android real, sin nuevas mecánicas todavía.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 28-10-2026 | P1-B.5: borradores pendientes al salir, descarte de callbacks antiguos, auxiliares protegidos y reintentos | 305 pruebas, build 39d7b7aa70a4a2a4, sintaxis/integridad y QA de navegador a 320/390; local en codex/p1-b5-borradores, sin commit ni publicación; R21 y Android real pendientes |


## P2-A — herramientas y auditoría visual (28-10-2026)

- B.5 validada de nuevo con 305 pruebas/build y guardada exclusivamente en `76195eb`. Rama `codex/p2-a-playwright`. P2-A queda sin commit, push ni despliegue para revisión. La versión pública no cambia.
- Node 24.14.1 y npm/npx 11.11.0 disponibles; sin Playwright CLI/runner local/global detectados. Edge y Git Bash presentes. Skill oficial revisada; wrapper podría descargar paquetes, por lo que no se ejecutó ni instaló. Propuesta P2-B con versiones/comandos y límites Windows en [informe](docs/P2-A_AUDITORIA_VISUAL.md).
- Navegador conectado: 18 estados × cinco resoluciones = 90 capturas JPEG nativas, dimensiones y hashes comprobados, unos 3.97 MB. [Catálogo](docs/qa/visual-baseline/README.md), recetas declarativas y servidor Python solo de QA. Sin modificar producción, arquitectura, estilos, formatos o tests previos; no hay runner autónomo nuevo.
- Hallazgos visuales sin corregir: HUD compite con bienvenida/carga protegida a 320; cierre no distinguible en cabecera larga de minijuegos a 320 (interacción de cierre en ese tamaño pendiente); botones game-rest/game-help de 40 px en 768/1366. Legibilidad de etiquetas de siembra y coste de scroll del diario son observaciones para probar, no fallos normativos confirmados.
- Consola expuesta sin errores/avisos; DOM sin overflow horizontal en muestras, foco visible y pausa ambiental comprobados. No equivale a instrumentar todos los errores de red/promesas ni a tap o movimiento reducido del SO. Se corrigieron artefactos de herramienta (JPEG etiquetado PNG, recorte al redimensionar) con recapturas. Viewport restablecido, pestaña/servidor propios cerrados; solo datos ficticios.
- Validación: 305/305, build `39d7b7aa70a4a2a4` idéntico a B.5, diff/integridad/enlaces correctos; servidor QA compilado y HTTP comprobado. Memoria anterior conservada. Presupuesto de catálogo 5 MiB, sin almacenar videos/traces indiscriminados.
- Siguiente propuesta: aprobar una única integración P2-B de desarrollo antes de instalar; P2-C para V01/V02 y tamaños de controles. Android físico pendiente: teclado/Atrás/suspensión, tacto/audio/PWA, movimiento del sistema y comodidad. No se añadieron mecánicas ni correcciones visuales.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 28-10-2026 | P2-A: evaluación Playwright sin instalar, herramientas de QA y catálogo de 90 referencias visuales | 305 pruebas, build 39d7b7aa70a4a2a4, integridad/dimensiones/enlaces y auditoría; local en codex/p2-a-playwright sin commit ni publicación; runner y Android real pendientes |


## P2-B — automatización E2E (28-10-2026)

- Estado vigente: P2-A comprobada y guardada exclusivamente en `bbb669b`. Rama `codex/p2-b-playwright-e2e`. P2-B implementada localmente sin commit, push ni despliegue; versión pública sin cambios.
- Instalación autorizada: @playwright/test 1.64.1 dev-only y lockfile; Chromium 156.0.8078.4 (1248), soporte administrado FFmpeg/Winldd. Chrome completo falla por configuración side-by-side de Windows; Headless Shell funciona y ejecuta la suite final. Comando con ventana ofrece Edge existente, sin reparar el SO.
- Suite aislada: 16 escenarios en cinco tamaños, 80/80 aprobados; navegación, movimiento, jardinería, notas por teclado, borrador, decoración, descarga validada, bloqueos/reintento y movimiento reducido. Diez PNG estáticos separados por canal; se conservan las 90 referencias JPEG P2-A. Errores de navegador instrumentados sin registrar contenidos privados. Servidor QA aumenta cola para concurrencia; producción intacta.
- Grupo conocido separado: 1 aprobada, 4 fallidas, ninguna omitida. Reproduce V01 (HUD sobre bienvenida), V03 (40 px, dos tamaños), y N04 nuevo (Guardar por puntero durante borrador pendiente no confirma nota). V02 cierre a 320 pasa con fuentes de respaldo, sin declarar corregido el hallazgo anterior. No se cambiaron aserciones para aceptar fallos ni se corrigió producción.
- Validación: 305/305 node:test, build `39d7b7aa70a4a2a4` idéntico, sintaxis, diff/integridad y memoria histórica preservados. Informes locales ignorados en Git; sin datos reales. [Informe P2-B](docs/P2-B_PRUEBAS_E2E.md), [ejecución](tests/e2e/README.md).
- Pendiente P2-C: comprobar y corregir N04/V01, después V03; investigar V02 con fuentes originales. Android físico, IME/Atrás/suspensión, audio, instalación/offline/actualización PWA y R21 siguen pendientes. No autorizados por esta entrada.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 28-10-2026 | P2-B: Playwright E2E aislado, diagnóstico y referencias deterministas | 305 unitarias y 80 E2E estables aprobadas; known 1 aprobada/4 fallidas/0 omitidas, build idéntico; local sin commit ni publicación |


## P2-C — correcciones de interfaz (28-10-2026)

- Estado vigente: P2-B revisada y guardada exclusivamente en `30935aa`. Rama `codex/p2-c-correcciones-ui`; P2-C queda local sin commit, push ni despliegue. La versión pública no cambia.
- N04 reproducido antes de editar: blur guarda el borrador y oculta Reintentar; flex redistribuía Guardar antes de pointerup. Barra del diario pasa a columnas/fila explícitas, sin desplazamiento activo de 1 px. Solo CSS: guardado, estados, formatos, restauración y exportación intactos.
- V01: HUD, cruceta, contexto y etiqueta se apartan solo durante bienvenida; setWelcome gestiona hidden/inert de hermanos de la escena. Entrada normal, escribir, jugar y carga protegida restauran mapa/foco. Navegación superior sigue disponible.
- V03: game-rest/game-help pasan de 40 a 44 px en las reglas del pie general/móvil. V02: cruz/borde de salida más definidos, título con envoltura; columna reservada y controles conservados. No se atribuye un bloqueo V02 inexistente en las pruebas anteriores.
- Validación: 305 unitarias; 110 E2E estables (80 anteriores + 30 regresiones) aprobadas, ninguna omitida. Cinco casos históricos @known conservados con aserciones estrictas: 5/5 aprobados, 0 fallidos y 0 omitidos. Build `51aff814bef4f650`. Sintaxis, integridad, memoria histórica y referencias previas comprobadas; sin instalaciones.
- Comparación: 20 capturas antes y 20 después de cuatro pantallas afectadas en cinco tamaños, fuera de Git; seis imágenes revisadas en docs/qa/p2c. Las 90 JPEG y diez snapshots de ayuda anteriores intactos. Cierre probado con respaldo y DM Sans/Playfair Display realmente cargadas, título largo y reflujo reducido; no equivale a zoom del navegador o Android físico.
- [Informe P2-C](docs/P2-C_CORRECCIONES_UI.md). Pendiente P2-D: Android real (IME/Atrás, suspensión, orientación, zoom/ampliación, audio, PWA y descargas). R21 y límites previos de persistencia no cambian. Publicación requiere autorización posterior.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 28-10-2026 | P2-C: Guardar estable, bienvenida sin HUD, pie de 44 px y cierre más definido | 305 unitarias y 110 E2E estables; 5/5 incidencias históricas aprobadas; build 51aff814bef4f650; local sin commit ni publicación; Android físico pendiente |


## P2-D — preparación de QA Android físico (28-10-2026)

P2-C guardada en 12de9ff. Rama codex/p2-d-qa-android; solo documentación local sin commit, push ni despliegue. ADB no encontrado en PATH/rutas habituales; consulta Windows sin interfaces Android/ADB/MTP detectadas. No se confirma dispositivo accesible, Android o Chrome móvil. Diez escenarios físicos permanecen no ejecutados; no se sustituyen por emulación. [Guía, matriz y condiciones](docs/P2-D_QA_ANDROID.md).

La guía prepara teclado/IME, Atrás, suspensión, orientación, audio, descarga/restauración, PWA/offline/actualización y visual/zoom; acceso loopback mediante USB solo si ya existe ADB y dispositivo autorizado. Sin instalar, exponer a Internet, modificar producción o usar el sitio público. R21 sigue documentado. P3 artística requiere primero validación física de flujos críticos; no hay fallos Android nuevos confirmados ni correcciones autorizadas.

Validación P2-D de escritorio: 305/305 unitarias y 110/110 E2E, 0 fallidas/omitidas; build 51aff814bef4f650 y diff correctos. Producción, dependencias y referencias intactas. Android físico: 0 ejecutadas, 10 pendientes. Local sin commit ni publicación.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 28-10-2026 | P2-D: detección de herramientas y matriz manual Android | 305 unitarias/110 E2E aprobadas en Windows; 10 físicas no ejecutadas por falta de acceso; documentación local sin commit ni publicación |


## P3-A — preparación artística (28-10-2026)

P2-D documental guardada en 1e6ead1. Rama codex/p3-a-arte-svg; nueva skill jardin-arte-svg con cuatro referencias extraídas de SVG/CSS y backlog visual priorizado. [Informe y límites de descubrimiento](docs/P3-A_SISTEMA_ARTISTICO.md). Solo documentación/skill, sin cambios de producción o referencias. No se implementan propuestas visuales; Android físico sigue pendiente. Local sin commit, push ni publicación.

Validación P3-A: npm test y npm run test, 305/305 cada ejecución; build 51aff814bef4f650 y diff correctos. Estructura/metadatos/enlaces de skill comprobados; validador oficial bloqueado por PyYAML ausente, sin instalar. Descubrimiento dinámico pendiente de recarga del catálogo; producción y referencias intactas.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 28-10-2026 | P3-A: skill jardin-arte-svg, cuatro referencias reales y backlog artístico | 305 pruebas dos veces, build/diff/integridad correctos; descubrimiento estructural comprobado, recarga dinámica no verificada; local sin commit ni publicación |


## P3-B.1 — prototipo de flores (28-10-2026)

P3-A guardada en c1e193e. Rama codex/p3-b1-prototipo-flores; skill jardin-arte-svg descubierta en el catálogo y utilizada. Muestra local original/propuesta de bloomSVG, etapas y escalas 120/48 px; no integrada al juego. [Informe y evidencia](docs/P3-B1_PROTOTIPO_FLORES.md). Propuesta aumenta nodos 28→64/19→48; puntas más agudas y pérdida de masa de margarita pequeña requieren iteración artística, no aprobación automática. Producción/referencias intactas, Android físico pendiente. Sin commit, push ni publicación.

Validación P3-B.1: 305/305 unitarias dos veces; 110/110 E2E, build 51aff814bef4f650, sintaxis/diff/integridad y dimensiones de evidencia correctos. Sin integración, commit o publicación.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 28-10-2026 | P3-B.1: muestra aislada de flores, escalas y doce capturas | 305 unitarias dos veces y 110 E2E aprobadas, build intacto; local sin integrar/commit/publicación; revisión artística pendiente |


## P3-B.2 — flores refinadas y piloto QA (28-10-2026)

Tres versiones conservadas en muestra local. Refinada redondea pétalos, elimina microdetalle y usa 29/19 nodos frente a 64/48 B.1. Etapas tempranas exactas. Piloto por inyección exclusiva Playwright, activación explícita y reversible, originales predeterminados; producción, contratos y precaché intactos. [Métricas/evidencias/límites](docs/P3-B2_REFINAMIENTO_FLORES.md). Coste DOM/layout de ocho flores medido en escritorio, no FPS ni rendimiento Android. Local sin commit, push o publicación; aprobación artística definitiva pendiente.

Validación P3-B.2: 306 unitarias, repetición E2E completa 120/120 y cinco históricas aprobadas; build 51aff814bef4f650 y diff correctos. Primer intento E2E: 109/110, N04 vertical a 320 observado y pendiente de investigar, no ocultado por repetición. Piloto verifica ambas flores en cinco tamaños, reversión, etapas, hitboxes maduras y guardado; no cambia producción.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 28-10-2026 | P3-B.2: flores redondeadas, benchmark DOM/layout y piloto QA reversible | 306 unitarias, 120 E2E en repetición y 5 históricas; N04 previo documentado; producción intacta; local sin commit/publicación |

Vista de revisión dejada activa en loopback http://127.0.0.1:4222/docs/prototypes/flowers/ (servidor propio de prototipo, sin exposición externa). No es una publicación; el servidor E2E termina con sus pruebas.


## P3-B.3 — integración local de flores (28-10-2026)

B.2 guardada en 3905ae4. Rama codex/p3-b3-integracion-flores. bloomSVG público utiliza pétalos B.2 y arco del girasol; etapas tempranas, controladores, clases/animaciones, IDs, coordenadas y guardado conservados. Muestra histórica congelada para mantener original/B.1/B.2; reversión localizada disponible en Git. [Evidencia, métricas y N04](docs/P3-B3_INTEGRACION_FLORES.md). Local sin commit, push ni publicación; Android físico pendiente.

Validación P3-B.3: 307 unitarias aprobadas; E2E final 129/130, único fallo N04 a 320; 5/5 históricas. N04 exacto falla 8/8 repeticiones controladas con salto y122.40625→190.40625; captura/traces conservados y corrección localizada propuesta, no aplicada. Diez casos nuevos verifican SVG refinado real sin piloto; ocho instancias de benchmark 188→192 nodos, DOM/layout de escritorio sin garantía FPS/Android. Build 8c76fcbe7df6f374 y diff/sintaxis correctos. No publicar ni declarar QA totalmente aprobada; local sin commit.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 28-10-2026 | P3-B.3: integrar bloomSVG refinado y congelar baseline histórico | 307 unitarias, E2E 129/130 y 5 históricas; N04 reproducible 8/8 pendiente; build 8c76fcbe7df6f374; local sin commit/publicación |


## P3-B.4 — corrección N04 (28-10-2026)

Rama codex/p3-b4-correccion-n04, conservando B.3 sin commit ni validación falsamente aprobada. Causa medida: al ocultar Reintentar, barra136→68 px y scrollTop197→129, moviendo Guardar68 px con viewport/transform estables. Excepción CSS solo para el auxiliar oculto conserva su espacio, invisible y fuera de foco/hit testing. Journal/persistencia, debounce, mensajes y flores intactos. [Informe y evidencia](docs/P3-B4_CORRECCION_N04.md). Veinte repeticiones: 20/20, variación posición/tamaño0 px, diez mouse y diez touch a 320/390. Validación final aprobada (307 unitarias, 145 E2E y 5 históricas); local sin commit/push/publicación.

Validación final P3-B.4: 307/307 unitarias, 145/145 E2E y 5/5 históricas, 0 omitidas; 20/20 repeticiones controladas (10 mouse/10 touch a 320/390), desplazamiento y variación de tamaño máximos 0 px. Build secuencial b8b2e8c8e2f0d40e, sintaxis/diff correctos. N04 corregido en Chromium probado; Android físico pendiente. B.3 y B.4 conservadas sin commit ni publicación.

| Fecha | Cambio | Validación / estado |
| --- | --- | --- |
| 28-10-2026 | P3-B.4: conservar espacio del auxiliar oculto y corregir N04 vertical | 307 unitarias, 145 E2E, 5 históricas y 20 repeticiones aprobadas, delta0 px; build b8b2e8c8e2f0d40e; local sin commit/publicación |


## P3-B.5 — prototipo de vegetación (28-10-2026)

B.3 guardada en `5567fa7` (N04 histórico) y B.4 en `761b430` (corrección validada). Rama `codex/p3-b5-vegetacion`. Muestra local comparativa de árboles, arbusto derivado, planta e hierba/piedra y composición del mundo real. Producción, flores integradas, persistencia y referencias históricas intactas. [Informe, capturas y métricas](docs/P3-B5_VEGETACION.md). Skill jardin-arte-svg consultada; sin nuevas dependencias. Escena 4738→4993 nodos, mismos 255 árboles/78 flores: coste adicional, no optimización de FPS. Integración futura pendiente de aprobación y piloto Android.

Validación: 307/307 unitarias dos veces, 145/145 E2E incluidos N04, build `b8b2e8c8e2f0d40e`, sintaxis y diff correctos; evidencia en tres tamaños. Android físico pendiente. B.5 sin commit, push ni publicación.


## P3-B.6 — piloto local de vegetación (28-10-2026)

B.5 guardada en `0c749c0`; rama `codex/p3-b6-vegetacion-piloto`. Una sola variante de copa refinada en doce árboles existentes, original predeterminado, activación QA explícita desde Ajustes y reversión exacta. Arbustos, macetas, hierba y piedras no se integran. Piloto por inyección Playwright/servidor ficticio aislado, sin archivos de producción, preferencias guardadas ni precaché. [Informe, evidencia y reproducción](docs/P3-B6_VEGETACION_PILOTO.md).

Validación B.6: 307/307 unitarias dos veces; 160/160 E2E (145 anteriores +15 del piloto), sin omitidas/fallidas/inestables; N04 vigente aprobado. Medición aislada con un worker: 3/3. Build final b8b2e8c8e2f0d40e, sintaxis JS/Python y diff correctos. Doce capturas en 320/390/768; 4714→4726 nodos (+12), sin nuevos filtros/gradientes. Sin evidencia de mejora de FPS o memoria. Producción y referencias históricas intactas. Revisión ficticia local en 127.0.0.1:4226/qa/world; activar en Mochila → Ajustes. Android físico pendiente. Sin commit de B.6, push ni publicación.


## P3-B.7 — doce copas integradas (29-10-2026)

B.6 guardada exclusivamente en `bda75b7`; rama `codex/p3-b7-integracion-copas`. `game.js` conserva `tree` original y añade un adaptador visual con lista fija de las mismas doce coordenadas aprobadas. Copas refinadas predeterminadas, 243 árboles restantes exactos, sin preferencias QA ni cambios de mecánicas/guardado. Revisión local sin selector; módulo B.6 conservado como referencia usada por pruebas. [Informe, capturas y límites](docs/P3-B7_INTEGRACION_COPAS.md).

Validación B.7: 310/310 unitarias dos veces (307 anteriores +3 nuevas); 160/160 E2E completas, cero omitidas/fallidas/inestables; 3/3 medidas aisladas, N04 aprobado. Build final 9e147d633208087e, sintaxis JS/Python y diff correctos. Doce capturas antes/después en 320/390/768. Escena 4714→4726 nodos, 255 árboles/78 flores, sin nuevos filtros/gradientes. Medición de recreación completa separada del toggle B.6; no equivale a FPS ni rendimiento Android. Resto de producción y referencias históricas intactos. Android físico pendiente. B.7 sin commit, push ni publicación.


## P3-B.8 — revisión de exploración (29-10-2026)

B.7 guardada en `4050f89`; rama `codex/p3-b8-revision-exploracion`. Diagnóstico sin cambios de producción/arte/persistencia. Día/noche, tres zonas, reposo/marcha y movimiento reducido: 144 ventanas, tres repeticiones por condición; 245/245 checks y cero errores JS. 67 capturas finales nuevas. [Método, datos, hallazgos y guía Android](docs/P3-B8_REVISION_EXPLORACION.md).

Observaciones: cadencia rAF irregular en Chromium Windows headless (P95 de marcha cerca de 100 ms a 768), sin atribución a las copas; etiquetas SVG de ~4.9/7.7/11.3 CSS px en 320/390/768; mutaciones de atributos en reposo con coste no atribuido. Controles visibles medidos ≥44 px y alcanzables. En horizontal ≤500 px de alto se oculta el acceso al mapa gráfico (CSS existente), limitación confirmada. Son hallazgos/hipótesis para perfilar, no correcciones ni FPS Android. Priorizar perfil físico y legibilidad antes de ampliar ambientación. Android físico: cero escenarios ejecutados; P2-D permanece pendiente.

Validación: 310/310 unitarias dos veces, 160/160 E2E sin fallidas/omitidas/inestables, N04 aprobado; build final 9e147d633208087e, sintaxis y diff correctos. Código, pruebas y catálogo histórico intactos. B.8 sin commit, push ni publicación.


## P3-B.9 — usabilidad móvil (29-10-2026)

B.8 guardada en `9710904`; rama `codex/p3-b9-usabilidad-movil`. Acceso compacto «Mapa» a baja altura, sin retirar protecciones de bienvenida; foco restaurado al cerrar. Nombres de estaciones SVG con mínimo de 12 CSS px, elipsis y prioridad de foco/colisión; destinos, cámara y guardado intactos. [Causas, evidencia y límites](docs/P3-B9_USABILIDAD_MOVIL.md).

Validación final: 310/310 unitarias dos veces, 170/170 E2E (160 anteriores intactas +10 nuevas), cero omitidas/fallidas/inestables; N04 aprobado. Ensayo reforzado 10/10; 37 capturas finales y medidas de ocho tamaños. Mapa compacto 64×44 px, nombres visibles ≥12 CSS px con exclusión de HUD y recolocación de foco. ViewBox idéntico antes/después. Build final 7832dc94403a62e4, sintaxis y diff correctos; catálogo histórico conservado. Android físico pendiente. Rendimiento B8-01 reservado a otra fase. B.9 sin commit, push ni publicación.

## P3-B.10 — perfil de rendimiento (29–30-10-2026)

B.9 revisada y guardada exclusivamente en `08a7add`; rama `codex/p3-b10-perfil-rendimiento`. Solo herramientas QA/documentación, sin cambios del juego. Skill jardin-qa-android consultada. 144 ventanas (~436.52 s), tres repeticiones por condición, Shell software SwiftShader y Edge con ventana/RTX 3050; diez trazas locales comprimidas y dos auditorías de reposo prolongado. Cero errores de navegador/checks de escena en la matriz. Costes confirmados de Layerize/Paint/estilo/layout y siete escrituras SVG iguales al estabilizarse; impacto de guardas aún no medido. No se culpa a doce copas ni se presenta rAF como FPS. [Informe, métricas y propuestas](docs/P3-B10_PERFIL_RENDIMIENTO.md).

Validación: 310/310 unitarias en ambas ejecuciones; E2E completa 165/170, cuatro timeouts y una carga fallida antes del caso N04. Repetición aislada de cinco fallidas: 5/5 sin modificar pruebas/timeouts. B.9 10/10; N04 aprobado al reintentar la carga, sin defecto funcional reproducido. Build final 7832dc94403a62e4; sintaxis/diff correctos. Referencias históricas restauradas a Git, código/estilos/formatos intactos. Android físico cero escenarios. Propuesto P3-B.11: piloto de guardas y A/B ambiental autorizado antes de más animación; no implementado. B.10 sin commit, push ni publicación.

## P3-B.11 — piloto SVG (30-10-2026)

B.10 guardada exclusivamente en `a0845c5`; rama `codex/p3-b11-optimizacion-svg`. Comparación exacta getAttribute para seis atributos de pose/sombra en illustration.js y transform de Luci en game.js; sin caché, redondeo ni cambios de cálculos/animaciones. Repara ediciones externas al siguiente render. Solo esos dos archivos de producción modificados; sin cambios de mecánicas, persistencia, estilos, mundo o dependencias.

317/317 unitarias en ambas ejecuciones; E2E inicial 175/175, repetición de escenarios B.10 en 320/768 10/10 y refuerzo de movimiento de Luci 5/5. N04 aprobado, cero fallidas/omitidas; la inestabilidad histórica B.10 se conserva y no se declara corregida. 72 ventanas A/B con tres pares por condición y seis adicionales por layout Edge inicialmente mayor; no se reprodujo empeoramiento consistente. 240 estados SVG idénticos por navegador. Río/barcos/patos/salida y día/noche aprobados en ambos; doce capturas nuevas, referencias históricas intactas.

Reposo reducido estable: ~421/420 escrituras por segundo →0; Paint 409/561 ms→0 por ventana de ~3 s, Layerize ~318/303→0.335/0.444 ms (Shell/Edge). Menos trabajo de render, sin ganancia general de FPS/rAF demostrada. Recomendado conservar el piloto para revisión, sin ampliarlo; marcha presenta variación y Android físico sigue pendiente. Build final 8b339d3b1c8d4048, sintaxis/diff correctos. [Métricas, resultados adversos y límites](docs/P3-B11_OPTIMIZACION_SVG.md). B.11 sin commit, push ni publicación.

## P3-C.1 — prototipo artístico del río (30-10-2026)

B.11 guardada exclusivamente en `b7a7b48`; rama `codex/p3-c1-prototipo-rio`. Skill jardin-arte-svg aplicada por lectura de sus referencias. Actividad del río 800×400: variante A de profundidad (+1 nodo), B con orillas/reflejo/tablones/piedras (+7); paleta nocturna solo propuesta porque el río actual no cambia con día/noche. Generadores, canal, puente, personaje y viajeros existentes reutilizados. Sin modificar producción, mundo, mecánicas, guardado, estilos públicos o dependencias.

317/317 unitarias dos veces y 175/175 E2E iniciales, sin fallidas/omitidas; N04 y navegación aprobados. 30 capturas nuevas en 320/390/768, 30 contratos geométricos y diez verificaciones normal/pausa/reducido/sistema; cero errores. 72 ventanas con tres repeticiones en Shell/Edge: A155 y B161 nodos frente a154 con fixture, mismos tres gradientes/cero filtros/cuatro grupos animados. Cero mutaciones DOM y long tasks en el estudio aislado; Paint de B sube ligeramente en algunos casos y no se promete mejora de FPS. No equivale a perfilar riverLoop ni Android físico.

Prototipo separado de build/precache en docs/prototypes/river; vista local en http://127.0.0.1:4240/docs/prototypes/river/ mientras su servidor esté activo. Recomendado revisar B diurna para futuro piloto limitado, A como alternativa mínima y noche por separado; nada integrado. Build 8b339d3b1c8d4048 igual a B.11, sintaxis/diff correctos, referencias históricas intactas. [Informe completo](docs/P3-C1_PROTOTIPO_RIO.md). C.1 sin commit, push ni publicación.


## 30-10-2026 — P3-C.2 piloto reversible del río

C.1 guardada exclusivamente en4b8c1e5. Rama codex/p3-c2-piloto-rio: selector QA local/temporal, cambio decorativo B conservando nodos vivos, geometría, flotantes y progreso. +7 nodos, sin filtros/gradientes adicionales. 24 capturas y60 ventanas en controlador real Shell/Edge. 323/323 unitarias,195/195 E2E,5/5 conocidas (N04) y5/5 refuerzo; build/sintaxis/diff aprobados. Fallos iniciales de adaptador/oráculo y datos adversos registrados en informe. Original sigue por defecto; simplificar detalles poco perceptibles y revisar costes antes de integrar. Sin commit C.2, push ni despliegue. Android físico y ocultación nativa no certificados.


## 30-10-2026 — P3-C.3 refinamiento del piloto del río

C.2 validada guardada en24bbf1a; rama codex/p3-c3-refinamiento-rio. Se retiran solo dos paths decorativos de B (luces de piedras y sombras de tablones): +5 nodos frente a+7; agua/orillas/reflejos conservados, original predeterminado y selector temporal sin guardar preferencias. Único archivo de producción cambiado: river-scene.js; controlador, CSS y persistencia intactos. 324/324 unitarias en ambas órdenes,195/195 E2E,5/5 conocidas (N04), build/sintaxis/diff aprobados. Primeros dos fallos de igualdad por codificación detectados/corregidos, sin actualizar el original de referencia. 90 ventanas Shell/Edge,36 capturas completas+36 recortes; cero long tasks, costes mixtos e incrementos Edge durante pausa registrados. Menos nodos no certifica mejora general. Conservar solo QA, no promover aún; Android físico/suspensión y atribución de costes pendientes. [Informe](docs/P3-C3_REFINAMIENTO_RIO.md). C.3 sin commit/push/publicación; historial y referencias anteriores intactos.


## 30-10-2026 — P3-C.4 aceptación acotada del río

C.3 guardada exclusivamente en e8a5fbf. Nueva rama codex/p3-c4-aceptacion-rio, sin cambios de producción/pruebas. Juicio visual favorable moderado;6 capturas completas+6 recortes original/simplificada con barco visible. 18 ventanas Edge pausa: trabajo residual nativo en game-map, sin regresión importante de B frente a original; foco mapa+4s elimina estilo/layout/Paint de ambas. No separa foco de estabilización ni demuestra FPS/Android. 324/324 unitarias en ambos comandos; E2E194/195 iniciales por Target crashed de prueba de vegetación390, repetición1/1, conocidas5/5, N04 correcto. Fallo/traza conservados; no se afirma suite inicial limpia. Build8ca09afdb2efaf2f igual a C.3, sintaxis/diff correctos. Sin ADB/dispositivo Android accesible confirmado; lista física no ejecutada. Decisión: conservar piloto, cerrar optimización del río y priorizar interfaces/actividades; incidencia de renderer separada. C.4 local sin commit/push/publicación.


## 30-10-2026 — P3-D.1 interfaces móviles

C.4 guardada en5c66d97; rama codex/p3-d1-prototipo-interfaces. Auditoría11 interfaces×6 tamaños; muestras CSS locales sobre componentes reales, sin clonar UI ni cambiar producción. Cinco prioridades: texto/contraste, mochila, diario adaptable, audio y salidas/bienvenida. 84 comparativas finales,10 stress y2 flujos de movimiento reducido/touch;0 overflow horizontal detectado y0 nodos añadidos en42 pares. N04 estable; diario horizontal con error sigue muy limitado, no integrar su bloque global. Ayuda/Audio sin nombre accesible explícito documentado para revisión semántica posterior. Iteraciones v1/v2/v3 y fallos del instrumento conservados. 324/324 unitarias en ambos comandos; E2E194/195 iniciales por distancia pendiente en río original1366 al límite5s, repetición1/1 y conocidas5/5. No se declara suite inicial limpia ni resuelto renderer de C.4. Build8ca09afdb2efaf2f idéntico; fuentes/pruebas/historia intactas. Android/IME/notch/TalkBack físicos no ejecutados; simulaciones diferenciadas. Proponer integración localizada tras revisión, empezando por tipografía/mochila. D.1 sin commit/push/publicación.


## 30-10-2026 — P3-D.2 piloto de mochila

D.1 guardada en c89b5cd; rama codex/p3-d2-legibilidad-mochila. CSS acotada a mochila: destinos14/13px, estados13px, pie12px/contraste5.69:1, tabs≥48px, una columna≤380px, foco oscuro en papel/crema en cierre y safe areas. Mismos componentes/acciones; referencia anterior solo en servidor QA sin preferencias.48 capturas de cuatro tabs×6 tamaños, foco/scroll/texto200/zoom/safe area simulados; nodos y semántica iguales en24 pares.15 E2E nuevas: total210. Unitarias finales324/324 en ambos comandos; E2E inicial209/210 (hallazgo río original1366 no confirmado en5s), repetición1/1, final210/210 y conocidas5/5. Sin relajar tests; N04 y mapa horizontal correctos. No se declara resuelta intermitencia ni renderer C.4. Build77d6327a9f54559b, historia/referencias anteriores intactas. Android/TalkBack/notch reales pendientes. D.2 local sin commit/push/publicación.

### 30-10-2026 — P3-D.3: consolidación de legibilidad y mochila

D.2 revisada/guardada en a8b7566; rama codex/p3-d3-consolidacion-mochila. Cascada/foco/scroll/safe areas sin defecto reproducible: conservar CSS sin ajustes.324/324 unitarias en ambos comandos,210/210 E2E iniciales,2/2 río1366,5/5 conocidas.24 muestras/9 comprobaciones/32 PNG ficticias. Traza D.2 muestra avance próximo al hallazgo, no determina causa: intermitencia no declarada resuelta. Android físico no ejecutado. Build77d6327a9f54559b, sintaxis/diff correctos; fuentes/pruebas intactas. [Informe](docs/P3-D3_CONSOLIDACION_MOCHILA.md). Sin commit D.3, push ni publicación.

### 30-10-2026 — P4-A: diseño de nuevas experiencias

D.3 revisada y guardada exclusivamente en267a017; rama codex/p4-a-nuevas-experiencias. Inventario de28 grupos, seis propuestas evaluadas; prioridades Un claro de alas, Miradas de cerca e Impresiones de hojas. Guion aislado de cinco viñetas con arte existente, sin mecánica completa/guardado/audio. Aclaración documental de Playwright como herramienta de desarrollo, sin cambio de arquitectura. [Informe](docs/P4-A_NUEVAS_EXPERIENCIAS.md). Validación:324/324 unitarias;208/210 E2E iniciales y0/2 repetición exclusiva (río original/B1366), conocidas5/5; causa indeterminada sin ajustar pruebas. Guion30 estados/15 PNG, MIME .mjs del servidor local corregido. Build77d6327a9f54559b/sintaxis/diff correctos; fuentes/pruebas intactas. Android e intermitencias históricas pendientes. Sin commit P4-A, push ni publicación.

### 30-10-2026 — P4-A.1: diagnóstico focalizado del río

P4-A guardada en536ef54; rama codex/p4-a1-diagnostico-rio. Se comparan original/B aislados, juntos, Shell y Edge; sondas nativas confirman continuidad de riverLoop sin ocultación/crash y pérdida de tiempo simulado por cap50ms bajo cadencia irregular. Shell aislados2/2+2/2, grupo1/4; Edge4/4. No se confirma defecto funcional corregible sin cambiar contrato; origen profundo de cadencia y renderer sigue pendiente. Fuentes/tests/configuración intactos. [Informe](docs/P4-A1_DIAGNOSTICO_RIO.md). Validación P4-A.1:324/324 unitarias,209/210 E2E iniciales (B1366 espera shell),5/5 conocidas; build77d6327a9f54559b, sintaxis/diff correctos. No se declara resuelto. No mariposas/dependencias/commit P4-A.1/publicación.

### 30-10-2026 — P4-A.2: sincronización determinista C2

P4-A.1 guardada en c844f8c; rama codex/p4-a2-estabilizacion-rio. Helper de reloj en tests: ejecuta callbacks reales y espera condiciones de llegada/concha persistida, sin cambiar producción ni aumentar timeouts.20/20 agrupadas Shell y20/20 Edge,1/1 cada variante aislada por navegador;3/3 comprobaciones adversas (cap50ms, loop congelado y llegada sin guardar).324/324 unitarias; pasadas completas iniciales210/210 Shell y210/210 Edge,5 conocidas; build77d6327a9f54559b y sintaxis/diff correctos. Se recomienda conservar driver y continuar P4-B local tras revisión. [Informe](docs/P4-A2_ESTABILIZACION_RIO.md). Históricos adversos conservados; rendimiento nativo/renderer/Android pendientes. Sin commit P4-A.2/publicación.

### 30-10-2026 — P4-B.1: prototipo funcional de Un claro de alas

P4-A.2 guardada en91a5e78; nueva rama codex/p4-b1-prototipo-claro-alas. Modelo/componente/demo separados en docs/prototypes/clear-wings. Elección/invitación, vuelo único cancelable, posado/observación, pausa/ocultación/reducido, reset/cierre con foco; sin progreso ni audio. Arte B.2 importado sin cambios.324/324 unitarias,210/210 E2E iniciales,5/5 conocidas;8/8 modelo. Prototipo inicial28/30 por foco al deshabilitar Invitar; corregido,6/6 focalizadas y30/30 finales.36 PNG en seis tamaños,100 elementos/4 SVG/0 filtros, sin FPS ni Android medidos. Build77d6327a9f54559b/sintaxis/diff correctos. [Informe](docs/P4-B1_PROTOTIPO_CLARO_ALAS.md). Fuentes y tests existentes intactos; sin commit P4-B.1, push ni publicación.


### 31-10-2026 — P4-B.2: piloto QA integrado de Un claro de alas

B.1 revisada/guardada exclusivamente en `2f2aa1d`; rama codex/p4-b2-piloto-claro-alas. Única máquina/vista compartida con demo; Ajustes con preview+gate loopback, contenedor real y foco restaurado. Pausa anfitrión/manual/visibilidad, reducido y dispose; sin campos/claves/premios/audio nuevos. Corrección focal de blur general en el piloto; guardados ordinarios omitidos solo en su sesión. [Informe](docs/P4-B2_PILOTO_CLARO_ALAS.md).

329/329 unitarias; 8/8 modelo. Shell235/235 completas; Edge233/235 inicialmente (C2 original y V01 a 1366: timeout de 30 s, sin causa/crash confirmado),4/4 repeticiones con 1 worker.25/25 nuevas por entorno; 5/5 conocidas por navegador. Demo23/24 inicial por rechazo CSS y 24/24 al repetir, sin ocultarlo.84 PNG;24 perfiles: 95 descendientes/73 elementos SVG, 0 filtros/gradientes, 0 mutaciones propias en reposo; una animación finita; listeners vuelven a baseline. Sin prometer FPS/Android. Build cfb79959268f2eb5, sintaxis/diff correctos; 61 fuentes protegidas intactas y 49 referencias regeneradas archivadas/repuestas. Android físico/TalkBack y causas de timeouts/transporte pendientes. B.2 sin commit ni publicación; conservar QA para revisión, no promover todavía.


### 31-10-2026 — P4-B.3: revisión y aceptación pendiente de Un claro de alas

B.2 revisada y guardada exclusivamente en f55675a; rama codex/p4-b3-aceptacion-claro-alas. Sin modificar producción.329/329 unitarias,235/235 Shell,5/5 conocidas; Edge breve 4/4 con workers2: timeouts originales de concha/carga protegida siguen sin causa confirmada.31/33 comprobaciones finales: dos fallos con insets CSS simulados (cierre fuera de safe rect),32 capturas; foco/reset/Escape/reapertura y cinco ciclos sin acumulación. Primera revisión31/31 no ejecutó insets por método CDP incorrecto; se corrigió el instrumento, sin ocultar los fallos. Mariposa17.4×11.8px en 320, contraste de colores bajo; nombre «Volver al jardín» devuelve a Ajustes. No se corrige aún. [Informe](docs/P4-B3_ACEPTACION_CLARO_ALAS.md).

Usuario: «Aún no lo hemos revisado; dejar pendiente». Sin aceptación humana ni Android/TalkBack/notch/consumo físicos. Recomendar ajuste acotado de safe areas/nombre, revisión artística de mariposa y aceptación antes de promover. Build cfb79959268f2eb5/sintaxis/diff correctos; 131 archivos fuera de docs/memoria intactos y 52 referencias históricas archivadas/repuestas. Sin commit B.3, push ni despliegue.


### 01-11-2026 — P4-B.4: correcciones locales del claro, estabilidad pendiente

B.3 documentada/guardada exclusivamente en `0c15344`; rama codex/p4-b4-correcciones-claro-alas. Solo clear-wings.css/js y phase-two.js: rectángulo de diálogo descuenta insets, SVG local aumenta1.4× (24.36×16.54CSSpx a320), cierre aria/title/texto «Volver a Ajustes» y restauración ordinaria. Sin cambios de ruta/velocidad, nodos, filtros, mecánicas o persistencia.15 E2E nuevas;235 anteriores intactas. [Informe](docs/P4-B4_CORRECCIONES_CLARO_ALAS.md).

329/329 unitarias; Shell 245/250 (5 timeouts C2/V01), Edge 245/250 (4 timeouts y selector C2.timefalse). Repeticiones acotadasShell5/6 yEdge4/5: persisten C2 original412 y C2-B1366. No se aumenta timeout ni se declara estabilidad ni causalidad resuelta.40/40 del claro por entorno, 5 conocidas por entorno y 36/36 revisión por entorno. Primera focal2/3 por selector incorrecto del test, corregido a nombre real;3/3 posterior.68 capturas nuevas; cero mutaciones en 500 ms nominales en reposo y cinco ciclos sin acumulación observada. Comparaciones históricas preservadas;91 artefactos regenerados archivados/repuestos. Build 9a18b9c7c4b84cec/sintaxis/diff correctos;128 fuentes protegidas intactas. Android físico, aceptación humana y estabilidad general pendientes. Conservar QA; sin commit B.4 ni publicación.

### 01-11-2026 — P4-B.5: sincronización del selector y diagnóstico de integración

B.4 preservada sin commit, copia local de patch/82 archivos nuevos; rama codex/p4-b5-estabilidad-integracion desde0c15344. Revisadas diez trazas:6 timeouts en C2,3 V01 y1 igualdad temporal del selector; Edge ya había persistido la concha en sus dos C2 antes del timeout de cierre/reapertura. Driver/configuración y funciones del río siguen iguales a A.2. Sonda confirma pausa CSS pendiente: currentTime se asienta al resolver ready aun sin cambiar variante. Solo test espera ready y exige paused/no pending antes de comparar exactamente. Fixture añade telemetría optativa de lectura, fuera del build. [Informe](docs/P4-B5_ESTABILIDAD_INTEGRACION.md).

329/329 en npm test y npm run test. Completas iniciales Shell250/250 (616.18s),Edge250/250 (762.82s),0 fallos/omitidas/retries. Selector6/6 por canal; conocidas5/5 y adversas3/3 por canal. N04, mapa horizontal, mochila, persistencia y40 casos del claro por entorno aprobados. Primer probe local0 tests por cwd incorrecto, corregido; primeras sondas rAF con contadores propios inválidos documentadas y sustituidas por observación del controlador sin alterar estado. Sondas finales330 callbacks,5280ms activos,0 descarte y concha persistida; no son FPS. Históricos C2/V01/renderer continúan abiertos, sin atribuir causa al juego o entorno sin evidencia.91 referencias regeneradas archivadas/repuestas;126 otras fuentes intactas y tres parches B.4 idénticos. Build9a18b9c7c4b84cec, sintaxis/diff correctos. Sin cambios de producción, arte, mecánicas, guardado o dependencias. Aceptación humana/Android físico pendientes; mantener QA. Sin commit B.5, push ni publicación.

### 01-11-2026 — P4-B.6: revisión preparada, aceptación humana pendiente

B.4 aislada desde snapshot/índice y guardada en e9d5d78; B.5 exclusiva en a0ffbb4, sin mezclar sus alcances ni borrar el historial de fallos. Rama codex/p4-b6-aceptacion-claro-alas. Guía local4372 con recorrido Mochila→Ajustes→claro y siete preguntas sin responder; servidor loopback crea muestra ficticia solo si el origen no tiene partida, no reemplaza datos existentes ni toca el sitio publicado.6 PNG nuevas, sin alterar arte/producción. [Informe](docs/P4-B6_ACEPTACION_CLARO_ALAS.md).

329/329 en npm test y npm run test;250/250 Shell iniciales (600.49s),5/5 conocidas. Revisión focal nativa10/10 Shell y10/10 Edge,0 errores; no se repite completa Edge, su250/250 previo es B.5. Cierre44×44 y safe rect, mariposa24.36×16.54CSSpx a320, foco/retarget/posado/observar/reset/pausa/reducido/Escape/retorno Ajustes y0 escrituras del piloto comprobados con datos ficticios. Alas/campo con contraste nominal~1.02:1: valoración humana pendiente, no corrección ni aprobación automática.132 fuentes existentes intactas;61 referencias regeneradas archivadas/repuestas. Build9a18b9c7c4b84cec, sintaxis/diff correctos. Riesgos C2/V01/renderer abiertos; Android físico/TalkBack/rendimiento físico no ejecutados. Conservar claro/ríoB como QA y río original predeterminado; sin commit B.6, push ni despliegue.


## 01-11-2026 — P4-B.7: catarina y caminos de sesión

Respuesta humana posterior de B.6:6sí y1no (claridad de salida). Se implementa la evolución solicitada, sin transferir esa aprobación al nuevo diseño. Máquina original reutilizada,9 lugares/4 tipos/4 patrones, mover/intercambiar/retirar, replanteo sin salto y paso reducido; cierre textual. B.6 exclusiva7297f4f; B.7 local sin commit.344/344 unitarias,270/270 Shell,24/24 Edge focalizadas,5/5 conocidas; iniciales9/10,18/20,259/260 y19/20 preservadas y explicadas. Seis capturas y perfiles acotados sin afirmar FPS/Android. [Informe](docs/P4-B7_CATARINA_CAMINOS.md). Partidas, río, mundo y flores normales intactos. Revisión humana y Android físico pendientes; sin publicación.


### Resumen vigente al cierre B.6 (conservado)

Estado de desarrollo más reciente: P4-B.6, revisión de aceptación de «Un claro de alas», rama `codex/p4-b6-aceptacion-claro-alas`, desde B.4/B.5 guardadas por separado en `e9d5d78`/`a0ffbb4`. [Informe](docs/P4-B6_ACEPTACION_CLARO_ALAS.md). Guía local http://127.0.0.1:4372/revision/ con recorrido y7 preguntas sin responder;6 capturas nuevas.329/329 en ambos comandos unitarios,250/250 iniciales Shell,5 conocidas; revisión nativa10/10 Shell y10/10 Edge. Sin nueva completa Edge (250/250 de B.5 es antecedente). Cierre44×44/safe areas, mariposa ampliada y foco/salida comprobados; alas con contraste suave aún requieren valoración humana.132 fuentes protegidas intactas. Build9a18b9c7c4b84cec. Android físico, aceptación artística y causas históricas C2/V01/renderer pendientes. Conservar QA. B.6 sin commit, push ni publicación.


## 01-11-2026 — P4-B.8: evaluación humana recibida

Catarina visible, colocar/mover, caminos comprensibles, movimiento agradable, salida y repetición: sí. Naturalidad del seguimiento y variedad: parcialmente. Petición literal: «mas plantas, mejorar los controles y hacerlo mas dinamico y con mas patrones». No es aceptación definitiva. B.7 preservada en cf5abc7; B.9 se desarrolla en rama local independiente sin publicación.


## 02-11-2026 — P4-B.9: expansión del piloto de catarina

Siete plantas, seis patrones, nueve posiciones originales. Curvas/orientación deterministas, guarda para tramo nulo, destino coherente al editar, Deshacer acotado y Reiniciar sin vaciar.351/351 unitarias,280/280 Shell,5/5 conocidas,12/12 Edge focalizadas; perfiles3ciclos/canal con limpieza exacta. Registros iniciales12/14 y2/2 separados, suite parcial interrumpida para corregir giro nulo y completa posterior280/280. Seis comparaciones B.7/B.9; [informe](docs/P4-B9_EXPANSION_CATARINA.md). Sin nueva persistencia, dependencias o publicación; B.9 sin commit. Revisión humana/Android físico pendientes.

### Resumen vigente anterior B.7 (conservado)

Estado vigente al cierre B.7: **P4-B.7**, rama codex/p4-b7-catarina-caminos. B.6 guardada en7297f4f. [Informe](docs/P4-B7_CATARINA_CAMINOS.md). Guía http://127.0.0.1:4382/revision/ . Piloto QA de catarina con9 lugares/4 plantas, patrones, edición y salida textual.344/344 unitarias,270/270 Shell,5/5 conocidas,24/24 Edge focalizadas; no completa270 Edge. Recursos limpios en3 ciclos/canal, sin nueva persistencia. Aceptación humana nueva y Android físico pendientes; históricos C2/V01/renderer abiertos. B.7 sin commit, push ni publicación.


## 02-11-2026 — P4-B.10: aprobación artística y revisión focal de controles

Valoración humana recibida: giro, patrones, variedad, Deshacer, Reiniciar, edición durante marcha y experiencia tranquila/repetible: sí. Comodidad para seleccionar/mover/intercambiar: parcialmente. Sin observaciones adicionales. Aprobación artística recibida con usabilidad focal pendiente; no autoriza integración normal o publicación. B.9 preservada en65f121a; B.11 trabaja en rama local independiente.


## 02-11-2026 — P4-B.11: controles y plan de integración

Herramientas junto al tablero, indicaciones de mover/intercambiar/origen, cancelación explícita, próxima herramienta anunciada y foco/flechas. No se altera modelo, arte, movimiento, plantas/patrones o persistencia. B.9 guardada en65f121a.351/351 unitarias,290/290 Shell,5/5 conocidas,16/16 Edge focalizadas; comparación12/12 sin errores, sin fallos iniciales/repeticiones. Build14ccd2fd73f18a13. [Informe y propuesta de acceso normal](docs/P4-B11_PULIDO_CONTROLES_CATARINA.md); acceso sigue QA. Nueva revisión humana focal y Android físico pendientes; B.11 sin commit ni publicación.

### Resumen vigente anterior B.9 (conservado)

Estado al cierre B.9: **P4-B.9**, rama codex/p4-b9-expansion-catarina; B.7 preservada exclusivamente en cf5abc7. [Informe](docs/P4-B9_EXPANSION_CATARINA.md), [guía local](http://127.0.0.1:4392/revision/). Piloto QA con7 plantas/9 lugares/6 patrones, curvas y orientación suaves, Deshacer y Reiniciar recorrido. Evaluación B.8 recibida:6sí/2parcial, sin aprobación definitiva.351/351 unitarias,280/280 E2E Shell,5/5 conocidas y12/12 Edge focalizadas; build8cd933069235864c. Perfiles3ciclos/canal sin recursos residuales observados; no FPS/Android. Persistencia/río/mundo intactos. Aceptación humana nueva y Android físico pendientes; históricos C2/V01/renderer abiertos. B.9 sin commit, push o publicación.


### 02-11-2026 — cierre B.11: capa de catarina y validación definitiva

La inspección visual detectó oclusión por etiquetas, pese a pasar las pruebas iniciales. Se conserva el mismo grupo SVG en una capa decorativa superior que deja pasar entrada, sin cambiar arte/pose/movimiento. Focal5/5, comparación12/12 y nuevas baterías definitivas:351/351 unitarias,290/290 Shell,5/5 conocidas y16/16 Edge focalizadas; build6a94ecdb91ed469c. Primera batería y resultados posteriores separados. Capturas actuales corregidas; limitación de retención de borradores pre-capa documentada, históricos B.7/B.9 intactos. Aprobación artística B.10 recibida, revisión de comodidad B.11 y Android físico pendientes. Solo QA; B.11 sin commit/push/despliegue.


## 02-11-2026 — aceptación final B.11 para integración local

Solicitud B.12 confirma5sí: seleccionar/cambiar, mover/intercambiar, cancelar, ubicación y visibilidad; ninguna observación. Aprobación artística/de usabilidad para integración local. No autoriza publicación ni valida Android físico. B.11 revisada y guardada exclusivamente enb3605fe; B.12 en codex/p4-b12-integracion-catarina.


## 02-11-2026 — P4-B.12: catarina integrada localmente en Minijuegos

Tarjeta normal con SVG reutilizado, callback de phase-two y retorno en el mismo diálogo a estantería/foco/scroll. Origen QA separado, regreso a Ajustes intacto. Componente/arte/movimiento íntegros, sin nuevas claves/recompensas o formatos. B.11 guardada exclusivamente enb3605fe.351/351 unitarias,305/305 Shell,5/5 conocidas,22/22 Edge focalizadas; revisión6/6 tamaños/8ciclos sin escrituras/residuos. Primeras347/351 (enlace de fixture VM) y10/11→1/2→3/3 (onboarding del test) separadas y explicadas. Buildd25345c54fb3f994. [Informe](docs/P4-B12_INTEGRACION_CATARINA.md). Conservar integración local para revisar; Android físico pendiente. B.12 sin commit/push/despliegue.

### Resumen vigente anterior B.11 (conservado)

Estado al cierre B.11: **P4-B.11**, rama codex/p4-b11-pulido-catarina; B.9 preservada exclusivamente en65f121a. [Informe](docs/P4-B11_PULIDO_CONTROLES_CATARINA.md), [guía local](http://127.0.0.1:4412/revision/). B.10 aprobó arte/movimiento con comodidad de controles parcial (7sí/1parcial). Herramientas a8px del tablero, origen/destinos contextuales, cancelar y foco/flechas; modelo/arte/movimiento/7plantas/9lugares/6patrones intactos.351/351 unitarias,290/290 Shell,5/5 conocidas y16/16 Edge focalizadas;12/12 comparaciones, build6a94ecdb91ed469c. Plan de integración normal documentado, NO activado. Revisión humana de controles y Android físico pendientes; antecedentes C2/V01/renderer abiertos. B.11 sin commit/push/publicación.


## 02-11-2026 — P4-C.1: Miradas de cerca, muestra aislada

B.12 delimitada/validada guardada en858ed26. Nuevo prototipo en docs/prototypes/miradas, no integrado:4 miradas de3 SVG reales, viewBox general/cerca, referencia de contexto, comparación/selección/retorno/reset/salida. Estático/sin guardado o recompensas; catarina íntegra.361/361 unitarias,18/18 Shell de muestra,6/6 Edge focalizadas,305/305 juego y5/5 conocidas. Refinamientos visuales sin debilitar aserciones;6 capturas, acciones visibles/seis tamaños, buildd25345c54fb3f994 idéntico. [Informe](docs/P4-C1_PROTOTIPO_MIRADAS.md). Aprobación humana y Android/TalkBack pendientes. Sin commit C.1, push o publicación.

### Resumen vigente anterior B.12 (conservado)

Estado al cierre B.12: **P4-B.12**, rama codex/p4-b12-integracion-catarina; B.11 preservada enb3605fe. [Informe](docs/P4-B12_INTEGRACION_CATARINA.md), [guía local](http://127.0.0.1:4422/revision/). Aprobación artística B.10 y usabilidad B.11 recibidas. Integración normal local Mis cosas→Minijuegos→Catarina, sin parámetros QA; vuelve a tarjeta/foco/scroll con Volver a Minijuegos o Escape. QA conserva Ajustes. Componente aprobado íntegro, sin persistencia/recompensas nuevas.351/351 unitarias,305/305 Shell,5/5 conocidas,22/22 Edge focalizadas; revisión6tamaños/8ciclos, buildd25345c54fb3f994. Android físico/TalkBack y revisión de integración local pendientes; antecedentes C2/V01/renderer conservados. B.12 sin commit/push/publicación.


## 2 de noviembre de 2026 — P4-C.2: piloto de Miradas de cerca

C.1 revisada/validada y guardada exclusivamente en1936362; rama codex/p4-c2-piloto-miradas. Siete respuestas humanas favorables autorizan piloto local, no publicación. Extraídos miradas-core/art/renderer/CSS compartidos y mantenidos shims C.1; montaje en diálogo existente, cierre/retorno a Ajustes, gate local explícito, guardas de actividad temporal sin cambiar escritores/formatos. Cuatro detalles/encuadres aprobados intactos; sin entrada normal, nuevas claves o mecánicas ajenas. Añadidos recursos a build/worker/offline/workflow.362 unitarias,320 E2E Shell,20 Edge focalizadas,18 muestra Shell,6 muestra Edge,5 conocidas iniciales aprobadas; build localf09c1198fb94053c correcto. Seis capturas nuevas;0 mutaciones en reposo/0 escrituras/0 raíces tras cerrar,24 listeners de aplicación constantes. La aserción bruta de instrumentación falló dos veces por13 listeners del script de Playwright (marcador comprobado); conteo identificado y probe final aprobado, sin cambios de producción por ese hallazgo. Medición acotada de render, no FPS. Android/TalkBack y revisión humana del montaje integrado pendientes. [Informe y evidencias](docs/P4-C2_PILOTO_MIRADAS.md). Sin commit C.2, push, merge o publicación.


## 2 de noviembre de 2026 — P4-C.4: selector claro e integración local de Miradas

C.2 revisada/validada y guardada exclusivamente en9855a13; nueva rama codex/p4-c4-integracion-miradas sin cambios ajenos. Revisión C.3: acceso Ajustes parcial, seis respuestas afirmativas y reporte prioritario «Elegir detalle no hace nada». Reproducido con mouse/touch/teclado: solo foco al detalle actual; DOM/SVG/mensaje iguales. Corregido en renderer compartido con modo explícito, instrucción, retorno/cancelación y selección con acceso a ampliación. Gate2/2 y QA+aceptación8/8 antes de tarjeta normal. Minijuegos usa callback opcional y tarjeta con arte existente; cierre normal vuelve a tarjeta/scroll, QA conserva Ajustes. Solo4 fuentes públicas modificadas;21 módulos protegidos y tarjeta de catarina intactos, sin nuevos recursos, formatos, claves o recompensas.

362 unitarias; primera suite completa312/335 (23 timeouts:16 catarina/5 río/2 V01;30/30 Miradas), repetición17/23 deja6 de catarina. No se atribuye la causa al entorno ni se declara resuelto el antecedente del renderer. Focales finales12/12 Shell y12/12 Edge con aserción adicional del cambio de arte SVG, conocidas5/5 y7/7 escenarios de evidencia/lifecycle.0 raíces/animaciones/listeners locales y0 escrituras después del cierre, listeners de aplicación constantes separados de13 inyectados por Playwright. Build localbffab96fb44b5ad6, sintaxis/diff correctos.25 referencias regeneradas archivadas/repuestas desde blobs, historia intacta. [Informe y evidencias](docs/P4-C4_CORRECCION_INTEGRACION_MIRADAS.md). Revisión humana de la corrección y Android/TalkBack pendientes; priorizar diagnóstico de los seis timeouts antes de publicar/ampliar. Sin commit C.4, push, merge ni publicación.


## 2 de noviembre de 2026 — P4-C.5: seis timeouts y validación de integración

Se conserva rama codex/p4-c4-integracion-miradas y HEAD9855a13, sin commits de C.4/C.5. Investigados los mismos seis timeouts de C.4: B9 composición390/412/768 y B7 horizontal640 en390/412,844 en412. Individuales6/6, grupo6/6, base preparada6/6 y después de Miradas6/6. Estados/timestamps/trazas muestran progreso hasta diferentes pasos y agotamiento global30s en C.4; mediana de llamadas de navegador menor en C.5. Variación del entorno automatizado compatible, pero causa del enlentecimiento no demostrada. No se cambia producción, mecánicas, arte, persistencia o timeout. Fixture/helper diagnósticos opt-in, con cuerpos/aserciones originales y desactivados en la completa.

Primera completaC.5 335/335 (0 fallos/retries/omitidas;30/30 Miradas), repetición adicional seis6/6, Edge18/18 (seis+12 Miradas), conocidas5/5, unitarias362/362. Recorrido natural Miradas→catarina ycleanup2/2;0 raíces/animaciones/listeners de raíz/MQL y0 escrituras; inyección de Playwright separada del conteo real. Tres capturas nuevas.50 fuentes públicas de C.4 idénticas por hash, build localbffab96fb44b5ad6, sintaxis/diff correctos.25 referencias históricas archivadas/repuestas, historial intacto. [Informe y tabla por caso](docs/P4-C5_ESTABILIZACION_MIRADAS_CATARINA.md). Cierre técnico acotado/validación actual verde; aceptación humana final y Android/TalkBack pendientes, sin prometer eliminación de toda intermitencia histórica ni publicar.


## 2 de noviembre de 2026 — P4-D.1: Impresiones de hojas aislado

Solicitud recibe aprobación humana final de C.4/C.5: selector visible, cambio de ilustración, ampliar/volver/reiniciar, retorno Minijuegos, catarina posterior y conservar Miradas normal; seis sí, sin observaciones. Cierre formal local, no aprobación física/publicación ni reparación de latencia histórica. Revisión/staging selectivo sin sobrescribir archivos compartidos: C.4 en1f80409, C.5 en5831d11; rama nueva codex/p4-d1-prototipo-impresiones desde estado validado.

Creada muestra docs/prototypes/leaf-prints fuera de producción: hoja ovalada gardenIcon, variante alargada por transform y brote bloomSVG etapa2 sin sombra; cinco posiciones orgánicas, controles explícitos y huella positiva estática con nervaduras claras. Estado/modelo, arte, renderer/controles y launcher separados; sin Canvas, filtros, timers, dependencias, storage, recompensas o exportación. Impresión/edición reversibles; reset y salida descartan sesión. Sin Deshacer por alcance reducido, sujeto a revisión posterior. No tarjeta del juego ni cambios de build/worker/workflow.

11 unitarias nuevas; npm test373/373, juego335/335 primera ejecución (30 Miradas/95 catarina), conocidas5/5. Primera parcial navegador3/8 por atributos de estado/controles solapados, corregidos en el prototipo; segunda8/8, completas24/24 Shell/Edge y revalidación final24/24 cada uno. Ajustes de papel320, foco visible y alineación SVG/HTML con prueba extra600px; sin aserciones relajadas/timeouts aumentados. Siete capturas nuevas, impresión móvil mediante controles reales.0 filtros/animaciones,0 mutaciones en reposo300ms,0 listeners locales/root vacío al salir y sentinel de Storage intacto.50 fuentes públicas intactas, buildbffab96fb44b5ad6 sin muestra;25 referencias históricas archivadas/repuestas. [Informe y evidencias](docs/P4-D1_PROTOTIPO_IMPRESIONES.md). Android/TalkBack y aceptación de D.1 pendientes; proponer D.2 tras revisar legibilidad, tinta y comodidad antes de piloto. Sin commit de D.1, push, merge o publicación.


## 2 de noviembre de 2026 — P4-D.3, composición móvil aislada

D.1 revisada y preservada en317e8f0; nueva rama codex/p4-d3-composicion-movil. Se conserva evaluación D.2 literal en informe. Nueve lugares elegidos frente a doce por margen táctil: a320 separación28.55 vs10.50px; horizontal14.30 vs0.56px, ambas con objetivos mínimos44px. Papel320 de162 a260px, sin encoger arte1.45. Vacío coloca de inmediato; hoja selecciona, destino mueve/intercambia, misma paleta cambia, Quitar/Cancelar contextuales; imprimir/editar/reset/salida conservados. Escape sale, flechas solo navegan. Arte/tinta aprobados intactos, sin nuevos tipos, Storage o integración.

Validación379 unitarias,335 E2E juego iniciales,5 conocidas,36 prototipo por navegador Shell/Edge. Primera parcial10/12 falló porque el redirect descartaba layout12; corrección mínima del servidor, segunda12/12 y completas verdes. Registro inicial separado, sin ampliar timeouts. Historial de lentitud catarina/C2/V01/renderer sigue pendiente. Diez capturas nuevas y comparativa4472/revision,50 fuentes públicas intactas;25 referencias regeneradas archivadas y conservadas por bytes Git. Buildbffab96fb44b5ad6 sin muestra, sintaxis9 módulos/Python y diff-check correctos. Documentos/README/skills consultadas; ninguna dependencia nueva. D.3 y ergonomía/Android físico/TalkBack pendientes de revisión; sin commit D3 ni push/merge/publicación.


## 2 de noviembre de 2026 — P4-D.5, piloto QA de impresiones

D.4 recibió ocho sí y ninguna observación; D.3 preservada exclusivamente en d504830, rama nueva codex/p4-d5-piloto-impresiones. Canónicos leaf-prints-core/art/js/CSS y wrappers del demo sin segunda lógica; gate loopback+preview+leaf-prints-pilot en Ajustes. Nueve lugares, arte/tinta1.45 y operaciones aprobadas intactos. Cierre/Escape vuelve a Ajustes, restaura foco/scroll real de inventory-content; host temporal sin nuevos guardados. Recursos en build/worker/workflow/offline; no tarjeta normal.

Primera unitaria358/379 por fixture VM sin import nuevo; corregido fixture y finales381/381. Piloto Shell prelim20/20 y final25/25 dentro de completa; Edge15/20 inicial por presupuesto acumulado, luego25/25 tras separar gate y evitar consultas/selecciones redundantes del test, mismas aserciones/30s. Juego completo353/360 inicial; siete timeouts catarina aprueban7/7 al repetir, causa del enlentecimiento no determinada. Primer intento de selección de repetición0 tests por rutas Windows, corregido y registrado.5/5 conocidas; prototipo36/36 Shell/Edge. Build82eba22ffee44aac local; sintaxis15 módulos/Python y diff-check correctos. Doce capturas nuevas,27 históricas regeneradas archivadas y repuestas por bytes Git;46 fuentes anteriores intactas y cuatro cambios de conexión/recursos. Raíz vacía/sin listeners al salir, cero animaciones/timers propios/Storage, métricas acotadas sin afirmar FPS. Android/TalkBack y revisión humana de integración pendientes. D.5 sin commit ni push/merge/publicación.


## 2 de noviembre de 2026 — P4-D.5, cierre tras corregir orientación

Revisión final confirmó foco QA fuera de viewport al cerrar después de390→640. Una llamada nearest/instant, solo en cierre de Impresiones, conserva scroll viable y hace visible el acceso si cambia el layout. Primera focal reforzada24/25: con insets nuevos no era viable exigir el scroll antiguo; se exige universalmente el valor factible más cercano y botón totalmente visible, manteniendo resto de aserciones/30s. Específica3201/1 y focal Edge actual25/25. La suite completa volvió a ejecutarse sobre la corrección:360/360 Shell en25.9min;381/381 unitarias y5/5 conocidas. Prototipo36/36 Shell/Edge sobre módulos compartidos sin cambios. Build4d1189f500bbcc92 local;13 capturas y retorno horizontal probado. Se conservan todos los resultados adversos anteriores y no se da por resuelta la causa de latencia histórica. Android/TalkBack y aceptación humana del host pendientes. Rama codex/p4-d5-piloto-impresiones desde d504830; sin commit D.5 ni push/merge/publicación.

Verificación de cierre D.5: sintaxis15 módulos/Python y diff-check válidos;19 referencias regeneradas finales archivadas/repuestas, además de27 del ciclo anterior. Historia, dependencias y staging comprobados intactos; sin commit/publicación D.5.


## 3 de noviembre de2026 — P4-D.7, navegación normal local

Solicitud iniciada2 de noviembre. D.6 recibió ocho sí/sin observaciones y aprobó paso normal; D.5 preservada exclusivamente en b9dada7 y nueva rama codex/p4-d7-integracion-impresiones. Solo calm-games/phase-two cambian en runtime: tarjeta con icono existente y callback al componente único, origen/scroll efímeros separados normal/QA. Normal botón/Escape conserva estantería; QA vuelve a Ajustes. Primera focal5/6, segunda5/6 y diagnósticos fallidos identificaron área efectiva reducida por scroll-padding75/20; helper propio selecciona tarjeta/nombre según espacio sin cambiar estilos globales ni otros retornos. Tercera6/6, luego55/55 focales por navegador. Modelo/arte/CSS de Impresiones y módulos de catarina/Miradas/río intactos, sin dependencias o formatos nuevos.

381/381 unitarias; completa366/390 inicial en47.8min,24 timeouts, cero errores de navegador registrados en ellos.23 son tests anteriores y uno nuevo de impresión768. Repetición13/24:11 anteriores de768 siguen con timeout; caso nuevo pasó27.6s conservando antecedente.5/5 conocidas y build33081c26483f9b1f local correctos. Muestra de1s CPU100%,2094/16310MB disponibles, no atribución ni Android. No se relajan aserciones/tiempos ni se reescriben actividades. Estabilidad global pendiente; propuesta de comparar baseline en condiciones equivalentes antes de corregir. Evidencia/registro adverso en docs/qa/p4d7, historial conservado. Android/TalkBack y aceptación humana de ruta normal pendientes. D.7 sin commit ni push/merge/publicación.

Verificación final D.7: sintaxis4 módulos y diff-check válidos;23 referencias históricas archivadas/repuestas por bytes Git. Memoria anterior conservada, dependencias intactas, staging vacío y solo2 fuentes runtime modificadas. HEAD b9dada7, sin commit D.7 ni publicación.


## P4-D.8 — recuperación y diagnóstico en curso (3-11-2026)

Once reproducciones individuales verificadas:11/11, sin cambios de producción ni repetición de evidencias recuperadas. Baterías de grupo/conjunta y validaciones en curso; no cierre técnico ni aprobación global. [Informe]( docs/P4-D8_ESTABILIZACION_IMPRESIONES.md). D.7/D.8 preservadas sin commit, push o publicación; Android físico pendiente.


P4-D.8: completa390/390, unitarias381/381, focales55/55 por navegador, conocidas5/5 y once independientes11/11; recorridos cruzados2/2 por navegador con límites documentados. Build33081c26483f9b1f. Causa histórica pendiente; Android/TalkBack pendientes. Propuesta: aceptación humana D.9, sin publicación. Véase docs/P4-D8_ESTABILIZACION_IMPRESIONES.md.


## P4-D.9 — cierre humano local (3 de noviembre de 2026)

El usuario aprobó los ocho criterios de navegación, foco/scroll y coherencia sin observaciones; autoriza cerrar D.7/D.8 y conservar Impresiones en Minijuegos localmente. D.8 actual:381/381 unitarias,390/390 E2E,55/55 por navegador,5/5 conocidas,11/11 independientes, recorridos2/2 por navegador con límites del informe y build33081c26483f9b1f. La causa histórica de intermitencia permanece indeterminada; Android/TalkBack y certificación completa de memoria/listeners siguen pendientes. No publicación. [Informe](docs/P4-D8_ESTABILIZACION_IMPRESIONES.md).


## P5-A — preparación de QA Android (3 de noviembre de 2026)

Rama local desde b3660d4 y 8325932. Matriz física y TalkBack, acceso LAN temporal y límites de contexto seguro documentados en [plan](docs/P5-A_PLAN_QA_ANDROID.md). No hay dispositivo validado. R21 y causa de intermitencia catarina/río siguen abiertos; sin cambios de producción ni publicación.

P5-A validación local: npm test381/381, build33081c26483f9b1f y diff-check correcto. Documentación sin commit y sin prueba física ni publicación.


## P5-B — sesión Android preparada (3 de noviembre de 2026)

P5-A guardada localmente en 9b3cc6b; rama codex/p5-b-validacion-android. Usuario confirmó red privada y autorizó escucha en interfaz; servidor estático _site en 192.168.1.74:4493, HTTP 200 desde ordenador. El usuario confirmó que abre en Infinix GT 20 Pro con Android 15; indicó Chrome y Opera, versiones y navegador concreto pendientes. Actividades y TalkBack pendientes. [Ficha y matriz](docs/P5-B_QA_ANDROID_FISICO.md). R21, C2/V01/renderer y límites de memoria siguen abiertos. Sin cambios de producción, commit P5-B o publicación.

P5-B validación local: npm test381/381 y build33081c26483f9b1f; el usuario confirmó conectividad desde Android. Sin nuevos resultados físicos de actividades o TalkBack.


P5-B: usuario probó Infinix GT 20 Pro Android15 con Chrome y Opera: horizontal general no se ve bien, Impresiones tiene controles tediosos y catarina/Miradas también resultan incómodas; TalkBack pendiente. «Guardar nota» no crea nota en ambos navegadores por reporte; reproducción ficticia de escritorio en HTTP LAN confirmó excepción de randomUUID ausente en contexto inseguro, mientras localhost seguro creó una entrada. No se atribuye a R21 ni se considera validado HTTPS Android; sin corrección de producción. [Incidencias](docs/P5-B_QA_ANDROID_FISICO.md).


## P5-C.2 — horizontal en worktree aislado (3 de noviembre de 2026)

Rama codex/p5-c2-horizontal-android desde 961c1f7; el worktree original conserva P5-C.1 del diario sin commit y en pausa. Ajustes locales de altura en cabeceras de tres actividades y mochila, sin cambiar mecánicas ni persistencia; [informe](docs/P5-C2_HORIZONTAL_ANDROID.md). Validación en curso; Android físico, TalkBack, R21, P5B-01 y P5B-03 pendientes. Sin publicación.

P5-C.2 revisión física inicial: usuario reporta recorte e incomodidad general en Chrome/Opera y que solo logró un acceso directo, no instalación PWA; no aprobación. Ajuste posterior proporcional de escena del río, revisión del nuevo build pendiente. Pantallas completas y banda inferior del mundo requieren evaluación adicional; P5B-02/03 siguen abiertas.

P5-C.2: tras ajustar el río, el usuario comunicó que en navegador horizontal aún cuesta. Revisión física desfavorable, sin aceptación; no se atribuye una causa concreta sin más datos. PWA instalada pendiente.

P5-C.2: usuario señaló escena del río demasiado pequeña; se amplió usando dos columnas en el build local a3d428f4635026b0. Revisión física pendiente, P5B-02 y P5B-03 siguen abiertos.

P5-C.2: usuario confirmó mejor tamaño/control del río pero indicó que toda la app sigue recortada y requiere scroll en navegador horizontal; revisión física no aprobada, P5B-02 abierta. PWA instalada de esta versión sin validar.

P5-C.2: tras reporte físico de recorte general se dispusieron controles del mundo en banda lateral en horizontal corto; mapa gana altura y la cámara usa el viewport resultante. Build local16a92627f3d8abaf, focal3/3; suite y revisión física pendientes. P5B-02 no aprobada, PWA instalada pendiente.

P5-C.2: usuario probó la revisión con controles laterales y reportó que el jardín sigue recortado y pequeño por el espacio del navegador. Aceptación física desfavorable; P5B-02 abierta. No se ha validado la PWA instalada de este build. Cambios locales sin commit/publicación.

P5-C.2 validación final automatizada:381/381 unitarias tras corregir diferencia CRLF del checkout (primera380/381),405/405 E2E,5/5 conocidas,15/15 Edge y build16a92627f3d8abaf. Usuario reporta que aún se corta y se ve pequeño en navegador; aceptación física desfavorable y P5B-02 abierta. P5-C.1 permanece aislada y en pausa. Sin commit/publicación. [Informe](docs/P5-C2_HORIZONTAL_ANDROID.md).

P5-C.2 build final c39c27cb1b618b9c tras corregir exclusivamente finales de línea; focal posterior3/3. Suite405/405 corresponde al build funcional anterior; no se repitió por formato. Aceptación física sigue desfavorable.


## P5-C.2b — medición física preparada (3 de noviembre de 2026)

En el worktree horizontal se añadió herramienta QA optativa de viewport, servida en IP privada por puerto4553; no cambia producción ni recolecta datos. Build c39c27cb1b618b9c. Medición física y causa del recorte pendientes; usuario pidió evidencia antes de otra corrección. P5-C.1 sigue separada y en pausa. R21, P5B-01/02/03, TalkBack e intermitencia siguen abiertos; sin commit/publicación. [Informe](docs/P5-C2B_DIAGNOSTICO_VIEWPORT_ANDROID.md).

P5-C.2b: usuario midió Infinix 736×280 CSS px, mapa720×74; la regla lateral exigía altura mínima300, causa confirmada del mapa pequeño en esa medición. Ajuste localizado baja el umbral a280 y ordena controles; simulación mapa570×178, focal1/1, build90c6012febff6956. Mochila99/610 y Minijuegos184/1260 requieren scroll; revisión física de corrección pendiente. Notas y R21 siguen en pausa/abiertos.

P5-C.2b: en revisión del servidor 90c6012febff6956 el usuario indica que el jardín sigue pequeño y botones abajo. Física desfavorable; pendiente medición nueva y comparación de regla activa/caché, sin asumir causa. P5B-02 abierta.

P5-C.2b: usuario confirmó servidor90c6012febff6956 pero aún midió mapa720×74 y controles abajo; no demuestra CSS actualizado ni confirma causa. Se preparó origen separado4554 con no-store y detección de regla280; no se borraron datos/caché. Revisión física pendiente y P5B-02 abierta.

P5-C.2b: usuario midió en origen4554 regla280 activa y mapa570×178 en viewport736×280. Confirma tamaño físico, no aún comodidad, navegación o aprobación de P5B-02; en esa muestra no figuraban controles.

P5-C.2b: usuario confirmó flechas a un lado y jardín visualmente mejor en el origen nuevo. Caminar/tocar cómodamente y demás pantallas no fueron confirmados expresamente; P5B-02 sigue abierta.

P5-C.2b: validación final381/381 unitarias,410/410 E2E,5/5 conocidas,20/20 Edge tras corregir invocación inicial sin pruebas, build90c6012febff6956. Usuario confirma mapa físicamente más grande y flechas laterales; comodidad al interactuar, otras pantallas y PWA instalada pendientes. P5B-02/03 siguen abiertas; sin commit/publicación.


## Cierre físico P5-C.2/C.2b — 3 de noviembre de 2026

El usuario aprobó5/5 sin observaciones: caminar con flechas laterales, mochila horizontal, abrir/cerrar las tres actividades, río horizontal y vuelta vertical en Infinix GT 20 Pro Android15 mediante navegador HTTP privado. Viewport736×280; mapa74→178 CSS px. P5B-02 se cierra solo en escenarios probados; otros dispositivos, TalkBack y PWA instalada pendientes. P5B-03 abierta; diario P5-C.1 pausado y R21/intermitencia históricos sin resolver. Sin publicación.

### P5-C.3 — estudio aislado de controles (2026-11-03)

Se añadieron comparaciones locales para Impresiones, Catarina y Miradas, reutilizando módulos sin alterar producción ni persistencia. La propuesta oculta acciones deshabilitadas de hojas, agrupa la edición de Catarina y prueba una barra para Miradas; necesita revisión humana y conserva scroll en horizontal. En Chromium con movimiento reducido se comprobaron 30 combinaciones de tamaño/actividad/variante; quedan pruebas físicas y de accesibilidad completas. `npm test` 381/381 y build correcto; no se publicó. Detalles y límites: `docs/P5-C3_ESTUDIO_CONTROLES_MOVILES.md`.

P5-C.4: el usuario informa que aprobó físicamente las tres propuestas del prototipo en Infinix GT 20 Pro Android 15, sin observaciones. La integración requiere nueva revisión; P5B-03 continúa abierto.

## P5-C.5 — integración local de controles (2026-11-03)

Tras la aceptación física comunicada de P5-C.4, se integran localmente las acciones contextuales de hojas, agrupación de edición de Catarina y barra de Miradas. Modelo, persistencia, río y diario no cambiaron. Unitarias 381/381; focal inicial 3/3 y build 36584f015fbe4758; suite completa 425/425 y evaluación física general comunicada. Sin publicación; detalles en docs/P5-C5_INTEGRACION_CONTROLES_MOVILES.md.

P5-C.5 revisión física: para el build 36584f015fbe4758 se solicitó revisar las tres actividades en ambas orientaciones; el usuario contestó «FUNCIONAN BIEN», valoración general sin desglose por acción. P5B-03 cerrada para lo informado; TalkBack, PWA instalada y otros dispositivos pendientes. Suite completa 425/425; sin publicación.

## P5-D — preparación de TalkBack y PWA (4 de noviembre de 2026)

P5-C.5 cerrado en commit local 83995db; P5B-03 cerrado solo para revisión funcional general informada en Infinix. Rama codex/p5-d-qa-talkback-pwa prepara guía y opciones de origen seguro, sin cambios de producción ni publicación. TalkBack físico y PWA instalada pendientes; USB/HTTPS privado requieren autorización previa. P5B-01, P5-C.1, R21 e intermitencia histórica siguen abiertos. [Plan](docs/P5-D_PLAN_TALKBACK_PWA.md).

## P5-D.1 — preparación de servidor USB (4 de noviembre de 2026)

Servidor temporal de `_site/` limitado a 127.0.0.1:4572, PID 31688 al inicio; hash de fuentes y build 36584f015fbe4758. Edge escritorio en contexto aislado: origen seguro, manifest/SW HTTP200, ready y control tras recarga, sin errores registrados. Chrome escritorio/ADB no localizados en rutas consultadas; USB y comprobaciones Android pendientes. PWA no instalada, sin cambios de producción o publicación. [Informe](docs/P5-D1_PREPARACION_USB.md).

P5-D cierre: por decisión del usuario se omiten USB, DevTools/reenvío y TalkBack; no se logró sesión USB funcional. PWA instalada y offline no validados. Se conserva la revisión física limitada P5-C.5 y permanecen abiertos P5B-01, P5-C.1, R21 e intermitencia histórica. Sin publicación.

## P6-A — revisión general (4 de noviembre de 2026)

Rama codex/p6-a-revision-jardin desde cierre P5-D e5ab6aa; auditoría y planificación sin cambios de producción. Prioridad funcional pendiente P5B-01 (diario P5-C.1 pausado), R21 e intermitencia histórica; como siguiente estudio se propone descubribilidad sin rediseñar actividades aprobadas. USB/DevTools y TalkBack omitidos por decisión del usuario; PWA instalada/offline no validados. Sin publicación. [Informe](docs/P6-A_REVISION_GENERAL.md).

## P6-B — estudio de descubrimiento (4 de noviembre de 2026)

Rama codex/p6-b-descubrimiento-jardin desde P6-A 746156a; auditoría sin cambios de producción. En estantería se observó scroll inicial para las tres actividades, especialmente horizontal; no demuestra dificultad humana. Recorridos ficticios en tres tamaños y atajo/río con touch simulado; revisión humana sin pistas pendiente. No se creó prototipo por falta de problema confirmado. Build 36584f015fbe4758; sin publicación. [Informe](docs/P6-B_DESCUBRIMIENTO_JARDIN.md).

P6-B: ante la solicitud de buscar juegos, siembra y río sin rutas indicadas, el usuario respondió «de momento todo bien». Valoración general favorable sin desglose; no se confirmó dificultad ni se propone rediseño.

## P6-C — auditoría de mensajes (4 de noviembre de 2026)

Rama codex/p6-c-mensajes-estados, desde P6-B 3bf15fa. Sin cambios de producción: en simulación horizontal, el mensaje de jardinería tras plantar requiere scroll; instrucción 10–11 px y Catarina muestra «1 plantas». Son hallazgos medidos, no aceptación física ni cambios implementados. Cuatro tamaños y scripts ficticios; P5B-01/P5-C.1, R21, intermitencia, TalkBack y PWA/offline siguen pendientes. Sin publicación. [Informe](docs/P6-C_MENSAJES_ESTADOS.md).
