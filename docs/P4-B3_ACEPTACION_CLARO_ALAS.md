# P4-B.3 — aceptación de Un claro de alas

31-10-2026, America/Mexico_City. **Decisión recomendada: ajustar antes de integrar; conservar entretanto el piloto QA.** No se promueve la actividad ni se modifica producción. Falta aceptación humana y Android físico, y hay dos fallos confirmados con safe areas sintéticas, además de oportunidades de legibilidad y semántica de salida.

## Preparación y protección

B.2 se revisó contra su alcance y evidencia: 329 unitarias, 235 Shell, 233/235 Edge iniciales con dos timeouts y cuatro repeticiones aprobadas. Los incidentes se conservaron como limitaciones, no como una aprobación completa de Edge. Sus cambios pendientes correspondían a esa fase y no había cambios ajenos: commit local exclusivo **`f55675a`**, después rama `codex/p4-b3-aceptacion-claro-alas`.

Lecturas: AGENTS/MEMORIA, informes P4-A/B.1/B.2, sistema visual y pruebas; consulta manual de `jardin-arte-svg`, sus cuatro referencias y `jardin-qa-android`. Comparación con capturas B.2 y fuentes `clear-wings.js`, `clear-wings.css`, `phase-two.js`, menús/arrival y generadores. Se revisaron las dos trazas Edge originales y sus reportes. No se instala nada ni se publican cambios.

[Auditoría de fuentes](qa/p4b3/source-audit.json): **131 archivos versionados fuera de docs/MEMORIA conservan el contenido de B.2**, considerando CRLF/LF como presentación de texto. Incluye producción, pruebas, skills, dependencias, build y worker. No se cambian mundo, río, flores, persistencia ni recompensas. Solo documentación y herramientas/evidencias de desarrollo B.3. Se archivaron y repusieron desde HEAD 52 artefactos históricos regenerados por E2E, incluidas capturas B.2; no se reemplazan sus referencias.

## Experiencia: recorrido comprobado

| Paso | Resultado observado |
| --- | --- |
| Abrir desde Mochila → Ajustes → acceso QA | Diálogo real; foco inicial en cierre. Gate local sigue siendo obligatorio. |
| Elegir girasol e invitar | Selección marcada y anunciada; al deshabilitar Invitar el foco pasa al posadero elegido. |
| Aproximación | Una animación nativa finita; duración configurada 1800 ms/ease-in-out, no un cronómetro de juego. |
| Cambiar a margarita durante vuelo | Nuevo destino y una sola mariposa; llegada a posado, sin duplicar vuelo. |
| Observar y volver a invitar | Estado observing y repetición funcionan sin premio ni requisito de éxito. |
| Pausar/reanudar | WAAPI pasa a paused y vuelve a completar; se conserva elección. |
| Reiniciar | Vuelve a idle y conserva foco en Reiniciar; no guarda una nueva partida. |
| Cerrar con botón/Escape | Dispose, retorno a Ajustes y foco en el acceso QA. Un segundo cierre de mochila devuelve al mundo. |

El primer recorrido del guion B.3 usa vuelo **nativo**, sin controlar su reloj. Las capturas y pruebas de estados posteriores controlan playbackRate/finish para repetir posiciones; no son una medida de fluidez. Los cinco ciclos de reapertura se hacen en la misma página, sin recargar. La suite existente mantiene los tests de ausencia de persistencia y compatibilidad.

Juicio de diseño del agente, **no de Isis**: instrucciones iniciales cortas, controles directos, paleta cálida y movimiento finito son compatibles con la intención tranquila del jardín. No hay puntuación, obligación, fracaso ni presión temporal. Cambiar de flor durante el vuelo se descubre por interacción; no está explicado explícitamente en la primera instrucción. La repetición funcional funciona, pero dos posaderos y una mariposa no prueban interés sostenido. No se afirma efecto terapéutico ni satisfacción del jugador.

## Evaluación artística y hallazgos

| ID / prioridad | Evidencia y clasificación | Propuesta mínima, no implementada |
| --- | --- | --- |
| A01 — media, confirmada visualmente | Mariposa muy pequeña y poco distinguible sobre terreno/pétalos. En 320 mide 17.4×11.8 CSS px; en 390,22.1×15.0. Permanece dentro del SVG y cambia correctamente de transform: no se confirmó un recorte o desaparición del renderer. | Comparar una variante local con contorno/tono existente o ligera escala/posado más separado del centro floral, conservando silueta, estados y tecnología. No añadir filtros ni rediseñar el jardín. Requiere revisión artística posterior. |
| A02 — media, confirmada en navegador | El cierre tiene nombre accesible «Volver al jardín», pero devuelve a Ajustes. El foco se restaura correctamente; es una discrepancia del nombre, no una pérdida de foco. | Nombrar la salida del piloto «Volver a la mochila» y restaurar el nombre ordinario en otras actividades, sin cambiar navegación ni IDs. |
| A03 — alta para aceptación móvil, confirmada **solo con insets sintéticos** | El diálogo no compensa sus propias dimensiones/posición con safe-area-inset. Dos pruebas dejan parte del cierre fuera del rectángulo seguro emulado. | Ajuste CSS acotado al diálogo del piloto: inset y máximos calculados con env, reutilizando patrón de mochila; conservar reserva del cierre 44px/grid/scroll. No basta el padding de game-root para un dialog top-layer. Validar antes de promover. |
| A04 — baja, revisión visual | A 200% en 320 la cabecera usa su scroll propio y el sufijo QA puede quedar inicialmente fuera de vista. No se observa overflow horizontal ni solapamiento con cierre. | Revisar composición de título/cabecera ampliada con el usuario; no ocultar acciones ni reducir globalmente el texto para fingir compatibilidad. |
| A05 — baja, hipótesis de UX | Cambiar de destino es posible pero poco explicado; aceptación del ritmo/repetición desconocida. | Revisar con Isis antes de añadir ayuda o contenido. No inferir aburrimiento ni añadir mecánicas ahora. |

Las flores son exactamente `bloomSVG` B.2 maduras, reutilizadas sin cambiar generadores, pétalos o crecimiento. Mariposa de `encounterArt('butterfly')`, hojas de `gardenIcon`. Papel/verde, bordes y tipografía mantienen el sistema del jardín; no se observa un lenguaje corporativo o neón ajeno. Hojas/flores y sombras permanecen discretas. La escena conserva 73 elementos SVG, 95 descendientes DOM y no incorpora filtros/gradientes.

Contraste de pares **opacos de fuente**, cálculo sRGB: texto de botón #3c5745 sobre #f1ecd9 ≈6.72:1; tinta #293f38 sobre ese papel ≈9.53:1. Alas #d7b991 sobre terreno #b1c298 ≈1.02:1; sobre amarillo #e8c263 ≈1.10:1. Esto explica la baja separación visual sin convertir arte decorativo aria-hidden en un fallo automático de contraste de texto WCAG. No se certifica contraste de todas las capas/transparencias/estados ni accesibilidad integral.

## Foco, accesibilidad y responsive

31 comprobaciones de recorrido, estados, teclado, escala y limpieza pasan. Orden inicial: cierre → girasol → margarita → Invitar (si habilitado) → Observar → pausa → reset, con saltos naturales de deshabilitados. Se verifican Enter/Espacio, cambio de flor, transferencia al deshabilitar Invitar, reset, Escape y retorno. Nombres/grupo y role=status/aria-live polite están presentes; no se simula que TalkBack haya leído/anunciado realmente el contenido.

| Viewport | Introducción | Estado | Alto mínimo de botón | Mariposa visible (bbox) | Overflow horizontal normal |
| --- | --- | --- | --- | --- | --- |
|320×640|14px|17px|48 px|17.4×11.8 px|No|
|390×844|14px|18px|48 px|22.0×15.0 px|No|
|412×915|14px|18px|48 px|23.5×16.0 px|No|
|640×320|14px|17px|48 px|18.8×12.8 px|No|
|844×390|14px|17px|48 px|25.9×17.6 px|No|
|768×1024|14px|18px|48 px|37.4×25.4 px|No|

Cierre 44×44 px en todos; controles esenciales conservados y contenido desplazable. Horizontal usa dos columnas y requiere scroll vertical. Las seis muestras de texto200 duplican cada font-size calculado de los elementos de texto del diálogo, antes de aplicarlo, sin modificar CSS del repositorio. No es zoom real, escala Android ni teclado virtual. No se observan solapamientos con el cierre ni overflow horizontal en esas muestras, y reset sigue recibiendo foco por teclado. La cabecera acotada puede requerir su scroll para leer el título ampliado: no se declara una aprobación tipográfica perfecta.

### Safe areas: dos fallos que no deben ocultarse

| Viewport / insets simulados | Valores env observados | Cierre medido | Resultado |
| --- | --- | --- | --- |
|390×844; top 40/bottom 24|top 40/bottom 24|y31.875, alto44|Empieza 8.125px dentro de la franja superior no segura. |
|844×390; left 44/right 44/bottom 21|left 44/right 44/bottom 21|x777, ancho44, extremo821|Zona segura acaba en 800; invade 21px de la derecha. |

Se usa **Emulation.setSafeAreaInsetsOverride**, conforme a `node_modules/playwright-core/types/protocol.d.ts`, y un probe CSS confirma env con los valores pedidos. Son escenarios sintéticos elegidos, no dimensiones de un teléfono real. El primer intento usó incorrectamente setSafeAreaInsets: produjo un error de protocolo y no ejecutó esa parte; se archivó y se corrigió únicamente el instrumento. Después: **31/33, dos comprobaciones de safe areas fallidas**. No se modifican aserciones para ocultarlas ni se aplican arreglos a producción. game-root/mochila sí contienen reglas env, pero el dialog top-layer del piloto conserva sus fórmulas de viewport sin descontar esos insets. B.2 había dejado la validación física pendiente; no debe interpretarse su herencia de contenedor como garantía de notch.

## Ciclo de vida: comprobación acotada

Cinco aperturas/vuelos/ocultaciones simuladas/reanudaciones/cierres en **la misma página**, sin recargar:

- DOM del componente siempre 95 descendientes/73 SVG; una animación durante vuelo; al cerrar no queda montaje ni animación del diálogo.
- Listeners document 8→9→8 y window 26→28→26 en los cinco ciclos. Conteos incluyen instrumentación de Playwright y puente de propietario; no son «cero listeners globales». El contexto B.3 incluye interceptores de entrada de Playwright (entre ellos __playwright_global_listeners_check__), por lo que su baseline absoluto no se compara como fuga con los13 de B.2.
- Pausa, cambio de destino, movimiento reducido y visibilidad conservan estados; cero pageerrors/errores de consola registrados en la revisión final. MQL se retira simétricamente en dispose según código y cambios de preferencia entre aperturas no generan callbacks defectuosos observados.

No se repite el perfil general de Paint/Layout/FPS. Los datos B.2 permanecen como referencia con sus límites, sin extrapolar a Android, consumo o uso prolongado. No se prueba suspensión física/BFCache real mediante eventos sintéticos.

## Edge: evidencia, reproducción y límites

[Resúmenes y hashes de trazas B.2](qa/p4b3/edge-b2-traces.json). Los zip se conservan en test-results/p4b2-edge-first-evidence; no se versionan copias grandes.

- **C2 original 1366:** esperaba completar teclado/puente, recoger concha, persistir riverFinds.shell y reabrir. La evidencia original confirma puente completado con posición igual al destino. En las últimas lecturas riverFinds seguía vacío, con avance `clockRunFor(160)` pendiente cuando acabó el presupuesto global 30 s. No es una aserción que pruebe que nunca se puede guardar la concha; faltó observarla antes del límite.
- **V01 1366:** recorre tres entradas iniciales y carga protegida, revisando HUD inert/oculto, entrada/salida y mapa. El reporte original agota 30 s durante page.goto(/qa/blocked), esperando load. No demuestra una aserción de HUD falsa ni que la protección haya perdido datos.
- Diagnósticos originales vacíos de errores/warnings; no se registra Target crashed. B.2 repitió ambos dos veces con un worker: 4/4. B.3 los repite dos veces con los **dos workers originales**, sin alterar timeouts o aserciones: **4/4, 48.56 s**. No se reproduce el fallo en esa batería breve; no se repite una suite Edge completa de 20 min para perseguir un verde.

Clasificación: **causa indeterminada**. Ejecución prolongada/carga y latencia de comandos siguen siendo hipótesis; la comparación breve no aísla una causa ni demuestra que ambos compartan mecanismo. No hay defecto funcional nuevo confirmado para corregir en esta fase. Tampoco hay evidencia causal suficiente para atribuirlos o exonerarlos categóricamente al módulo añadido. Se conservan abiertos y sus pruebas no cambian. La incidencia histórica del renderer permanece separada.

## Pruebas actuales y evidencia

| Batería | Resultado inicial de B.3 |
| --- | --- |
|npm test|329/329, sin omitidas; suite original intacta |
|npm run test:e2e, Shell|235/235;850.81 s; sin retries automáticos |
|Edge focalizado, ambos casos ×2, workers2|4/4;48.56 s; solo subconjunto, no235 completos |
|npm run test:e2e:known|5/5;11.74 s |
|Revisión B.3 primera|31/31 funcionales; safe areas no ejecutadas por error del instrumento |
|Revisión B.3 con protocolo corregido|31/33; dos fallos sintéticos de safe areas; 32 capturas; cero pageerrors |
|npm run build|Correcto; cfb79959268f2eb5, idéntico a B.2 |
|Sintaxis/diff|Correctos |

[Registro](qa/p4b3/validation.json), [32 capturas y resultados individuales](qa/p4b3/README.md). Casos representativos: [320 posada](qa/p4b3/evidence/320x640-perched.png), [320 texto200](qa/p4b3/evidence/320x640-text200.png), [horizontal](qa/p4b3/evidence/844x390-idle.png), [insets sintéticos](qa/p4b3/evidence/390x844-safe-insets.png). Históricos B.1/B.2 intactos. N04, mapa horizontal, mochila, río original/piloto y persistencia mantienen sus pruebas y pasan en Shell; V01/C2 original pasan en el subconjunto Edge. No se afirma aceptación completa de Edge ni se borra su233/235 histórico.

## Android físico y aceptación humana

**Todas las comprobaciones físicas están no ejecutadas.** No se encontró ADB en PATH ni hay dispositivo accesible y autorizado en esta sesión; no se instala/conecta ninguno ni se expone el servidor a la red. La [lista manual](qa/p4b3/README.md) cubre toque, mariposa, giro, texto del sistema, notch, TalkBack, pausa/segundo plano, salida y consumo/fluidez perceptible. Las capturas y CDP no las sustituyen.

El usuario respondió explícitamente **«Aún no lo hemos revisado; dejar pendiente»**. No hay aprobación visual/funcional personal del usuario o de Isis. No se transforma el juicio artístico del agente ni 31 comprobaciones aprobadas en aceptación humana.

## Decisión y siguiente paso

**Ajustar antes de integrar; conservar acceso QA.** Primero corregir safe areas del piloto y el nombre de salida en un alcance pequeño autorizado, con pruebas que hoy detectan los problemas. Comparar una mejora sutil de legibilidad de la mariposa, sin reescribir modelo ni arte general. Repetir seis tamaños/texto ampliado/insets, obtener revisión humana y Android físico cuando estén disponibles, y mantener seguimiento independiente de Edge. Solo después decidir una entrada natural como actividad normal mediante autorización explícita.

No se implementan aquí esas propuestas, nuevos destinos, recompensas, persistencia, arte o componentes de producción. B.3 permanece **sin commit, push ni publicación**. La URL local de B.2 sigue sirviendo el mismo piloto; una buena valoración futura no equivale a autorización para desplegar.
