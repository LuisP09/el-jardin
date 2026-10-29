# Paleta y materiales reales

Muestras, no tokens nuevos. Consultar siempre el selector/generador actual desde la raíz del repositorio.

| Uso observado | Valores | Fuente |
| --- | --- | --- |
| Base | --paper #f6f4ed; --ink #293f38; --muted #7b8176 | style.css, :root |
| Menús | --menu-wood #978267; --menu-trim #b6a482; --menu-paper #f1ecd9; --menu-ink #3c5745 | game-menus.css, :root |
| Flores-icono | girasol #e8c263; rosa #d9a5b1; pétalo claro #f8efd3; centro #b78c4f; tallo #9eb98a | garden-art.js, gardenIcon |
| Actor | vestido #b7c29b, sombra de vestido #91a684; piel #e3bea0; pelo #594238 | illustration.js, createActor |
| Río | agua #6da39a → #356f70; terreno #b1c298 → #92ae85; madera #c7ad7e → #a78b62 | river-scene.js, defs river-water/ground/wood |
| Árbol del mundo | sombra #102c28 a .22; luces #a9b786 a .3 | game.js, tree |

Tipografía: style.css define --serif como 'Playfair Display', Georgia, serif; body usa 'DM Sans', sans-serif. Google Fonts es opcional. El cierre de phase-two usa Arial de 28 px tras P2-C: no sustituirlo por un glifo remoto frágil.

Ejemplo existente en river-scene.js:

```svg
<linearGradient id="river-water" x2="0" y2="1"><stop stop-color="#6da39a"/><stop offset="1" stop-color="#356f70"/></linearGradient>
```

El código usa opacidad/hex con alfa para sombra y volumen. illustration.js dibuja actor-shadow como elipse cy=24, rx=18, ry=7, fill=#112e28 y opacity=.3. game-menus.css combina borde de 3 px, sombra 0 20px 70px #092b2b66 y textura radial de .7px: estudiar coste antes de ampliar filtros/texturas. No convertir todas las sombras en blur.

No se ha medido contraste exhaustivo: reutilizar un color no garantiza contraste sobre cualquier fondo. Revisar texto, foco y estados día/noche con fuentes principales y respaldo. Para formas consultar [ilustraciones](ilustraciones.md).
