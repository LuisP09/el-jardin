# Roadmap y estado de trabajo

## Prioridad vigente tras P4-B.6

[Aceptación preparada](P4-B6_ACEPTACION_CLARO_ALAS.md): guía local4372 y6 referencias,7 preguntas humanas aún pendientes. Conservar piloto QA. Recoger valoración de claridad, mariposa, movimiento, flores, tranquilidad, salida y repetición, además de QA Android físico autorizado, antes de proponer promoción. Alas mantienen contraste bajo nominal~1.02:1, sin cambio artístico en esta fase.329 unitarias/250 Shell/revisiones10 por canal aprobadas; rendimiento físico e históricos C2/V01/renderer abiertos. B.4 e9d5d78/B.5 a0ffbb4 guardadas localmente; B.6 sin commit, push ni publicación.

## Prioridad vigente tras P4-B.5

[Estabilidad de integración](P4-B5_ESTABILIDAD_INTEGRACION.md): conservar corrección mínima del test del selector (espera semántica de pausa), con250/250 iniciales Shell/Edge y329 unitarias. No cambiar driver/juego por timeouts históricos C2/V01: causa profunda sigue abierta, junto al renderer. Telemetría QA disponible para una reproducción con carga comparable si reaparecen. Próxima prioridad: revisión humana del claro y Android físico; mantener claro/ríoB como pilotos, sin nuevas recompensas o promoción. B.4 preservada sin commit; B.5 local sin commit, push ni publicación.

## Prioridad vigente tras P4-B.4

[Correcciones del claro](P4-B4_CORRECCIONES_CLARO_ALAS.md), B.3 guardada en `0c15344`; B.4 local sin commit/publicación. Tres ajustes aplicados: safe areas del diálogo, mariposa 1.4×, nombre «Volver a Ajustes» con restauración ordinaria.40/40 casos del claro y 36/36 revisión por entorno;329 unitarias,5 conocidas por navegador. **Estabilidad general pendiente:** Shell 245/250, Edge 245/250; repeticiones 5/6 y 4/5 con C2 todavía fallando. Siguiente alcance recomendado: investigación separada C2/V01/tiempo del selector, más revisión humana y Android físico. Conservar piloto; no promoverlo, añadir recompensas o nuevas experiencias para eludir estas limitaciones.

## Prioridad vigente tras P4-B.3

[Aceptación pendiente del claro](P4-B3_ACEPTACION_CLARO_ALAS.md), B.2 guardada en f55675a; B.3 sin commit/publicación. Decisión: ajustar antes de promover; conservar QA. Priorizar safe areas del diálogo y nombre de retorno, después legibilidad de mariposa y revisión humana/Android físico. Usuario confirma que aún no lo han revisado.329 unitarias,235 E2E Shell,5 conocidas y Edge focal 4/4; dos timeouts históricos siguen abiertos. Revisión 31/33 por dos fallos sintéticos de safe areas; 32 capturas y limpieza comprobada en cinco ciclos. No cambiar mecánicas, persistencia, mundo ni añadir experiencias para resolver la aceptación.

## Prioridad vigente tras P4-B.2

[Piloto Un claro de alas](P4-B2_PILOTO_CLARO_ALAS.md), B.1 guardada en `2f2aa1d`; B.2 local sin commit/publicación. Conservar gate de Ajustes y revisar con Isis/Android físico antes de promover.329 unitarias,235/235 Shell; Edge233/235 iniciales y4/4 repeticiones de dos timeouts, causa no confirmada.25/25 nuevas por navegador; 5 conocidas por entorno; 84 capturas y 24 perfiles. Modelo/vista únicos; sin progreso ni recompensas. Siguiente P4-B.3 propuesta: aceptación física/visual, seguimiento separado de timeouts Edge y rechazo CSS del demo, luego decidir entrada natural en el jardín solo con autorización. No añadir actividades/guardado ni interpretar0 mutaciones de reposo como mejora de FPS o certificación Android.

## Prioridad vigente tras P4-B.1

[Un claro de alas funcional](P4-B1_PROTOTIPO_CLARO_ALAS.md), P4-A.2 guardada en91a5e78; P4-B.1 local sin commit/publicación. Revisar con Isis sensación de vuelo, legibilidad de mariposa y controles en320/horizontal. Siguiente P4-B.2 propuesta: piloto optativo en jardín, mismo ID/registro/trail, adaptar único header/cierre, pausa/preferencia del juego y CSS scoped; sin premios, consumo, datos nuevos ni audio.324 unitarias/210 E2E/5 conocidas intactas; prototipo8 modelo+30 UI finales y36 PNG, dos fallos iniciales de foco registrados/corregidos. No promocionar demo/build ni dar Android/rendimiento/renderer por resueltos.

## Prioridad vigente tras estabilización P4-A.2

[Driver determinista C2](P4-A2_ESTABILIZACION_RIO.md), P4-A.1 guardada en c844f8c.20 repeticiones agrupadas por navegador y3 adversas aprobadas, sin cambios de producción. Pasadas iniciales210/210 Shell y210/210 Edge,324 unitarias,5 conocidas: aceptación recomendada del driver C2, sin interpretar como corrección de rendimiento nativo. Tras revisión, P4-B local puede centrarse en una sola experiencia de mariposas; no publicar ni extender alcance automáticamente. Mantener diagnóstico de baja cadencia nativa/renderer y Android físico como incidencias independientes: reloj controlado valida interacción, no fluidez.

## Prioridad vigente tras el diagnóstico P4-A.1

[Diagnóstico](P4-A1_DIAGNOSTICO_RIO.md), P4-A guardada en536ef54. Validación P4-A.1:324 unitarias,209/210 E2E iniciales (B1366 shell),5 conocidas; sin corrección especulativa. Mecanismo de timeout medido: callbacks irregulares + dt capped + predicado de tiempo real. Shell aislado/Edge pasan; concurrencia Shell falla. No cambiar velocidad, arte o timeouts para obtener verde. Antes de integrar P4-B: aclarar el contrato de navegación bajo cadencia baja y aislar el componente responsable en diagnóstico acotado, obtener pasada completa en configuración explícita y conservar regresión adversa. Revisión conceptual de mariposas disponible, integración pendiente; Android/renderer físicos y técnicos sin resolver.

## Prioridad vigente tras el diseño P4-A

[Seis propuestas e inventario](P4-A_NUEVAS_EXPERIENCIAS.md), sin implementación:1 Un claro de alas;2 Miradas de cerca;3 Impresiones de hojas. D.3 guardada en267a017; P4-A sin commit/publicación. Primero revisar el guion de alas y su diferencia frente a trail. P4-A:324 unitarias,208/210 E2E iniciales y0/2 repetición de río original/B1366, conocidas5/5. Investigar esas esperas en tarea acotada antes de integrar otra actividad; causa indeterminada, no relajar aserciones ni repetir hasta verde. P4-B sugerida solo tras aceptación: una mariposa/dos posaderos, sesión temporal, sin premios, guardado, audio nuevo ni cambio de mundo/rutas/mochila. Cierre/foco/pausa/ocultación/reducido y regresiones son condiciones de entrada. Si no ofrece respuesta visual útil, no ampliar el contenido por cantidad. Android físico sigue pendiente y causas históricas E2E/renderer abiertas. Mezcla musical, paseos guiados y teatro de sombras quedan como alternativas, no compromisos ni trabajo realizado.

## Prioridad vigente tras P3-D.3

[Consolidación de mochila](P3-D3_CONSOLIDACION_MOCHILA.md): conservar D.2 sin ajustes, guardada en a8b7566. D.3 sin commit/publicación.324 unitarias/210 E2E iniciales;2 repeticiones y5 conocidas verdes no cierran causas históricas. Priorizar Android autorizado (mochila, escala/safe areas, touch, TalkBack/Atrás). Después seleccionar una interfaz D.1 con alcance propio, sin rediseñar diario ni extender CSS global. Río original/piloto congelados.

## Prioridad vigente tras P3-D.2

[Piloto de mochila integrado localmente](P3-D2_LEGIBILIDAD_MOCHILA.md), D.1 guardada en c89b5cd, D.2 sin commit/publicación. Conservar para revisión el bloque CSS exclusivo de mochila; no extenderlo a las otras propuestas D.1.324 unitarias y210 E2E finales, inicial209/210+repetición1/1 registradas; intermitencias E2E/renderer siguen pendientes de causa. Antes de integración definitiva/publicación: revisión en Android del texto, pestañas/scroll, destinos/mapa horizontal, foco/cierre/Atrás, escala y safe area. Diario horizontal y nombres accesibles de Ayuda/Audio requieren fases propias autorizadas. Río original/piloto intactos y sin nuevos benchmarks.

## Prioridad vigente tras P3-D.1

[Interfaces móviles en prototipo](P3-D1_PROTOTIPO_INTERFACES.md), sin commit/publicación D.1; C.4 guardada en5c66d97. No copiar toda la hoja de muestras a producción. Orden propuesto:1 texto/contraste informativo;2 mochila/pestañas/destinos;3 audio/ayuda y revisión semántica autorizada;4 diario horizontal/teclado conservando N04;5 bienvenida/HUD protegido. Cada cambio localizado con regresión y revisión previa. Diario con error en640×320 aún deja poco cuerpo útil; nombres explícitos de Ayuda/Audio pendientes. Registrar fallos intermitentes E2E aparte sin relajar límites. Río sigue original por defecto/piloto congelado; no reabrir sus benchmarks. Nuevas actividades después de revisar interfaces y catálogo para evitar duplicidades; Android físico permanece pendiente.

## Prioridad vigente tras P3-C.4

[Aceptación acotada](P3-C4_ACEPTACION_RIO.md), sin commit/publicación C.4; C.3 guardada en e8a5fbf. **Conservar piloto, original por defecto; cerrar microoptimización del río.** Arte favorable moderado y sin regresión importante de pausa frente al original identificada en18 ventanas Edge; control de foco/estabilización elimina layout/Paint de ambas. Android físico sigue pendiente, no aprobado por ausencia. E2E194/195 iniciales y1/1 repetición por Target crashed de vegetación: registrar/estabilizar incidencia separada sin relajar pruebas. Próxima fase propuesta: interfaces móviles una pantalla por vez, jerarquía/salida/foco/táctil; después una actividad o variación revisada contra MECANICAS para evitar duplicidad. Sin abrir más variantes/benchmarks del río por defecto; la promoción del candidato congelado requiere revisión explícita y documentar riesgos pendientes.

## Prioridad vigente tras P3-C.3

[Refinamiento local del río](P3-C3_REFINAMIENTO_RIO.md): C.2 guardada en24bbf1a, C.3 sin commit/publicación. Original permanece predeterminado. B simplificada retira dos detalles pequeños, conserva agua/orilla/reflejos y baja el incremento7→5 nodos. 324 unitarias,195 E2E y5 conocidas aprobadas. Revisar arte y resultados separados Shell/Edge antes de promoverla; menos nodos no demuestra ahorro general de render ni FPS. Android físico, suspensión y sesiones largas pendientes. No extender a noche, ribera del mundo o más efectos en esta fase.

## Prioridad vigente tras P3-C.2

[Piloto real del río](P3-C2_PILOTO_RIO.md), sin commit/publicación; C.1 guardada en4b8c1e5. Original por defecto, B solo QA. 323 unitarias,195 E2E,5 conocidas y5 refuerzos aprobados. Conservar piloto para revisión; no promover B aún. Priorizar simplificación autorizada de luces de piedras/sombras de tablones apenas perceptibles y nueva medición focalizada: Edge muestra aumentos de estilo/layout en movimiento reducido. Android físico/suspensión y sesiones largas pendientes. No añadir noche/efectos antes de revisar presupuesto. Las mejoras anteriores de exploración y N04 se mantienen.

## Prioridad vigente tras P3-C.1

[Estudio artístico local del río](P3-C1_PROTOTIPO_RIO.md), sin integrar ni publicar: A (+1 nodo) y B (+7), misma geometría/capas, sin filtros/gradientes/bucles adicionales. 317 unitarias y 175 E2E aprobadas; 30 capturas, 30 contratos y 72 ventanas aisladas. B.11 guardada en `b7a7b48`; C.1 sin commit para revisión.

Propuesta siguiente pendiente de aprobación: piloto reversible B diurno en la actividad real, preservando canal, clip, puente, IDs y controles; medir con riverLoop y Android físico antes de extensión. A es alternativa mínima. Revisar noche por separado porque el original no tiene ese tema en su generador. No copiar fixture/IDs prefijados/controles del estudio a producción; no rediseñar la ribera del mundo. Las mediciones aisladas no prueban optimización general y registran también incrementos de Paint. Las tareas de rendimiento ambiental de B.10/B.11 siguen pendientes de autorización y perfil físico.

## Prioridad documentada tras P3-B.11

[Piloto local B.11](P3-B11_OPTIMIZACION_SVG.md), pendiente de revisión/commit: siete guardas exactas, sin caché, solo game.js/illustration.js. 317 unitarias, 175 E2E iniciales, 10 repeticiones y cinco casos reforzados aprobados. 72 ventanas y repetición focalizada: ahorro reproducible de render en reposo reducido; no mejora general de marcha/FPS. B.10 guardada en `a0845c5`; conserva sus fallos históricos.

Recomendación: conservar el piloto pequeño tras revisión, verificar Android físico y sesiones más largas antes de ampliar guardas o añadir animación. Investigar movimiento ambiental por familias y recálculos de etiquetas en una fase posterior autorizada; los costes de Paint/Layerize de marcha siguen pendientes. No se ejecutó ese A/B ambiental ni se publica B.11. La revisión focalizada no confirmó un incremento consistente de layout Edge; resultados adversos y variación siguen documentados.

## Prioridad documentada tras P3-B.10

Diagnóstico local terminado, no optimización: [informe B.10](P3-B10_PERFIL_RENDIMIENTO.md). B.9 guardada en `08a7add`, B.10 sin commit/publicación. 144 ventanas y diez trazas identifican coste de capas/pintura/estilo, con siete escrituras SVG redundantes confirmadas en reposo estable. No atribuir todo a Headless ni a las doce copas; Android físico pendiente.

Propuesta P3-B.11, pendiente de revisión/autorización: (1) piloto reversible de guardas para atributos idénticos, medir ahorro real; (2) A/B por familia ambiental y revisar recálculos de etiquetas por HUD; (3) repetir matriz/QA Android físico disponible. Mantener mecánicas y persistencia. Investigar también los cinco fallos transitorios de E2E completa (5/5 al repetir) sin ampliar límites ni ocultar resultados. Continuar arte estático en prototipo; posponer más efectos animados integrados hasta comprobar presupuesto. Beneficio, complejidad y riesgo detallados en B.10; ninguna corrección aplicada.

Referencia: auditoría del 27-10-2026. Este documento no concede autorización para instalar, implementar mecánicas o publicar. [MEMORIA.md](../MEMORIA.md) conserva el historial; aquí se mantienen propuestas y criterios de aceptación.

## P0 — organización Codex

**Implementado en local, sin publicar:** AGENTS ampliado, siete documentos temáticos, propuesta de skills externas y tres skills de repositorio: persistencia, QA Android y publicación PWA. Sin cambios del juego ni herramientas externas instaladas. Resultados de validación de entrega en la entrada P0 de memoria.

Leer `AGENTS.md` → memoria → documento pertinente; usar la skill solo si coincide con la tarea. Antes de codificar acordar problema, alcance y criterio observable. Entregar diff pequeño, pruebas, evidencia y estado local/publicado. Las skills ayudan al desarrollo; no añaden IA a la aplicación.

## Trabajo posterior propuesto, no implementado por P0

Actualización 27-10-2026: **P1-A implementada solo en tests/documentación** en `codex/p1-estabilidad`, desde P0 `75d322a`. 40 casos nuevos, total 110; producción y formatos intactos. Riesgos y propuesta P1-B en [P1-A_ESTABILIDAD.md](P1-A_ESTABILIDAD.md). Las correcciones de la tabla siguen pendientes de aprobación; no se declara resuelta la estabilidad por pasar caracterizaciones.

Continuación: P1-A guardada en `371eb64`. **P1-B.1 carga segura implementada en local, sin commit**, rama `codex/p1-b1-carga-segura`; 127 pruebas. Evita guardado principal tras fallo de carga, conserva bytes y permite reintento al reabrir. No resuelve restauración multiclave, rescate/exportación ni todos los mensajes. Propuesta siguiente: P1-B.2 restauración recuperable, pendiente de aprobación. Ver [informe de carga segura](P1-B1_CARGA_SEGURA.md).

Estado posterior: B.1 guardada exclusivamente en `e42d5f5`. **P1-B.2 restauración recuperable implementada en local y sin commit**, rama `codex/p1-b2-restauracion`; 174 pruebas. Reserva/verificación, rollback, recuperación al reiniciar y barrera de escritores implementados, con límites de cuota y concurrencia documentados. No hay publicación. Recomendación B.3: exportación de rescate y confirmaciones de persistencia; requiere revisión/autorización. Ver [informe de restauración](P1-B2_RESTAURACION_SEGURA.md).

Continuación: B.2 guardada exclusivamente en `8e8495f`. **P1-B.3 exportación de rescate implementada en local, sin commit**, rama `codex/p1-b3-exportacion-rescate`; 217 pruebas. Copia persistida/imagen previa validada sin escrituras, consulta readonly al protocolo y rescate parcial de memoria no importable como copia completa. No modifica recover/restore ni publica. Siguiente propuesta B.4: confirmaciones honestas de guardado y recuperación del diario/decoración, pendiente de aprobación. Ver [informe de exportación](P1-B3_EXPORTACION_RESCATE.md).

| Orden | Área / tarea | Criterio de aceptación | Dependencia |
| --- | --- | --- | --- |
| P1 | Estabilidad de almacenamiento e importación: estudiar fallos por clave, recuperación y mensajes de guardado. | Una escritura fallida no se presenta como éxito; recuperación probada sin perder el jardín previo. | Fixtures inventados, prueba que reproduzca el fallo y autorización de implementación. |
| P1 | Regresiones de almacenamiento e integración de copias. | Pruebas de fallo intermedio, denegación y copia ida/vuelta con herramientas actuales. | No exige dependencias nuevas. |
| P2 | Experiencia: prueba con Isis en Android, navegación y escritura. | Observaciones reales de teclado, sonido, orientación, accesos y salida. | Participación voluntaria y dispositivo; guía existente. |
| P3 | Diseño: catálogo de estados, contraste y consolidación gradual de tokens. | Coherencia entre ventanas y controles sin cambiar identidad ni mecánicas. | Baseline visual; trabajar pantalla a pantalla. |
| P4 | Rendimiento: medir reposo, paseo, lluvia, río y audio en Android. | Comparación antes/después del mismo escenario/dispositivo; corregir solo costes demostrados. | Acceso al dispositivo y medición reproducible. |
| P5 | Mecánicas: más variaciones y pequeños descubrimientos narrativos. | Prototipo local revisado, salida libre, sin presión y con partidas compatibles. | Aprobación posterior al pulido y evaluación con Isis. |
| Transversal | Integración automatizada de navegador/PWA. | Flujos críticos repetibles y evidencias; no confundir simulación con Android real. | Evaluar una única vía de herramientas; aprobación antes de instalar. |

Búsqueda/papelera de notas y simplificación de mochila siguen siendo ideas, no funciones existentes. No acumular nuevas actividades antes de revisar comodidad y variedad de las actuales.

## Organización futura de la documentación

Actualizar cada contrato en su documento, conservando decisiones anteriores en memoria. Si una decisión arquitectónica relevante necesita alternativas y motivo, proponer un registro de decisión específico; P0 no crea plantillas vacías ni traslada el historial antiguo.

El README conserva información histórica y algunas instrucciones anteriores (30 FPS, clave antigua, publicación anterior). P0 lo deja intacto para proteger los archivos originales; una revisión documental posterior puede separar arranque vigente e historia sin eliminar información. Para trabajar ahora usar los comandos de [PRUEBAS.md](PRUEBAS.md) y el estado de memoria.

## Skills externas

Evaluación y condiciones de Windows en [SKILLS_EXTERNAS.md](SKILLS_EXTERNAS.md). No hay instalación, dependencia ni configuración global incluida en P0.

## Continuación P1-B.4 (28-10-2026)

B.3 guardada exclusivamente en `bd87d75`. B.4 implementada localmente en `codex/p1-b4-confirmaciones`, **sin commit ni publicación**. Contrato saved/pending/failed/blocked, mensajes comprobados en diario/decoración y confirmaciones de permanencia de segunda fase; memoria y reintento explícito conservados. 258 pruebas, build `788a1df78b7ef807`, sintaxis/diff y QA responsive. Ver [informe B.4](P1-B4_CONFIRMACIONES_GUARDADO.md).

P1-B.5 propuesta: evaluar primero interrupción del borrador (R21), luego guardados auxiliares de flores/audio y su protección de carga, con pruebas por escritor. Quedan cinco casos R caracterizados; no se promete cobertura universal, durabilidad física ni coordinación de pestañas. Verificar Android real antes de publicar. Esta recomendación no está implementada ni autoriza publicación.

## Continuación P1-B.5 (28-10-2026)

B.4 guardada exclusivamente en `171a9f1`. B.5 implementada en local en `codex/p1-b5-borradores`, **sin commit ni publicación**: flush de borrador pendiente al perder foco, descarte de callbacks antiguos y protección de cargas/escrituras auxiliares con avisos y reintentos. Comparación de bytes antes de guardar evita conflictos detectados, sin prometer atomicidad. 305 pruebas, build `39d7b7aa70a4a2a4`, sintaxis/diff y QA móvil de navegador. Ver [informe B.5](P1-B5_BORRADORES_PERSISTENCIA.md).

R21 sigue pendiente como límite de cierre sin eventos. P2 propuesta: revisión de experiencia en Android físico, primero teclado/foco/Atrás/suspensión y claridad de mensajes; observar recorte transitorio al redimensionar, navegación táctil y recepción de rescates. Corregir solo problemas reproducidos antes de nuevas mecánicas. No implementada, sin autorización implícita de publicación.

## P2-A — evaluación visual (28-10-2026)

B.5 guardada en `76195eb`. P2-A local en `codex/p2-a-playwright`, sin commit/publicación: servidor y recetas de QA, 90 referencias en cinco tamaños y auditoría. 305 pruebas y build idéntico, producción intacta. No se instaló Playwright: integración CLI/runner pendiente de aprobación. [Informe](P2-A_AUDITORIA_VISUAL.md).

P2-B propuesta: una suite @playwright/test separada de node:test, fixtures temporales, eventos de consola/red, touch/reducedMotion y PNG deterministas; CI separada sin despliegue. P2-C propuesta: corregir HUD de bienvenida/cierre de minijuegos a 320 y controles de 40 px, con regresiones y revisión local. Legibilidad/editor y Android físico requieren observación. No implementados ni autorizados para publicación por esta documentación.


## P2-B implementada / propuesta P2-C (28-10-2026)

P2-A guardada en `bbb669b`. P2-B local en `codex/p2-b-playwright-e2e`, sin commit ni publicación: runner de desarrollo autorizado, 80 E2E estables aprobadas y cinco comprobaciones conocidas (1 pasa, 4 fallan). Se conservan 305 unitarias, producción y build. [Informe](P2-B_PRUEBAS_E2E.md).

Prioridades propuestas para P2-C, aún sin implementar:

1. Reproducir causa de N04 y corregir de forma localizada la activación de Guardar durante blur del borrador; conservar prueba estricta y verificar teclado/tacto/foco.
2. Corregir V01 HUD sobre bienvenida a 320; comprobar también carga protegida.
3. Ampliar controles V03 de 40 px y repetir matriz de tamaños. Investigar V02 con fuentes originales: pasa en E2E con respaldo local, todavía sin prueba de legibilidad en dispositivo.
4. Android físico: IME/Atrás/suspensión, descargas, audio, PWA instalada/offline/actualización y comodidad. Mantener R21 como límite conocido.
5. Solo después de estabilizar, proponer CI E2E separada con retención breve de evidencias ficticias, sin despliegue implícito. Ninguna autorización para instalar más dependencias o publicar.


## P2-C implementada / propuesta P2-D (28-10-2026)

P2-B guardada en 30935aa; P2-C local en codex/p2-c-correcciones-ui, sin commit ni publicación. N04 corregido con geometría estable de la barra, V01 con separación temporal/inert, V03 con objetivos de 44 px y V02 con salida más definida/envoltura. 305 unitarias, 110 E2E estables y verificaciones históricas separadas. [Informe](P2-C_CORRECCIONES_UI.md).

Prioridad siguiente: Android físico antes de ampliar mecánicas. Comprobar primero guardar/tap con IME abierto, Atrás y suspensión/retorno, orientación y zoom/ampliación reales; después descargas, audio y PWA instalada/offline/actualización. Comparar comodidad visual con Isis sin registrar datos personales. R21 y concurrencia no atómica siguen documentados, sin prometer corrección por cambios visuales.

Solo después de esa revisión proponer CI E2E con evidencias ficticias y retención limitada. P2-D/CI no están implementadas ni autorizan dependencias o publicación.


## P2-D — preparación de QA Android físico (28-10-2026)

P2-C guardada en 12de9ff. Rama codex/p2-d-qa-android; solo documentación local sin commit, push ni despliegue. ADB no encontrado en PATH/rutas habituales; consulta Windows sin interfaces Android/ADB/MTP detectadas. No se confirma dispositivo accesible, Android o Chrome móvil. Diez escenarios físicos permanecen no ejecutados; no se sustituyen por emulación. [Guía, matriz y condiciones](P2-D_QA_ANDROID.md).

La guía prepara teclado/IME, Atrás, suspensión, orientación, audio, descarga/restauración, PWA/offline/actualización y visual/zoom; acceso loopback mediante USB solo si ya existe ADB y dispositivo autorizado. Sin instalar, exponer a Internet, modificar producción o usar el sitio público. R21 sigue documentado. P3 artística requiere primero validación física de flujos críticos; no hay fallos Android nuevos confirmados ni correcciones autorizadas.

Validación P2-D de escritorio: 305/305 unitarias y 110/110 E2E, 0 fallidas/omitidas; build 51aff814bef4f650 y diff correctos. Producción, dependencias y referencias intactas. Android físico: 0 ejecutadas, 10 pendientes. Local sin commit ni publicación.


## P3-A — preparación artística (28-10-2026)

P2-D documental guardada en 1e6ead1. Rama codex/p3-a-arte-svg; nueva skill jardin-arte-svg con cuatro referencias extraídas de SVG/CSS y backlog visual priorizado. [Informe y límites de descubrimiento](P3-A_SISTEMA_ARTISTICO.md). Solo documentación/skill, sin cambios de producción o referencias. No se implementan propuestas visuales; Android físico sigue pendiente. Local sin commit, push ni publicación.

Validación P3-A: npm test y npm run test, 305/305 cada ejecución; build 51aff814bef4f650 y diff correctos. Estructura/metadatos/enlaces de skill comprobados; validador oficial bloqueado por PyYAML ausente, sin instalar. Descubrimiento dinámico pendiente de recarga del catálogo; producción y referencias intactas.


## P3-B.1 — prototipo de flores (28-10-2026)

P3-A guardada en c1e193e. Rama codex/p3-b1-prototipo-flores; skill jardin-arte-svg descubierta en el catálogo y utilizada. Muestra local original/propuesta de bloomSVG, etapas y escalas 120/48 px; no integrada al juego. [Informe y evidencia](P3-B1_PROTOTIPO_FLORES.md). Propuesta aumenta nodos 28→64/19→48; puntas más agudas y pérdida de masa de margarita pequeña requieren iteración artística, no aprobación automática. Producción/referencias intactas, Android físico pendiente. Sin commit, push ni publicación.

Validación P3-B.1: 305/305 unitarias dos veces; 110/110 E2E, build 51aff814bef4f650, sintaxis/diff/integridad y dimensiones de evidencia correctos. Sin integración, commit o publicación.


## P3-B.2 — flores refinadas y piloto QA (28-10-2026)

Tres versiones conservadas en muestra local. Refinada redondea pétalos, elimina microdetalle y usa 29/19 nodos frente a 64/48 B.1. Etapas tempranas exactas. Piloto por inyección exclusiva Playwright, activación explícita y reversible, originales predeterminados; producción, contratos y precaché intactos. [Métricas/evidencias/límites](P3-B2_REFINAMIENTO_FLORES.md). Coste DOM/layout de ocho flores medido en escritorio, no FPS ni rendimiento Android. Local sin commit, push o publicación; aprobación artística definitiva pendiente.

Validación P3-B.2: 306 unitarias, repetición E2E completa 120/120 y cinco históricas aprobadas; build 51aff814bef4f650 y diff correctos. Primer intento E2E: 109/110, N04 vertical a 320 observado y pendiente de investigar, no ocultado por repetición. Piloto verifica ambas flores en cinco tamaños, reversión, etapas, hitboxes maduras y guardado; no cambia producción.


## P3-B.3 — integración local de flores (28-10-2026)

B.2 guardada en 3905ae4. Rama codex/p3-b3-integracion-flores. bloomSVG público utiliza pétalos B.2 y arco del girasol; etapas tempranas, controladores, clases/animaciones, IDs, coordenadas y guardado conservados. Muestra histórica congelada para mantener original/B.1/B.2; reversión localizada disponible en Git. [Evidencia, métricas y N04](P3-B3_INTEGRACION_FLORES.md). Local sin commit, push ni publicación; Android físico pendiente.

Validación P3-B.3: 307 unitarias aprobadas; E2E final 129/130, único fallo N04 a 320; 5/5 históricas. N04 exacto falla 8/8 repeticiones controladas con salto y122.40625→190.40625; captura/traces conservados y corrección localizada propuesta, no aplicada. Diez casos nuevos verifican SVG refinado real sin piloto; ocho instancias de benchmark 188→192 nodos, DOM/layout de escritorio sin garantía FPS/Android. Build 8c76fcbe7df6f374 y diff/sintaxis correctos. No publicar ni declarar QA totalmente aprobada; local sin commit.


## P3-B.4 — corrección N04 (28-10-2026)

Rama codex/p3-b4-correccion-n04, conservando B.3 sin commit ni validación falsamente aprobada. Causa medida: al ocultar Reintentar, barra136→68 px y scrollTop197→129, moviendo Guardar68 px con viewport/transform estables. Excepción CSS solo para el auxiliar oculto conserva su espacio, invisible y fuera de foco/hit testing. Journal/persistencia, debounce, mensajes y flores intactos. [Informe y evidencia](P3-B4_CORRECCION_N04.md). Veinte repeticiones: 20/20, variación posición/tamaño0 px, diez mouse y diez touch a 320/390. Validación final aprobada (307 unitarias, 145 E2E y 5 históricas); local sin commit/push/publicación.

Validación final P3-B.4: 307/307 unitarias, 145/145 E2E y 5/5 históricas, 0 omitidas; 20/20 repeticiones controladas (10 mouse/10 touch a 320/390), desplazamiento y variación de tamaño máximos 0 px. Build secuencial b8b2e8c8e2f0d40e, sintaxis/diff correctos. N04 corregido en Chromium probado; Android físico pendiente. B.3 y B.4 conservadas sin commit ni publicación.


## P3-B.5 — prototipo de vegetación (28-10-2026)

B.3 guardada en `5567fa7` (N04 histórico) y B.4 en `761b430` (corrección validada). Rama `codex/p3-b5-vegetacion`. Muestra local comparativa de árboles, arbusto derivado, planta e hierba/piedra y composición del mundo real. Producción, flores integradas, persistencia y referencias históricas intactas. [Informe, capturas y métricas](P3-B5_VEGETACION.md). Skill jardin-arte-svg consultada; sin nuevas dependencias. Escena 4738→4993 nodos, mismos 255 árboles/78 flores: coste adicional, no optimización de FPS. Integración futura pendiente de aprobación y piloto Android.

Validación: 307/307 unitarias dos veces, 145/145 E2E incluidos N04, build `b8b2e8c8e2f0d40e`, sintaxis y diff correctos; evidencia en tres tamaños. Android físico pendiente. B.5 sin commit, push ni publicación.

Siguiente propuesta: revisión artística y piloto limitado de copas en Android real; mantener hierba agrupada y evitar filtros por instancia. Arbusto solo experimental, sin posiciones ni colisiones nuevas. No autorizado aún para producción.


## P3-B.6 — piloto local de vegetación (28-10-2026)

B.5 guardada en `0c749c0`; rama `codex/p3-b6-vegetacion-piloto`. Una sola variante de copa refinada en doce árboles existentes, original predeterminado, activación QA explícita desde Ajustes y reversión exacta. Arbustos, macetas, hierba y piedras no se integran. Piloto por inyección Playwright/servidor ficticio aislado, sin archivos de producción, preferencias guardadas ni precaché. [Informe, evidencia y reproducción](P3-B6_VEGETACION_PILOTO.md).

Validación B.6: 307/307 unitarias dos veces; 160/160 E2E (145 anteriores +15 del piloto), sin omitidas/fallidas/inestables; N04 vigente aprobado. Medición aislada con un worker: 3/3. Build final b8b2e8c8e2f0d40e, sintaxis JS/Python y diff correctos. Doce capturas en 320/390/768; 4714→4726 nodos (+12), sin nuevos filtros/gradientes. Sin evidencia de mejora de FPS o memoria. Producción y referencias históricas intactas. Revisión ficticia local en 127.0.0.1:4226/qa/world; activar en Mochila → Ajustes. Android físico pendiente. Sin commit de B.6, push ni publicación.


## P3-B.7 — doce copas integradas (29-10-2026)

B.6 guardada exclusivamente en `bda75b7`; rama `codex/p3-b7-integracion-copas`. `game.js` conserva `tree` original y añade un adaptador visual con lista fija de las mismas doce coordenadas aprobadas. Copas refinadas predeterminadas, 243 árboles restantes exactos, sin preferencias QA ni cambios de mecánicas/guardado. Revisión local sin selector; módulo B.6 conservado como referencia usada por pruebas. [Informe, capturas y límites](P3-B7_INTEGRACION_COPAS.md).

Validación B.7: 310/310 unitarias dos veces (307 anteriores +3 nuevas); 160/160 E2E completas, cero omitidas/fallidas/inestables; 3/3 medidas aisladas, N04 aprobado. Build final 9e147d633208087e, sintaxis JS/Python y diff correctos. Doce capturas antes/después en 320/390/768. Escena 4714→4726 nodos, 255 árboles/78 flores, sin nuevos filtros/gradientes. Medición de recreación completa separada del toggle B.6; no equivale a FPS ni rendimiento Android. Resto de producción y referencias históricas intactos. Android físico pendiente. B.7 sin commit, push ni publicación.


## P3-B.8 — revisión de exploración (29-10-2026)

B.7 guardada en `4050f89`; rama `codex/p3-b8-revision-exploracion`. Diagnóstico sin cambios de producción/arte/persistencia. Día/noche, tres zonas, reposo/marcha y movimiento reducido: 144 ventanas, tres repeticiones por condición; 245/245 checks y cero errores JS. 67 capturas finales nuevas. [Método, datos, hallazgos y guía Android](P3-B8_REVISION_EXPLORACION.md).

Observaciones: cadencia rAF irregular en Chromium Windows headless (P95 de marcha cerca de 100 ms a 768), sin atribución a las copas; etiquetas SVG de ~4.9/7.7/11.3 CSS px en 320/390/768; mutaciones de atributos en reposo con coste no atribuido. Controles visibles medidos ≥44 px y alcanzables. En horizontal ≤500 px de alto se oculta el acceso al mapa gráfico (CSS existente), limitación confirmada. Son hallazgos/hipótesis para perfilar, no correcciones ni FPS Android. Priorizar perfil físico y legibilidad antes de ampliar ambientación. Android físico: cero escenarios ejecutados; P2-D permanece pendiente.

Validación: 310/310 unitarias dos veces, 160/160 E2E sin fallidas/omitidas/inestables, N04 aprobado; build final 9e147d633208087e, sintaxis y diff correctos. Código, pruebas y catálogo histórico intactos. B.8 sin commit, push ni publicación.


## P3-B.9 — usabilidad móvil (29-10-2026)

B.8 guardada en `9710904`; rama `codex/p3-b9-usabilidad-movil`. Acceso compacto «Mapa» a baja altura, sin retirar protecciones de bienvenida; foco restaurado al cerrar. Nombres de estaciones SVG con mínimo de 12 CSS px, elipsis y prioridad de foco/colisión; destinos, cámara y guardado intactos. [Causas, evidencia y límites](P3-B9_USABILIDAD_MOVIL.md).

Validación final: 310/310 unitarias dos veces, 170/170 E2E (160 anteriores intactas +10 nuevas), cero omitidas/fallidas/inestables; N04 aprobado. Ensayo reforzado 10/10; 37 capturas finales y medidas de ocho tamaños. Mapa compacto 64×44 px, nombres visibles ≥12 CSS px con exclusión de HUD y recolocación de foco. ViewBox idéntico antes/después. Build final 7832dc94403a62e4, sintaxis y diff correctos; catálogo histórico conservado. Android físico pendiente. Rendimiento B8-01 reservado a otra fase. B.9 sin commit, push ni publicación.


## P4-B.7 — Catarina y caminos · 01-11-2026

Piloto QA local evoluciona a El caminito de la catarina:9 posiciones,4 tipos reutilizados, edición por botones,4 patrones y recorrido finito; salida textual Volver a Ajustes. Sin persistencia/recompensas ni promoción. [Informe](P4-B7_CATARINA_CAMINOS.md).344/344 unitarias,270/270 E2E Shell,5/5 conocidas y24/24 Edge focalizadas. Se conservan fallos iniciales y diagnóstico del instrumento. Android físico y aceptación humana del nuevo diseño pendientes; C2/V01/renderer no declarados resueltos. Sin commit B.7, push o publicación.

## P4-B.9 — siguiente revisión humana del piloto

B.8 solicitó más plantas/patrones y naturalidad. B.9 implementa la expansión únicamente en QA; revisión humana nueva y Android físico siguen pendientes. Evaluar reconocimiento de siete plantas, claridad de seis patrones, giro/ritmo y Deshacer/Reiniciar antes de ampliar o promover. No añadir persistencia, recompensas o más lugares por inercia. [Estado técnico](P4-B9_EXPANSION_CATARINA.md).

Validación de cierre B.9 (02-11-2026):351/351 unitarias,280/280 Shell,5/5 conocidas,12/12 Edge focalizadas; build8cd933069235864c. Históricos de inestabilidad y Android físico pendientes; conservar QA sin publicar.

## P4-B.11 — paso previo a integración normal

B.10 aporta aprobación artística (7sí/1parcial en comodidad). B.11 acerca herramientas/contexto y conserva reglas/movimiento; técnica aprobada351/290/5/16, revisión humana de comodidad pendiente. [Plan propuesto](P4-B11_PULIDO_CONTROLES_CATARINA.md): entrada por Mis cosas→Minijuegos, callback coordinado por phase-two, retorno a estantería con foco; QA sigue volviendo a Ajustes. Sin persistencia necesaria o migración. No implementado ni autorizado aún: mantener gate QA hasta instrucción explícita, Android físico pendiente, integración local y publicación separadas.

## P4-B.12 — integración local autorizada

Aprobación artística B.10 y usabilidad final B.11 recibidas. La tarjeta normal en Mis cosas→Minijuegos y retorno a su estantería están implementados localmente; no requieren QA ni persistencia. Conservar temporalmente acceso QA para diagnóstico. [Resultados y límites](P4-B12_INTEGRACION_CATARINA.md). Próximo paso: revisión humana de navegación normal y Android real cuando esté disponible; publicación separada y aún no autorizada.

Cierre B.12:351/351 unitarias,305/305 Shell,5/5 conocidas,22/22 Edge focalizadas; revisión6tamaños/8ciclos, buildd25345c54fb3f994. Conservar integración local; Android físico y revisión del recorrido normal pendientes. Sin commit B.12 ni publicación.

## P4-C.1 — Miradas de cerca, sin integrar

Construido prototipo estático de4 miradas/3 assets existentes, comparación general/cerca y retorno/reinicio/salida. Decidir interés humano a escala móvil antes de ampliar detalles o conectar a Minijuegos. No normalizarlo como actividad productiva por el hecho de pasar pruebas; catarina B.12 intacta. Android físico/TalkBack pendientes. [Estado y límites](P4-C1_PROTOTIPO_MIRADAS.md).

Cierre C.1:361/361 unitarias,18/18 muestra Shell,6/6 Edge focalizadas,305/305 juego Shell,5/5 conocidas; buildd25345c54fb3f994 sin cambios públicos. Conservar aislamiento para revisión humana; sin commit C.1/publicación, Android físico pendiente.

## P4-C.2 — piloto local de Miradas

Implementado el montaje compartido y acceso QA explícito; aprobación humana de C.1 recibida (7sí). No hay entrada normal ni nuevos datos persistentes. Antes de C.3: revisar el montaje integrado con el usuario y completar Android/TalkBack cuando exista dispositivo autorizado. Conservar catarina aprobada y río original predeterminado; no ampliar contenido en esta aceptación. [Estado técnico y riesgos](P4-C2_PILOTO_MIRADAS.md). Sin publicación.

## P4-C.4 — corrección e integración normal local de Miradas

C.3 comunica aceptación del arte/observación y deseo de acceso normal, con incidencia prioritaria «Elegir detalle no hace nada». Reproducido: solo foco/scroll, sin efecto visible con opciones ya a la vista. Corregido como modo explícito; punto QA superado antes de habilitar tarjeta normal local. Sin publicación, nuevos detalles, persistencia o recompensas. Próxima revisión: claridad del selector corregido y ambos retornos, Android/TalkBack cuando exista dispositivo autorizado. [Estado comprobado](P4-C4_CORRECCION_INTEGRACION_MIRADAS.md).

Cierre C.4:362 unitarias,312/335 primera completa (30/30 Miradas),17/23 repetición y6 timeouts persistentes de catarina;12/12 focal Shell,12/12 Edge,5/5 conocidas y7/7 lifecycle. La suite global no está aceptada como estable. Diagnóstico controlado de los seis casos pendiente antes de publicación o actividades nuevas; revisión humana del selector corregido y Android/TalkBack pendientes. [Resultados separados](P4-C4_CORRECCION_INTEGRACION_MIRADAS.md).

## P4-C.5 — diagnóstico acotado y validación actual

[Informe y tabla de seis casos](P4-C5_ESTABILIZACION_MIRADAS_CATARINA.md):6/6 individuales y grupo, comparación base/tras Miradas6/6 cada una, primera completa335/335, repetición final6/6, Edge18/18, conocidas5/5 y362 unitarias. Sin parche de producción, aumento de timeout o relajación de aserciones. Instrumento opt-in JARDIN_C5_PREP solo para comparación; desactivado en suite global, que conserva montaje ordinario.50 fuentes públicas de C.4 idénticas, buildbffab96fb44b5ad6. La evidencia de C.4 es agotamiento del presupuesto bajo llamadas automatizadas más lentas, con causa del enlentecimiento pendiente; no se declara eliminado el historial C2/V01/renderer. Revisión humana breve Miradas→catarina preparada, Android/TalkBack pendientes. Sin commits ni publicación; observar latencia si reaparece antes de modificar mecánicas o ampliar actividades.

## P4-D.1 — taller botánico fuera de producción

Cierre humano C.4/C.5 recibido: seis aspectos aprobados y ninguna observación. Ambas actividades normales se conservan localmente; no se afirma eliminada la latencia histórica ni se publica. C.4 guardada en1f80409 y C.5 en5831d11 mediante commits separados. Impresiones de hojas: tres recursos derivados reales/cinco lugares, impresión estática reversible a edición, sin guardado, exportación o recompensas. D.1 solo muestra aislada. [Estado y evidencia](P4-D1_PROTOTIPO_IMPRESIONES.md). D.2 debe partir de revisión humana de identidad/legibilidad/controles, sin activar una tarjeta normal automáticamente.

Cierre técnico D.1:373 unitarias (362+11),335 E2E juego iniciales,5 conocidas,24 prototipo Shell y24 Edge finales; sin fallos finales/retries y con las iteraciones iniciales conservadas en el informe. Papel320/foco y correspondencia de lugares SVG/HTML hasta600px verificados.50 fuentes públicas intactas, buildbffab96fb44b5ad6 sin muestra. Aceptación de D.1/Android/TalkBack pendientes; no integración ni publicación.

## P4-D.3 — libertad con controles móviles

D2 aprobó identidad de hojas/tinta/volver/reset e intención de futura integración, pero informó interacción y creatividad parciales y cinco lugares insuficientes. Prototipo aislado D3: nueve lugares, tocar vacío coloca, tocar hoja selecciona, destino mueve/intercambia, paleta contextual cambia y Quitar/Cancelar al alcance. Doce queda solo para comparar holgura; no preferencia persistente. D1 guardada en317e8f0, rama codex/p4-d3-composicion-movil. [Informe y revisión](P4-D3_COMPOSICION_MOVIL.md). Próxima aceptación humana debe valorar colocación en serie/edición/ergonomía y nueve lugares; no autoriza entrada en Minijuegos ni publicación. Android/TalkBack y causa de latencia histórica siguen pendientes.

Cierre técnico D.3:379/379 unitarias,335/335 E2E del juego iniciales,5/5 conocidas,36/36 prototipo Shell y36/36 Edge. Primer parcial10/12 por query perdida, segunda12/12 tras corregir servidor; no retries/esperas ampliadas ni aserciones relajadas. Buildbffab96fb44b5ad6 excluye muestra, sintaxis y diff-check correctos,50 fuentes públicas/arte aprobado/historial visual intactos. Revisión4472/revision disponible; nueve principal, doce comparativa. Android físico/TalkBack/aceptación D3 pendientes; latencia histórica no declarada resuelta. D.1 en317e8f0, D.3 local sin commit ni publicación.


## P4-D.5 — piloto QA de impresiones

D.4 aceptó ocho criterios, sin observaciones. D.5 reutiliza D.3 exclusivamente como piloto QA local desde Ajustes; no actividad normal ni publicación. Próxima revisión debe aceptar la integración en host, retorno/foco/scroll y uso real Android antes de proponer promoción. [Alcance y evidencia](P4-D5_PILOTO_IMPRESIONES.md).

Primer cierre D.5, anterior al ajuste de orientación:381/381 unitarias;353/360 juego Shell inicial, con25/25 nuevos y siete timeouts de catarina que aprueban7/7 al repetir exactamente;5/5 conocidas; piloto Edge25/25 final (15/20 inicial); prototipo36/36 por navegador. Build82eba22ffee44aac local, sintaxis15 módulos/Python y diff-check correctos. Intermitencia histórica pendiente, no una suite inicial totalmente verde. QA local sin tarjeta normal, persistencia nueva o publicación; Android/TalkBack y aceptación de la integración pendientes. [Detalles y registro adverso](P4-D5_PILOTO_IMPRESIONES.md).


Cierre actual D.5 tras corregir foco fuera de viewport al rotar:381/381 unitarias,360/360 E2E Shell (incluye25 del piloto),25/25 focales Edge y5/5 conocidas, build local4d1189f500bbcc92. Prototipo36/36 por navegador sobre los mismos módulos. Scroll exacto si es viable, ajuste mínimo y acceso completamente visible si cambia el layout; aserción universal reforzada. Se conservan los fallos/repeticiones previos sin declarar resuelta la intermitencia histórica. D.5 solo QA, sin commit/publicación; revisión humana de integración y Android/TalkBack pendientes. [Cierre y evidencia](P4-D5_PILOTO_IMPRESIONES.md).


## P4-D.7 — navegación normal de Impresiones

D.6 recibió ocho sí, ninguna observación, y autoriza navegación normal local. D.7 añade la tarjeta y conserva QA, sin nuevas mecánicas, posiciones o arte. Próxima aceptación debe revisar acceso normal, ambos destinos de cierre y orientación; Android/TalkBack físicos siguen pendientes. No autorización de publicar. [Informe](P4-D7_INTEGRACION_IMPRESIONES.md).


Cierre D.7 (3 de noviembre):381/381 unitarias,55/55 focales Shell y55/55 Edge; completa366/390 inicial,24 timeouts (23 tests anteriores y un nuevo caso de impresión768). Repetición13/24, con11 timeouts anteriores persistentes en768; caso nuevo aprobó27.6s pero mantiene su fallo inicial.5/5 conocidas y build33081c26483f9b1f correctos. **Estabilidad global no aprobada**; siguiente prioridad comparar baseline b9dada7/current en condiciones equivalentes antes de correcciones. No se modifican actividades/tiempos para obtener verde. Acceso normal local y QA independiente implementados; Android/TalkBack y aceptación humana de navegación normal pendientes. Sin commit D.7 ni publicación. [Registro y evidencia](P4-D7_INTEGRACION_IMPRESIONES.md).


## P4-D.8 — recuperación y diagnóstico en curso (3-11-2026)

Once reproducciones individuales verificadas:11/11, sin cambios de producción ni repetición de evidencias recuperadas. Baterías de grupo/conjunta y validaciones en curso; no cierre técnico ni aprobación global. [Informe]( P4-D8_ESTABILIZACION_IMPRESIONES.md). D.7/D.8 preservadas sin commit, push o publicación; Android físico pendiente.


P4-D.8: completa390/390, unitarias381/381, focales55/55 por navegador, conocidas5/5 y once independientes11/11; recorridos cruzados2/2 por navegador con límites documentados. Build33081c26483f9b1f. Causa histórica pendiente; Android/TalkBack pendientes. Propuesta: aceptación humana D.9, sin publicación. Véase P4-D8_ESTABILIZACION_IMPRESIONES.md.


P4-D.9: el usuario aprobó ocho criterios sin observaciones y cerró D.7/D.8 localmente. Resultados automatizados y límites en [D.8](P4-D8_ESTABILIZACION_IMPRESIONES.md). Intermitencia histórica sin causa confirmada y Android/TalkBack físico pendientes. Sin publicación.


## P5-A — preparación de QA físico

[Plan Android y TalkBack](P5-A_PLAN_QA_ANDROID.md): matriz pendiente, protocolo LAN y origen seguro, antecedentes automatizados y riesgos R21/C2/V01/renderer. P4 cerrado localmente tras ocho criterios humanos; ninguna validación física ni publicación atribuida a esta fase. P5-B requiere hallazgos reproducibles o una propuesta específica para R21.


## P5-B — ejecución física preparada

[Registro Android](P5-B_QA_ANDROID_FISICO.md): servidor privado autorizado, HTTP200 desde ordenador y apertura confirmada por usuario en Infinix GT 20 Pro, Android 15; matriz y TalkBack pendientes. R21 e intermitencia histórica permanecen abiertos. Sin publicación.


P5-B: reporte físico de notas sin guardar y problemas de uso horizontal/móvil; reproducción ficticia identifica randomUUID ausente en HTTP LAN inseguro, no validación HTTPS Android. TalkBack pendiente; sin corrección de producción. [Incidencias](P5-B_QA_ANDROID_FISICO.md).


P5-C.2: ajustes horizontales locales en mochila y tres actividades, mediciones y estado de pruebas en [informe](P5-C2_HORIZONTAL_ANDROID.md). Revisión física pendiente; P5-C.1 permanece en otro worktree sin mezclar ni publicar.

P5-C.2: primera revisión física adversa en Chrome/Opera; acceso directo no validó PWA. Ajuste posterior del río requiere nueva revisión; no se considera aprobado P5B-02. [Informe](P5-C2_HORIZONTAL_ANDROID.md).

P5-C.2:381/381 unitarias finales (380/381 inicial por checkout CRLF),405/405 E2E,5/5 conocidas y15/15 Edge. El usuario sigue viendo recortes en horizontal: no aprobado físicamente, P5B-02 abierto. PWA instalada no validada. [Informe](P5-C2_HORIZONTAL_ANDROID.md).

P5-C.2 build servido c39c27cb1b618b9c tras finales de línea, focal posterior3/3; suite405/405 fue del build inmediatamente anterior con mismas reglas. Revisión física desfavorable registrada.


P5-C.2b: herramienta de medición de viewport optativa y local; validación física y causa pendientes. Sin cambios de producción ni publicación en esta fase. [Informe](P5-C2B_DIAGNOSTICO_VIEWPORT_ANDROID.md).

P5-C.2b: medición real736×280 identificó breakpoint300 como causa del mapa de74px; ajuste local y focal1/1, validación completa y revisión física pendientes. [Informe](P5-C2B_DIAGNOSTICO_VIEWPORT_ANDROID.md).

P5-C.2b final:381/381 unitarias,410/410 E2E,5/5 conocidas y20/20 Edge tras corregir invocación inicial sin selección. Usuario midió 736×280 y confirmó mayor mapa/flechas laterales; revisión integral y PWA física pendientes. [Informe](P5-C2B_DIAGNOSTICO_VIEWPORT_ANDROID.md).


Cierre P5-C.2/C.2b: usuario aprobó5/5 escenarios en Infinix GT 20 Pro Android15 (viewport736×280, mapa74→178); P5B-02 cerrada para lo probado. Otros dispositivos, TalkBack y PWA instalada pendientes. P5B-03 abierta, diario pausado; R21 e intermitencia no resueltos. [Informe](P5-C2B_DIAGNOSTICO_VIEWPORT_ANDROID.md).

P5-C.3: comparar en dispositivo las propuestas aisladas de controles antes de decidir una integración; scroll horizontal, TalkBack y PWA instalada pendientes. P5B-03 sigue abierto y el diario P5-C.1 permanece en pausa.

P5-C.4: el usuario comunica aceptación física de las tres propuestas del estudio en Infinix GT 20 Pro Android 15. La revisión física de la integración y el cierre de P5B-03 quedan pendientes.

P5-C.5: revisar físicamente la integración antes de cerrar P5B-03; suite completa 425/425. Diario P5-C.1, P5B-01, R21, TalkBack y PWA instalada permanecen pendientes.

P5-C.5: el usuario reportó «FUNCIONAN BIEN» al solicitar revisar las tres actividades en ambas orientaciones; P5B-03 se cierra para el alcance informado, sin desglose por acción. Validación completa Shell 425/425; TalkBack, PWA instalada, P5B-01, diario P5-C.1 y R21 pendientes.

P5-D: ejecutar guía física TalkBack y, tras autorización específica de USB o HTTPS privado, preparar prueba aislada de instalación, offline y actualización. P5B-03 cerrado en el alcance funcional comunicado; P5B-01, diario P5-C.1, R21 e intermitencia permanecen abiertos.

P5-D.1: servidor solo localhost preparado; resolver disponibilidad de Chrome de escritorio/ADB o comprobar alternativa existente antes de validar USB. Sin instalar PWA ni probar offline hasta autorización adicional.

P5-D: usuario decidió omitir USB/DevTools y TalkBack; instalación PWA y offline siguen sin validación. No reintentar en esta fase. P5B-01, P5-C.1, R21 y antecedentes de intermitencia siguen abiertos.

P6-A: priorizar P5B-01 en espera de autorización específica; proponer observación de descubribilidad sin modificar el diario ni actividades aprobadas. R21 e intermitencia siguen abiertos; USB/DevTools y TalkBack omitidos por decisión del usuario; PWA instalada/offline no validados. [Informe](P6-A_REVISION_GENERAL.md).

P6-B: revisar con persona si el scroll inicial de estantería afecta descubrimiento; no se confirmó fallo ni se creó prototipo. P6-C depende del resultado humano; diario P5-C.1, P5B-01 y R21 continúan en pausa/abiertos. [Informe](P6-B_DESCUBRIMIENTO_JARDIN.md).

P6-B: valoración humana general «de momento todo bien», sin dificultad concreta ni desglose; conservar la navegación actual, sin prototipo o rediseño por ahora.

P6-C: evaluar con una persona visibilidad de mensajes y legibilidad de jardinería antes de autorizar cambios; error textual singular de Catarina documentado sin modificar actividad. Diario/P5B-01, R21 e intermitencia siguen pendientes. [Informe](P6-C_MENSAJES_ESTADOS.md).
