# D.2 — mochila integrada localmente

Solo datos ficticios en origen aislado. No usar /qa/world sobre partidas reales.

```powershell
npm run build
python -X utf8 docs/qa/d2/serve.py --port 4280
```

Galería: http://127.0.0.1:4280/comparison/

Para interacción, cargar primero /qa/world. Piloto: /?preview=1. Referencia D.1: /?preview=1&backpack-original=1. La bandera de referencia solo es entendida por este servidor de desarrollo: sustituye el enlace a game-menus.css por su copia congelada, extraída del commit c89b5cd. No hay lógica ni selector añadido al juego ni preferencias guardadas.

El piloto es CSS local por defecto, exclusivamente bajo #backpack. No se publica. Tiene una sola implementación de componentes/handlers y reversión por Git; el contraste/lectura no requieren un nuevo estado funcional. La organización visual cambia solo en ancho≤380px. Comparación anterior disponible para QA, no como otra representación persistente de inventario.

Para repetir evidencia, sin suites/benchmarks simultáneos:

```powershell
node docs/qa/d2/review.mjs
```

Cuatro pestañas×seis tamaños×dos versiones=48 capturas. Foco390px, scroll, textos largos/escala informativa200%, zoom CDP2× y safe areas sintéticas adicionales. La escala de texto se aplica a información/pestañas, no pretende reproducir todo el escalado Android. El zoom CDP magnifica la página y permite pan; no es evidencia de legibilidad con IME ni hardware físico. Seis reservas de pantalla no sustituyen notch real.

Fuentes offline de respaldo, Chromium Shell Windows, escala1, SW bloqueado y datos inventados. No se activa audio, no se alteran diario/ayuda/río. La comparación no copia DOM: ambos modos usan el mismo build y cambian exclusivamente su hoja de menú. El servidor/copia CSS/evidencias quedan fuera de build y precaché.
