# P3-D.3 — consolidación y aceptación de mochila

30-10-2026, America/Mexico_City. Rama codex/p3-d3-consolidacion-mochila. D.2 revisada y guardada exclusivamente en **a8b7566**: bloque CSS acotado,15 E2E y documentación/evidencias. Se revisaron los pendientes de Git; no había cambios ajenos. D.3 no promueve ni publica y permanece sin commit para revisión.

AGENTS/MEMORIA, D.1/D.2, referencias/capturas responsive, pruebas existentes y skill jardin-qa-android consultadas manualmente. Esta consolidación no abre nuevos diseños ni traslada estilos de otros paneles.

## CSS: revisión de especificidad y cascada

El bloque P3-D.2 permanece intacto; no se encontró inicialmente una razón para refactorizarlo. Se revisan las declaraciones junto a las reglas previas y las medidas de navegador, no por intuición.

| Regla/grupo | Especificidad/relación | Evaluación |
|---|---|---|
| #backpack #map-destinations strong |(2,0,1), superior a #map-destinations strong de breakpoints350/600 | Mantiene14px sin alterar encabezados globales |
| Descripción de destino |Dos IDs y pseudo-clases del hijo; solo mochila |13px/wrap/color; no afecta span de otras actividades |
| Notas/encuentros y pie |#backpack más clase/ID, frente a clases genéricas |13px/12px; conserva textos y sus resultados de guardado |
| Pestañas |#backpack .inventory-tabs button=(1,1,1) | Vence font11/12px genérico, conserva48px mínimo y wrap; reglas base aún sirven a otras pestañas como personalización |
| Media max-width380 |Mismo scope y posición posterior | Una columna y distribución interna, sin eliminar destinos; fuera de380 siguen dos columnas |
| Nombres/span repetidos en media |Tipografía base y placement de grid en media son propiedades distintas | Duplicación de selector intencional, no declaraciones idénticas accidentales; no se eliminan reglas compartidas |
| html #backpack |(1,0,1) frente a #backpack=(1,0,0) | Clamps de safe area/visible-height prevalecen sin cambiar variables globales; altura corta original queda acotada |
| #backpack button:focus-visible |(1,1,1) |3px/offset3px oscuro sobre papel; no modifica caja/hitbox |
| #backpack .menu-close:focus-visible |(1,2,0), superior al foco de botón | Solo cambia a crema sobre verde, hereda ancho/offset; no se debe fusionar con color de contenido |

No hay !important nuevo, variables :root nuevas, display que exponga paneles hidden, animaciones/filtros o handlers nuevos. [hidden] conserva su protección existente. Las media queries de600/350/480 anteriores permanecen porque afectan otros componentes. La especificidad alta está deliberadamente acotada a mochila y debe conservarse como riesgo de mantenimiento; no se extrapola como sistema de estilos global.

Scroll: se conserva el cuerpo minmax(0,1fr)/overflow:auto y pie separado. La tipografía mayor reduce espacio útil (D.2 midió412→403px en320), con más scroll. No se esconde contenido ni se promete que todas las acciones quepan a la vez. Safe areas se validan con valores de escritorio0 y reservas sintéticas; no se certifica un recorte físico.

## Traza inicial D.2: síntoma y límites

Se revisó la traza original conservada y su SHA256, no una reproducción visual inventada. [Resumen y extracción reproducible](qa/d3/evidence/trace-review.json), script qa/d3/trace-review.py. El archivo zip permanece en test-results, ignorado por Git.

El caso tests/e2e/river-pilot.spec.mjs original1366 falló en la espera de `riverFinds.includes('shell')` durante5s, después de foco y Enter sobre el hallazgo. No reporta Target crashed ni evento de crash del navegador. Esto **no es la misma condición** que D.1 (espera de llegada anterior), aunque pertenece al mismo escenario largo.

Tuplas explícitas de snapshots muestran llegada al portal(400,109.019) antes de Enter y después movimiento descendente por puente hacia la concha. La última muestra está en(181.590,321.143), frente a destino(170,322), a **11.621 unidades**. El avatar no estaba congelado en el origen ni parece haberse ignorado Enter. Según riverLoop, añadir el hallazgo/guardar ocurre cuando termina la ruta; el flag pendiente es consistente con no haber llegado todavía en esa muestra.

Son snapshots delta parciales tomados durante acciones/polls, no cada frame ni una medición de rAF/FPS. El límite dt=.05 de riverLoop puede hacer depender el avance de la disponibilidad de callbacks, pero la traza no demuestra la cadencia completa, CPU o bloqueo de cada frame. Por tanto, no se atribuye causalmente el retraso a navegador, carga, CSS, persistencia ni un bug funcional confirmado. **Clasificación: fallo observado de espera de la prueba; causa raíz indeterminada**, con evidencia favorable a trayecto aún en curso. No se declara pérdida de datos, fallo de guardado, corrección del renderer de C.4 o problema resuelto.

La comprobación de reproducibilidad de D.3 mantiene el caso inalterado y los límites existentes; resultados se registran por separado de los históricos. No se amplía una batería de benchmarks del río ni se cambia lógica para obtener verde.

## Android físico

Consulta actual de lectura: PnP funciona,0 coincidencias de dispositivos Android/ADB/MTP/marcas consultadas; adb no está en PATH ni en ruta estándar SDK. [Registro](qa/d3/android-access.json). No confirma que no exista un teléfono, sino que no hay sesión física autorizada/accesible confirmada por estas herramientas. No se instala ADB ni se inicia conexión/LAN.

| Lista manual cuando exista acceso autorizado al build77d6327a9f54559b | Estado |
|---|---|
| Registrar modelo, Android, navegador/PWA, fuente/escala y versión real probada | No ejecutado |
| Abrir/cerrar mochila, tocar cuatro tabs y recorrer todos los botones por scroll | No ejecutado |
| Destinos y regreso; mapa horizontal y ajustes sin acciones perdidas | No ejecutado |
| Orientación, barras del navegador, safe areas y notch real | No ejecutado |
| Escala de texto/zoom propios del sistema y lectura de estados | No ejecutado |
| Cierre/Atrás, retorno de app y teclado en diario intacto | No ejecutado |
| TalkBack: nombre del diálogo, orden/estado de tabs y foco al salir | No ejecutado |

Usar datos ficticios/origen autorizado; no sembrar fixtures sobre partidas reales. No confundir la versión pública antigua con este build local, que no se ha publicado. Las simulaciones posteriores no aprueban ninguna fila física.

## Revisión responsive y accesibilidad de navegador

Chromium Headless Shell156.0.8078.4, Windows, escala1, fuentes remotas interceptadas (fallback offline), contextos aislados con touch simulado/datos ficticios. Sin benchmarks concurrentes. [24 muestras y9 comprobaciones adicionales](qa/d3/evidence/results.json); [galería e instrucciones](qa/d3/README.md). Se consultó manualmente jardin-qa-android.

| Viewport CSS px | Caja mochila (ancho×alto) | Cuerpo visible / scroll total en Rincones |
|---|---|---|
| 320×640 | 296×616 | 403 / 994 px |
| 390×844 | 366×820 | 614 / 889 px |
| 412×915 | 388×891 | 685 / 881 px |
| 640×320 | 616×296 | 110 / 626 px |
| 844×390 | 720×366 | 188 / 626 px |
| 768×1024 | 720×720 | 508 / 626 px |

Las24 muestras no presentan overflow horizontal en documento, mochila o contenido de controles medidos. Todos los controles visibles medidos tienen al menos44×44px; cierre44×44, tabs mínimo48px (320:64.5×54.78), destinos320:266×76. La columna de icono44px no es un control independiente. Tipografías: información12px, destino14px/19.6, descripción13px/19.5 y tabs13px. Pie #3c5745 sobre #e2dac1 ≈5.69:1: contraste concreto, no certificación de toda la UI. Pista serif y ceja decorativa conservan su estilo previo.

Se verificaron cuatro pestañas, panel activo visible/inactivos ocultos, nombre accesible «Mi mochila», Home/flechas, foco cierre→tab activo→destinos y Escape en seis tamaños. La suite existente comprueba apertura/cierre, destinos con movimiento, ajustes/audio/ayuda, mapa horizontal y focos oscuro/crema. No es auditoría integral de lectores de pantalla.

32 PNG nuevas:24 normales,4 de foco390,3 de texto/zoom/scroll390 y1 de reservas844. Inspección visual de320/390, horizontal640, foco Ajustes, texto200 y reservas844. Antes/después D.2 intacto. [320](qa/d3/evidence/320x640-places-consolidated.png), [390](qa/d3/evidence/390x844-places-consolidated.png), [horizontal](qa/d3/evidence/640x320-places-consolidated.png), [foco](qa/d3/evidence/390x844-settings-consolidated-focus.png), [texto200](qa/d3/evidence/390x844-consolidated-text200.png), [safe sintética](qa/d3/evidence/844x390-pilot-safe.png).

Texto200 duplica temporalmente párrafos/nombres/tabs y añade un nombre ficticio largo; conserva wrap/scroll sin overflow de documento/panel. El cuerpo mide537px y scroll1656px: crece mucho la navegación vertical. Las tabs parten palabras, sin acciones ocultadas; no se afirma comodidad equivalente a texto normal. Zoom CDP2× comprueba ampliación visual, no gesto físico. Reservas16/20/28/16 sustituyen env solo en QA: caja720×330, cuerpo152px, sin overflow; no notch real. Seis flujos touch/reduce/teclado cierran con Escape y sin animaciones CSS corriendo en mochila.144 nodos en cada muestra normal, sin componentes nuevos/reconstruidos. Cero pageerror recogidos; no significa ausencia de toda advertencia de consola.

## Pruebas y regresiones

| Ejecución D.3 | Resultado inicial | Observación |
|---|---|---|
| npm test |324/324 | Sin modificar unitarias |
| npm run test |324/324 | Comando solicitado por separado |
| npm run test:e2e |210/210;482.85s |0 omitidas/inesperadas/flaky, primera suite D.3 completa |
| Río original1366, repeat-each2 |2/2;15.99s | Dos repeticiones inalteradas y acotadas |
| npm run test:e2e:known |5/5;8.46s | Incluye N04; no sustituye suite estable |
| Revisión D.3 |24 muestras+9 comprobaciones |32 PNG,0 pageerror |
| npm run build |Correcto,77d6327a9f54559b | Misma versión que D.2 |
| Sintaxis / git diff --check |Correctos | Instrumento JS/Python; sin JS producción modificado |

Reportes completos separados en test-results/p3d3-full-results.json, p3d3-river-repeat-results.json y p3d3-known-results.json (ignorados), con logs. [Resumen versionable](qa/d3/evidence/validation.json). No se modifican324 unitarias,210 E2E, aserciones, timeouts ni configuración. Aviso Node FORCE_COLOR/NO_COLOR no es fallo funcional.

N04: blur/click, bloqueado/foco/reducido, copas y suite conocida aprobados sin desplazamiento. Mapa horizontal accesible; diario/audio/ayuda/destinos pasan pruebas existentes. Río original predeterminado y piloto B conservado. Sin cambios a persistencia, formato, flores, vegetación o mundo. Artefactos históricos regenerados por suites archivados en test-results/p3d3-regenerated-historical y repuestos a HEAD; no se sustituyen referencias.

## Decisión y riesgos

**Conservar D.2 sin ajustes en desarrollo.** No se encontró defecto CSS reproducible que justifique corregir/refactorizar. Aceptación acotada de navegador y alcance, no publicación ni aprobación Android.

- Confirmado: más scroll por legibilidad, especialmente640×320/texto aumentado; no acciones ocultadas.
- Histórico: fallo de espera D.2 y cierre renderer C.4 son distintos. No reproducidos aquí; causas pendientes. Las repeticiones verdes no los cierran.
- Pendiente: Android, TalkBack, IME, Atrás, notch y escala de texto físicos; checklist anterior no ejecutado.
- Mantenimiento: alta especificidad acotada a mochila; no extrapolar a reglas globales.

Siguiente paso: revisión física autorizada de mochila. Después elegir una interfaz distinta D.1 (por ejemplo audio/ayuda y nombres accesibles) con alcance propio. No extender CSS al diario ni reabrir microoptimización del río.

Archivos D.3: este informe; MEMORIA.md, PRUEBAS.md, ROADMAP.md; docs/qa/d3 con instrumentos, galería,32 PNG, medidas, resumen de traza, validación y sondeo Android. SISTEMA_VISUAL no cambia porque se conserva el contrato D.2. Código/pruebas originales intactos respecto a a8b7566. D.3 sin commit, push ni despliegue.
