# Sistema visual existente

## P4-B.7 — catarina y tablero de composición, QA

La evaluación humana de B.6 fue positiva salvo la salida; pidió catarina y más plantas/caminos. Se sustituye el arte del actor solo en el piloto: rojo nuevo#bb5145, trazo/puntos#28352e y luz#df8571,6 puntos/6 patas/2 antenas. SVG inline sin filtros/gradientes/partículas. Paleta papel/verde existente; bloomSVG maduras para girasol/margarita, brote para hojas y gardenIcon leaf para plantita, sin editar generadores compartidos.

Tablero600×420 independiente del mundo,9 posiciones fijas con botones HTML≥44px, camino discontinuo y un actor. Paleta antes del tablero en móvil; editor lateral en horizontal; ideas desplegables. Invitar/Pausar junto al tablero. El cierre existente muestra texto «← Volver a Ajustes», fuente14px/alto mínimo48px, con safe areas; estilo acotado a data-place=clearWings y restauración de cierres ordinarios. Una animación transform por tramo, orientación por tramo,420ms de descanso; reducido con pasos discretos y sin recorrido animado. Solo6 capturas nuevas, referencias anteriores intactas. La nueva aceptación humana y Android físico siguen pendientes. [Informe](P4-B7_CATARINA_CAMINOS.md).

## P4-B.1 — claro de alas funcional, aislado

[Prototipo de sesión](P4-B1_PROTOTIPO_CLARO_ALAS.md) en docs/prototypes/clear-wings, no integrado. Reutiliza bloomSVG B.2 etapa3, encounterArt butterfly y gardenIcon leaf sin editar fuentes; paleta papel/verde existente y fondo local discreto.100 elementos/4 SVG/0 filtros, una animación finita transform WAAPI (nueve muestras de curva,1800ms), cancelable/pausable; reducido sin vuelo.36 capturas de seis estados en seis tamaños, controles medidos≥48. Foco al deshabilitar Invitar corregido y comprobado6/6+30/30; primera completa28/30 preservada. No copiar CSS de demo global a producción; adaptar cabecera/salida y scope al integrar. Android/fluidez real pendientes.

## P3-D.2 — piloto CSS de mochila

[Integración local](P3-D2_LEGIBILIDAD_MOCHILA.md): solo game-menus.css bajo #backpack/html #backpack, sin cambios globales. Destinos14px/13px, pie12px/tinta del menú, notas13px, pestañas≥48px y una columna≤380px con columna de icono44px. Foco3px oscuro sobre papel y crema #f5e8c6 en el cierre sobre verde; marco con safe areas. Contraste del pie2.98→5.69:1 para par declarado. Más scroll es un coste documentado. No se integran diario/audio/ayuda/bienvenida/río ni sus propuestas D.1.48 capturas normales y estados extra, referencia QA congelada sin preferencia persistente; Android físico pendiente. Sin commit/publicación D.2.

## P3-D.1 — muestras locales de interfaces

[Auditoría/prototipo](P3-D1_PROTOTIPO_INTERFACES.md):66 muestras reales y84 comparativas en seis tamaños, CSS de revisión en docs/prototypes/interfaces. Usa paleta/componentes actuales sin duplicarlos ni modificar producción. Propuestas: texto informativo12–14px/tinta del menú, destinos de una columna≤380px, papel adaptable, ayudas audio y salidas sticky. No se cambia semántica ni lectores; Ayuda/Audio requieren revisión de nombre explícito. Diario horizontal mantiene reserva N04 y no está listo para integrar su bloque completo. Safe areas/teclado/texto200% simulados no son Android físico. Las iteraciones están conservadas; ninguna regla de muestra está promovida.

## P3-C.3 — B simplificada solo QA

Se conservan profundidad de agua, banda interior, material/línea de orilla y reflejos de B. Se retiran solo las luces adicionales de piedras y sombra adicional de tablones, apenas perceptibles a320px. Piedras/puente originales intactos; sin nueva animación/noche. Generador115→120 nodos incluyendo raíz (B anterior122); actividad154→159 (B anterior161). Mismos tres gradientes, cero filtros. Original predeterminado y selector temporal de C.2 conservados. Referencia B anterior solo en herramientas de desarrollo. [Galería, medición y límites](P3-C3_REFINAMIENTO_RIO.md).

## P3-C.2 — piloto diurno del río

B se activa únicamente con preview=1 y river-pilot=1 en loopback y el botón Río B · QA de la actividad. Original permanece predeterminado al entrar/reabrir; no se guarda selección. +7 nodos, tres gradientes existentes y cero filtros; mismos IDs, geometría y capas. Animación14s/4px sobre el grupo existente, pausa/reducido conservados. Agua y orillas legibles; tablones/piedras apenas visibles a320px, candidatos a simplificación. No tema noche nuevo. [Evidencia y costes](P3-C2_PILOTO_RIO.md): no recomendar aún predeterminado por incrementos medidos en Edge.

## Estudio local P3-C.1 (30-10-2026, no integrado)

[Prototipo del río](P3-C1_PROTOTIPO_RIO.md): deriva riverSceneSVG/floatingArt/riverArt para la actividad 800×400; no cambia la ribera del mundo ni el arte público. A añade un stop de profundidad (+1 nodo); B añade transición de orilla, reflejo tenue y microdetalles de puente/piedras (+7). Fixture comparable: 154→155/161 nodos, tres gradientes, cero filtros y mismos cuatro grupos animados. Movimiento reducido/pausa y sistema verificados; original sin paleta nocturna, noche solo propuesta.

30 capturas comparativas y 72 ventanas aisladas Shell/Edge; no se acredita FPS/Android ni coste del controlador real. IDs prefijados únicamente en la muestra para separar defs/url; futura integración debe conservar los originales. Canal, clip, geometría de puente/avatar/viajeros y orden de capas comprobados. Producción permanece en B.11. Propuestas y decisiones nuevas están separadas de los valores extraídos del código en el informe.

Catálogo del diseño y sus ajustes documentados, sin establecer una migración gráfica. Fuente: CSS, SVG y componentes DOM del repositorio.

## Identidad

Jardín ilustrado de verdes suaves, papel crema, dorados y acentos de flores. Girasoles, margaritas, estrellas y objetos naturales son parte de su identidad. La frase personal se conserva en español. Las ilustraciones son principalmente SVG construido por funciones; no existe un atlas de sprites ni pipeline de imágenes de un motor.

`style.css` define `--paper: #f6f4ed`, `--ink: #293f38`, `--muted: #7b8176` y `--serif: 'Playfair Display', Georgia, serif`. Texto general con DM Sans y respaldo sans-serif. Las fuentes de Google son opcionales; hay que comprobar composición con los respaldos offline. Muchos colores y tamaños están escritos directamente en los CSS: no existe aún un catálogo central completo de tokens.

## Responsabilidades de estilos

| Archivo | Ámbito principal |
| --- | --- |
| `style.css` | Base, actividades originales, tipografía, controles y preferencias de movimiento. |
| `game.css` | Escena del mundo, personaje, HUD, controles y adaptación móvil. |
| `gardening.css` | Parterres, herramientas e interacciones de flores. |
| `atmosphere.css` | Ambiente, ilustración y efectos. |
| `phase-two.css` | Actividades de segunda fase, río, diario y clima. |
| `calm-games.css` | Selector y cuatro minijuegos. |
| `game-menus.css` | Mochila, ventanas, pestañas, tarjetas y paginación con aspecto de juego. |
| `world-map.css` | Minimap y mapa general. |
| `arrival.css` | Inicio, rincón y ajustes finales de cabecera, altura visible y teclado. |

`index.html` carga estos estilos en un orden deliberado. Hay selectores compartidos y ajustes posteriores: revisar la cascada antes de añadir otra sobrescritura o cambiar el orden.

## Componentes reutilizables

- Mochila: cuatro compartimentos con pestañas, roles ARIA y flechas/Home/End para navegación.
- Ventana de actividades: marco, cabecera y salida fija, cuerpo desplazable y bandeja inferior de estado.
- `phase-button`, `phase-actions`, tarjetas `phase-card`, ilustraciones y galerías `paged-gallery`.
- `paginateCards`: página anterior/siguiente, contador y estado deshabilitado de los extremos. Visitantes y cuaderno comparten este comportamiento.
- Accesos de inicio, detalles desplegables de ayuda, controles del diario y estados de guardado.
- Iconos y arte: `illustration.js`, `garden-art.js`, `phase-two-art.js`, `calm-postcards.js`, `retreat-art.js`, `world-art.js` y `river-scene.js`.

Las funciones `button`, `node` y `card` dentro de controladores son helpers locales, no una librería de componentes independiente. Reutilizar clases y arte sin asumir que existe un framework.

## Capas e interacción

El orden SVG influye en profundidad y objetivos táctiles. En el río, `river-floaters` recorta flotantes al agua; barcos/patos preceden `river-bridge` e Isis (`river-avatar`) queda después. No arreglar profundidad solo con estilos sin revisar orden y clip.

En el mundo, paisaje, plantas, estaciones, encuentros, efectos, recuerdos y personaje se insertan por sus controladores. Conservar IDs, áreas interactivas y foco. Los grupos SVG con rol de botón requieren también interacción por teclado; las alternativas HTML ayudan en pantallas pequeñas.

## Revisión de un cambio visual

Conservar estados normal, foco visible, seleccionado, deshabilitado, ayuda y mensaje largo. Revisar lectura, contraste y tamaño táctil (objetivo del proyecto: al menos 44 px para botones HTML, comprobando excepciones SVG). El color no debe ser la única pista en los minijuegos.

Probar 320×640, 390×844, 844×390 y 1280×800; teclado Android real cuando afecte escritura. Respetar movimiento reducido y pausa, sin iniciar audio al entrar. Luci no debe cubrir mapa/controles. Ver [PRUEBAS.md](PRUEBAS.md).

La extracción de tokens, contraste medido y reducción de variantes son trabajo propuesto en [ROADMAP.md](ROADMAP.md), no cambios aplicados por P0.


## P2-C — ajustes localizados de interacción (28-10-2026)

La barra journal-toolbar usa dos columnas estables: Nueva/Guardar en primera fila, Reintentar/Deshacer en segunda. Ocultar auxiliares no redistribuye Guardar; el estado activo en esa barra mantiene la geometría sin transform. No cambia el debounce ni la confirmación de persistencia.

La bienvenida conserva ilustración/degradado. Mientras está visible, las herramientas/etiquetas/controles de la escena se apartan mediante :has y los hermanos de la bienvenida quedan inert. setWelcome centraliza esa transición visual y restaura interacción al entrar; la navegación exterior sigue disponible. Es una introducción de sección, no un modal nuevo.

Solo los botones HTML del pie game-rest/game-help suben a 44 px. Cierre phase-two conserva columna 60 px/objetivo 44 px, con tinta/borde más definidos y cruz Arial independiente de fuentes remotas. Los títulos admiten envoltura de palabras extensas; cabecera limitada a min(35dvh,180px) con scroll para conservar cuerpo útil en reflujo extremo. Sin rediseño global o cambios de ilustración.

[Comparaciones](qa/p2c/README.md) y [causas/pruebas/límites](P2-C_CORRECCIONES_UI.md). Cinco tamaños comprobados, respaldo y fuentes principales; reflujo reducido no se declara zoom Android real. Las 90 referencias originales permanecen intactas.


## P3-A — preparación artística (28-10-2026)

P2-D documental guardada en 1e6ead1. Rama codex/p3-a-arte-svg; nueva skill jardin-arte-svg con cuatro referencias extraídas de SVG/CSS y backlog visual priorizado. [Informe y límites de descubrimiento](P3-A_SISTEMA_ARTISTICO.md). Solo documentación/skill, sin cambios de producción o referencias. No se implementan propuestas visuales; Android físico sigue pendiente. Local sin commit, push ni publicación.

Validación P3-A: npm test y npm run test, 305/305 cada ejecución; build 51aff814bef4f650 y diff correctos. Estructura/metadatos/enlaces de skill comprobados; validador oficial bloqueado por PyYAML ausente, sin instalar. Descubrimiento dinámico pendiente de recarga del catálogo; producción y referencias intactas.


## P3-B.1 — prototipo de flores (28-10-2026)

P3-A guardada en c1e193e. Rama codex/p3-b1-prototipo-flores; skill jardin-arte-svg descubierta en el catálogo y utilizada. Muestra local original/propuesta de bloomSVG, etapas y escalas 120/48 px; no integrada al juego. [Informe y evidencia](P3-B1_PROTOTIPO_FLORES.md). Propuesta aumenta nodos 28→64/19→48; puntas más agudas y pérdida de masa de margarita pequeña requieren iteración artística, no aprobación automática. Producción/referencias intactas, Android físico pendiente. Sin commit, push ni publicación.

Validación P3-B.1: 305/305 unitarias dos veces; 110/110 E2E, build 51aff814bef4f650, sintaxis/diff/integridad y dimensiones de evidencia correctos. Sin integración, commit o publicación.


## P3-B.2 — flores refinadas y piloto QA (28-10-2026)

Tres versiones conservadas en muestra local. Refinada redondea pétalos, elimina microdetalle y usa 29/19 nodos frente a 64/48 B.1. Etapas tempranas exactas. Piloto por inyección exclusiva Playwright, activación explícita y reversible, originales predeterminados; producción, contratos y precaché intactos. [Métricas/evidencias/límites](P3-B2_REFINAMIENTO_FLORES.md). Coste DOM/layout de ocho flores medido en escritorio, no FPS ni rendimiento Android. Local sin commit, push o publicación; aprobación artística definitiva pendiente.

Validación P3-B.2: 306 unitarias, repetición E2E completa 120/120 y cinco históricas aprobadas; build 51aff814bef4f650 y diff correctos. Primer intento E2E: 109/110, N04 vertical a 320 observado y pendiente de investigar, no ocultado por repetición. Piloto verifica ambas flores en cinco tamaños, reversión, etapas, hitboxes maduras y guardado; no cambia producción.


## P3-B.3 — integración local de flores (28-10-2026)

B.2 guardada en 3905ae4. Rama codex/p3-b3-integracion-flores. bloomSVG público utiliza pétalos B.2 y arco del girasol; etapas tempranas, controladores, clases/animaciones, IDs, coordenadas y guardado conservados. Muestra histórica congelada para mantener original/B.1/B.2; reversión localizada disponible en Git. [Evidencia, métricas y N04](P3-B3_INTEGRACION_FLORES.md). Local sin commit, push ni publicación; Android físico pendiente.

Validación P3-B.3: 307 unitarias aprobadas; E2E final 129/130, único fallo N04 a 320; 5/5 históricas. N04 exacto falla 8/8 repeticiones controladas con salto y122.40625→190.40625; captura/traces conservados y corrección localizada propuesta, no aplicada. Diez casos nuevos verifican SVG refinado real sin piloto; ocho instancias de benchmark 188→192 nodos, DOM/layout de escritorio sin garantía FPS/Android. Build 8c76fcbe7df6f374 y diff/sintaxis correctos. No publicar ni declarar QA totalmente aprobada; local sin commit.


## P3-B.5 — prototipo de vegetación (28-10-2026)

B.3 guardada en `5567fa7` (N04 histórico) y B.4 en `761b430` (corrección validada). Rama `codex/p3-b5-vegetacion`. Muestra local comparativa de árboles, arbusto derivado, planta e hierba/piedra y composición del mundo real. Producción, flores integradas, persistencia y referencias históricas intactas. [Informe, capturas y métricas](P3-B5_VEGETACION.md). Skill jardin-arte-svg consultada; sin nuevas dependencias. Escena 4738→4993 nodos, mismos 255 árboles/78 flores: coste adicional, no optimización de FPS. Integración futura pendiente de aprobación y piloto Android.

Validación: 307/307 unitarias dos veces, 145/145 E2E incluidos N04, build `b8b2e8c8e2f0d40e`, sintaxis y diff correctos; evidencia en tres tamaños. Android físico pendiente. B.5 sin commit, push ni publicación.


## P3-B.6 — piloto local de vegetación (28-10-2026)

B.5 guardada en `0c749c0`; rama `codex/p3-b6-vegetacion-piloto`. Una sola variante de copa refinada en doce árboles existentes, original predeterminado, activación QA explícita desde Ajustes y reversión exacta. Arbustos, macetas, hierba y piedras no se integran. Piloto por inyección Playwright/servidor ficticio aislado, sin archivos de producción, preferencias guardadas ni precaché. [Informe, evidencia y reproducción](P3-B6_VEGETACION_PILOTO.md).

Validación B.6: 307/307 unitarias dos veces; 160/160 E2E (145 anteriores +15 del piloto), sin omitidas/fallidas/inestables; N04 vigente aprobado. Medición aislada con un worker: 3/3. Build final b8b2e8c8e2f0d40e, sintaxis JS/Python y diff correctos. Doce capturas en 320/390/768; 4714→4726 nodos (+12), sin nuevos filtros/gradientes. Sin evidencia de mejora de FPS o memoria. Producción y referencias históricas intactas. Revisión ficticia local en 127.0.0.1:4226/qa/world; activar en Mochila → Ajustes. Android físico pendiente. Sin commit de B.6, push ni publicación.


## P3-B.7 — doce copas integradas (29-10-2026)

B.6 guardada exclusivamente en `bda75b7`; rama `codex/p3-b7-integracion-copas`. `game.js` conserva `tree` original y añade un adaptador visual con lista fija de las mismas doce coordenadas aprobadas. Copas refinadas predeterminadas, 243 árboles restantes exactos, sin preferencias QA ni cambios de mecánicas/guardado. Revisión local sin selector; módulo B.6 conservado como referencia usada por pruebas. [Informe, capturas y límites](P3-B7_INTEGRACION_COPAS.md).

Validación B.7: 310/310 unitarias dos veces (307 anteriores +3 nuevas); 160/160 E2E completas, cero omitidas/fallidas/inestables; 3/3 medidas aisladas, N04 aprobado. Build final 9e147d633208087e, sintaxis JS/Python y diff correctos. Doce capturas antes/después en 320/390/768. Escena 4714→4726 nodos, 255 árboles/78 flores, sin nuevos filtros/gradientes. Medición de recreación completa separada del toggle B.6; no equivale a FPS ni rendimiento Android. Resto de producción y referencias históricas intactos. Android físico pendiente. B.7 sin commit, push ni publicación.


## P3-B.8 — revisión de exploración (29-10-2026)

B.7 guardada en `4050f89`; rama `codex/p3-b8-revision-exploracion`. Diagnóstico sin cambios de producción/arte/persistencia. Día/noche, tres zonas, reposo/marcha y movimiento reducido: 144 ventanas, tres repeticiones por condición; 245/245 checks y cero errores JS. 67 capturas finales nuevas. [Método, datos, hallazgos y guía Android](P3-B8_REVISION_EXPLORACION.md).

Observaciones: cadencia rAF irregular en Chromium Windows headless (P95 de marcha cerca de 100 ms a 768), sin atribución a las copas; etiquetas SVG de ~4.9/7.7/11.3 CSS px en 320/390/768; mutaciones de atributos en reposo con coste no atribuido. Controles visibles medidos ≥44 px y alcanzables. En horizontal ≤500 px de alto se oculta el acceso al mapa gráfico (CSS existente), limitación confirmada. Son hallazgos/hipótesis para perfilar, no correcciones ni FPS Android. Priorizar perfil físico y legibilidad antes de ampliar ambientación. Android físico: cero escenarios ejecutados; P2-D permanece pendiente.

Validación: 310/310 unitarias dos veces, 160/160 E2E sin fallidas/omitidas/inestables, N04 aprobado; build final 9e147d633208087e, sintaxis y diff correctos. Código, pruebas y catálogo histórico intactos. B.8 sin commit, push ni publicación.


## P3-B.9 — usabilidad móvil (29-10-2026)

B.8 guardada en `9710904`; rama `codex/p3-b9-usabilidad-movil`. Acceso compacto «Mapa» a baja altura, sin retirar protecciones de bienvenida; foco restaurado al cerrar. Nombres de estaciones SVG con mínimo de 12 CSS px, elipsis y prioridad de foco/colisión; destinos, cámara y guardado intactos. [Causas, evidencia y límites](P3-B9_USABILIDAD_MOVIL.md).

Validación final: 310/310 unitarias dos veces, 170/170 E2E (160 anteriores intactas +10 nuevas), cero omitidas/fallidas/inestables; N04 aprobado. Ensayo reforzado 10/10; 37 capturas finales y medidas de ocho tamaños. Mapa compacto 64×44 px, nombres visibles ≥12 CSS px con exclusión de HUD y recolocación de foco. ViewBox idéntico antes/después. Build final 7832dc94403a62e4, sintaxis y diff correctos; catálogo histórico conservado. Android físico pendiente. Rendimiento B8-01 reservado a otra fase. B.9 sin commit, push ni publicación.


## P4-B.2 — Un claro de alas, exclusivamente QA

El componente de B.1 comparte ahora modelo/vista con el piloto dentro del diálogo real. `clear-wings.css` limita reglas a `.cw` y al estado `data-place=clearWings`: reutiliza paleta e ilustraciones, elimina la cabecera interna al incrustar y conserva el cierre del contenedor. Sin alterar flores de jardinería, río, mundo o CSS consolidado. [Evidencia responsive y límites](P4-B2_PILOTO_CLARO_ALAS.md). La lectura de la mariposa pequeña y el uso físico Android quedan para revisión, sin promover el piloto.


## P4-B.4 — correcciones locales del claro QA

El SVG existente de mariposa aumenta1.4× mediante su ventana local (56×52.5→78.4×73.5), conservando proporción, viewBox, colores, generador, grupo animado y duración. No se añaden nodos, filtros ni partículas. El contenedor `phase-two-dialog[data-place=clearWings]` descuenta safe-area-inset en sus límites/posición, sin padding global ni cambios en otras actividades. Cierre44px con nombre/title/texto «Volver a Ajustes» durante el piloto; se restauran los atributos ordinarios al abrir otro panel. [Medidas, comparaciones y límites](P4-B4_CORRECCIONES_CLARO_ALAS.md). Sigue siendo QA: Android físico y aceptación humana pendientes, sin promoción/publicación.

## P4-B.9 — siete plantas y curva de catarina QA

Lavanda estilizada (dos paths, violeta local nuevo #a397b5), trébol de curvas verdes y flor silvestre por gardenIcon('rose') amplían la paleta sin modificar arte compartido. Controles de tipo3 columnas con nombres/aria-pressed y estado seleccionado; herramientas nuevas acotadas a .cw. Guía de ruta y WAAPI comparten curvas cuadráticas muestreadas, con orientación/arranque/llegada suaves y420ms de descanso. Sin filtros/partículas/gradientes. No certifica naturalidad humana ni rendimiento físico. [Comparación](P4-B9_EXPANSION_CATARINA.md).

## P4-C.1 — marcos estáticos de observación

Cuatro miradas derivadas de bloomSVG maduro (pétalos/centro girasol, centro margarita) y gardenIcon leaf (nervaduras). ViewBox fijo general/cerca, sin redibujar detalles o alterar proporciones; miniatura del conjunto adyacente con marco. Paleta/papel/verdes existentes, botones/foco HTML, cero animaciones/filtros. Prototipo fuera del build; interés artístico humano y Android físico pendientes. [Geometría y capturas](P4-C1_PROTOTIPO_MIRADAS.md).

## P4-C.2 — montaje QA de Miradas

Se mantienen el catálogo, descripciones, SVG y viewBox aprobados en C.1 (siete respuestas humanas favorables). El renderer compartido incrustado reutiliza cabecera/cierre del diálogo y no duplica ese encabezado. `.look` conserva contexto lateral y controles fijos; estilos específicos `data-place=miradas` reservan cierre y safe areas. Sin animaciones/filtros/arte nuevo ni cambios de generadores. No se promueve a Minijuegos. [Evidencias y validación integrada](P4-C2_PILOTO_MIRADAS.md).

## P4-C.4 — claridad de selección de Miradas

Sin cambios en SVG, colores, proporciones o encuadres aprobados. Elegir detalle activa una vista de elección explícita con las cuatro opciones y mensaje local; el botón declara modo mediante aria-pressed. Mientras se elige, observación oculta y ampliación deshabilitada; la selección vuelve al arte existente. Nueva tarjeta normal con gardenIcon daisy y estilos de estantería existentes; sin rediseño de otras tarjetas. [Antes/después y límites](P4-C4_CORRECCION_INTEGRACION_MIRADAS.md).

## P4-D.1 — impresión botánica aislada

Muestra docs/prototypes/leaf-prints: hoja gardenIcon leaf, variante estrecha por transform y brote bloomSVG etapa2 sin sombra; fuentes del mundo intactas. Cinco lugares desalineados en papel SVG, posiciones/ángulos fijos y una definición por tipo con use. Impresión estática con tinta#6e9270/nervaduras claras, sin filtros ni animación. Papel completo al abrir en320px y footer accesible; lavados de papel/estados locales sujetos a revisión humana. No CSS ni arte nuevo en producción. [Arquitectura, capturas y validación](P4-D1_PROTOTIPO_IMPRESIONES.md).

## P4-D.3 — composición móvil aislada

Se conserva art.mjs/tinta y escalaSVG1.45 aprobados. Papel más ancho a320 (162→260px), nueve lugares orgánicos; doce solo como candidata comparativa. Rectángulos táctiles48px en retrato/44px en horizontal, con mayor holgura en nueve. Herramientas junto al papel: contexto Quitar/Cancelar, paleta única que indica colocar/cambiar y acciones de impresión. Lateral en horizontal; señal ✓/texto/aria, sin depender del color. Sin animaciones, nuevas hojas o cambios públicos. [Comparación y medidas](P4-D3_COMPOSICION_MOVIL.md).


## P4-D.5 — piloto QA de impresiones

Arte/tinta/escala1.45 de D.3 aprobados en D.4 sin cambios. CSS acotado al taller, cabecera del diálogo con Volver a Ajustes y safe areas, herramientas inferiores/laterales y targets44/48. Fondo/texto explícitos evitan heredar tonos de p/legend del host. No afecta estilos de catarina, Miradas o río. [Alcance y evidencia](P4-D5_PILOTO_IMPRESIONES.md).


## P4-D.7 — navegación normal de Impresiones

Nueva tarjeta reutiliza calm-game-card, gardenIcon leaf y tipografía/espaciado de la estantería; título/descripción y nombre accesible explícitos. No nuevo CSS ni cambio de papel, tamaños táctiles, hojas o tinta. En horizontal corto, si la tarjeta supera el área efectiva (incluido scroll-padding existente), el retorno hace visible su nombre sin rediseñar el resto de tarjetas. [Informe](P4-D7_INTEGRACION_IMPRESIONES.md).
