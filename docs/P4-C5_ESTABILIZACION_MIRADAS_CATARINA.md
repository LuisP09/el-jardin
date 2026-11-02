# P4-C.5 — Diagnóstico de seis timeouts y validación de Miradas/catarina

02-11-2026, America/Mexico_City. Se continúa en `codex/p4-c4-integracion-miradas`, HEAD9855a13. C.4 pendiente preservada sin commit; no nueva rama, reset, push, merge ni publicación. Leídos AGENTS/MEMORIA, C.4, B.12, PRUEBAS y skill jardin-qa-android (aplicada manualmente). Revisión de componentes/estilos acotada a ciclo de vida e interacción, sin auditoría artística general.

## Alcance y método

Los seis son casos de Shell, no seis nombres distintos: B9 composición/reinicio en390/412/768 y B7 responsive640 en390/412,844 en412. Timeout original30,000ms y expect5,000ms, dos workers de configuración; mismas aserciones funcionales. Listas exactas `case-1.txt`…`case-6.txt` y `six.txt`, verificadas con --list. Cada reproducción se ejecuta una vez: seis individuales; grupo; preparación emparejada base; después de Miradas; suite completa; repetición final de seis y Edge según tabla final. No reintentos ilimitados ni aumento de timeout para conseguir verde.

Fuentes públicas C.4 protegidas por [50 hashes](qa/p4c5/source-baseline.json). No se ha identificado un defecto reproducible que justifique modificar producción. Los seis originales no se reescriben ni relajan. Instrumentos y fixtures son solo de desarrollo, excluidos de build/precaché.

## Casos y evidencia histórica

Nombres completos y resultados en [reproductions.json](qa/p4c5/reproductions.json); [comparación de trazas](qa/p4c5/trace-comparison.json). Traces/capturas originales C.4 en `test-results/p4c4-shell-repeat-evidence/`; datos de consola de C.5 sin errores inesperados en las reproducciones cerradas. Todos se ejecutan con Chromium Headless Shell156.0.8078.4 sobre Windows, escala1, fuentes fallback, service worker bloqueado y datos ficticios. No es Android físico.

|Caso|Archivo|Última evidencia C.4, no instantánea exacta al vencer|Individual C.5|Grupo C.5|Después de Miradas|
|---|---|---|---|---|---|
|1: B9, 390px|`catarina-expansion.spec.mjs`|Reapertura idle confirmada; presupuesto agotado al esperar 0 plantas.|8.65s, pasa|14.09s, pasa|14.27s, pasa|
|2: B9, 412px|`catarina-expansion.spec.mjs`|Paseo reducido y cierre completados; agotado antes de acabar comprobación de almacenamiento/reapertura.|8.48s, pasa|14.55s, pasa|13.00s, pasa|
|3: B9, 768px|`catarina-expansion.spec.mjs`|Cierre/foco Ajustes confirmados; agotado durante comprobación de almacenamiento.|8.34s, pasa|14.73s, pasa|9.55s, pasa|
|4: B7 640, 390px|`clear-wings-pilot.spec.mjs`|Fin de paseo normal y nueva invitación reducida; perched confirmado; presupuesto agotado después.|9.12s, pasa|14.87s, pasa|15.49s, pasa|
|5: B7 640, 412px|`clear-wings-pilot.spec.mjs`|Cambio a reducido e invitación entregados; presupuesto agotado antes de continuar los estados.|8.58s, pasa|15.61s, pasa|13.32s, pasa|
|6: B7 844, 412px|`clear-wings-pilot.spec.mjs`|Pasos reducidos progresando; última comprobación perched satisfecha; presupuesto agotado después.|9.15s, pasa|15.82s, pasa|12.35s, pasa|

**Causa demostrada en cada caso:** agotamiento del presupuesto global30s, no fallo de una aserción funcional específica. **No demostrada:** causa del enlentecimiento del host/navegador, una carrera de producción o relación causal con Miradas. Los puntos finales difieren; no se agrupan como una misma espera bloqueada. Las capturas error-context se toman después del desmontaje y muestran Ajustes: no son una instantánea fiable de la actividad al instante del timeout. Se conserva esa limitación en vez de inventar estado.

No se registró cierre de renderer como causa de estos seis. Los antecedentes C2/V01 y renderer se mantienen separados: no son automáticamente la misma incidencia. B9/B7 son una agrupación nueva de timeouts de C.4, con síntomas de presupuesto/latencia similares, sin causa histórica compartida demostrada.

## Temporización e hipótesis

En C.4, los seis terminaron32.6–35.3s incluyendo salida después de vencer30s; en grupo C.5,14.1–15.8s. Mediana de llamadas automatizadas completadas Frame/Page: B9 pasa de77.4–93.7ms a43.2–47.4ms; responsive de109.4–226.5ms a54.7–60.7ms. Son intervalos de API con trabajo, esperas y protocolo, **no CPU JavaScript, FPS ni frame time**. Las llamadas truncadas no se incluyen en la mediana; no se comparan como muestras idénticas de rendimiento.

Individual8.3–9.2s frente a grupo14.1–15.8s muestra sensibilidad a ejecución concurrente en estas condiciones, sin demostrar agotamiento de recursos ni localizar su causa. Evidencia compatible con variación del entorno automatizado; no prueba que toda intermitencia sea ambiental. No se alteran workers globales, timeouts o mecánicas como corrección especulativa.

## Comparación después de Miradas, misma página

Fixture opt-in `JARDIN_C5_PREP`, desactivada en la suite normal. Base preparada y variante posterior a Miradas comparten preparación separada30s y target original30s; son dos brazos diagnósticos, no la validación global. La preparación llama a enter/open originales, verifica idle y foco, y el helper evita repetir ese montaje únicamente cuando el marcador diagnóstico de la página está presente.

Variante: cierra catarina QA, abre Minijuegos → Miradas, usa selector/hoja/ampliación, vuelve a estantería, sale y vuelve a catarina QA **sin navegar a una nueva página**. Se restablece solo el checkpoint del spy ficticio, nunca el guardado. En ambos brazos se ejecuta después el cuerpo original completo del test y todas sus aserciones. Se conserva el spy y no se omiten interacciones del cuerpo objetivo. [Estados antes/después](qa/p4c5/reproductions.json), anexos C5-paired-state en resultados raw.

Ambos brazos6/6, sin errores de consola; no se reproduce interferencia de montaje/desmontaje o pausa. No se usa este setup separado para hacer pasar la suite completa ni se interpreta que mejore el rendimiento. Default/full utiliza el montaje ordinario, flags diagnósticos desactivados.

## Cambios

- `tests/e2e/fixtures.mjs`: preparación diagnóstica opt-in, con estado acotado antes/después.
- `tests/e2e/catarina-helpers.mjs`: reconoce únicamente la página ya preparada por ese diagnóstico; sigue verificando idle/foco. Sin flag conserva enter completo.
- `docs/qa/p4c5/`: listas, runner, preparación y evidencia compacta; trazas completas solo en test-results ignorado.
- Sin correcciones de producción: no hay causa funcional/sincronización demostrada en C.5. No se incrementan límites ni se modifican aserciones para ocultar fallos.

## Primera validación completa

362/362 unitarias iniciales de C.5. **Primera suite completa335/335,18.1min,0 fallos/omitidas/retries.** Las30 pruebas de Miradas aprobaron. Los seis originales aprobaron dentro de esa ejecución y hay0 anexos C5-paired-state: la preparación especial estuvo desactivada. [Resultado](qa/p4c5/full-initial.json). La repetición final de seis y Edge se registra aparte; esto no reescribe el312/335 histórico de C.4.

## Revisión humana local breve

[Revisión normal](http://127.0.0.1:4452/revision/iniciar): Mochila → Mis cosas → Minijuegos → Miradas → Elegir detalle → otra opción → Acercar → volver a Minijuegos → catarina → colocar plantas/invitar → volver. [QA](http://127.0.0.1:4452/revision/qa) conserva Ajustes. No se solicita otra evaluación artística completa; la aceptación humana de la corrección/navegación corresponde al usuario y está pendiente.

Android físico/TalkBack no ejecutados. No instalar ADB ni exponer loopback; no afirmar FPS Android. Histórico, fuentes y memorias se preservan, sin commit C.4/C.5 ni publicación.

## Decisión por caso después de la completa

En todos: límite configurado30s; sin corrección de producción o relajación del test. Corrección aplicada: ninguna, porque no se demostró defecto funcional o carrera. La hipótesis de variación de rendimiento automatizado permanece abierta; no se identifica un responsable del host/GPU/navegador por intuición.

|Caso|Suite C.5|Evidencia y clasificación|Riesgo residual|
|---|---|---|---|
|1|Pasa,14.33s|Trace histórico + individual + grupo + comparación emparejada + completa; timeout acumulado confirmado, causa de enlentecimiento pendiente.|Presupuesto total bajo latencia elevada; cierre/reapertura progresaban en C.4.|
|2|Pasa,13.59s|Trace histórico + individual + grupo + comparación emparejada + completa; timeout acumulado confirmado, causa de enlentecimiento pendiente.|Presupuesto total bajo latencia elevada; cierre/reapertura progresaban en C.4.|
|3|Pasa,13.86s|Trace histórico + individual + grupo + comparación emparejada + completa; timeout acumulado confirmado, causa de enlentecimiento pendiente.|Presupuesto total bajo latencia elevada; cierre/reapertura progresaban en C.4.|
|4|Pasa,15.82s|Trace histórico + individual + grupo + comparación emparejada + completa; timeout acumulado confirmado, causa de enlentecimiento pendiente.|Secuencia responsive/WAAPI/reducido larga; punto final distinto, sin espera común demostrada.|
|5|Pasa,16.55s|Trace histórico + individual + grupo + comparación emparejada + completa; timeout acumulado confirmado, causa de enlentecimiento pendiente.|Secuencia responsive/WAAPI/reducido larga; punto final distinto, sin espera común demostrada.|
|6|Pasa,14.75s|Trace histórico + individual + grupo + comparación emparejada + completa; timeout acumulado confirmado, causa de enlentecimiento pendiente.|Secuencia responsive/WAAPI/reducido larga; punto final distinto, sin espera común demostrada.|

Esta es evidencia de validación actual, no una reparación demostrada del entorno ni garantía de ausencia de intermitencia futura.

## Validación final, ejecuciones separadas

|Ejecución|Resultado inicial de esa batería|
|---|---|
|npm test|362/362|
|Seis individuales|1/1 cada uno,6/6 total|
|Grupo original|6/6|
|Brazo preparado base|6/6|
|Brazo después de Miradas|6/6|
|npm run test:e2e, primera completa C.5|335/335,18.1min,0 fallos/omitidas/retries|
|Repetición adicional de los seis después de la completa|6/6,52.5s de runner|
|Edge focal: seis casos +12 Miradas|18/18,1.9min|
|npm run test:e2e:known|5/5,10.0s; N04 incluido|
|Revisión de recorrido y recursos,390/768|2/2|
|npm run build|bffab96fb44b5ad6, correcto|
|Sintaxis JS/Python y git diff --check|Correctos|

[Validación compacta](qa/p4c5/validation.json), [repetición y Edge por caso](qa/p4c5/final-focused.json). Se cumple el criterio automatizado solicitado: completa verde seguida de repetición de seis verde, sin obtenerla mediante reintentos de la completa. Las reproducciones individuales/grupo/pareadas son comparaciones acotadas, no intentos ocultos hasta pasar. C.4 conserva312/335 y17/23 con sus seis persistentes. No se cambió producción para cambiar esos resultados.

Los50 archivos públicos de C.4 verificados por hash siguen exactamente iguales. No nuevos recursos, formatos, claves o recompensas. C.4 y C.5 permanecen sin commit; HEAD9855a13 y rama original preservados. No push, merge ni despliegue.

## Recorrido visual y limpieza, sin auditoría general

[Estados y recursos](qa/p4c5/lifecycle.json), tres capturas nuevas: [selector390](qa/p4c5/evidence/390-selector.png), [catarina pausada768](qa/p4c5/evidence/768-catarina-paused.png), [regreso390](qa/p4c5/evidence/390-returned.png). Arte/encuadres de Miradas y catarina intactos. Se recorren las dos actividades en la misma página: selección/ampliación, retorno con foco, siete plantas/seis patrones disponibles, colocación de tres plantas, movimiento natural, pausa/reanudación hasta final de ruta y Escape a tarjeta.

Sin adelantar el tiempo ni terminar la animación desde el probe; espera acotada de estado observable. El límite15s de esa espera independiente es solo para el recorrido visual nuevo y no altera los tests originales30s. Tras cerrar:0 raíces,0 animaciones y0 listeners en las raíces y MediaQueryList capturados; listeners de aplicación constantes, sin escrituras y bytes de Storage iguales. La instrumentación conserva total bruto y excluye solo el script con __playwright_global_listeners_check__, como C.2. No se mide heap ni FPS ni se afirma Android físico.

## Recomendación de cierre

C.4 queda validada técnicamente en la ejecución actual para revisión humana local; C.5 cierra esta investigación acotada sin parche especulativo. No se declara reparada la causa del enlentecimiento del host ni eliminada toda intermitencia histórica. Si reaparece, comparar tiempos/condiciones/trazas contra estas muestras antes de cambiar mecánicas o límites. Aceptación humana final, Android físico y TalkBack pendientes. No es autorización de commit o publicación.

Se archivaron25 referencias PNG/JSON regeneradas en test-results/p4c5-regenerated-historical y se repusieron desde blobs9855a13. No se reemplazan catálogos históricos ni las nuevas evidencias pendientes de C.4.
