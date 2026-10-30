# P3-D.1 — auditoría y prototipo de interfaces móviles

30-10-2026, America/Mexico_City. Rama codex/p3-d1-prototipo-interfaces. C.4 guardada exclusivamente en **5c66d97**, con su decisión de cerrar benchmarks del río, fallo inicial de renderer y repetición conservados. D.1 es auditoría/prototipo; no cambia producción, persistencia, río, mundo ni mecánicas. Sin commit D.1/push/publicación.

Skills jardin-arte-svg y jardin-qa-android utilizadas mediante consulta manual; AGENTS, memoria, sistema visual, arquitectura, C.4, referencias de componentes, informes P2-C/B.9 y suites responsive consultados. No dependencias instaladas.

## Método y propiedad de componentes

66 muestras de interfaces reales:11 escenas ×320×640,390×844,412×915,640×320,844×390,768×1024. Chromium Shell instalado, escala1, fuentes offline de respaldo, contexto ficticio aislado, SW bloqueado y touch simulado. No son dispositivos Android. Se miden rectángulos, fuentes/colores computados, contenedores de scroll, cinco pasos de Tab, roles y etiquetas; se captura antes de desplazar por foco. Datos en [audit.json](prototypes/interfaces/evidence/audit.json).

| Interfaz / propietario | Composición real y observación |
|---|---|
| Mochila: index.html, game-menus.js/CSS; apertura game.js | Cuatro pestañas con flechas/Home/End, contenido propio con scroll y pie separado; panel320 de616px; etiquetas46px y cierre44px. Descripciones de destinos9–11px y pie9px son informativos, no simples adornos |
| Diario: journal.js, phase-two.js, phase-two.css, arrival.css | Editor16px, labels13px, ayuda12px, hint de guardado11px; lista con fecha10px. Toolbar de dos columnas/celdas reservadas de N04. Papel con padding22px y textarea mínimo250px consumen altura en horizontal/teclado |
| Bienvenida: index.html, game.js/setWelcome, game.css, arrival.css, world-map.css | Título serif, texto principal11px y aviso de guardado8px en320. Fondo de escena inert y HUD apartado según contratos existentes. En640×320, bloque218px con scroll282px: ya existe scroll, no se ocultan opciones para el prototipo |
| Inicio/menús: phase-two.js, arrival.css, game-menus.js | Tarjetas de entrada y ayudas, checkbox20px dentro de etiqueta de48px. Jerarquía serif/sans. Paginación conserva deshabilitados y conteo role=status |
| Ajustes: index.html, game.js, extras.js, game-menus.css | Pestaña con acciones55px y texto13px; controles de pausa/ayuda/copia se conservan. No se activa importación/exportación ni se toca almacenamiento real para auditar |
| Audio: index.html, audio.js, soundscape.js, game.css | Labels13px y descripciones/ayuda10px; radios18px dentro de etiquetas64px. Volumen y botones existentes; Apagar deshabilitado con audio apagado. No se reproduce sonido para evaluar la maqueta |
| Ayuda y diálogos: index.html, game.css/game-menus.css; handlers game.js/app.js | Cierre44px en muestra; cuerpo13px con scroll. En horizontal se alcanza ayuda por Mochila→Ajustes porque el acceso del pie está oculto. El acceso alternativo funciona; no se diagnostica pérdida de función |
| Confirmaciones: journal.js/phase-two.js/audio.js, daily-core.js | Mensajes dependen del resultado real de guardado. role=status y regiones de texto conservadas. Hint/status pequeños requieren lectura confiable; la propuesta no sustituye error por éxito |
| Avisos de Luci/HUD: game.js/say, index.html, game.css/arrival.css | Vista de mundo y controles reales auditados; preview10px con expansión existente. No se agranda indiscriminadamente para evitar reintroducir oclusión del jardín; queda fuera de las cinco propuestas seleccionadas |
| Actividades: phase-two.js, calm-games.js, game-menus.js/CSS | Selector real de minijuegos y controles/paginación revisados, sin probar nuevas mecánicas ni completar todos los juegos. Marco común con cabecera acotada, cierre reservado y cuerpo desplazable |
| Modales/paneles: index.html, extras.js, world-map.js y CSS temáticos | Decoración/copia y pantallas generales muestreadas. No se elimina una pestaña o función por falta de espacio. Notificaciones PWA/actualización son avisos locales de pwa.js, no push auditado físicamente; SW bloqueado en esta revisión |

No se detecta overflow horizontal en las66 muestras iniciales. Eso no acredita todos los textos posibles, zoom, lectores de pantalla, IME, notch ni PWA instalada. En640×320 la mochila dispone de112px de cuerpo desplazable; ayuda294px y audio294px de panel con416/718px de contenido. No es razonable resolver esa densidad escondiendo funciones.

## Hasta cinco prioridades

1. **Información secundaria legible:** revisar9–11px de persistencia/descripciones/hints antes que letras decorativas de marca8–9px. Propuesta12–14px según función y tinta --menu-ink #3c5745 existente.
2. **Destinos de mochila en teléfono estrecho:** una columna solo≤380px, nombre14px/descripción13px y separación clara entre icono y texto. Más scroll es un coste explícito, no se elimina contenido. Pestañas permanecen y conservan teclado.
3. **Diario adaptable:** reducir padding de papel y mínimo del textarea mediante clamp140–250px, mantener16px de entrada y celdas fijas Nueva/Guardar/Reintentar de N04. Hints13px y estado14px con altura acotada/scroll; no cambio de persistencia.
4. **Audio comprensible:** ayudas10→13px, labels14px y foco visible; conservar el área completa de cada label y estado deshabilitado. Los radios18px no son por sí mismos un fallo táctil, porque su etiqueta ya mide64px.
5. **Lectura y salida en paneles cortos:** cierre existente de audio/ayuda sticky44px, límites con visible-height/safe-area, texto de bienvenida14px y aviso12px. En horizontal baja el título decorativo, no se esconden acciones ni se altera el árbol accesible.

La muestra usa papel/madera/verdes e iconos ya presentes. No introduce neón, glassmorphism, animación, filtros ni framework. El foco se expresa con outline3px de tinta existente; no se hace depender la información solo del color.

## Contraste y accesibilidad

Pares opacos extraídos a320 (cálculo de luminancia relativa, no evaluación global de una imagen/gradiente):

| Texto / fondo | Ratio de colores |
|---|---:|
| Mochila #77805f / #e2dac1 |2.98:1|
| Hint diario #7c896b / #fff8e6 |3.51:1|
| Ayuda audio #7a876c / #f1ecd9 |3.22:1|
| Tinta reutilizada #3c5745 / #f1ecd9 |6.72:1|

Son candidatos claros de mejora de lectura normal; no se aplica un dictamen a texto deshabilitado, decoración ni fondos ilustrados por esta tabla. No se certifica toda la interfaz. Revisar degradados, estados y fuentes reales al integrar.

Se conserva DOM, IDs, roles, aria-label/controls, orden de navegación y handlers reales. Los cambios son de estilo en el servidor de revisión; no hay nuevas etiquetas habladas, regiones live o lógica de lectores de pantalla. Tab y foco se comprueban en navegador; TalkBack no ejecutado.

## Prototipo separado

[Instrucciones](prototypes/interfaces/README.md). El servidor local sirve el build sin editarlo; solo ante `ui-prototype=1` añade un atributo HTML y el link a prototype.css de desarrollo. Sin bandera devuelve original. Usa los controladores reales con fixtures ficticios; no copia páginas ni duplica componentes. La preferencia QA no se guarda. No se añade ningún archivo al precaché/listas públicas.

Pantallas comparadas: destinos, diario, ayuda, audio y bienvenida. Estado de error se genera con fallo QuotaExceededError simulado en un contexto ficticio, usando el controlador real. Texto largo y scroll usan contenido inventado; Apagar permanece realmente deshabilitado. Foco se obtiene por Tab, no dibujando un marco falso. Los estados auxiliares se documentan con sus tamaños y límites.

## Incidentes del instrumento

La primera auditoría se detuvo por un error Windows de escritura UNKNOWN al abrir audit.json. Se conservó el log y se retomaron las muestras completas; se pasó a escribir por viewport, evitando lectura/escritura simultánea del archivo. No se confirma la causa del bloqueo ni se presenta como fallo del juego.

La segunda detención fue un click sobre el acceso de ayuda del pie oculto en horizontal. Se corrigió el recorrido del instrumento para usar Mochila→Ajustes→Ayuda, sin forzar elementos ocultos ni cambiar producción. La auditoría completó66 muestras con cero pageerror. Estos incidentes son distintos de las suites unitarias/E2E y del renderer de C.4.

## Resultados de la comparación

**84 muestras /42 pares**: cinco pantallas y dos estados auxiliares (error de diario/texto largo de ayuda), por los seis tamaños, actual/propuesta. [Galería](prototypes/interfaces/index.html), [catálogo de capturas](prototypes/interfaces/evidence/CAPTURAS.md), [datos](prototypes/interfaces/evidence/comparison.json), [resumen](prototypes/interfaces/evidence/summary.json).

La matriz final combina las pantallas no afectadas del batch v3 con12 muestras específicas de audio posteriores: solo cambió su regla de estado. Los hashes CSS por captura y procedencia de cada batch quedan conservados. No se afirma que todas las capturas se ejecutaran con el mismo archivo CSS final: el ajuste posterior afecta exclusivamente a #audio-dialog #audio-status/persistence, fuera de los otros paneles. Los JSON/CSS anteriores y PNG afectados se mantienen en v1/v2/v3.

- Cero overflow horizontal detectado en84 muestras; no certifica todos los contenidos posibles.
- **Cero nodos añadidos** en los42 pares: mismos controles, nombres/etiquetas, roles de estado, atributos de nombre del modal y deshabilitados. No se copian ni reconstruyen interfaces para presentar otra maqueta.
- A390: pie de mochila10→12px, hint diario11→13px, ayuda audio10→13px y estado audio11→14px. A320 el pie original es9px. Los inputs del diario siguen16px.
- Pestañas mantienen navegación Home/End/flechas y cierre Escape; validado en los dos estilos.
- El estado Apagar sigue realmente deshabilitado con audio apagado; no se modifica su lógica ni se inicia sonido.
- **10 comprobaciones de stress** (cinco por estilo): pestañas/teclado, N04 por puntero con rectángulo idéntico durante blur, teclado simulado, texto200% y reservas de safe area. Sin pageerror.
- **2 flujos adicionales** de movimiento reducido y touch simulado: bienvenida/ayuda/diario con cero animaciones CSS en ejecución en sus raíces, entrada/salida por tap y Guardar con pointerType=touch, sin desplazamiento del área entre down/up. No son Android real.

Teclado: se define visualViewport.height=500 temporalmente y se dispara su resize sobre el handler real de mobile-layout.js; dialog original480px/propuesta476px. No es IME ni teclado virtual físico. Texto200%: se duplican tamaños computados de fuente/line-height, no es zoom ni escalado Android. Safe area: reservas QA16/20/28/16px; propuesta de ayuda queda aproximadamente x48.2,y28.25,759.6×329.5 en844×390. No se declara probado un notch real. Los stress previos no ligados a audio se reutilizan tras su ajuste tipográfico localizado.

### Ajustes del prototipo y deudas encontradas

1. Primera muestra de mochila partía «Rincones» a320 y desperdiciaba altura al apilar icono/nombre. Se corrigió padding de pestañas y distribución interna de tarjetas a icono+texto; se conservan pruebas/capturas v1. No se ocultó una pestaña ni se redujo el nombre.
2. La cascada de audio contenía #audio-status con11px!important. Una primera regla de propuesta no lo vencía; la medición detectó11px. El ajuste final de muestra es específico con14px!important, **verificado en los seis tamaños**, sin tocar CSS real. Para integrar se debe resolver la cascada en el archivo propietario, no copiar una colección de overrides globales.
3. Ayuda y Audio siguen con aria-label/aria-labelledby nulos en el DOM real, tanto actual como propuesta. Se documenta la ausencia de un nombre explícito de estos diálogos; CSS no la corrige. Antes de promover, proponer IDs/títulos asociados y revisar semántica/TalkBack con autorización específica. Aquí no se cambian anuncios ni lectores.
4. El diario conserva la reserva auxiliar de N04. En640×320 con error, su cuerpo queda164px actual/154px propuesto; la barra de dos filas consume gran parte de ese espacio. La letra mayor mejora lectura, pero **no resuelve la comodidad de escritura horizontal** y puede reducir su ventana útil. No recomendar integración global del bloque de diario/estados hasta un diseño dedicado que conserve el gesto de Guardar. No se colapsa la reserva como atajo.
5. Tarjetas/textos mayores pueden aumentar scroll. Audio muestra ayudas más claras y salida sticky; el botón de reproducción puede seguir necesitando desplazamiento. Las reservas de safe area cubren los modales seleccionados, no validan todo el HUD/mundo en un teléfono con recorte.

## Rendimiento y alcance técnico

La hoja de muestra mide4777 bytes. No añade filtros, animaciones o transiciones, ni cambia los bucles/controladores. Componentes conservan idéntica cantidad de nodos; únicamente se añade un link de desarrollo en head y atributo en html de la respuesta local. Se acepta el reflow de cambio tipográfico al cargar la propuesta; no hay reconstrucción adicional por frame. Los filtros y efectos originales permanecen: no se afirma que la aplicación carezca de ellos ni que se haya mejorado su rendimiento. Sin benchmark/FPS nuevo porque no hay una diferencia de complejidad que lo justifique en esta fase.

## Validación del repositorio

- npm test: **324/324**. npm run test: **324/324**.
- npm run test:e2e: **194/195 iniciales**. En1366×768, tests/e2e/river-pilot.spec.mjs:14, controlador **original**, la espera de5s terminó con distancia51.981 frente a<2. La hoja de muestra no estaba cargada en esa suite. No se cambia ruta, mecánica, aserción ni timeout.
- Repetición exclusiva e inalterada: **1/1** aprobada (9.8s test/11.7s runner). No convierte la pasada inicial en195/195. JSON y traza/screenshot iniciales conservados en test-results/p3d1-full-results.json y p3d1-first-failure/river-original-1366. Causa pendiente; no se atribuye automáticamente a carga o lógica del juego.
- npm run test:e2e:known: **5/5**. N04 aprobado en la suite de producción y en los gestos adicionales de muestra por puntero y touch.
- El cierre de renderer de C.4 no ocurrió en esta pasada, pero su causa no se declara resuelta. La incidencia nueva se registra sin reabrir benchmarks/optimización del río.
- Las suites de producción no cargan ui-prototype; no se presentan como195 pruebas del diseño propuesto. Las84 muestras/10 stress/2 flujos son evidencia separada de prototipo, no sustituyen una regresión completa futura de integración.

## Limitaciones y propuesta de integración

No hubo Android físico, IME real, notch, TalkBack o validación de PWA instalada. Se mantiene la checklist física de C.4/P2-D pendiente. Fuentes de respaldo: comprobar también las fuentes reales/escala del usuario antes de integrar. Esta es una muestra, no accesibilidad exhaustiva ni aprobación personal de Isis.

Integración futura **localizada y previa autorización**, sin copiar toda la hoja:

1. **P1 — texto/contraste informativo:** avisos de persistencia y ayudas, trasladando solo reglas a game-menus.css/phase-two.css/game.css según propietario. Revisar fondos y casos de error, sin cambiar mensajes de guardado.
2. **P2 — mochila:** tipografía, pestañas y tarjetas estrechas, con todos los destinos presentes. Repetir seis tamaños, roving-tab y scroll antes de promover.
3. **P3 — audio/ayuda:** descripción y salida sticky; resolver nombres accesibles en un cambio semántico autorizado y verificar teclado/TalkBack. No modificar activación voluntaria ni estado deshabilitado.
4. **P4 — diario:** prototipo dedicado para escritura horizontal/teclado y reserva N04. Mantener contratos de persistencia; ejecutar regresión completa de blur/pointer/touch. No integrar el bloque actual globalmente todavía.
5. **P5 — bienvenida:** texto secundario legible y composición horizontal, con HUD inert/separado y opciones conservadas. Revisar todos los estados de entrada/carga protegida.

Prioridad transversal: tratar las incidencias intermitentes E2E por separado sin relajar tiempos. No más trabajo del río en esta fase. No se autoriza publicación ni ninguna implementación de estas recomendaciones.

[Validación compacta](prototypes/interfaces/evidence/validation.json). MEMORIA, SISTEMA_VISUAL, PRUEBAS y ROADMAP actualizados; producción, estilos públicos, tests, build/precache y referencias históricas intactos. D.1 sin commit, push ni publicación.
