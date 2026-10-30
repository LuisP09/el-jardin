# P3-B.7 — integración controlada de doce copas

29-10-2026. Rama `codex/p3-b7-integracion-copas`. B.6 validada y guardada exclusivamente en `bda75b7`. B.7 local, sin commit, push ni despliegue.

## Archivos de la entrega

- `game.js`: único archivo de producción; lista/adaptador y callback de paisaje.
- `tests/vegetation.test.mjs`: tres regresiones nuevas.
- `tests/e2e/vegetation-pilot.spec.mjs`: quince casos adaptados a integración; evidencia separada B.7.
- `docs/prototypes/vegetation/serve-pilot.py`: revisión ficticia sin inyección ni selector.
- `MEMORIA.md`, `docs/SISTEMA_VISUAL.md`, `docs/PRUEBAS.md`, `docs/ROADMAP.md`: estado vigente y límites.
- Este informe y `docs/prototypes/vegetation/evidence-b7/`: comparaciones, métricas y validación.

## Evaluación previa

Consultados AGENTS, MEMORIA, skill `jardin-arte-svg`, B.5/B.6, sistema visual y generadores reales. Revisadas las parejas de copas a 320×640, 390×844 y 768×1024 y las referencias de parterre. La sombra interior es sutil, mantiene el contorno y separa masas de hojas; no se observó una pérdida visual evidente que impidiera integrar. Caminos, troncos y señales siguen legibles; las flores B.2 integradas conservan sus colores, formas y controladores.

La revisión no equivale a aprobación de otros árboles. La aprobación del usuario en esta fase se limita a las doce ubicaciones del piloto.

## Cambio de producción

Único archivo de producción modificado: `game.js`.

- `tree(x,y,scale)` permanece byte a byte como el generador original.
- Lista privada fija `refinedCrownPositions` con doce coordenadas, extraída de la evidencia B.6. No se recalcula proximidad ni se seleccionan nuevos árboles.
- `gardenTree` delega en `tree`; devuelve el SVG exacto para las otras 243 instancias. Para las doce seleccionadas inserta un path interior `#32594b`, opacidad .18, y cambia la luz existente `#a9b786` de .3 a .38.
- Clase `canopy-volume` identifica el detalle sin crear una regla CSS, ID público, hitbox o foco. El path usa `pointer-events="none"`.
- `scenery` entrega `gardenTree` al mismo `drawWorld`. Se conserva el orden de dibujo y el grupo animado original.

No se cambian hojas, troncos, contorno, sombra de suelo, escala, retrasos de animación, datos, cámara, rutas, colisiones, mundo 3000×2000, estaciones, flores ni persistencia. No hay bandera, preferencia guardada, temporizador o bucle nuevo. No se reconstruyen copas durante el movimiento: el cambio está en los renders existentes de arranque y renovación diaria.

### Ubicaciones exactas

`(679,559)`, `(455,265)`, `(484,264)`, `(513,263)`, `(541,231)`, `(570,230)`, `(937,457)`, `(966,456)`, `(994,424)`, `(1023,423)`, `(771,161)`, `(742,162)`.

Los tres nuevos unitarios comprueban la lista contra B.6, las 255 instancias y el SVG exacto de los 243 árboles restantes. Al retirar las doce sombras y devolver la luz a .3, la escena completa coincide exactamente con el original. El generador original conserva todas sus proporciones y escalas.

## Retirada del selector y adaptaciones QA

El flujo normal no importa el piloto, no tiene selector QA y muestra las doce copas desde la primera carga, incluso al recargar o restaurar una partida histórica. No se agrega estado a las partidas.

`serve-pilot.py` ahora sirve el build normal con el handler ficticio existente, sin inyección ni control. Su ruta se conserva para no eliminar el archivo y facilitar revisión. El módulo B.6 `pilot.mjs` queda como referencia histórica **usada por las regresiones**, no como código muerto de producción.

Los quince casos del archivo `tests/e2e/vegetation-pilot.spec.mjs` se adaptan justificadamente: predeterminado original con selector era el contrato B.6; predeterminado refinado sin selector es el contrato autorizado B.7. Se conservan las comprobaciones de almacenamiento, capas, coordenadas, cámara, movimiento, jardinería, pausa, movimiento reducido, cierre y N04.

El helper de pruebas monta temporalmente la escena original en el origen ficticio, ejecuta el piloto B.6 como referencia y compara el DOM resultante mediante `isEqualNode` con el render real B.7. Solo normaliza el marcador QA al marcador de producción. También compara `getBBox` de las 255 copas antes/después. La referencia se retira y se restaura la representación integrada. No hay cambio de código fuente a través de rutas ni selector disponible para el jugador.

El caso de métricas pasa de mutar doce nodos a recrear toda la escena, para comparar original e integrada. Su límite local aumenta a 60 s por ese trabajo artificial; no se cambian los tiempos límite de otras E2E ni se relaja una condición funcional. No es un umbral de rendimiento del juego. Los conteos, equivalencia y comprobaciones de regresión siguen siendo estrictos.

## Capturas antes/después

Evidencia nueva en `docs/prototypes/vegetation/evidence-b7/`. Doce PNG: dos posiciones ficticias, tres tamaños, dos variantes. No se sustituyen referencias B.5/B.6 ni capturas históricas de flores/N04.

| Zona | 320×640 | 390×844 | 768×1024 |
| --- | --- | --- | --- |
| Parterre y caminos | [Antes](prototypes/vegetation/evidence-b7/chromium-320x640-flores-original.png) / [Después](prototypes/vegetation/evidence-b7/chromium-320x640-flores-integrado.png) | [Antes](prototypes/vegetation/evidence-b7/chromium-390x844-flores-original.png) / [Después](prototypes/vegetation/evidence-b7/chromium-390x844-flores-integrado.png) | [Antes](prototypes/vegetation/evidence-b7/chromium-768x1024-flores-original.png) / [Después](prototypes/vegetation/evidence-b7/chromium-768x1024-flores-integrado.png) |
| Copas y margen del estanque | [Antes](prototypes/vegetation/evidence-b7/chromium-320x640-copas-original.png) / [Después](prototypes/vegetation/evidence-b7/chromium-320x640-copas-integrado.png) | [Antes](prototypes/vegetation/evidence-b7/chromium-390x844-copas-original.png) / [Después](prototypes/vegetation/evidence-b7/chromium-390x844-copas-integrado.png) | [Antes](prototypes/vegetation/evidence-b7/chromium-768x1024-copas-original.png) / [Después](prototypes/vegetation/evidence-b7/chromium-768x1024-copas-integrado.png) |

Misma posición, viewBox, fondo, fuentes de respaldo y movimiento reducido en cada pareja; animaciones CSS detenidas al capturar. Fauna temporal no se usa para una igualdad de píxeles del mundo. Diferencias intencionales: doce sombras interiores y luces .38. Las capturas completas permiten evaluar caminos, parterres, mensajes y controles sin recortar el contexto.

## Métricas

| Paisaje real, `map-scenery` | Original | Integrado |
| --- | ---: | ---: |
| Nodos SVG descendientes | 4714 | 4726 |
| Árboles | 255 | 255 |
| Árboles con volumen nuevo | 0 | 12 |
| Flores ambientales | 78 | 78 |
| Gradientes declarados en el mapa | 5 | 5 |
| Filtros declarados en el mapa | 1 | 1 |

Incremento: doce nodos (~0.25%). Ningún filtro, gradiente o instancia nueva. Los otros árboles son idénticos, no una segunda variante.

Se miden tres rondas por tamaño; cinco iteraciones de calentamiento y veinte muestras por variante/ronda. Orden alternado. Actualización DOM (`innerHTML` de toda la escena) y lectura geométrica/layout se cronometran por separado. **No es el benchmark de toggle de doce nodos B.6**, ni un trabajo que ocurra cada cuadro durante el paseo. Los resultados no se comparan directamente con sus tiempos de 0.1–0.3 ms.

Desplazamiento real desde (850,340), en ambas variantes, comprueba cambio del personaje y cámara. El tiempo hasta superar un umbral bajo polling no se convierte en FPS. No se midió tiempo de cuadro de manera fiable: Chromium headless, automatización y otras tareas no proporcionan aquí un perfil de render Android. Lecturas de heap son orientativas y no aíslan memoria GPU ni GC.

### Resultados medidos

Repetición aislada tras la suite completa, un worker, tres rondas × veinte muestras por variante y tamaño. Los JSON de 320/390/768 corresponden a esta repetición; 412/1366 conservan medición de la suite con dos workers. Columnas DOM/layout: rango de medianas entre las tres rondas, en milisegundos.

| Viewport | DOM original | DOM integrado | Layout original | Layout integrado |
| --- | ---: | ---: | ---: | ---: |
| 320×640 | 9.6–12.5 | 11.6–12.9 | 21.7–25.5 | 22.1–29.0 |
| 390×844 | 9.1–10.3 | 10.5–11.7 | 21.2–22.1 | 21.2–23.2 |
| 768×1024 | 9.3–11.1 | 10.0–11.8 | 21.4–23.6 | 20.5–23.3 |

Mayor P95 entre rondas, original/integrado: DOM 59.5/18.3, 20.8/55.5 y 66.7/105.6 ms; layout 40.4/41.1, 35.5/65.2 y 45.8/54.7 ms respectivamente. Hay dispersión y picos en ambas variantes. Estos resultados no demuestran mejora ni descartan por sí solos regresión de rendimiento: recreación masiva, asignaciones/GC y equipo de escritorio no constituyen un perfil de cuadros del juego. No se replica ese trabajo cada frame.

Heap informado: 10 000 000 bytes en ambas variantes/todas las rondas, con granularidad insuficiente para atribuir diferencias o demostrar ausencia de fugas.

Métricas completas: [320](prototypes/vegetation/evidence-b7/chromium-320x640-metrics.json), [390](prototypes/vegetation/evidence-b7/chromium-390x844-metrics.json), [768](prototypes/vegetation/evidence-b7/chromium-768x1024-metrics.json). [Resumen verificable de validación](prototypes/vegetation/evidence-b7/validation.json). El informe detallado de la ejecución completa se conservó también en `test-results/p3b7-full-results.json`, salida local ignorada por Git.

## Validación y compatibilidad

Las 307 unitarias anteriores se conservan y se añaden tres regresiones específicas. Los 160 casos E2E se conservan; quince se adaptan al contrato de integración y ausencia del selector, los otros 145 permanecen iguales. Las suites existentes incluyen navegación, inventario, guardado, carga protegida, copias y restauración ficticia; no se usan datos personales.

Resultados finales: **310/310 unitarias en `npm test` y otra vez en `npm run test`; 160/160 E2E completas**, cero fallidas, omitidas o inestables. Las 307 originales se conservan y los tres casos nuevos aprueban. Primera comprobación del área a 390: 3/3; repetición aislada de medidas en 320/390/768: 3/3. N04 sigue aprobado: 35 casos relacionados en la suite, incluidos cinco del área integrada. No se repitió el experimento controlado de veinte iteraciones de B.4.

Build final secuencial **9e147d633208087e** aprobado; sintaxis de game.js y los dos archivos de pruebas JS, AST Python y `git diff --check` correctos. El archivo game.js completo, al retirar el adaptador y devolver el callback original, coincide con la base B.6. Resto de producción y capturas históricas intactos; doce PNG nuevos con dimensiones correctas. No se modifican listas públicas: game.js ya figura en build, precaché y comprobaciones existentes, y las pruebas PWA permanecen aprobadas. Documentación, scripts QA y evidencia no se añaden al precaché.

Servidor ficticio comprobado en Chromium: doce copas por defecto, ningún selector QA y cero errores JS. Servidor E2E termina tras su ejecución; la revisión loopback 4226 queda activa. El build local no es una publicación.

## Revisión local y reversión

```powershell
npm run build
python docs/prototypes/vegetation/serve-pilot.py
```

Abrir `http://127.0.0.1:4226/qa/world`: partida ficticia y arte integrado, sin selector. No es una publicación. Servidor ligado exclusivamente a loopback; no contiene datos reales.

Reversión mínima: revisar `git diff bda75b7 -- game.js`; devolver el callback de `scenery` de `gardenTree` a `tree` y retirar la lista/adaptador añadidos. Todo el generador original ya está disponible. Cuando se apruebe y exista un commit B.7, puede revertirse ese commit mediante Git sin reescribir historial. No se ejecutó ninguna reversión, reset o limpieza. B.7 no se commitea antes de revisión.

## Límites y siguiente fase

Android físico continúa pendiente. No se afirma mejora de FPS, memoria o respuesta táctil en teléfono. Conviene comprobar desplazamiento por las dos zonas, lectura día/noche, pausa y las dos preferencias de movimiento en el Android de destino antes de publicar. No ampliar a otros árboles; mantener arbustos, hierba, piedras y plantas fuera de esta integración. La siguiente fase recomendada es esa validación física y revisión artística, no otro aumento de vegetación.
