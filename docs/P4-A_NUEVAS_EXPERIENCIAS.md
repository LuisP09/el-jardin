# P4-A — nuevas experiencias: inventario, selección y concepto

30-10-2026, America/Mexico_City. **Investigación del repositorio y planificación, no integración.** Rama `codex/p4-a-nuevas-experiencias`, desde D.3 validada y guardada en `267a017`. No había cambios ajenos al comenzar. No se publica ni se hace commit de P4-A para permitir revisión.

## Fuentes y alcance

Se leyeron AGENTS/MEMORIA, ROADMAP, ARQUITECTURA, MECANICAS, PERSISTENCIA, SISTEMA_VISUAL; se consultó manualmente la skill jardin-arte-svg y referencias de paleta/componentes/animaciones. Se contrastaron controladores y generadores reales indicados debajo. Las skills de persistencia/Android/publicación están disponibles, pero esta fase no autoriza cambiar guardado ni publicar. No se consultan notas o partidas reales ni se instala nada.

Dos diferencias documentales: ARQUITECTURA conservaba una cabecera P0 y «sin dependencias npm declaradas», aunque package.json ya declara @playwright/test1.64.1 para desarrollo (no motor de producción). Se aclara documentalmente. MECANICAS aún enumera simplificación de mochila como pendiente: D.2/D.3 ya integraron y aceptaron mejoras localizadas; eso no significa que todo rediseño de interfaces esté implementado. Este inventario describe el código, sin borrar el contexto histórico de aquellos documentos.

## Inventario contrastado con código

Todas las actividades admiten repetición salvo límites explícitos de colecciones; no hay rachas ni puntuación global. «Persiste» significa estado serializable local, sujeto a resultado de escritura y barreras P1, no garantía de durabilidad física. Las alternativas HTML complementan SVG pequeño; la existencia de un control no acredita su comodidad Android física.

| Experiencia / lo que hace Isis | Inicio e interacción | Persistencia y repetición | Arte / propietario real | Móvil y límites |
|---|---|---|---|---|
| Pasear, elegir destinos, mapa/minimapa | Terreno, flechas/WASD/cruceta, mochila/mapa; E/interactuar cerca | Posición/orientación, entrada, destinos recordados; libre | game.js, game-core.js, world-layout.js, motion.js, world-map.js, world-art.js; SVG3000×2000 | Cámara existente y mapa horizontal B.9; no requiere precisión de sendero |
| Luci y sentarse | Botón hablar/plegar, sentarse o rincón cercano; compañía contextual | Mensaje/postura de sesión; no contador de afecto | game.js talkWithLuci/update, garden-life.js, arrival-core.js; luz/alas en map-effects | Franja fuera de mapa; no añadir globos que tapen controles |
| Parterres: plantar y regar | Cerca de girasoles/margaritas, elegir semilla/herramienta/espacio | plots, dos×ocho; etapas1–3; renovación diaria; no marchita | gardening.js/core, bloomSVG y map-plants en game.js; flores B.2 integradas | Botones de espacios/herramientas; sin espera ni drag |
| Flores de la vista original | Vista jardín, selector y Plantar | jardin-flores separado; hasta24; sembrar sustituye la más antigua al límite | app.js flowerSVG/drawFlower, index.html/style.css; SVG | No confundir con parterres del mundo ni reinicio diario |
| Diez encuentros del paseo | Acercarse y E/interacción o destinos diarios | finds del día y keepsakes permanentes al abrir;24 posiciones diarias; variación de texto por visita/fecha | game.js interact/renderDiscovery; daily-core.js, continuity-core.js, phase-two-art.js | Botones HTML para opciones; posición visible no implica área táctil suficiente del glifo |
| Paseo de mariposa | Encuentro trail, Seguir a la mariposa | Tres posiciones durante sesión, repetible; registro de encuentro permanece, ruta temporal no | game.js trailStep/renderDiscovery, navegación existente | Caminar a punto elegido; ya existe seguir mariposa, no inventar otro chase |
| Pétalos / cielo libre | Encuentros petals/constellation; elegir botones, reiniciar composición | Se recuerda encuentro, NO dibujo exacto; se reconstruye al abrir | game.js drawingLayout/renderDiscovery, calm-games-core.js; polyline SVG/botones | Alternativa a dibujo preciso; orden de estrellas libre |
| Estanque | Destino pond, tocar agua y volver a empezar | Propuestas/ondas temporales; remember('pond') tras tres ondas | game.js pondPrompts, index.html, CSS de onda | Botón grande; ya invita a observar colores/texturas/sonidos |
| Ventanas del jardín | Mochila Mis cosas/entrada Jugar → Un ratito para mí |12 hojas o revelar todo; tres temas, recuerdo opcional postcard:*; repetir elige otro | calm-games.js postcard, calm-postcards.js, continuity-core.js | Hojas son botones y hay Ver postal completa; sin obligación de terminar |
| Un ramo escondido | Mismo estante de minijuegos |9/16 elementos, tres coincidencias; objetivo/distribución variables; souvenir opcional bouquet:* | calm-games.js flowers, calm-games-core.js flowerRound, gardenIcon | Botones con nombres; otro tipo no resta ni reinicia |
| El sendero de Luci | Estante → lights |3/4/5 luces, ayuda o memoria; errores conservan avance; recuerdo opcional light:luci | calm-games.js lights, followLight/lightSequence, gardenIcon | Botones y pista textual; no es ritmo ni reacción rápida |
| Nubes de paso | Estante → clouds | Texto opcional80, temporal; se vacía al soltar/salir, no copia ni partida | calm-games.js clouds/dispose, icono SVG y CSS | Teclado opcional; privacidad explícita; no duplicar con otro ejercicio de soltar texto |
| Invernadero | Destino greenhouse o acceso fase2 | Tres semillas/seis mezclas, etapas1–3 permanentes; mezcla repetida no duplica | phase-two.js greenhouse/renderSpecials, phase-two-core.js, specialArt | Selección/formulario/regar, sin drag ni espera |
| Visitantes Miso/Nube/Brisa | Destino visitors, SVG de visita o mochila | visitas en phase2; gato disponible, conejo con flor, ave con maceta/farol | phase-two.js visitors/renderWorld, availableVisitors, animalArt | Acompañar/acariciar por botones; sin hambre ni obligación |
| Río | Destino river, actividad independiente | posición/hallazgos3/patos0–5/contador barcos persistentes; flotantes de barcos temporales | phase-two.js river/go/riverLoop/riverTools, river-scene.js, phase-two-core.js | Tocar orilla/cruceta/flechas, alternativas a hallazgos; original predeterminado, B solo QA |
| Mi cuaderno / recuerdos colocados | Mochila y recuerdos del mundo | Colecciones permanentes, propiedad/colocación; paginación de sesión | phase-two.js notebook/keep/renderSouvenirs, continuity-core.js, paginateCards; SVG | Páginas/botones; no es álbum nuevo de fotografías del mundo |
| Nuestro rincón: picnic/cine/ramo | Destino moments | Paleta/detalles/composición persistentes; exportar PNG por decisión | phase-two.js moments/drawMoment/downloadMoment, momentArt | Botones en vez de colocar con precisión; ya hay composición/postal |
| Mi rincón personal | Entrada/Mis cosas y banca colocada | Anchor/tema/flores/luces/recuerdos permanentes | phase-two.js retreat/renderRetreat, arrival-core.js, retreat-art.js | Usar lugar/ir/mover, sin alterar geometría ni crear región |
| Decoración y copias | Mochila → Decorar y guardar | Hasta30 decoraciones persistentes; mover/quitar, exportar/restaurar/rescate con barreras | extras.js, continuity-core.js, restore-storage.js; SVG | Herramientas, no minijuego; contrato sensible P1 intacto |
| Mis notas | Entrada Escribir/Mis cosas | Hasta80, título80/cuerpo3000, borrador500ms/flush, edición/quitar/deshacer sesión | journal.js/core, phase-two.js; HTML | IME/Atrás/escala física pendientes; N04 protegido; no usar contenido real |
| Taller libre | Destino art/vista original | Trazo Canvas temporal, remember('art') al pointerup; limpiar no quita memoria | app.js canvas/resizeCanvas, game.js activity | Dibujo táctil libre; oportunidad de alternativa sin gesto fino, no segundo lienzo |
| Observatorio | Destino stars/vista original | Cinco estrellas revelan mensajes y nombre; selección en Set de sesión, destino recordado al reunirlas | app.js positions/messages, game.js, index.html; botones/polyline | No confundir con constelación libre del encuentro ni sendero de memoria |
| Cine y lista de películas | Destino cinema/vista original | Tres escenas, cambio/pausa de sesión; lista isis-peliculas hasta50 persistente; destino recordado | app.js films/saveMovies, game.js, HTML/CSS | No video en streaming; entradas/formulario, teclado opcional |
| Descubrimientos de vista original | Botones data-discovery de mariposa/hojas/luz | Mensaje y clase visited solo de sesión, sin colección nueva | app.js discoveries, HTML/encounter-illustration | Toque de botón; no confundir con encuentros diarios del mundo |
| Buzón y postales originales | Destino letter; herramientas de postal |24 notas preincluidas, índice de sesión; postal Canvas exportable no álbum persistente nuevo | app.js letters/renderPostcard, index.html | Leer/siguiente/descargar, sin mensajería ni sincronización |
| Un momento para respirar | Botón descanso o breath | Temporal, círculo orientativo, sin imponer retenciones ni completar ciclos | app.js, game.js game-rest, index.html/CSS | Salida libre, no promesa terapéutica; no añadir temporizador obligatorio |
| Clima, día/noche, audio y pausa | HUD/ajustes/actividad weather | Preferencias de partida/audio; reproducción solo por gesto, pausa no es logro | game.js, phase-two.js weather, audio.js, soundscape.js, CSS | Lluvia/arroyo/brisa; suspensión y volumen físicos pendientes |
| Entrada, Probar juntos y comentario | Entrada o ajustes | Menú de entrada configurable; review sin registro; comentario TXT temporal | phase-two.js home/review/feedback, arrival-core.js | Guía opcional, no analítica ni recogida de emociones |

### Oportunidad real

El juego ya tiene bastante contenido. La carencia no es añadir otra lista de iconos para completar: conviene dar **causalidad visual y decisiones sin castigo** a un elemento natural que hoy solo ofrece texto/seguimiento. También cabe observar detalles sin buscar objetivos ni dibujar con precisión. Evitar recompensas obligatorias y nuevos contadores diarios.

## Seis propuestas: decisiones nuevas, no funciones existentes

Escalas cualitativas relativas al repositorio: valor y originalidad alto/medio/bajo; complejidad baja/media/alta. Impactos de rendimiento son hipótesis de implementación, no FPS medidos. Todas preservan tono tranquilo/salida libre/sin metas por tiempo; ninguna necesita IA, red ni dependencia externa.

| Propuesta | Valor / originalidad local | Complejidad y dependencias | Reutilización / arte | Rendimiento y móvil | Persistencia / riesgo |
|---|---|---|---|---|---|
| **A. Un claro de alas**: elegir una flor-posadero y observar la respuesta de una mariposa | Alto / media-alta: causalidad, no seguir tres puntos ni buscar flores correctas | Baja-media; escena aislada/ciclo de vida, acceso optativo de encuentro | gardenIcon, encounterArt('butterfly'), contenedor fase2; composición nueva con arte existente | Pocos actores acotados; botones≥44, sin apuntar insecto/drag; transición opcional cancelable | Ninguna en primera versión. Riesgo: convertirlo en cuidado/recompensa o duplicar trail; se evitan ambos |
| **B. Miradas de cerca**: alternar conjunto y detalle de nervaduras/pétalos con encuadres fijos | Medio-alto / media: inspección material, distinta de texto de encuentro | Baja-media; recorte/escalado y leyenda específica | gardenIcon/bloomSVG/encounterArt, tarjetas/alternativas HTML; detalle debe existir en SVG, no inventarlo por zoom | Sin cámara del mundo ni pinch obligatorio; recortes sin filtros. Riesgo de detalle borroso o nodo irrelevante al ampliar | Ninguna; encuadre de sesión; riesgo de parecer galería pasiva, necesita decisión de comparación |
| **C. Impresiones de hojas**: elegir hoja y hacer una impresión positiva/negativa de un toque | Medio-alto / media: contraste y huella sin trazo fino; se solapa parcialmente con taller/pétalos | Media; máscaras locales o paths derivados, deshacer de sesión | gardenIcon('leaf'), papel y acciones; estudiar SVG derivado antes de añadir máscaras | Botón amplio para imprimir, alternativa teclado; acotar capas de tinta, sin pintura continua | Ninguna al inicio. Exportación solo en fase propia; riesgo de duplicar editor/composición y complejizar defs |
| **D. Dos paradas con Luci**: elegir entre dos temas y visitar dos lugares existentes | Medio / baja-media: añade una intención, ya hay destinos/guía/mariposa | Media-alta por interrupciones, pausa/reentrada/cámara; nunca nueva ruta física | talkWithLuci, walkTo/planPath, estaciones y mensajes | Más desplazamiento en Android; riesgo de automatismos largos. Un destino por elección, cancelar siempre | Solo sesión; no nuevas fechas/rachas; riesgo de tocar navegación estable por un beneficio pequeño |
| **E. Mesa de sonidos del jardín**: activar/desactivar tres capas sin secuencia correcta | Medio / media: combina, mientras audio actual elige un ambiente | Alta: GardenAudio actual no ofrece mezclador de tres capas; sesión/gesto/suspensión/volumen | Texturas existentes lluvia/arroyo/brisa; iconos; no reutilizar audio.js como API pública inexistente | Audio opcional con alternativa visual; varias fuentes pueden costar CPU y saturar/volumen desigual | No guardar mezclas inicialmente; riesgo de cambiar contrato audio o accesibilidad. Diferir hasta medir dispositivo |
| **F. Teatro de sombras**: cambiar objeto y orientación de una sombra en un telón local | Medio / media: relación objeto-silueta, no simple dibujo | Media; geometría de sombra plana y escena independiente | flower/leaf originales, paleta/marco; siluetas derivadas, no luces globales | Botones de orientación, sin drag/blur/filtros; duplicación visual acotada | Ninguna; riesgo de aparentar iluminación física o redefinir día/noche. No conecta cielo/mundo |

### Orden recomendado y alternativas descartadas

1. **A — Un claro de alas.** Mejor equilibrio: una respuesta visible a una elección, pocos recursos, sin formato nuevo ni tocar rutas. Originalidad relativa, no una invención sin precedentes: comparte fauna/observación con encuentros existentes.
2. **B — Miradas de cerca.** Bajo riesgo de integración, explota arte ya hecho; promover solo si el detalle real sigue siendo interesante a320px.
3. **C — Impresiones de hojas.** Ofrece interacción accesible sin trazo preciso, pero requiere una prueba que demuestre diferencia perceptible frente al taller/mandala antes de integrar.

No convertir «paseos», «mariposas», «estrellas», «postales», «música» y «secretos» automáticamente en seis botones nuevos. Seguir mariposa/descubrir secreto ya existe; revelar/guardar postales también; constelaciones y luces tienen dos actividades distintas; un nuevo coleccionable no aporta por sí mismo una interacción. D/E/F quedan documentadas sin implementación. No se promete que cualquiera reduzca síntomas clínicos; se diseña para ofrecer elecciones amables.

## Prototipo conceptual A — Un claro de alas

**Experiencia:** Isis observa un pequeño conjunto de flores. Puede ofrecer una flor-posadero a una mariposa, mirar su postura y dejarle espacio. No se cortan flores, no se consume nada de plots y las mariposas no necesitan cuidados. La satisfacción es ver una respuesta, no completar una colección.

**Entrada propuesta:** una opción explícita desde el encuentro de mariposa existente, conservando sus acciones y registro actuales. No abrir al pasar cerca, cambiar su ID ni convertir trail en esta actividad. Acceso concreto pendiente de aceptación P4-B; no añadir un destino/árbol ni rediseñar mochila.

**Flujo propuesto:** pasear → encuentro voluntario → observar / ofrecer posadero → elegir girasol o margarita → postura de mariposa junto a flor → otra elección / dejar espacio / salir. Salir funciona desde cualquier estado y no exige terminar. Reabrir puede comenzar de nuevo sin perder progreso del jardín. No existe selección correcta ni tiempo mínimo.

| Estado | Presentación / interacción prevista | Luci / salida |
|---|---|---|
| Entrada | Dos girasoles, margarita y una mariposa; observar o elegir posadero | Una frase breve, sin panel nuevo sobre HUD; Volver |
| Elección | Dos botones de flor, con icono+nombre, y Solo observar | No cuenta atrás; ninguna sugerencia se vuelve obligación |
| Posada | Mariposa en flor elegida; cambiar/espacio | Comentario breve no repetido por frame; sin «éxito» ni desbloqueo |
| Pausa | Misma composición quieta; reanudar/salir | Sin audio propio ni movimiento oculto |
| Salida | Cerrar actividad devuelve contexto/foco sin empujar al avatar | Luci vuelve a su controlador habitual, sin mensajes acumulados |

**Muestra aislada:** docs/prototypes/experiences/index.html, concept.css y concept.mjs; [instrucciones](prototypes/experiences/README.md). Cinco viñetas fijas seleccionables para evaluación. Los botones interiores están deshabilitados y son ilustrativos; no hay lógica de visita, reglas de posado, progreso, audio, guardado, pausa funcional ni movimiento. No se presenta como minijuego construido. Los estados vacíos/error/entrada real deberán diseñarse al autorizar la implementación.

Arte reutilizado sin editar generadores: gardenIcon('sun'/'daisy') y encounterArt('butterfly'). El terreno plano y layout son composición de muestra con paleta existente; no se afirma equivalencia con la escala/cámara del jardín real. No hay filtros/gradientes/bucle nuevo. Solo imports de generadores/reglas sin arranque de game/app/audio/restore; no se lee almacenamiento. No se añade al build, worker, workflow o menú público.

### Android y accesibilidad propuestos

- Botones HTML≥44×44px, preferencia48px; nombres de flor además del color. No tocar insecto diminuto ni arrastrar, mantener pulsado o hacer pinch.
- Una decisión cada vez; orden de foco título/acciones/salida y retorno al control de origen; conservar semántica nativa. Descripción textual equivalente al posado, no anunciar cada cuadro.
- Portrait320 y horizontal640 deben conservar salida y scroll; no esconder opciones. Safe areas/visible-height de componentes existentes en futura integración, sin copiar CSS global del prototipo.
- Reducido: postura final instantánea y sin aleteo; normal: transición corta y suave solo si se aprueba después. Pausa y visibilidad detienen movimiento pendiente; reanudar no acumula desplazamiento ni repite acciones.
- Audio ausente en primer piloto: no activar GardenAudio ni sobrescribir preferencias. El ambiente ya elegido puede mantenerse según contrato existente; no tomar reproducción como permiso de empezar otro sonido.
- Sin cronómetro, tasa de aciertos, castigo, logros diarios, cuidados, detección emocional ni promesas terapéuticas. No forzar respiración ni solicitar texto personal.
- TalkBack, teclado físico/Atrás, notch, escala de texto y suspensión Android requieren dispositivo autorizado. Simulación de navegador no los aprueba.

## Arquitectura de una implementación futura (no aplicada)

Propuesta localizada, no nuevo motor: módulo futuro `butterfly-activity.js` con `open`/`dispose`, estado de sesión `{posadero, observacion, pausada}` y callbacks de mensaje/preferencia. **API propuesta**, no export existente. Preferir integrar a través del ciclo de vida de fase2 y reutilizar body/status/botones existentes. Sus helpers node/button/card son locales, no imports públicos: no inventar una librería compartida para copiarlos.

| Archivo futuro o existente | Cambio candidato posterior | Contrato a proteger |
|---|---|---|
| butterfly-activity.js (nuevo, solo si se aprueba) | Controlador pequeño de escena/acciones, cancelación de transición y dispose idempotente | Sin storage, sin bucle global, entrada/eventos acotados |
| phase-two.js | Registro único de título/renderer y dispose al cambiar/cerrar, observando visibility/pausa actuales | Flush diario, calmGames.dispose, riverLoop/guardado existentes intactos; no reescribir open |
| game.js | Opción explícita de entrar desde mariposa | ID/finds/keepsakes/trail, posición, rutas/cámara y guardado existentes sin cambios |
| garden-art.js / phase-two-art.js | Reutilización de exports; en principio ningún cambio | IDs/defs/proporciones de producción |
| phase-two.css o CSS específico futuro | Scope exclusivo de actividad, botones/salida legibles | D.2/D.3 mochila y N04 no cambian |
| scripts/build.mjs / sw.js | Incluir solo nuevo módulo/estilo autorizado, coherencia offline | Nunca incluir docs/prototipos/evidencias |
| tests unitarios/E2E nuevos | Regresiones causales sin tiempos absolutos | Conservar pruebas previas, no relajar waits del río |

No usar game.js como almacén de preferencias QA. En implementación revisar por qué phase-two.close guarda incluso actividad temporal: no anunciar progreso nuevo por ese guardado ni añadir campos inadvertidamente. La entrada por encuentro actual ya registra su descubrimiento; eso es comportamiento previo, no premio de la nueva actividad.

### Persistencia

Primera versión propuesta **sin datos persistentes nuevos**: abrir/repetir no añade colecciones ni altera fecha/plots/phase2. P4-A no ejecuta save ni cambia formatos. Si más tarde se aprueba conservar posaderos, requerirá diseño P1 separado: campo opcional con default de ausencia, normalizador de valores permitidos, validación parseBackup/copia y límites; prueba de partida histórica/round-trip/error/multiclave y confirmación fiable. No insertar IDs nuevos en SOUVENIRS/keepsakes: sus normalizadores usan listas conocidas y versiones anteriores podrían descartarlos. No asumir que añadir un campo es compatible con lectura de versiones viejas sin verificar pérdida al reexportar. No implementar ni fijar versión de JSON ahora.

## Riesgos, dependencias y aceptación P4-B

Riesgos confirmados del contexto: intermitencias históricas de espera y renderer con causa pendiente; Android físico no validado; etiquetas/objetivos SVG pequeños requieren alternativas HTML. Riesgos hipotéticos de A: solapamiento con trail, cancelación de transición al salir, mariposa tapando flor, foco perdido o mensajes repetidos. No han sido reproducidos porque la actividad aún no existe.

**P4-B sugerida:** aprobar primero el flujo y las viñetas A; después un piloto aislado en actividad real, no un lanzamiento de las seis propuestas. Limitar a una mariposa/dos posaderos, sin consumo, persistencia, audio nuevo, rutas ni premios. Confirmar utilidad frente a encuentro actual antes de añadir animación. Criterios: elegir cada posadero muestra resultado coherente; observar/salir no penaliza; reentrada limpia, dispose/cierre/ocultación/pausa/reducido correctos; controles y foco en320/390/horizontal; N04/mapa/mochila/río/persistencia intactos. Si solo añade menús/texto sin una respuesta visual clara, conservar como concepto y revisar B, sin ampliar alcance.

Reutilización no equivale a integración gratuita: cualquier entrada nueva implica build/offline/pruebas/ciclo de vida. Arte y rendimiento Android se validarán después en contexto real, no se inferirán de este guion estático.

## Validación P4-A

Las210 E2E existentes prueban el juego, no la mecánica inexistente del concepto. La revisión de muestra se registra aparte. [Datos y procedencia](prototypes/experiences/evidence/validation.json).

| Comando / comprobación | Resultado P4-A |
|---|---|
| npm test |324/324,0 fallos |
| npm run test:e2e |**208/210 iniciales**,2 fallos,0 omitidas;578.08s |
| Repetición exclusiva de los dos casos fallidos, sin cambios |**0/2 aprobados**, ambos vuelven a fallar;12.06s |
| npm run test:e2e:known |5/5;9.08s |
| npm run build |Correcto,77d6327a9f54559b, sin prototipo en salida |
| Sintaxis y git diff --check |Correctos; JS nuevo de muestra/revisión y Python por AST |
| Guion aislado |30 estados revisados (5×6 tamaños),15 capturas fullPage;0 pageerror,4 SVG/0 filtros/0 animaciones; sin llamadas Storage |

**Fallos actuales, no ocultados:** tests/e2e/river-pilot.spec.mjs, Chromium1366×768. Inicial original: line21, espera de5s por riverFinds.shell devuelve false. Inicial B: line19, distancia final6.981 frente a umbral<2 en5s. Repetición original: line19,84.993; repetición B: line19,60.981. Los dos escenarios fallan nuevamente, pero el original cambia de punto de espera; no es prueba de una única causa idéntica. No se cuenta como210/210 ni se sigue repitiendo hasta obtener verde. No se modifica movimiento, timeouts ni aserciones. No se reporta Target crashed en estas ejecuciones; causa de retrasos indeterminada, sin atribución automática a navegador, CSS, guardado o rendimiento Android. El cierre renderer histórico sigue pendiente por separado.

Reportes y logs separados en test-results/p4a-full-results.json, p4a-repeat-results.json, p4a-known-results.json y p4a-*.txt. Trazas iniciales/repetidas preservadas en test-results/p4a-initial-failures y p4a-repeat-failures; hashes en validation.json. No se versionan zip grandes. N04 y controles de mochila/mapa pasan sus casos y cinco conocidas; no se afirma que toda la suite esté verde. Los artefactos históricos regenerados por tests se archivaron en test-results/p4a-regenerated-historical y se repusieron a HEAD, conservando referencias originales.

La muestra tuvo un fallo inicial propio de herramienta: el servidor http.server genérico heredó MIME text/plain para .mjs en Windows y no cargó el guion. Se corrigió únicamente creando serve.py con MIME explícito text/javascript; la revisión posterior pasó. Inspección visual ajustó solo la posición estática de mariposa del guion para que toque la flor en320/390; revisión posterior nuevamente correcta. Ningún arreglo afecta al juego ni su servidor E2E.

Capturas a320×640,390×844,412×915,640×320,844×390 y768×1024: entrada/posada en cada tamaño y los otros tres estados en390. Son capturas de **página completa**, pueden superar el alto de viewport; no se presentan como UI integrada ni como Android físico. Comprobados controles de viñetas≥44, overflow horizontal ausente, foco Tab/Enter, reduced estático y requests solo locales sin game/app/audio/restore/pwa. [320 posada](prototypes/experiences/evidence/320x640-state2.png), [390 elección](prototypes/experiences/evidence/390x844-state1.png), [horizontal](prototypes/experiences/evidence/640x320-state2.png), [medidas](prototypes/experiences/evidence/review.json). Sin medición FPS/memoria Android: cuatro SVG estáticos no predicen coste real con camera/actividad.

**Condición previa recomendada a P4-B:** revisar y aceptar este concepto, y abrir un diagnóstico acotado separado de las esperas del río antes de integrar otra actividad. No corregirlo incidentalmente en P4-A ni encadenar una batería de optimización. Conservar las propuestas de contenido aunque la validación funcional presente incidencias; no publicarlas por el mero hecho de que el prototipo se vea bien.

Archivos nuevos: informe y docs/prototypes/experiences (guion, estilos/HTML, servidor, revisión, README y evidencia). Actualizados MEMORIA, ROADMAP y aclaraciones documentales de ARQUITECTURA. Fuentes de producción, pruebas existentes, formatos, interfaces consolidadas, río y arte integrado permanecen intactos. No dependencias instaladas, commit P4-A, push ni despliegue.
