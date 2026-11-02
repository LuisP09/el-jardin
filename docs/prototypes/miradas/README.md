# Miradas de cerca — prototipo aislado P4-C.1

```powershell
python -u -X utf8 docs/prototypes/miradas/serve.py --port 4432
```

Abrir http://127.0.0.1:4432/ y Entrar a mirar. Elige uno de cuatro detalles reales. Acercar detalle alterna con Volver al conjunto; cambiar elemento conserva el tipo de vista. Elegir detalle vuelve a la selección, Reiniciar recupera el girasol general y Salir/Escape retornan a la entrada con foco. Reapertura comienza limpia. Todo es estático: no hay pausa que activar, sonido, recompensas, cronómetros o almacenamiento.

## Código y procedencia

- model.mjs: catálogo inmutable, selección/estado y cálculo puro de viewBox.
- art.mjs: usa bloomSVG etapa3 (gardening.js) y gardenIcon('leaf') (garden-art.js), sin modificar generadores.
- observation.mjs: mountObservation(root,{onExit}), controles/delegación y render. El propietario debe disponer la instancia antes de volver a montar; dispose aborta listeners/vacía root/cierra el modelo. titleId permite etiquetar el diálogo anfitrión.
- prototype.mjs: único propietario del diálogo y retorno de foco. No enlazado al juego.
- styles.css: estilos solo de esta página, safe areas, cuerpo desplazable y acciones siempre reservadas. Sin transiciones/animaciones.

Una definición SVG por instancia y dos use (detalle/contexto), sin duplicar el dibujo. Solo cambia el SVG si cambia el asset; pétalos/centro de girasol comparten nodos. Marcos fijos a partir de la geometría real; no se crean detalles nuevos ni texturas por ampliar. Tres assets/cuatro miradas, no escenas completas de río o jardín.

## Pruebas existentes, sin instalar dependencias

```powershell
npm test
npx playwright test --config=docs/prototypes/miradas/playwright.config.mjs
```

El config independiente usa4430 y6 tamaños; no modifica la configuración ni los305 casos del juego. Para Edge ya instalado, establecer JARDIN_MIRADAS_CHANNEL=msedge solo en la sesión del comando y ejecutar el mismo config con --headed y proyectos look-390x844/look-844x390. Resultados en test-results/p4c1-*.json; trazas generadas en test-results, fuera de los archivos públicos. No instalar navegador o frameworks.

El servidor solo sirve el prototipo y tres módulos puros necesarios; /game.js, /app.js, /pwa.js, audio/restore y demás se rechazan. Bind127.0.0.1, sin LAN. MIME .mjs explícito para Windows. No registra worker/cuenta, ni lee partidas. Las pruebas usan un sentinel ficticio de almacenamiento para detectar escrituras, no progreso personal.

## Límites

Modelo de sesión sin integración/guardado; ninguna entrada en Minijuegos. Android físico/TalkBack pendientes. En pantallas cortas, las elecciones/descripciones usan scroll; Salir/zoom/retorno/reinicio siguen visibles. Aprobación humana pendiente, especialmente interés real de los cuatro detalles a escala móvil. [Informe](../../P4-C1_PROTOTIPO_MIRADAS.md). No publicar ni commitear C.1 hasta revisar el resultado.
