# Arquitectura

## P4-B.7 — composición del caminito, solo QA

El piloto conserva sus rutas/exports/IDs públicos clear-wings, clearWings y qa-clear-wings. `clear-wings-core.js` añade `createPathModel` sobre la máquina existente `createClearModel`: composición pura de9 posiciones/4 tipos, orden, patrones, cursor y tickets. Las opciones originales de dos flores siguen por defecto para compatibilidad; no se duplica el ciclo de pausa/visibilidad/cierre.

`clear-wings.js` separa arte SVG, dibujo de plantas por revisión, render de controles, una animación WAAPI por tramo y dispose. Botones/grupos estables; solo se reemplaza el arte del lugar modificado. Tramos de distancia/160 unidades/s más420ms de descanso, sin rAF/timers nuevos; edición captura transform y cancela el ticket anterior. En reducido los pasos son voluntarios. `phase-two.js` solo cambia textos del piloto; conserva retorno/foco y guardas de guardado. Ningún nuevo recurso público, formato, key o dependencia. [Diseño, mediciones y alcance](P4-B7_CATARINA_CAMINOS.md).

Base histórica: P0 sobre la versión funcional `8504a86`, con aclaraciones posteriores de persistencia y herramientas. P4-A documentó propuestas; P4-B.2 conecta un piloto optativo de sesión mediante los controladores existentes. El estado vigente y de publicación se mantiene en [MEMORIA.md](../MEMORIA.md).

## Plataforma y arranque

Sitio estático sin framework ni motor externo en producción. package.json declara @playwright/test 1.64.1 como dependencia de desarrollo para QA; no se carga como biblioteca del juego. `package.json` establece módulos ES y Node >=22 para herramientas. El navegador ejecuta HTML/CSS/JS; Node no es un servidor de juego. No hay backend, cuenta, sincronización ni IA dentro del juego.

`index.html` contiene el mundo SVG, controles y diálogos. Primero carga `restore-storage.js` como script clásico síncrono: es la barrera de recuperación de copias de B.2. Después carga `app.js` y `pwa.js` como scripts clásicos con `defer`; `game.js` y `audio.js` son entradas de módulos ES. Los módulos consultan elementos por ID y conectan manejadores DOM: los IDs son contratos de integración.

La barrera usa un único namespace `globalThis.gardenStorage` con `restore`, `blocked`, `message`, `notice` y, desde B.3, `readSnapshot` solo para lectura de exportación. Se eligió para coordinar scripts clásicos y módulos sin migrarlos: app puede leer antes de que termine game. Si falta el coordinador o hay recuperación pendiente, los escritores fallan de forma cerrada. El detalle está en [PERSISTENCIA.md](PERSISTENCIA.md); no se convirtió en un almacén global de mecánicas.

## Responsabilidades

| Grupo | Archivos y función |
| --- | --- |
| Coordinación | `game.js`: carga de partida, movimiento, contexto, cámara, Luci, encuentros y conexión de controladores. `app.js`: actividades originales, dibujo, postales, buzón y películas. |
| Mundo | `game-core.js`, `world-layout.js`, `motion.js`: límites, puntos transitables, rutas, cámara y pasos de movimiento. `world-map.js`: minimapa y mapa general. |
| Presentación | `world-art.js`, `illustration.js`, `garden-art.js`, `phase-two-art.js`, `calm-postcards.js`, `river-scene.js`, `retreat-art.js`: arte generado con SVG. `garden-life.js`: reacciones y postura del personaje. |
| Actividades | `gardening.js`, `phase-two.js`, `calm-games.js`, `journal.js`: interfaz y ciclo de vida de actividades. `game-menus.js`: pestañas, decoración de accesos y paginación. |
| Reglas y estado | `gardening-core.js`, `phase-two-core.js`, `calm-games-core.js`, `journal-core.js`, `arrival-core.js`, `continuity-core.js`, `daily-core.js`: reglas, normalizadores y selección de contenido. |
| Plataforma | `extras.js`: decoración y copias. `mobile-layout.js`: altura visible/teclado. `audio.js` + `soundscape.js`: controles y generación de audio. `pwa.js` + `sw.js`: instalación, actualización y caché. |

Los controladores reciben callbacks como `save`, `getData`, `stop` o `onMessage`; no existe un contenedor de servicios ni un almacén reactivo. `game.js` mantiene el estado principal mutable. Las claves auxiliares y límites se documentan en [PERSISTENCIA.md](PERSISTENCIA.md).

## Ciclo de vida

1. Leer partida y normalizar campos; migrar estructuras conocidas y renovar el día cuando corresponda.
2. Construir paisaje, estaciones, encuentros y controles; crear controladores de actividades.
3. `requestAnimationFrame` calcula movimiento en subpasos, actualiza personaje/cámara/contexto y guarda periódicamente durante el paseo.
4. Los diálogos detienen el desplazamiento; `phase-two.js` descarta actividad temporal, vacía el contenedor e inicializa la seleccionada. Cerrar o cambiar actividad libera animaciones y borradores mediante sus métodos de ciclo de vida.
5. La página oculta cancela el bucle principal; volver restablece el tiempo para evitar recuperar una pausa larga.

### Eventos compartidos

- `garden-before-update`, emitido en `window` por PWA: detener/guardar el paseo y vaciar el guardado pendiente del diario antes de recargar.
- `garden-weather`, emitido en `document` por actividades/clima: adaptar el ambiente de audio ya activo; no inicia sonido por sí mismo.
- `visibilitychange`, `pagehide`, foco y eventos de entrada: pausa, persistencia y altura visible según el módulo. Verificar el conjunto antes de añadir otro manejador.

## Build y dependencias externas

`scripts/build.mjs` valida manifiesto, PNG y referencias HTML, copia una lista explícita a `_site/` e inserta un hash de contenido en el worker generado. No empaqueta ni transpila módulos. El service worker tiene su propia lista de precaché; mantener ambas coherentes. Google Fonts es opcional con fuentes de respaldo; no se precachea como recurso del juego.

## Límites y cambios futuros

`game.js` y `phase-two.js` concentran integración; eso no autoriza reescribirlos. Documentar primero callbacks, IDs y eventos; extraer responsabilidades solo en tareas aprobadas y con regresiones. El roadmap distingue estas propuestas del código existente: [ROADMAP.md](ROADMAP.md).

## Propuesta P4-A (referencia histórica)

[Inventario y diseño de nuevas experiencias](P4-A_NUEVAS_EXPERIENCIAS.md): primera candidata «Un claro de alas», controlador de sesión acotado al ciclo de vida de actividades, reutilizando generadores SVG y callbacks existentes. Es una propuesta, no un módulo registrado ni un nuevo servicio global. Sin persistencia nueva, cambio de rutas/cámara o audio propio en el primer alcance sugerido. El guion de docs/prototypes/experiences solo importa generadores puros para viñetas; queda fuera del build/worker. El primer piloto autorizado se describe en P4-B.2 a continuación; el resto de la propuesta permanece pendiente.


## Piloto optativo P4-B.2 — Un claro de alas

`clear-wings-core.js` es la única máquina de sesión; `clear-wings.js` monta la vista y controla una WAAPI finita; `clear-wings.css` limita estilos al componente. El demo B.1 los reexporta en lugar de duplicarlos. `phase-two.js` es propietario de apertura/cierre en el diálogo existente y descarta el montaje al salir. Acceso en Ajustes solo en loopback con `preview=1&clear-wings-pilot=1`; no añade destinos ni estado serializable.

`garden-motion` (document) comunica `{paused,reduced}` desde `game.js/setMotion` al montaje activo. Las pausas manual, anfitrión y visibilidad se mantienen independientes. `dispose` cancela vuelo, AbortController y MQL. El cierre restaura mochila/acceso QA; la excepción de blur y los guardados ordinarios omitidos están acotados al piloto. No es un nuevo almacén global ni un cambio de contratos de persistencia. Recursos canónicos incluidos en build/worker; documentación/demo excluidos. [Detalles, pruebas y límites](P4-B2_PILOTO_CLARO_ALAS.md).

## P4-B.9 — planificación local de catarina

createPathModel conserva createClearModel como único propietario del ciclo de vida. Añade una instantánea anterior de composición (una profundidad de Deshacer), siete IDs locales de plantas y dos patrones. walkPath/walkFrames son funciones puras de geometría/keyframes; el renderer sigue con una única WAAPI por tramo y captura pose/ángulo al replantear. No nuevos bucles, módulos públicos, formatos o guardados. [Contrato y límites](P4-B9_EXPANSION_CATARINA.md).

## P4-B.12 — catarina como actividad normal local

calm-games.home añade una tarjeta con callback opcional onOpenCatarina; phase-two controla origen games/QA y captura scroll local. Normal monta el mismo componente y vuelve a la estantería en el diálogo existente, con foco por data-game=catarina; QA mantiene Ajustes. Un cancel handler específico evita cerrar el diálogo al salir normalmente. El respaldo close nativo dispone y restaura estantería. Origen/scroll efímeros, sin router nuevo o cambios al componente. [Contrato y evidencia](P4-B12_INTEGRACION_CATARINA.md).

## P4-C.1 — observación aislada

Miradas vive exclusivamente en docs/prototypes/miradas. Modelo/catálogo/encuadre puros separados de adaptador SVG, renderer/controles y launcher de diálogo. API mountObservation(root,{onExit})/dispose reutilizable; tres SVG existentes, una definición por instancia con dos use. No carga ni modifica controlador del juego, persistencia o catarina; no se integra en producción. [Informe](P4-C1_PROTOTIPO_MIRADAS.md).

## P4-C.2 — observación compartida, acceso QA de sesión

Miradas usa `miradas-core.js` (catálogo/modelo puro), `miradas-art.js` (adaptador de SVG existentes), `miradas.js` (render/controles/dispose) y `miradas.css` (estilo acotado). Los módulos de C.1 reexportan esta implementación: no hay dos renderers. `phase-two.js` monta el componente incrustado en el diálogo existente y devuelve el foco a Ajustes. Gate local `preview=1&miradas-pilot=1`; sin entrada normal. Dos predicados de actividad temporal en `game.js` evitan guardados incidentales; escritores y formatos intactos. [Contrato y validación](P4-C2_PILOTO_MIRADAS.md).

## P4-C.4 — selector explícito y Miradas normal local

`miradas.js` conserva modelo/render SVG y añade un modo choosing efímero: selector visible con instrucción, observación oculta mientras se elige, retorno sin cambios o selección seguida de acceso a ampliación. `calm-games.js` recibe callback opcional onOpenMiradas y añade una sola tarjeta con icono existente. `phase-two.js` mantiene origen games/QA en memoria y reutiliza retorno a estantería: foco por data-game y scroll de sesión. QA conserva Ajustes. Mismo diálogo, componente, listeners y dispose; sin router nuevo, duplicación ni formatos de datos. [Diagnóstico, decisión y pruebas](P4-C4_CORRECCION_INTEGRACION_MIRADAS.md).


## P4-D.5 — piloto QA de impresiones

Los módulos canónicos `leaf-prints-core.js`, `leaf-prints-art.js`, `leaf-prints.js` y `leaf-prints.css` comparten modelo, SVG y renderer con reexports del prototipo. phase-two monta/dispose en diálogo existente; gate loopback/preview/leaf-prints-pilot, scroll de inventory-content y retorno a Ajustes. Sin segunda lógica ni preferencias persistentes. [Alcance y evidencia](P4-D5_PILOTO_IMPRESIONES.md).

Retorno QA de Impresiones: conserva scroll cuando sigue siendo viable; tras cambios de orientación/safe areas ajusta únicamente lo necesario con nearest/instant para dejar el acceso enfocado totalmente visible. Estado efímero, sin animación ni preferencia guardada.


## P4-D.7 — navegación normal de Impresiones

calm-games recibe callback opcional onOpenLeafPrints y añade una tarjeta existente. phase-two mantiene printsOrigin (games/qa) y scroll propio de estantería; ambos montan el mismo componente. Retorno normal deja abierta la estantería en phase-two-dialog, QA reabre Ajustes/backpack. Helper exclusivo restaura scroll y enfoca tarjeta o nombre según el área efectiva de scroll-padding. Sin router, nuevas dependencias o recursos públicos. [Informe](P4-D7_INTEGRACION_IMPRESIONES.md).

P5-C.5: el controlador de Catarina agrupa controles existentes en `details` nativo y mantiene el mismo modelo y ciclo de vida; hojas usa presentación contextual y Miradas conserva barra en su fila. Sin controlador adicional. Véase P5-C5_INTEGRACION_CONTROLES_MOVILES.md.
