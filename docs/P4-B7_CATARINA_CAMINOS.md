# P4-B.7 — El caminito de la catarina · piloto QA

01-11-2026, America/Mexico_City. Rama `codex/p4-b7-catarina-caminos`, desde B.6 revisada y guardada exclusivamente en **7297f4f** (documentación, guía,6 capturas/evidencias; sin producción). No había cambios ajenos. B.7 no se commitea ni publica.

## Evaluación humana recibida y decisión

La nueva solicitud contiene una respuesta humana explícita a la revisión B.6:

| Pregunta sobre la versión de mariposa | Respuesta recibida |
|---|---|
|Se entiende qué hacer|Sí|
|La mariposa se distingue|Sí|
|El movimiento es agradable|Sí|
|Las flores se reconocen|Sí|
|La experiencia es tranquila|Sí|
|Se entiende cómo salir|**No**|
|La repetiría|Sí|

Petición de diseño: «Agregar más plantas para que se puedan armar patrones o caminitos para que tenga más movimiento entre las plantas y en lugar de mariposa que sea una Catarina».

Se prioriza esa decisión: nueva catarina, composición y salida con texto visible. Las seis respuestas positivas corresponden al piloto anterior; **no se trasladan automáticamente a la nueva experiencia**. Los informes B.6 anteriores conservan el estado al cerrar esa fase (respuestas entonces pendientes); esta entrada registra la respuesta posterior. La versión completa anterior está recuperable en Git7297f4f y sus evidencias B.4/B.6 siguen intactas.

AGENTS/MEMORIA, B.6, arquitectura, sistema visual, mecánicas y pruebas consultados. Skills jardin-arte-svg y jardin-qa-android consultadas manualmente y aplicadas, con referencias reales de paleta/ilustración/movimiento/componentes. Sin instalaciones o delegación.

## Acceso local y uso

```powershell
npm run build
python -u -X utf8 docs/qa/p4b7/serve.py --port 4382
```

Guía y comparaciones: http://127.0.0.1:4382/revision/

Abrir la muestra: http://127.0.0.1:4382/revision/iniciar

Destino del enlace: `/?preview=1&qa=world&clear-wings-pilot=1`. Mochila → Ajustes → **Probar El caminito de la catarina (QA)**. El servidor de desarrollo reutiliza el inicializador B.6: solo crea datos ficticios cuando el origen está vacío; no reemplaza una partida existente ni toca el sitio publicado u otros puertos. No importar una copia personal a este origen. El gate sigue exigiendo loopback + preview + flag; no existe nuevo destino ordinario.

1. Elegir Girasol, Margarita, Hojas verdes o Plantita.
2. Tocar lugares numerados para colocar o cambiar plantas.
3. Para mover: Mover planta → origen ocupado → destino. Si está ocupado, se intercambian.
4. Para retirar: Retirar planta → lugar. Elegir de nuevo un tipo vuelve al modo de colocar.
5. Invitar a la catarina y observar el recorrido; se puede pausar/reanudar y editar mientras camina.
6. Ideas de camino ofrece Línea, Curva, Zigzag y Círculo, que sustituyen solo la composición de esta sesión.
7. Con movimiento reducido, Siguiente planta visita los lugares mediante pasos discretos voluntarios.
8. Volver a empezar vacía la composición. **← Volver a Ajustes** y Escape salen libremente.

## Composición y rutas

Nueve posiciones fijas, rejilla3×3 en una superficie SVG600×420. Capacidad máxima9 plantas. Los cuatro tipos son visuales de sesión, sin crecimiento, cuidados o cambios de jardinería normal:

- Girasol y Margarita reutilizan bloomSVG etapa3, sin modificar el generador.
- Hojas verdes reutilizan bloomSVG etapa2 como ilustración.
- Plantita reutiliza gardenIcon('leaf') y un tallo sencillo.

Colocar en un lugar ocupado cambia su tipo sin duplicarlo en el orden. Mover a vacío lleva la planta y su turno; mover a ocupado intercambia ambos contenidos y sus posiciones en la secuencia. Retirar elimina únicamente ese lugar del camino. No se exige arrastrar con precisión: todos los lugares y herramientas son botones HTML con etiqueta y acceso mediante teclado.

El orden de colocación forma la ruta. Las ideas son deterministas:

| Patrón | Lugares | Propiedad |
|---|---|---|
|Línea|4→5→6|3 plantas|
|Curva|7→4→2→3→6→9|6 plantas|
|Zigzag|1→4→2→5→3→6|6 plantas|
|Círculo|1→2→3→6→9→8→7→4→1|8 plantas,9 visitas; ronda aproximada al perímetro de la rejilla|

No hay búsqueda de rutas compleja. Las ideas usan el tipo elegido; se pueden mezclar después manualmente. Editar un círculo lo convierte en composición libre. Cambiar tipo en la paleta por sí solo no cambia el camino ni cancela la caminata.

## Catarina y movimiento

SVG nuevo inline en clear-wings.js: cuerpo rojo#bb5145, puntos/cabeza/trazo oscuro#28352e, luz suave#df8571; seis puntos, seis patas y dos antenas, sin filtros/gradientes/partículas ni IDs SVG compartidos. Son decisiones nuevas documentadas, no supuestos valores preexistentes del jardín. Se conservan papel/verdes y las flores canónicas.

Una animación WAAPI finita de transform por tramo, en coordenadas del tablero: distancia/160 unidades por segundo +420ms de descanso al llegar. El último tramo del keyframe mantiene la posición durante la pausa natural; no hay rAF o timers propios, ni aleteos/vuelos. Orientación en un grupo hijo al comenzar cada tramo. La velocidad de esas coordenadas no es velocidad del personaje del mundo ni una medición de FPS.

Al terminar un tramo, el modelo valida su ticket y avanza al siguiente; círculo acaba una vez, no es bucle infinito. Cambiar composición cancela la animación vigente, lee su transform visible y replantea desde allí; invalida las llegadas anteriores. Se conserva como máximo una animación y una catarina. Si se retiran todas las plantas, se detiene donde está; solo el reinicio explícito vuelve al punto de partida.

Pausa manual, anfitrión y visibilidad independientes. Movimiento reducido cancela el desplazamiento continuo y presenta cada waypoint mediante Siguiente planta; no elimina patrones o edición. Salir aborta listeners, retira el MQL, cancela la animación y vacía el montaje. No se guardan plantas, orden, modo, patrón, pausa de sesión ni nuevos datos.

## Arquitectura y archivos

- clear-wings-core.js conserva la máquina createClearModel con su contrato anterior por defecto, ampliando únicamente las opciones de selección. createPathModel la reutiliza para pausa/visibilidad/tokens/cierre; añade composición y ruta puras, sin DOM/timers/Storage. No existe otra máquina paralela de ciclo de vida.
- clear-wings.js separa arte, drawComposition, render de controles, planificación de tramos y dispose. Los botones/9 grupos de plantas se construyen una vez. Solo cambia el SVG del lugar cuyo tipo cambió; la ruta se dibuja cuando cambia la revisión.
- clear-wings.css mantiene el alcance .cw/data-place=clearWings. Agrupa tablero/Invitar/Pausar, paleta antes del tablero en móvil y editor lateral en horizontal; Ideas de camino desplegable conserva acceso a todas las acciones.
- phase-two.js cambia únicamente los dos textos de identidad/título del piloto. Se conservan propietarios, retorno a Ajustes y guardas existentes de no guardado.
- Se mantienen archivos, exports, gate, qa-clear-wings, data-place=clearWings y data-cw-fly por compatibilidad; este último identifica ahora la catarina. No se renombran rutas públicas innecesariamente.

No se añade ningún recurso público: los tres módulos/CSS ya están en build/sw/workflow. Los nuevos tests/herramientas/docs quedan fuera de precaché. No hay cambios en game.js, mundo, río, jardines normales, formatos/normalizadores, backup/restore o dependencias.

## Salida y accesibilidad

La única respuesta humana negativa se trata directamente: el cierre existente muestra **← Volver a Ajustes** con fuente legible; deja de depender del pseudo-elemento×. Su área mínima es48px de alto y≥44px de ancho, con rectángulo seguro compensado por env. Los estilos se aplican solo al piloto; otras actividades recuperan su cierre anterior.

Foco inicial en cierre. Tabulación: paleta→lugares→acciones. Al Invitar se enfoca el primer lugar del recorrido antes de deshabilitar el botón, también en reducido. Siguiente planta mantiene foco mientras hay más pasos y lo devuelve al lugar final al deshabilitarse. Escape/cierre cancela recursos y devuelve foco al acceso QA en Ajustes. Se comprueban etiquetas/aria-pressed, estado polite, textos largos, escala200 simulada, modos y salida horizontal con insets.

Resultados concretos, medidas y capturas se registran al cierre. La escala simulada y CDP no son TalkBack o safe areas físicas.

## Pruebas e incidencias iniciales

- 15 pruebas unitarias nuevas sobre composición, cambios, movimientos/intercambios, retirada, patrones, tickets/ruta, pausa/reducido, cierre, inmutabilidad y SVG. Las329 anteriores se conservan.
- Ocho escenarios del piloto anterior se adaptan al diseño nuevo, conservando gate, no destinos, bytes/ausencia de escrituras, retarget sin salto, animación única, reset/reapertura, host/visibilidad, teclado nativo, tamaños, texto200, safe areas y restauración de otros cierres.
- Dos escenarios nuevos de edición y recorrido reducido aportan10 casos a la matriz.
- La validación responsive agrupada original comprobaba tres viewports dentro del mismo caso390. Tras confirmar agotamiento de30s, se extrae un helper común y se separan las dos orientaciones en casos independientes, conservando todos sus estados/aserciones. Aportan10 casos más, incluidas variantes mouse/touch de la matriz. No hay timeouts aumentados, sleeps para ocultar fallos, workers reducidos o aserciones eliminadas. Total final344 unitarias/270 E2E.

| Ejecución inicial/repetición | Resultado / explicación |
|---|---|
|Primeras unitarias nuevas y suite|15/15 y344/344|
|Primera focal390|9/10: foco de Invitar no se transfería en la llegada reducida inmediata|
|Repetición tras corrección de producción|1/1: se renderiza el estado que transfiere foco antes de la llegada instantánea; aserción intacta|
|Focal320/390 tras ajuste de organización|18/20: expectativa de tabulación antigua (lugar primero); el nuevo orden comienza por paleta|
|Teclado adaptado tipo→lugar,320/390|2/2, mismas verificaciones de foco/movimiento/Escape/no guardado|
|Comprobación añadida de foco de Siguiente|1/1, sin necesitar corrección adicional|
|Primera completa260|259/260: caso responsive390 agotó30s tras completar390/640 y empezar844|
|Primera Edge focal|19/20: mismo caso responsive agrupado agotó el presupuesto|
|Tres viewports separados,390|3/3:17.5s/19.1s/9.5s; aserciones y timeout30s intactos|

Las trazas iniciales están preservadas en test-results/p4b7-*; no se borran ni se sustituyen por repeticiones. La demora se clasifica como problema de organización del test, con evidencia de recorrido de viewports y agotamiento global, no como fallo probado del recorrido del juego. La agrupación separada aprobó posteriormente en la suite completa; la ejecución inicial permanece fallida. Los históricos C2/V01/renderer siguen separados y no se declaran resueltos.

### Resultado final

- npm test: **344/344**, sin fallos (329 anteriores y15 nuevas).
- npm run test:e2e: **270/270 Shell**, sin omitidas, retries o fallos,950335.503ms.
- npm run test:e2e:known: **5/5**; N04, mapa horizontal, mochila y río conservados.
- Edge con ventana: **24/24 focalizadas**, proyectos320/390, incluidos casos horizontales. No se ejecutó una completa270 Edge; la completa250 Edge B.5 es histórica.
- Build y comprobaciones estáticas finales se registran en validation.json. Los resultados iniciales y repeticiones quedan separados en runner-summary.json; no equivalen a una primera ejecución completamente verde.

La corrección de foco fue localizada. La división responsive conserva aserciones y límites30s/5s, workers2 y retries0. Río y su reloj no cambiaron. Los antecedentes C2/V01/renderer mantienen sus limitaciones.

## Rendimiento y recursos

Tres repeticiones por estado/canal,390×844,escala1, touch simulado, SW bloqueado, fuentes fallback. Shell156.0.8078.4 headless y Edge156.0.4314.58 con ventana; no se comparan como entornos equivalentes. No se modifica reloj/playbackRate/currentTime para medir. Ventanas locales nominales500ms; los deltas CDP incluyen límites de tracing/IO y página completa con jardín/fondo. Paint/Layerize son sumas de eventos completos potencialmente solapados, no tiempo propio ni FPS.

| Estado | DOM | SVG | Animaciones | Filtros/gradientes |
|---|---:|---:|---:|---:|
|Vacío|83|29|0|0/0|
|9 girasoles|344|290|0|0/0|
|Caminar por3 girasoles|170|116|1|0/0|

Las nueve plantas añaden261 nodos respecto al vacío. La versión B.6 fija tenía95DOM/73SVG: nueva composición completa cuesta217SVG más; no se presenta como optimización de rendimiento. En las18 ventanas finales locales se observaron0 mutaciones de atributos/childList durante reposo o mitad de tramo; editar sí actualiza composición. Una animación de transform mueve el actor, sin reconstrucción por cuadro.

Mediana [mín–máx] en ms para JS/estilo/layout CDP; medianas de Paint/Layerize de traza:

| Canal | Estado | JS | Estilo | Layout | Paint | Layerize |
|---|---|---:|---:|---:|---:|---:|
|shell|empty|12.010 [11.871–16.738]|2.312 [2.244–3.458]|13.580 [13.378–23.100]|178.469|97.445|
|shell|nine-sunflowers|13.048 [11.141–18.162]|2.646 [2.382–2.842]|15.597 [15.220–18.687]|188.107|86.861|
|shell|walking|11.553 [8.879–15.352]|3.382 [2.680–4.608]|19.266 [15.399–19.524]|143.999|76.485|
|edge|empty|25.377 [25.019–25.682]|5.149 [4.518–14.435]|29.870 [29.508–30.785]|202.950|76.277|
|edge|nine-sunflowers|19.827 [19.024–19.941]|4.356 [4.173–4.939]|26.562 [25.414–29.040]|178.598|71.004|
|edge|walking|19.919 [15.645–20.980]|5.742 [5.540–6.299]|29.488 [29.287–30.126]|181.015|66.827|

Datos y rangos completos, heap y hashes en profile-summary.json/profile-shell.json/profile-edge.json. Heap global fluctúa con GC; tres aperturas no prueban ausencia de fugas a largo plazo. Al cerrar,3/3 ciclos por canal dejan0 montajes/animaciones, listeners exactamente al baseline26window/8document y bytes/escrituras de almacenamiento intactos. No hay errores de navegador en esos perfiles.

**Incidencias del instrumento:** primeras ejecuciones abortaron al comparar listeners: Playwright inyectó13 listeners propios al activar tracing/utility. Se reprodujo su aparición con el componente cerrado y se calibró antes de tomar baseline, sin filtrar listeners ni cambiar producción. Los primeros resúmenes adversos están preservados; las primeras tres trazas Shell se sobrescribieron durante diagnóstico previo a adoptar directorios únicos, limitación de retención expresamente registrada. Las9 trazas Shell finales y las Edge tienen hashes y quedan locales en test-results, fuera de Git.

Una ejecución Edge sin registrar foco produjo7/9 ventanas sin Paint: se conserva como profile-edge-uncontrolled.json, no como ganancia. Una repetición acotada con --foreground registró9/9 ventanas visibles y enfocadas, Paint activo y avance del tiempo de animación durante las tres caminatas. La causa exacta del resultado previo queda indeterminada; no se demuestra que fuera oclusión. No se mide FPS efectivo ni se extrapola a Android.


## Evidencia y evaluación nueva

Seis capturas nuevas seleccionadas (320/390/640/844 finales de Edge;412/768 de Shell), una por tamaño solicitado, comparadas en la guía con imágenes históricas B.4/B.6 sin reemplazarlas. Los cambios de estado de animación de las capturas controladas son evidencia funcional, no fluidez. La valoración positiva de flores/movimiento anterior orienta el diseño; catarina, composición y salida visible requieren una nueva revisión humana.

Preguntas siguientes: ¿se entiende colocar/cambiar/mover/retirar?, ¿se reconoce la catarina?, ¿los caminos y pausas resultan agradables?, ¿funciona el paso reducido?, **¿ahora se entiende cómo volver a Ajustes?** No responder automáticamente.

Android físico, TalkBack, escala del sistema, orientación/notch reales, suspensión/BFCache, rendimiento/batería del teléfono: **no ejecutados**. No hay dispositivo accesible/autorizado ni instalación de ADB/conexión/exposición a LAN. Las métricas son escritorio y touch/visibilidad sintéticos.

## Recomendación y publicación

Conservar QA. Revisar con la persona usuaria el nuevo ritmo, legibilidad de catarina, facilidad de edición y salida. No dar por aprobada esta evolución usando las respuestas sobre la mariposa. No crear recompensas/desbloqueos ni persistencia hasta una fase autorizada.

Actualizar MEMORIA, ARQUITECTURA, MECANICAS, SISTEMA_VISUAL, PRUEBAS y ROADMAP. Preservar historia, arte previo y registros adversos. Sin commit B.7, push ni despliegue.
