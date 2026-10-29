# P3-A — sistema artístico y skill SVG

28-10-2026. Base P2-D 1e6ead1; rama codex/p3-a-arte-svg. Preparación documental local sin commit, push ni publicación. Producción, mecánicas, animaciones y referencias no se modifican. Android físico permanece pendiente; esta fase no lo declara validado.

## Lectura del lenguaje visual

Se revisaron arquitectura, sistema visual, informes P2-A/P2-C, catálogo de 90 referencias y muestras de jardín 1366, río 390 e inventario 320. El catálogo es histórico; P2-C documenta las correcciones posteriores. Revisadas las tres skills del proyecto y skill-creator del sistema.

La representación combina SVG generado por módulos ES con CSS, sin motor gráfico. Las variables reales --paper #f6f4ed, --ink #293f38 y --muted #7b8176 proceden de style.css; --menu-paper #f1ecd9, --menu-trim #b6a482, --menu-wood #978267 y --menu-ink #3c5745 de game-menus.css. Son variables existentes; los demás colores suelen estar localizados, no forman un sistema central de tokens.

gardenIcon usa pétalos claros #f8efd3 y girasol #e8c263 con centro #b78c4f. El agua del río gradúa #6da39a a #356f70; madera #c7ad7e a #a78b62. illustration.js usa vestido #b7c29b con sombra #91a684. La documentación de la skill identifica cada fuente; no convierte muestras en normas universales.

Las curvas Q, elipses, trazos redondeados, sombras elípticas translúcidas y pequeñas luces crean volumen sin realismo fotográfico. Árboles usan grupos translate/scale, copas curvas y gradientes de index.html. Flores-icono tienen ocho pétalos; specialArt doce en la etapa madura: no uniformar ambas escalas ni cambiar reglas de crecimiento.

Personaje articulado en illustration.js conserva grupos funcionales; animales en phase-two-art.js y patos/barcos en river-scene.js usan siluetas simples. Luci se construye/controla en game.js y se anima mediante atmosphere.css; garden-life.js se encarga de reacciones y postura de Isis. Camino y paisaje visualizan la topología de world-layout.js, no deben redefinirla al ilustrar bordes.

Las capas del río son contrato: agua y clip, flotantes, puente, tesoros/personaje. Menús conservan papel, marcos y pestañas de mochila; no adoptar otro lenguaje de interfaz. Tipografías Playfair Display/Georgia y DM Sans/sans-serif, con cruz Arial para el cierre corregido. Alas/halos, vegetación y agua respetan pausa y movimiento reducido; sus duraciones y clases están en las referencias, no se crean animaciones nuevas.

## Skill implementada

Ruta: .agents/skills/jardin-arte-svg/SKILL.md, frontmatter YAML name/description y cuatro referencias de carga selectiva: paleta.md, ilustraciones.md, animaciones.md y componentes.md. No scripts o assets nuevos de producción ni dependencias.

La entrada enruta estudio de fuente, propuesta/alcance, implementación autorizada, capturas comparables, E2E, revisión de coste y documentación. Protege hitboxes, IDs, coordenadas guardadas, orden SVG, reduced motion y correcciones P2-C. Previene colisiones de defs y texto arbitrario en innerHTML; no obliga a rasterizar SVG o a instalar herramientas.

Descubrimiento: estructura de repositorio .agents/skills/<nombre>/SKILL.md y metadatos comprobables estáticamente. Invocación prevista: $jardin-arte-svg. No hay una API de recarga del catálogo de skills expuesta en esta sesión: la validación estática no acredita que el catálogo ya cargado se actualice en caliente. Si no aparece en la sesión actual, volver a abrir el proyecto/iniciar sesión de trabajo y comprobar la lista. No se afirma descubrimiento dinámico sin evidencia.

## Backlog propuesto, no implementado

Impacto/complejidad/coste/riesgo son estimaciones cualitativas; coste es incremento potencial de render, no FPS medido. Orden sugerido, sujeto a QA Android pendiente.

| Prioridad | Área y propuesta | Impacto | Complejidad | Coste móvil potencial | Riesgo de regresión |
| --- | --- | --- | --- | --- | --- |
| 1 | Flores: mejorar silueta/lectura de girasol y margarita a escala pequeña sin cambiar etapas | Alto | Baja | Bajo si se conserva número de nodos | Bajo; selección/hitbox |
| 2 | Vegetación: variantes discretas de hojas/copa con geometría ya existente | Alto | Media | Medio por densidad | Medio; oclusión |
| 3 | Inventario: coherencia de iconos naturales y contraste local | Medio | Baja | Bajo | Medio; foco/etiquetas |
| 4 | Diálogos: detalles de marco y papel sin cambiar medidas funcionales | Medio | Baja | Bajo sin filtros nuevos | Medio; cabecera/scroll |
| 5 | Caminos: pulir bordes ilustrados sin tocar ROAD_NODES/LINKS | Alto | Media | Bajo/medio | Alto; confundir dibujo con rutas |
| 6 | Río: afinar orillas/reflejos conservando recorte y profundidad | Alto | Media | Medio | Alto; puente/flotantes |
| 7 | Animales: detalles de silueta y mirada consistentes con animalArt | Medio | Media | Bajo | Medio; escalado |
| 8 | Personajes: pulir ropa/rostro manteniendo rig e IDs | Alto | Media | Bajo | Alto; pose/dirección |
| 9 | Luci: mejorar lectura del halo sin aumentar destellos o tamaño del objetivo | Alto | Media | Medio | Alto; pistas/pausa |
| 10 | Iluminación: coherencia día/noche sobre gradientes existentes | Alto | Alta | Medio | Alto; contraste/estados |
| 11 | Partículas ambientales: estudiar densidad antes de añadir variedad | Medio | Media | Alto si crecen nodos | Alto; rendimiento/pausa |
| 12 | Transiciones: continuidad sutil solo donde ya hay feedback y salida libre | Medio | Media | Medio | Alto; foco/reduced motion |

## P3-B recomendada

Proponer primero una muestra estática de girasol/margarita en su escala real, reutilizando el generador adecuado y preservando el número de etapas, IDs y hitboxes. Presentar antes/después y presupuesto de nodos antes de extenderla al mundo. La autorización de esta skill no autoriza esa implementación; Android físico sigue pendiente y debe informar decisiones de densidad/animación.

## Validación

npm test: 305/305 aprobadas. npm run test: 305/305 aprobadas (es el mismo script, repetido porque se solicitaron ambos comandos). npm run build correcto, hash 51aff814bef4f650 sin cambios. git diff --check correcto. Integridad de producción/referencias y prefijo histórico de memoria comprobados.

Validador oficial quick_validate.py intentado: no ejecutable por ModuleNotFoundError: yaml (PyYAML ausente). No se instaló. Comprobación alternativa con biblioteca estándar: nombre/carpeta, frontmatter name/description, cuatro referencias, enlaces y ausencia de marcadores pendientes correctos. Es validación estructural, no prueba de descubrimiento dinámico o de comportamiento artístico.

No se ejecuta E2E otra vez en esta fase documental: las 110 E2E y cinco históricas siguen conservadas; no se declaran una ejecución nueva. Cuando se implemente arte, la skill exige E2E y comparación dirigida. Las pruebas Android físicas siguen no ejecutadas.
