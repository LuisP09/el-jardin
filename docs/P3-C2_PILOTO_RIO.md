# P3-C.2 — piloto reversible del río B

30-10-2026, America/Mexico_City. Rama `codex/p3-c2-piloto-rio`. C.1 revisada y guardada exclusivamente en `4b8c1e5`: documentación/prototipo/evidencias, sin cambios de producción. C.2 queda sin commit para revisión, sin push ni publicación. Skills jardin-arte-svg y jardin-qa-android utilizadas mediante lectura. Consultados AGENTS, MEMORIA, arquitectura, sistema visual, informe/capturas C.1, generador, controlador y estilos actuales.

## Alcance implementado

**Original predeterminado, B diurna solo con activación explícita temporal.** No hay variante nocturna, partículas, filtros, gradientes adicionales, bibliotecas ni un nuevo sistema de renderizado. Se conservan los tres gradientes/IDs de producción. El stop de profundidad y los seis nodos decorativos suman siete nodos, como C.1. Las únicas reglas nuevas de animación afectan al mismo grupo de reflejos (14s,4px,opacity .24); no se añade un grupo animado, timer o rAF.

- river-scene.js: riverSceneSVG admite `{refined:true}` y sigue devolviendo **el SVG original idéntico byte por byte** sin argumento/false. El refinamiento reside en el generador real; no importa módulos de docs/prototypes.
- El mismo módulo ofrece riverPilotAllowed (puerta local explícita) y applyRiverSceneVariant: cambia únicamente gradiente de agua, material de orilla, paths del grupo de reflejos y los tres adornos marcados (agua/tablones/piedras). No es un diff genérico ni otro controlador. Usa el SVG del generador como única fuente del arte.
- phase-two.js: un import ampliado y un botón QA local en riverTools. **riverLoop, go, drawRiver y riverPoint/riverRoute no cambian.** El estado seleccionado es una variable de esa apertura de herramientas, descartada al cerrar. No llama save desde el selector.
- phase-two.css: una regla acotada a river-refined y un keyframe para el grupo existente. Pausa/reducido siguen gobernados por las reglas anteriores.
- docs/qa/serve-baseline.py: permite pasar river-pilot=1 solo al redirect del fixture river. Los datos ficticios anteriores son los mismos; las demás rutas y respuestas sin bandera no cambian. No se publica este servidor ni se añade al build.

El SVG temporal usado para seleccionar las piezas estáticas nunca se conecta como segunda escena: se descarta después del clic. **El mapa real, floaters, boats, ducks, treasures y avatar permanecen conectados y conservan identidad/listeners.** No se reconstruye la actividad ni se reinicia el controlador. Tampoco se reemplaza el grupo vivo de reflejos: sus paths/materiales cambian y se conserva su tiempo CSS al cambiar el nombre/duración. No se fuerza pause/play mediante otro motor; las clases CSS originales conservan el control de pausa.

## Activar, desactivar y revertir

[Guía reproducible](qa/c2/README.md). En el servidor QA local: `http://127.0.0.1:4242/qa/river?river-pilot=1`. Es un origen nuevo de datos ficticios; no utilizar ese endpoint de siembra sobre partidas reales. Entrar desde el jardín con el botón normal; dentro de «Pequeños compañeros del río», pulsar **Río B · QA**. El texto no cambia para evitar saltos de geometría del botón; aria-pressed y el estilo seleccionado indican el estado. Pulsar de nuevo devuelve exactamente el original.

La URL habilita el control, no la selección. Reabrir/refrescar arranca original; quitar la bandera y recargar oculta el botón. Solo localhost/127.0.0.1/[::1] +preview=1+river-pilot=1; no se habilita en GitHub Pages ni host LAN. No hay parámetros nuevos en partidas, copias, localStorage o sessionStorage. Las pruebas comparan todos los bytes de almacenamiento antes/después del cambio: intactos. Acciones normales como soltar barco, llegar a hallazgo o cerrar continúan guardando por sus mecanismos existentes.

Reversión completa futura: retirar los cambios acotados de generador/selector/CSS y sus imports; Git C.1 conserva el código original. No hacer reset ni sobrescribir archivos completos sobre trabajo ajeno. Por ahora el modo original sigue siempre disponible y predeterminado; no se promueve B automáticamente.

## Contratos y arte

viewBox800×400, d del canal, river-water-clip, IDs públicos, geometrías originales y orden de capas conservados. Agua/reflejos antes de floaters; barcos/patos recortados por el clip y detrás del puente; treasures/avatar delante. Todos los d originales permanecen en orden, elipses/círculos y transformaciones originales siguen iguales. El mundo3000×2000, estación, cámara, rutas y colisiones están intactos.

B usa la banda interior y línea de orilla, stop #4c8580 a.45, reflejo ancho muy tenue, sombra fina de tablones y luces de piedras aprobados en C.1. No se copian sus fixtures, prefijos o selectores de comparación. La paleta diurna es fija para este piloto; no se conecta el tema noche del prototipo al estado del jardín.

Revisión móvil real de la actividad: agua/orillas y contraste del paso aportan la diferencia principal. **Sombras de tablones y luces de piedras son poco perceptibles a320px: candidatos a eliminar en una simplificación posterior**, no a extender a otros lugares. Se mantienen ahora para comparar exactamente B aprobada; no se retiran unilateralmente.

## Validación funcional y preparación

Pruebas nuevas: tests/river-pilot.test.mjs (seis contratos de generador/puerta/geometría) y tests/e2e/river-pilot.spec.mjs (cuatro escenarios por cinco tamaños). Fixture SVG extraído del generador C.1, sin datos personales. El adaptador tests/helpers/persistence-fixtures.mjs inyecta los dos imports reales nuevos, como ya hacía con los anteriores; no se sustituyen resultados ni se relajan pruebas.

E2E: original sin bandera/selector, original predeterminado aun con bandera, +7 nodos, tres gradientes/cero filtros, IDs/capas, identidad de nodos/animación y fase de pato preservadas, cero cambios en almacenamiento y reversión estática exacta. Entrada desde jardín, teclado, toque/puntero, cruce central, hallazgo shell guardado, cierre/reapertura original y progreso conservado. Pausa/reanudación, cambio de variante durante pausa/reducido, visibilidad sintética y resize/orientación. El selector usa controles existentes con mínimo44px, sin alterar geometría al pulsarlo.

Resultados iniciales se conservan, no se ocultan:

1. Primera unidad:320/322 y dos errores `riverPilotAllowed is not defined` en el adaptador VM que elimina imports. Se añadieron las dependencias reales al adaptador; ninguna corrección a guardado. Repetición322/322. Después se añadió la comprobación explícita de todas las geometrías originales.
2. Primeras pruebas nuevas de390:2/3, un destino ideal de toque no coincidía; usar locator.tap estable tampoco cambió el resultado (2/3). Diagnóstico adicional1/1 fallida conservó el evento/posición: el controlador llegaba exactamente a la coordenada efectiva del evento, no a400/110 ideales.
3. El oráculo final usa riverPoint aplicado al punto SVG efectivamente entregado, mantiene distancia<2 y exige portal superior x360–440/y≤125 y cruce por x400. Se amplió la comprobación al **original y B**: ambos entregan en390 aproximadamente(392.683,100.610) y llegan exactamente allí. No hay diferencia causada por B ni se modificó el controlador para pasar. La precisión ideal frente a entrada emulada no queda certificada físicamente. Se conserva la evidencia del desfase y no se amplían timeouts.
4. Repetición de los cuatro casos390:4/4. Pasada completa: **195/195** (175 anteriores +20 nuevos), sin fallidas/omitidas/flaky/retries. Suite conocida: **5/5**, incluidos N04/V01/V02/V03. No se modifica la configuración del runner. Los fallos históricos B.10 permanecen en su informe.

Visibilidad: las E2E simulan document.hidden y emiten visibilitychange contra los listeners reales; no es suspensión Android. El instrumento intenta ocultar con otra pestaña y registra el resultado nativo por entorno. No se sustituye «no observado» por una afirmación de ejecución física.

## Mediciones en el controlador real

60 ventanas de tres segundos: cinco estados × dos variantes × tres pares AB/BA/AB × dos navegadores. Viewport390×844, escala1, escritorio sin touch ni throttling, fuentes de respaldo offline, SW bloqueado, origen ficticio separado4244. Espera1.8s para estabilizar transición del fondo; fase CSS inicial10000ms. Windows10.0.26300, Ryzen55600X,12 hilos,15.93GiB. Shell156.0.8078.4 con SwiftShader y Edge156.0.4314.50 con NVIDIA D3D11: entornos distintos, no comparables como hardware equivalente.

Actividad real con dos patos, un barco y tesoros: **154→161 nodos SVG**, mismos tres gradientes, cero filtros. No hubo reconstrucciones childList durante las ventanas, ni escrituras SVG en reposo. En movimiento el avatar siguió actualizándose: aproximadamente59–60 escrituras/s Shell y99–100 Edge en ambas variantes. Doce comprobaciones de selección conservaron íntegro el snapshot de localStorage. Sin errores de navegador.

Medianas por ventana de3s (original→B); JS/estilo/layout/Paint/Layerize son milisegundos del renderer completo, no self-time de riverLoop:

| Entorno/estado | JS | Estilo | Layout | Paint | Layerize | P95 rAF ms |
|---|---:|---:|---:|---:|---:|---:|
| Shell reposo normal |35.747→31.670|13.929→13.336|11.030→10.320|90.262→91.617|137.451→129.795|16.7→16.7|
| Shell movimiento normal |37.130→42.358|17.929→18.357|11.848→9.427|108.607→72.390|751.266→743.207|16.8→16.8|
| Shell pausa |20.754→25.656|.989→.407|4.164→1.474|33.831→13.781|72.283→24.854|16.7→16.8|
| Shell reposo reducido |17.752→18.649|.078→.078|.197→.201|1.685→1.792|2.917→2.808|16.8→16.7|
| Shell movimiento reducido |33.362→33.474|6.922→6.991|6.443→6.813|2.093→1.998|299.719→300.747|16.8→16.7|
| Edge reposo normal |53.582→53.309|19.570→21.047|16.826→16.913|159.940→157.413|203.462→190.861|10.1→10.1|
| Edge movimiento normal |81.394→89.218|28.913→32.005|18.451→20.014|158.954→155.934|941.220→971.452|10.1→10.1|
| Edge pausa |28.805→34.419|1.042→.346|5.179→1.293|49.902→12.066|83.024→20.803|10.1→10.1|
| Edge reposo reducido |32.610→34.123|.076→.101|.207→.263|2.000→1.715|3.525→3.139|10.1→10.1|
| Edge movimiento reducido |51.203→59.046|9.320→12.381|8.987→12.010|1.906→2.171|454.682→503.328|10.1→10.1|

**Datos adversos:** Edge movimiento reducido tiene rangos de estilo9.189–11.033 frente a11.562–12.779 y layout8.938–10.553 frente a11.538–12.468: incrementos sin solapamiento en estas tres ejecuciones. Layerize+48.646ms (~10.7%), con rangos solapados447.135–486.310 frente a462.975–514.865. JS también aumenta, pero sus rangos se solapan. En movimiento normal Edge aumentan JS/estilo/layout/Layerize, con variación. No se presenta B como optimización ni como ausencia universal de regresiones.

Cero long tasks en60 ventanas; P95 sin diferencias claras. rAF no mide FPS presentado. Paint/Layerize son intervalos de trazas unidos por categoría, no sumables ni tiempo GPU final. JS/CDP incluye el mundo detrás del modal, UI, observador y controlador; los cambios de pausa no se atribuyen íntegramente al agua. La pausa de las animaciones SVG sí se comprueba directamente. Memoria/batería y Android físico no se midieron.

Datos completos con extremos/rangos: [results](qa/c2/evidence/results.json), [resumen](qa/c2/evidence/summary.json). Cuatro trazas representativas comprimidas (~8.8MB) quedan en test-results/p3c2-traces/, ignoradas por Git, con hashes/manifiesto en los resultados. No se incorporan trazas grandes al repositorio. La ocultación nativa intentada no produjo document.hidden en ninguno de los dos entornos; queda **no observada**, no certificada.

## Capturas y comprobaciones finales

[Catálogo de24 capturas](qa/c2/evidence/CAPTURAS.md): original/B, pausa/reducido,320×640,390×844,768×1024, Shell/Edge. Mismo avatar, barco, patos y fase; no sustituyen referencias históricas. El selector QA es alcanzable mediante scroll en pantallas estrechas; etiqueta constante y estilo pulsado existente.

Resultado final: **323/323 unitarias** (317 anteriores+6), **195/195 E2E**, **5/5 conocidas**, **5/5** del refuerzo final de geometría sobre los cinco proyectos. N04 aprobado. La pasada completa precedió a ese refuerzo, que se ejecutó después separadamente; no hubo cambios de producción posteriores. Build, sintaxis JS/Python y diff-check aprobados; [registro](qa/c2/evidence/validation.json).

Archivos de producción limitados a river-scene.js, phase-two.js y phase-two.css. Cambios de desarrollo: adaptador VM, fixture congelado del original, dos suites nuevas, instrumento/catálogo C.2 y servidor local de fixtures (propagación opcional de bandera solo para river). Sin cambios a listas de build/precaché, persistencia, game.js, rutas o colisiones. El prototipo C.1 y capturas históricas permanecen intactos.

## Decisión y siguiente paso

**Conservar B únicamente como piloto QA reversible; original sigue predeterminado. No recomendar todavía integración definitiva.** Los incrementos medidos en Edge aconsejan simplificar detalles de piedras/tablones poco perceptibles y repetir condiciones equivalentes antes de promover B. La contribución individual de esos detalles es una hipótesis, no una atribución medida. Tras revisar el arte, medir una variante simplificada con permiso; validar sesiones largas y Android físico antes de extensión. No añadir noche, efectos ni nuevos detalles en esta fase.

Riesgo de mantenimiento: las sustituciones estáticas dependen del SVG original; fixture/contratos deben revisarse ante cambios futuros del generador. La activación local temporal no es un sistema de preferencias ni un control de seguridad. No se prueban suspensión Android, autonomía ni GPU presentada. C.2 queda local, sin commit, push ni despliegue.
