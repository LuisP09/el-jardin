# Componentes y estados existentes

Rutas desde la raíz del repositorio; ampliar solo el componente pertinente.

| Necesidad | Reutilización real |
| --- | --- |
| Iconos naturales/recuerdo | garden-art.js: gardenIcon, souvenirArt |
| Flores especiales/visitantes | phase-two-art.js: specialArt, animalArt |
| Escena del río y viajeros | river-scene.js: riverSceneSVG, floatingArt |
| Personaje | illustration.js: createActor; motion.js para pose |
| Paisaje/mapa | world-art.js: drawWorld; world-map.js y world-map.css |
| Ventanas y mochila | game-menus.js/CSS, phase-two.js y arrival.css |
| Postales y rincón | calm-postcards.js, retreat-art.js |

Helpers node/button/card son locales a sus módulos, no una librería global. phase-button, phase-actions, phase-card y paged-gallery ofrecen composición existente. game-menus.js organiza pestañas y paginateCards; preservar roles, aria-selected, disabled y navegación de teclado.

Estados: normal, hover, active, focus-visible, disabled, aria-pressed/selected, mensajes largos y carga protegida. game-menus.css usa outline de 3 px #9a7139 con offset 3 px para foco. atmosphere.css diferencia map-station.nearest y guiding. No usar solo color como pista de interacción.

Contratos P2-C: cabecera phase-two con columna de cierre 60 px y botón 44 px; alto de cabecera min(35dvh,180px) con scroll. journal-toolbar mantiene celdas fijas para Nueva/Guardar y auxiliares, sin transform al presionar. game-rest/game-help tienen mínimo 44 px. setWelcome aplica inert al fondo de la escena, y world-map.css aparta HUD mientras la bienvenida está visible. Conservar estos contratos al decorar.

No confundir área dibujada SVG con objetivo táctil. Los adornos aria-hidden no deben robar eventos; los grupos interactivos necesitan alternativa accesible existente. No insertar etiquetas arbitrarias en innerHTML sin escape. Nuevos assets públicos requieren revisión de build/worker; referencias de esta skill no son assets del juego.
