# P3-B.4 — corrección de N04

28-10-2026. Rama codex/p3-b4-correccion-n04 derivada del estado local P3-B.3. **No se hizo commit de B.3**, que tenía N04 fallido; todos sus cambios de flores/documentación se conservan. HEAD sigue en 3905ae4 (B.2). B.4 también queda sin commit, push ni despliegue. Skill aplicada: jardin-qa-android.

## Reproducción antes de corregir

Se revisaron AGENTS, memoria, informes P2-C/B.2/B.3, diario y estilos; las ocho reproducciones anteriores y sus traces siguen en test-results/n04-repeat. Una reproducción instrumentada nueva, antes de editar CSS, volvió a fallar con las mismas aserciones de coordenadas: **y122.40625 → y190.40625**, diferencia 68 px.

La instrumentación está exclusivamente en tests/e2e/n04-layout.spec.mjs, no en el código que recibe el jugador. No registra valores de input/textarea o partidas: mide geometría, foco por ID/tag, scroll, hidden/visibilidad, mensajes del sistema y estados CSS con fixtures ficticios. Traces/capturas pueden contener el DOM completo, por eso no se ejecutan sobre datos personales.

Eventos observados: before-pointerdown, pointerdown, blur capturado, actualización visual, scroll, pointerup y click; después se comprueba confirmación y nota realmente persistida. La instrumentación final añade un listener de blur en el campo registrado después del controlador existente, medición microtask (sin asumir que toda microtask ocurra después del handler) y estado final saved-complete. El JSON previo conserva el nombre histórico blur:after-handler para su microtask; ese nombre no se usa como prueba del orden del handler, sino las mediciones de visual-update/scroll.

## Causa raíz confirmada

P2-C corrigió redistribución horizontal mediante columnas/fila explícitas y eliminó el translateY del estado activo. No reservaba la altura de la segunda fila al desaparecer Reintentar.

Secuencia medida a 320×640:

| Medición | Antes del gesto | Tras ocultar Reintentar / pointerup |
| --- | --- | --- |
| Guardar x / ancho / alto | 164 / 128 / 48 | 164 / 128 / 48 |
| Guardar y | 122.40625 | 190.40625 |
| Toolbar y / alto | 112.40625 / 136 | 180.40625 / 68 |
| Grid filas | 48px 60px | 48px |
| Gap | 8px | 8px |
| ScrollTop del cuerpo | 197 | 129 |
| ScrollHeight del cuerpo | 1082 | 1014 |
| VisualViewport altura / offsetTop / scale | 640 / 0 / 1 | 640 / 0 / 1 |
| Transform del botón | none | none |

El editor pierde foco por pointerdown. Su onblur conserva el flush existente; journal.js/persist termina en saved y asigna retry.hidden=true. La regla global dialog [hidden] retira el botón del layout (display:none). Desaparecen **60 px de fila + 8 px de gap**. El contenedor desplazado reajusta su scrollTop 68 px al reducirse el contenido, con overflow-anchor:auto; por ello Guardar se mueve 68 px respecto a la pantalla aun conservando su columna y tamaño.

El editor permaneció en y368.59375 con el mismo tamaño; el scroll compensó exactamente el espacio retirado encima. clientHeight del panel se mantuvo en 530, por lo que no fue un simple recorte al máximo de scroll: 197 y 129 estaban por debajo de sus máximos respectivos. El viewport no cambió, window.scrollY se mantuvo en 0 y no había animación/transform del botón. El nodo Guardar no se reemplazó: se ocultó el vecino Reintentar y cambió el layout/scroll del panel. Las mediciones no distinguen todos los detalles internos del algoritmo de anclaje/ajuste de Chromium, pero sí confirman la cadena causal visible y su eliminación al conservar la geometría.

El mouse se suelta en el centro anterior (y146.40625), fuera del botón desplazado (y190.40625–238.40625). No basta verificar visibilidad: se pierde el destinatario del gesto. Esto explica por qué la prueba de coordenadas era necesaria además del caso de persistencia activado por teclado.

## Cambio mínimo

Único archivo de producción modificado por B.4: **phase-two.css**. Se añade una excepción local:

```css
.journal-toolbar>.phase-button:nth-child(3)[hidden]{
  display:block!important;
  visibility:hidden;
  pointer-events:none;
}
```

La tercera celda es Reintentar según tools.append(fresh,saved,retry,undo) de journal.js; ya existían posiciones nth-child para esas cuatro acciones. Se conserva el tamaño intrínseco del propio botón, incluyendo su ajuste de texto a cada anchura/fuente. No se fija arbitrariamente una altura de 68 px ni se duplican etiquetas.

La excepción necesita !important para prevalecer sobre dialog [hidden]{display:none!important}, pero solo afecta ese control del diario. visibility:hidden conserva espacio y lo retira de vista, foco secuencial, accesibilidad y hit testing. hidden sigue siendo el estado original que controla JS; cuando vuelve pending/failed/blocked, se quita hidden y el botón funciona como antes.

Coste visual intencional: la barra conserva el espacio de la acción auxiliar incluso cuando ya está guardado; evita que el formulario salte al escribir/salir de foco. No se rediseña el diario ni se cambian otras ventanas. Debe evaluarse comodidad con teclado Android real.

No se toca journal.js, journal-core, debounce de 500 ms, callbacks de blur, mensajes, saved/pending/failed/blocked, guardado, restauración, exportación, jardinería o flores SVG. No preventDefault, nuevos timers, pointer capture artificial ni bloqueo táctil.

## Evidencia después

A/B del mismo flujo instrumentado: después Guardar mantiene x164/y122.40625/ancho128/alto48; toolbar alto136, filas48px 60px, scrollTop197 y scrollHeight1082 antes y después. Reintentar pasa a hidden/visibility:hidden sin desaparecer del layout. El click completo confirma la nota y la prueba comprueba la entrada persistida.

- [JSON previo](qa/n04/before-layout.json), [JSON posterior](qa/n04/after-layout.json).
- [Captura del fallo previo, 320](qa/n04/before-320.png).
- [Resultado guardado, 320](qa/n04/after-320.png), [390](qa/n04/after-390.png).
- [Veinte repeticiones con límites](qa/n04/repetitions.json).

Los PNG son viewport de navegador, no Android real. Se conservan referencias previas y las evidencias de flores B.3. El build cambia solo por el CSS nuevo; su hash no implica publicación.

## Regresiones y repeticiones

La prueba original mouse de ui-regressions.spec.mjs conserva sus expectativas de x/y/ancho/alto (precisión 1), secuencia pointerdown/pointerup/click, confirmación y recarga. Se añade geometría a la observación de eventos, sin cambiar el flujo ni tolerancias. El tap existente añade igualdad de límites down/up y attachment touch-bounds; conserva pointerType touch, submit y recarga.

n04-layout.spec.mjs añade instrumentación en cinco viewports, prueba acción/nota persistida y exclusión accesible de Reintentar al guardarse. Dos casos extra por viewport ejercitan blocked/cambio de foco con movimiento normal/reducido. Las pruebas anteriores siguen comprobando teclado, pending, QuotaExceededError, reintento y mensajes fiables.

Repetición controlada de casos mouse/tap originales: cinco por modo y viewport (320×640 y 390×844), un worker, contextos nuevos, fuentes de respaldo, cero retries. **20 aprobadas, 0 fallidas, 0 omitidas**: 10 mouse + 10 touch. Diferencia máxima de posición **0 px** y de tamaño **0 px** en ambos modos. Cada éxito incluye guardar y recargar; no se aprueba solo visibilidad. Informes crudos y traces si falla van a carpetas ignoradas.

```powershell
npx --no-install playwright test ui-regressions.spec.mjs --project=chromium-320x640 --project=chromium-390x844 --grep 'N04: mouse|N04: tap real' --repeat-each=5 --workers=1 --reporter=json --output=test-results/n04-repeat-after > test-results/n04-20-results.json
npm test
npm run test:e2e
npm run test:e2e:known
npm run build
git diff --check
```

## Validación general

- npm test: **307/307 aprobadas**, manteniendo todas las unitarias existentes.
- npm run test:e2e: **145/145 aprobadas**, 0 fallidas/omitidas/flaky; conserva las 130 anteriores y añade quince casos de diagnóstico/estados (tres por cinco tamaños). [Resumen por viewport](qa/n04/suite-summary.json).
- npm run test:e2e:known: **5/5 aprobadas**, 0 fallidas/omitidas.
- Veinte repeticiones controladas: **20/20**, 0 fallidas/omitidas, variación máxima posición/tamaño **0 px** en mouse y touch.
- Build final ejecutado por separado: **b8b2e8c8e2f0d40e**, correcto. Un intento previo coincidió con el servidor E2E y falló por EBUSY al copiar retreat-art.js generado; se repitió secuencialmente sin cambios de código para ocultar el bloqueo.
- Sintaxis de ambos JS de pruebas, git diff --check, enlaces y conservación de historial comprobados. Ningún cambio en lógica de diario/persistencia o flores por B.4. Sin instalaciones.

## Estado y límites

**N04 corregido en las condiciones de Chromium probadas**, con suite y repeticiones finales aprobadas; no atribuir esta verificación a un teléfono real. Permanecen pendientes IME/Atrás, orientación/zoom real, suspensión física y comodidad Android. Fuentes principales tardías o cambios de tamaño durante un gesto no se simulan como cobertura universal. R21 y los límites previos de persistencia siguen documentados.

Continuación artística recomendada: revisión visual de flores integradas y Android físico, manteniendo esta regresión como control obligatorio de cualquier retoque del diario. No ampliar temas/menús ni publicar automáticamente. La validación local no autoriza commit o despliegue.

Archivos específicos B.4: phase-two.css; tests/e2e/ui-regressions.spec.mjs (observación y aserciones adicionales); nuevo tests/e2e/n04-layout.spec.mjs; informe, evidencias QA y actualización de MEMORIA/PRUEBAS/ROADMAP. Los demás cambios que muestra Git pertenecen a B.3 y se preservan sin mezclarlos en un commit automático.
