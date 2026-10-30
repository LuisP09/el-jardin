# D.1 — muestras locales de interfaces

Se reutilizan los componentes y controladores reales de `_site`, con fixtures ficticios. No hay UI clonada, framework, guardado nuevo ni integración pública.

```powershell
npm run build
python -X utf8 docs/prototypes/interfaces/serve.py --port 4270
```

Galería: http://127.0.0.1:4270/comparison/

Para interacción real de revisión, visitar primero http://127.0.0.1:4270/qa/world (siembra ficticia en origen aislado). Original: `/?preview=1`; propuesta: `/?preview=1&ui-prototype=1`. Navegar con Mochila/Diario/Ayuda/Audio. La bandera sirve CSS exclusivamente en la respuesta local, no es una preferencia ni se guarda. Quitarla vuelve al original. No abrir la ruta de siembra en un origen con partidas reales.

El servidor añade un atributo en html y un link a prototype.css solo a la respuesta de desarrollo. Los archivos públicos y `_site` no se editan. Nada de esta carpeta se añade a build, precaché o workflow. No se altera el río ni el mundo.

## Repetir revisión

Ejecutar en serie, con tests y otros benchmarks detenidos:

```powershell
node docs/prototypes/interfaces/review.mjs
node docs/prototypes/interfaces/review.mjs --compare
node docs/prototypes/interfaces/stress.mjs
```

Auditoría:11 escenas ×6 tamaños, con métricas de tipografía, superficies táctiles, scroll, foco, roles y overflow. Comparación:cinco pantallas seleccionadas y dos estados de error/texto largo ×6 tamaños ×original/propuesta. Los focos, disabled y scroll adicionales se muestran en390px. `--resume` permite retomar muestras completadas del mismo run sin eliminar evidencia.

Los radios de18px se evalúan con sus etiquetas completas de64px, no como botones aislados. El texto decorativo de marca de8–9px se distingue de avisos informativos. Las ratios de contraste documentadas corresponden a pares opacos extraídos, no certifican todo un fondo ilustrado/gradiente ni lectores de pantalla.

Stress: gesto N04 real, visualViewport.height simulado500px con editor activo, tamaños de texto/line-height calculados duplicados, reservas de safe area mediante variables QA. Ninguna de estas simulaciones representa IME, notch, zoom o accesibilidad física Android. Se conserva el orden DOM, etiquetas y roles; no se añaden handlers de entrada al juego.

Condiciones: Chromium Shell instalado en Windows, escala1, fuentes offline de respaldo, SW bloqueado, datos inventados. Capturas de fondos vivos no son un oráculo de igualdad de píxeles; se evalúan los controles/medidas. Las suites de producción se ejecutan sin estilos propuestos; la propuesta necesita regresión completa cuando se autorice integrarla.
