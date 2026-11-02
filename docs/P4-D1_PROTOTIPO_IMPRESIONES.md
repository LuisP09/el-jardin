# P4-D.1 — Impresiones de hojas, prototipo aislado

02-11-2026, America/Mexico_City. Rama `codex/p4-d1-prototipo-impresiones`, desde5831d11. C.4 separada en **1f80409** (interacción y tarjeta normal) y C.5 en **5831d11** (diagnóstico opcional y validación). Se usó staging selectivo en índice para MEMORIA/PRUEBAS/ROADMAP, sin sobrescribir el trabajo compartido ni perder historia; diffs revisados antes de cada commit. Sin cambios ajenos, push, merge o despliegue. D.1 se entrega sin commit.

AGENTS/MEMORIA, roadmap, sistema visual/arquitectura, propuesta P4-A y reportes C.4/C.5 consultados. Skills jardin-arte-svg y jardin-qa-android aplicadas manualmente; referencias de paleta/ilustración/movimiento. No dependencias, framework, Canvas ni motor nuevos.

## Cierre humano formal C.4/C.5

La solicitud D.1 comunica seis sí: selector visible; otra hoja cambia ilustración; ampliar/volver/reiniciar funcionan; cierre correcto a Minijuegos; catarina funciona después; conservar Miradas normal. Sin observaciones. Se registra el cierre humano y se mantienen ambas actividades locales. No es aprobación de este taller, Android físico, publicación o eliminación del enlentecimiento histórico, cuya causa sigue pendiente. Los reportes históricos no se reescriben.

## Concepto y controles

Un papel con cinco lugares ligeramente desalineados y orientaciones fijas distintas. Tres hojas a elegir. No arrastre, precisión fina, tiempo, puntuaciones, fracasos, colección, desbloqueos o recompensas. No se guarda ni exporta la composición; la landing lo explica antes de entrar.

1. Entrar al taller: diálogo nativo, foco en Salir.
2. Elegir hoja: cambia el tipo activo y marca ✓/aria-pressed; todavía no coloca.
3. Elegir un lugar del papel: número/✓/borde e instrucción confirman dónde se actuará.
4. Colocar hoja añade un SVG real. En un lugar ocupado el mismo botón se llama Cambiar hoja y sustituye solo esa hoja.
5. Retirar hoja vacía ese lugar y enfoca Colocar; botón deshabilitado en lugar vacío. Repetir una colocación igual explica que esa hoja ya está allí.
6. Crear impresión: pasa a siluetas de tinta y nervaduras claras. Requiere al menos una hoja, con explicación visible mientras el papel está vacío.
7. Volver a editar recupera colores originales y conserva tipos/posiciones; puede crearse otra impresión.
8. Reiniciar vacía papel, restaura hoja/lugar inicial y enfoca la primera hoja.
9. Salir/Escape desmontan la sesión y devuelven foco a Entrar al taller. Reabrir empieza vacío.

No se añade Deshacer: cinco posiciones, sustitución/retirada y retorno reversible a edición bastan para evaluar el concepto sin historial complejo. Reiniciar es explícito y el carácter efímero se anuncia. Evaluar un único paso de deshacer en D.2 solo si la revisión lo pide; no se implementó ni se promete persistencia.

## Recursos SVG reales

|Opción|Fuente|Tratamiento exclusivo del prototipo|
|---|---|---|
|Hoja ovalada|garden-art.js gardenIcon('leaf')|Dos paths originales, sin geometría nueva|
|Hoja alargada|Misma hoja|rotate(-25) y scale(.55 1.05), conserva paths|
|Dos hojitas|gardening.js bloomSVG('sunflower',2)|Brote original, sin elipse de sombra del suelo; centrado con transform|

No se modifican hojas del mundo, brotes ni generadores. No se inventan especies ni se presenta una hoja dividida como helecho real. [Adaptador](prototypes/leaf-prints/art.mjs). La impresión conserva geometrías y transforma solo fill/stroke: tinta#6e9270, nervaduras/papel#f6f4ed. Papel con borde#b6a482 y tres trazos discretos#e2dac4; fondo#dce2c7/#e2e8d3, texto#293f38, foco#3c5745, controles#f1ecd9. La base procede de colores existentes del jardín; #e2e8d3 y #e2dac4 son lavados locales del prototipo para superficie/fibras, no variables nuevas del juego. Estados deshabilitados usan neutros locales#657165/#ece8dc. Son decisiones de muestra para revisión humana; Georgia/Arial locales.

Impresión positiva estática, sin máscaras, filtros, gradientes, simulación física o textura animada. La transición es el cambio explícito de representación y mensaje. No necesita pausa y funciona igual con movimiento reducido; no hay animaciones/timers/rAF del componente.

## Arquitectura y aislamiento

`docs/prototypes/leaf-prints/`:

- model.mjs: catálogo/posiciones, composición, selección, edición/impresión, reinicio/cierre y snapshots independientes.
- art.mjs: adaptador de dos generadores reales; no depende de controladores.
- impressions.mjs: renderer, controles delegados y ciclo de vida; mountImpressions(root,{onExit})/dispose. Un AbortController libera dos listeners locales; cero listeners globales.
- prototype.mjs: launcher/diálogo/foco de salida; no duplica otro renderer.
- styles.css/index.html: presentación independiente, sin importar CSS global del juego.
- serve.py: servidor read-only loopback, allowlist del prototipo y solo garden-art/gardening/gardening-core. No sirve app/game/phase-two/pwa/restore.
- playwright.config.mjs/prints.spec.mjs: batería independiente; no se cambia el runner del juego.
- review.mjs: captura adicional de impresión móvil mediante controles reales.
- tests/leaf-prints.test.mjs: contrato puro del modelo y geometrías/arte.

Una definición por tipo y use por hoja/preview; IDs de instancia únicos. Cinco posiciones fijas sin colisiones/rutas o vínculos al mundo. No storage, datos reales, progreso ni llamadas al juego. No aparece en Minijuegos/Ajustes, build, worker ni workflow. No se duplica catarina/Miradas. Una integración futura deberá acotar el CSS de landing y adaptar el host; no copiar toda esta página al juego.

[Auditoría de fuentes](prototypes/leaf-prints/source-audit.json):las50 fuentes públicas de C.4/C.5 permanecen idénticas. Build esperado bffab96fb44b5ad6, sin incluir el prototipo.

## Revisión local

Desde raíz: `python -u -X utf8 docs/prototypes/leaf-prints/serve.py --port 4462`.

[URL del taller](http://127.0.0.1:4462/) → Entrar al taller. El servidor solo escucha127.0.0.1; no es acceso desde otro celular. No escribe datos en el origen ni inicializa partidas; usarlo para la revisión aislada. La aceptación artística/funcional de D.1 corresponde al usuario.

## Validación inicial y correcciones

11/11 unitarias nuevas; npm test373/373 (362 anteriores +11). Prototipo final24/24 Shell y24/24 Edge, cuatro escenarios por cada uno de320×640,390×844,412×915,640×320,844×390,768×1024. Primera revisión parcial:3/8, cinco fallos por colisión de data-leaf/data-spot del root con botones; corregido en fuente a data-selected-leaf/data-selected-spot, sin reducir las aserciones de conteo/foco. Segunda parcial8/8. Revisión visual detectó papel cortado en320: ajuste acotado al prototipo y nueva aserción de papel completo; finales24/24 Shell22.4s yEdge30.7s,0 retries. Resultados iniciales/finales locales separados en test-results/p4d1-*. No se aumentaron timeouts.

Pruebas: selección/posición no colocan silenciosamente; reemplazo/retirada reales; tipos y posiciones de las cinco colocaciones conservados al imprimir; SVG de defs cambia de verdad, geometrías se conservan; volver a editar recupera el arte original; reset/cierre/reapertura/foco; teclado, touch, reducido; safe areas simuladas, objetivos44px, footer/cierre visibles y sin overflow; root vacío y listeners0 tras abort; medición de reposo300ms con0 mutaciones (ventana de medida, no espera para ocultar una carrera); spy de Storage sin escrituras y sentinel intacto; sin importar controladores del juego.

Los resultados cerrados se detallan a continuación. No se reinterpretan como resueltos los antecedentes de enlentecimiento de catarina.

## Límites y D.2

Android físico, TalkBack, escala del sistema/notch/Atrás reales no ejecutados. Emulación y teclado no sustituyen esas pruebas. No se afirman efectos terapéuticos ni mejoras FPS. Sin exportación ni persistencia. Riesgo artístico: comprobar que la variante alargada y los nervios de tinta se distinguen a escala pequeña; la forma y los números del papel aún son materia de evaluación humana.

Proponer D.2 solo tras revisar contraste de la impresión, reconocimiento de las tres opciones, respuesta de cada control y comodidad del papel. Refinar únicamente el prototipo según esa respuesta y mantenerlo aislado antes de plantear piloto QA. No añadir hojas, historial/exportación ni tarjeta normal por defecto.

## Cierre de validación

|Batería|Resultado|
|---|---|
|npm test|373/373;362 anteriores +11 nuevas|
|npm run test:e2e, primera completa del juego|335/335,18.0min,0 fallos/retries/omitidas|
|Miradas dentro de la completa|30/30|
|Catarina dentro de la completa|95/95|
|npm run test:e2e:known|5/5,9.8s; N04 incluido|
|Prototipo final Shell|24/24,22.5s|
|Prototipo final Edge|24/24,32.3s|
|Captura adicional por controles reales|Correcta, impresión móvil390|
|npm run build|bffab96fb44b5ad6, sin cambios públicos|
|Sintaxis de módulos y servidor, git diff --check|Correctos|

[Resultados compactos](prototypes/leaf-prints/validation.json), [medidas responsive](prototypes/leaf-prints/responsive.json). Primera parcial3/8 y segunda8/8 se conservan, además de la primera completa24/24 por navegador y las revalidaciones finales. No se relajan aserciones ni se suben timeouts. Los refinamientos finales aseguran foco visible dentro del cuerpo al reiniciar y proporción SVG/HTML congruente; una comprobación adicional a600×1000 verifica anclaje de todos los lugares con error menor a1 CSSpx. No cambia el modelo del juego ni su runner.

## Capturas y coste acotado

Siete capturas nuevas, sin sustituir catálogos anteriores:

- [Pantalla inicial320](prototypes/leaf-prints/evidence/320x640-initial.png).
- [Selección390](prototypes/leaf-prints/evidence/390x844-selected.png).
- [Composición parcial412](prototypes/leaf-prints/evidence/412x915-partial.png).
- [Composición completa768](prototypes/leaf-prints/evidence/768x1024-full.png).
- [Impresión móvil390](prototypes/leaf-prints/evidence/390x844-impression.png).
- [Impresión en horizontal640](prototypes/leaf-prints/evidence/640x320-printed.png).
- [Edición posterior en horizontal844](prototypes/leaf-prints/evidence/844x390-edited.png).

Conteos SVG en estados medidos29–34 incluyendo las cuatro raíces SVG (tres previews y papel);3 definiciones compartidas,0 filtros,0 animaciones. El cambio a tinta conserva los use y la geometría, no reconstruye una escena del mundo. Ventanas de reposo300ms:0 mutaciones. Al desmontar, root vacío y0 listeners locales; ningún timer/rAF/MQL global del componente. El launcher conserva sus manejadores de página, registrados una vez. No se midió heap ni FPS, no se afirma mejora de rendimiento Android.

Storage simulado/sentinel intactos en cada escenario; sin nuevos guardados o integración con progreso. Test de importaciones confirma que no se cargan game/app/phase-two/catarina/Miradas/pwa/restauración. Servidor permite exclusivamente la muestra y sus tres dependencias de arte. La impresión es independiente del jardín publicado y funciona sin conexión externa, sin registrar worker propio.

## Estado de entrega

C.4 y C.5 cerradas humanamente por la solicitud recibida y preservadas en1f80409/5831d11. D.1 permanece sin commit en codex/p4-d1-prototipo-impresiones. Prototipo aislado listo para revisión humana de concepto, arte y controles; no está aprobado para una entrada normal o piloto en el juego. Sin push, merge a main, despliegue o dependencias nuevas. Históricos de latencia/renderer conservados; Android físico/TalkBack pendientes.

Las25 referencias históricas regeneradas se archivaron en test-results/p4d1-regenerated-historical y se repusieron byte a byte desde5831d11. MEMORIA conserva todo su historial y registra la aceptación humana posterior.
