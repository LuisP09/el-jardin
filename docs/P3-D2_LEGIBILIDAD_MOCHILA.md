# P3-D.2 — integración piloto de legibilidad y mochila

30-10-2026, America/Mexico_City. Rama codex/p3-d2-legibilidad-mochila. D.1 revisada y guardada exclusivamente en **c89b5cd**: prototipos/documentos/evidencias y registro de fallos, sin cambios públicos. D.2 queda sin commit/push/publicación.

Leídos AGENTS/MEMORIA, skills jardin-arte-svg y jardin-qa-android por consulta manual, informe/prototipos/capturas D.1, hoja game-menus.css, index y pruebas E2E. Los problemas conocidos de renderer C.4 y recorrido original D.1 permanecen registrados, no se consideran resueltos por esta integración.

## Selección y alcance

**Único archivo de producción modificado: game-menus.css**, bloque final delimitado P3-D.2. No hay cambios en JavaScript, HTML, normalizadores, persistencia, formatos, eventos ni contenido. Todos los selectores nuevos se limitan a #backpack o html #backpack. Se reutilizan var(--menu-ink), marco de madera/papel e iconos existentes; no cambia la fuente global.

| Mejora integrada | Medida/decisión |
|---|---|
| Nombres/descripciones de destinos |14px/13px y line-height1.4/1.5; tinta del menú; wrap de palabras largas sin truncar |
| Notas de paseo/encuentros |13px/1.6, únicamente dentro de mochila |
| Pie de guardado |12px/1.5 en lugar de9–10px; #3c5745 sobre #e2dac1, mejora de contraste |
| Pestañas |13px, mínimo48px alto, padding horizontal4px; espacio para Rincones, wrap disponible con escala de texto |
| Destinos≤380px |Una columna, columna para icono44px y texto en dos filas; mínimo76px; todos los botones siguen presentes |
| Foco |Outline3px y offset3px: tinta del menú sobre papel y crema #f5e8c6 para el cierre sobre cabecera verde, solo mochila |
| Límites de pantalla |Marco fijo con insets env(safe-area-inset-*), máximos acotados por visible-height y márgenes24px; solo mochila |

Títulos principales ya legibles se conservan. Las tarjetas/tabs mantienen IDs, roles, nombres y orden DOM; no se añaden elementos funcionales. Más texto legible puede exigir más scroll: se acepta explícitamente. No se ocultan inventario, destinos, ajustes ni acciones.

## Decisión de activación

El piloto se aplica al build **local** sin selector en producción: el mismo menú mantiene una sola lógica y no necesita otro estado funcional para corregir lectura. La organización es una regla responsive de≤380px, reversible con el bloque CSS/Git. La publicación actual no cambia.

Para comparar antes/después, el servidor local reconoce preview=1&backpack-original=1 y carga exclusivamente la CSS congelada de D.1. No interpreta la bandera el juego, ni se guarda preferencia; cerrar/reabrir la mochila conserva sus mecanismos existentes. [Guía](qa/d2/README.md). Copia de referencia verificada contra c89b5cd. Evitar restaurar archivos completos sobre cambios ajenos al revertir; retirar solo bloque autorizado y sus pruebas asociadas si se decide no conservarlo.

## Mejoras descartadas o diferidas

No se integran estilos de diario, toolbar N04, estados compartidos, audio, ayuda, bienvenida ni header genérico; no se traslada completa la CSS de D.1. Los nombres accesibles de Ayuda/Audio siguen como deuda separada. No se alteran comportamiento ni anuncios de lectores de pantalla. No cambia río original/piloto ni mundo/cámara/rutas. No se añaden filtros, animaciones, transiciones o controladores.

## Pruebas específicas

Se conserva la suite324 unitaria/195 E2E. Nuevo tests/e2e/backpack-legibility.spec.mjs: tres casos×cinco proyectos=15 regresiones, total210 E2E en la suite principal. Comprueban medidas tipográficas/táctiles, columnas, inventario de destinos, teclado Home/End/flechas, touch, cierre/Escape, apertura y selección de destino, mapa horizontal640×320/844×390; presión de nombre largo y texto200%; y aislamiento de diario/audio/ayuda mediante sus estilos/controles originales. Sin modificar las195 pruebas anteriores, aserciones, retries o timeouts.

Ejecución focalizada inicial:15/15 aprobadas. Las pruebas principales incluyen los seis tamaños solicitados mediante retratos y rotaciones explícitas, más el escritorio existente. La evidencia visual complementa estados de las cuatro pestañas, foco, scroll, zoom y safe area.

## Evidencia responsive y medidas

[Galería antes/después](qa/d2/index.html), [datos crudos](qa/d2/evidence/results.json).48 capturas de cuatro pestañas×seis tamaños×dos versiones, más foco390, scroll/texto largo/escala200%, zoomCDP2× y safe area adicional. La referencia y el piloto usan el mismo build/controladores; solo cambia la hoja de menú mediante el servidor QA. Referencias anteriores intactas.

- En320×640: pie9→12px, tabs65×46→64.5×54.8px (más de48px por wrap entre palabras). «Rincones» se conserva completo; «Mis cosas» puede ocupar dos líneas.
- Nombres de destino11–13→14px según breakpoint; descripciones9–10→13px. Columna de icono44px en tarjetas estrechas, conservando el icono original (puede medir41px por su regla móvil, no es el objetivo táctil).
- La superficie pulsable es la tarjeta: mínimo76px alto y≥44px ancho; tabs≥48px/cierre44px. Se verifican con E2E, no se toma un SVG decorativo como área táctil.
- Pie #77805f/#e2dac1≈2.98:1 antes; #3c5745/#e2dac1≈5.69:1 después. Cálculo de pares opacos; no certifica todos los fondos/estados ni lector de pantalla.
- En320, cuerpo visible de Rincones412→403px y contenido desplazable881→994px. La mejora de lectura cuesta más scroll, no se ocultan botones. En horizontal el espacio sigue limitado: conservar scroll y accesos es prioritario.
- Las48 muestras normales no presentan overflow horizontal del panel/documento. Bajo nombre ficticio largo sin espacios y texto informativo200% en390, la referencia tiene overflow interno y el piloto no; no se presenta como un fallo de destinos reales, que no tienen ese nombre.
- Se conserva cantidad de nodos, IDs, nombres, controles, regiones de estado y acciones en los pares. Foco por teclado real, no un borde simulado; la selección de tab se devuelve a la pestaña comparada antes de la captura.
- Zoom2× es Emulation.setPageScaleFactor con visualViewport.scale=2 y restablecimiento posterior. No equivale a zoom físico Android; la magnificación requiere pan, no se promete que todo el menú quepa simultáneamente.
- Safe area844×390: se reutiliza la regla real sustituyendo env por reservas QA top16/bottom20/left28/right16. Marco piloto x68,y28,720×330; respeta esas reservas. No es un notch físico ni una validación de todos los dispositivos.

Sin nuevos nodos funcionales, filtros, transiciones o animaciones. No se atribuyen mejoras de FPS a estas medidas; no se reabre la investigación de rendimiento del río.

## Resultados de validación

324 unitarias en npm test y324 en npm run test;15/15 nuevas E2E en pasada focalizada inicial.

Suite completa **209/210 iniciales**, sin aserciones relajadas. Las15 nuevas pasan y de las195 anteriores pasan194. Falla el caso original de río en1366×768, tests/e2e/river-pilot.spec.mjs:21: no se observó `riverFinds.includes('shell')===true` durante5s después de activar el hallazgo por teclado. El recorrido previo del mismo test sí había completado sus aserciones. No es un cierre de renderer ni el mismo punto de espera que D.1 (llegada al destino anterior).

Repetición exclusiva e inalterada: **1/1** aprobada. Casos conocidos: **5/5**. No convierte la primera pasada en210/210. Se conserva JSON, screenshot y traza en test-results/p3d2-full-results.json y p3d2-first-failure/river-original-1366. Riesgo confirmado de intermitencia del escenario largo en suites completas; causa pendiente, sin atribución automática a carga, CSS o mecánicas. No se aumenta timeout ni se modifica el río para pasar. El renderer de C.4 no se volvió a cerrar aquí, pero su causa sigue abierta.

N04 aprobado: pruebas existentes mouse/touch durante blur guardan y conservan la nota, sin desplazamiento. Nuevas pruebas verifican hint11px/editor16px de diario, audio11px y Apagar deshabilitado, ayuda con cierre absoluto: **no se integraron las otras interfaces de D.1**. Mapa gráfico accesible en640×320/844×390 con apertura/cierre, mochila y selección de destino funcionales. Río original predeterminado y piloto intacto según sus regresiones previas y ausencia de cambios a sus fuentes.

## Limitaciones y recomendación

Android físico, TalkBack, IME real, notch y fuentes reales del teléfono no ejecutados. Fuentes de respaldo offline y touch/zoom/safe areas simulados se registran separadamente. La escala200% duplica texto informativo/pestañas de QA, no todo el escalado del sistema ni los iconos. No afirmar accesibilidad exhaustiva o aprobación de Isis.

Conservar el piloto CSS local para revisión. Antes de integración definitiva/publicación: revisar en el Android destinatario los cuatro tabs, scroll y destinos, orientación, texto ampliado, safe area, cierre/Atrás y lectura de estados. Usar datos ficticios en origen autorizado; no reemplazar partidas reales con fixtures. Registrar las intermitencias E2E por separado antes de declarar estable la suite completa.

No ampliar en D.2 a diario/audio/ayuda/bienvenida ni a otras propuestas; no copiar la hoja D.1 completa. Si se aprueba, mantener el cambio pequeño y trasladar/ordenar reglas solo de mochila en una fase autorizada, sin perder la reversión ni alterar handlers. No publicar automáticamente.

[Registro compacto](qa/d2/evidence/validation.json). MEMORIA, SISTEMA_VISUAL, PRUEBAS y ROADMAP actualizados. Archivo de producción: game-menus.css. Archivos de desarrollo: nueva suite mochila, docs/qa/d2 (servidor, referencia CSS, instrumento, galería/evidencias) y este informe. No nuevos archivos públicos/precache/workflow; la hoja ya estaba incluida y su versión de build se recalcula. D.2 sin commit/push/publicación.

Revisión de foco: un primer contorno uniforme oscuro se distinguía poco sobre la cabecera verde. Se corrigió solo el color del cierre a crema existente y se reforzó la nueva prueba para verificar ambos colores computados.15/15 focalizadas aprobaron de nuevo; unitarias324/324 en ambos comandos sobre esa versión final. La pasada completa final posterior se registra separadamente, conservando la inicial209/210 y su repetición.

## Cierre sobre la versión final

Pasada completa final posterior al ajuste de foco: **210/210**, cero fallidas/omitidas/flaky y sin retries configurados. Casos conocidos repetidos sobre esa versión: **5/5**; focalizadas reforzadas15/15 y unitarias finales324/324 en ambos comandos. La ejecución inicial209/210 y repetición1/1 siguen conservadas; una pasada verde no resuelve por sí sola la causa de la intermitencia histórica. Build final **77d6327a9f54559b**, sintaxis JS/Python y git diff --check correctos.
