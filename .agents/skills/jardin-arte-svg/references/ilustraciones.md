# Formas, escala y profundidad

Fuentes indicadas desde la raíz del repositorio.

- garden-art.js/gardenIcon: viewBox -36 -36 72 72, aria-hidden=true. Pétalos elípticos: ocho rotaciones de 45°, cy=-9, rx=4, ry=9 y centro r=6. Reutilizar para iconos decorativos con etiqueta en el control contenedor.
- phase-two-art.js/specialArt: viewBox 0 0 160 150, tres etapas visuales; flor madura con doce pétalos rotados 30° alrededor de 80,61. Su color/centro procede de FLOWERS en phase-two-core.js, no de una paleta inventada. No alterar etapas mecánicas al pulir pétalos.
- game.js/tree: silueta de copa con curvas Q, tronco, ramas y luces parciales; grupo translate/scale y sombra apoyada en el suelo. game.js/flower y gardening.js/bloomSVG son otros contextos de flores: comprobar escala antes de compartir geometría.
- illustration.js/createActor: grupos actor-direction, actor-upper, extremidades, actor-front/back y actor-shadow; IDs consumidos por render/motion. No aplanar ni renombrar para simplificar arte. Proporciones pequeñas, ropa verde y detalle de flor amarilla, no retrato realista.
- phase-two-art.js/animalArt: siluetas curvas y elipses, trazos redondeados y rostros simples. river-scene.js/floatingArt: pato crema #f5ebce, pico #d5a05e; barco en papel claro con pliegues. Mantener personajes/animales reconocibles a escala móvil.
- Luci: localizar construcción y actualización en game.js buscando luci-wing, luci-halo y luciPosition; atmosphere.css controla alas, halo y descubrimiento. garden-life.js gestiona reacciones de Isis y postura, no sustituye al controlador de Luci. No desplazar pistas o hitboxes por añadir un halo más grande.
- world-art.js/drawWorld usa WORLD, REGIONS, ROAD_NODES, ROAD_LINKS y PLACES de los módulos de mundo. Los caminos son una visualización de topología existente; no modificar nodos/rutas para alterar solo bordes ilustrados.
- retreat-art.js/retreatArt y calm-postcards.js/postcardArt ofrecen escenas compuestas existentes; reutilizar sus variantes semánticas sin añadir persistencia.

## Orden de dibujo

index.html separa map-scenery, map-plants, map-stations, map-effects y player; los controladores pueden insertar grupos adicionales: inspeccionar DOM final. z-index CSS no reordena hijos de un SVG como si fueran ventanas HTML.

Contrato exacto en river-scene.js: river-channel define el agua; river-water-clip recorta river-floaters; este contiene river-boats y river-ducks. Después se dibuja river-bridge; river-treasures y river-avatar vienen después. Así barcos/patos pasan debajo del puente e Isis queda delante. Conservar clip y ese orden.

Fragmento existente, recortado a la capa:

```svg
<g id="river-floaters" clip-path="url(#river-water-clip)"><g id="river-boats" aria-hidden="true"></g><g id="river-ducks" aria-hidden="true"></g></g>
```

No copiar esos IDs globales en iconos repetidos: usar prefijos únicos cuando corresponda y comprobar referencias url()/use. Mantener viewBox y relación de aspecto; probar el tamaño real de la tarjeta, minimapa y escena. Interactivos requieren nombre, foco y teclado además de una silueta visible. Véase [componentes](componentes.md).
