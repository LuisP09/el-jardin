# P5-C.5 — Integración local de controles móviles

Rama `codex/p5-c5-integracion-controles`, posterior al commit local C.3 `fd840c4`. P5-C.4 registra la aceptación humana comunicada para el prototipo; la integración precisa una nueva evaluación física. P5B-03 continúa abierta.

## Alcance

- Impresiones: se ocultan las acciones de selección cuando la hoja no está seleccionada; modelo y operaciones intactos. Al quitar o cancelar el controlador devuelve foco al lugar.
- Catarina: el grupo nativo `details` «Editar plantas» contiene los mismos controles, sin duplicar controlador; su estado abierto es efímero. La selección de plantas, patrones, recorrido y pausa quedan fuera y disponibles.
- Miradas: la barra existente se mantiene en su propia fila y se ajusta para permanecer accesible con `sticky` y safe area. La propuesta del prototipo se adaptó a la disposición de diálogo real, que ya reservaba una fila para la barra.

No se cambian diario, persistencia, río, modelos, arte ni mecánicas. El worktree del diario sigue separado. Se adaptaron pruebas de Catarina para abrir el grupo antes de interactuar, conservando sus aserciones; se añadió prueba focal para las tres actividades. Las verificaciones de TalkBack, PWA instalada y aceptación del build integrado en Android están pendientes. P5B-01, P5-C.1, R21 e intermitencia histórica siguen abiertos.

## Ejecuciones

- Unitarias: `npm test` 381/381.
- Focal inicial Shell 390×844: 3/3.
- Suite completa Shell: 425/425 en la primera ejecución (29,7 min), sin repeticiones. Incluye 15 ejecuciones nuevas de C.5 en cinco proyectos.
- Build local: `36584f015fbe4758`. Servidor de solo lectura en interfaz privada previamente autorizada, origen aislado `http://192.168.1.74:4564/?preview=1`; `/diagnostico-meta` informa versión. Navegador HTTP no equivale a PWA instalada.

## Protocolo solicitado de validación humana

En vertical y horizontal, entrar por Mochila → Mis cosas → Minijuegos. En hojas colocar/cambiar/mover/quitar/imprimir; en Catarina abrir edición/mover/intercambiar/invitar/pausar; en Miradas seleccionar/ampliar/regresar/cerrar. La respuesta recibida se registra en la sección de revisión física, sin inventar resultados por acción.

Medición responsive con Chromium y datos ficticios: 21 estados (tres actividades en 320×640, 390×844, 412×915, 736×280, 640×320, 844×390 y 915×412), touch y movimiento reducido. El ancho del documento coincidió con el viewport y los rectángulos de la barra Miradas quedaron dentro del diálogo. La medición no demuestra ausencia de todas las superposiciones ni comodidad física. Capturas de 390 y 736 y datos en `docs/qa/p5c5/evidence/`; script `docs/qa/p5c5/responsive.mjs` usa el servidor local de pruebas.

Ejecuciones adicionales: regresiones conocidas 5/5 usando el CLI existente de la raíz y configuración de un worker con servidor compartido. El comando literal `npm run test:e2e:known` falló antes de ejecutar pruebas porque el helper busca `node_modules` dentro del worktree; no se instalaron dependencias. Focal Edge 390×844: 3/3. La medición responsive y estas focales se ejecutaron mientras la suite completa utilizaba el servidor, y se repitió el build de idéntica versión durante ella: son condiciones de carga/concurrencia que deben considerarse al interpretar posibles fallos. No se atribuyen diferencias a una causa sin evidencia.

La página comparativa histórica C.3 importa módulos vigentes: tras C.5 ya no reproduce fielmente el original anterior y puede anidar el grupo de edición. Sus capturas y mediciones C.3 son la referencia histórica; no debe usarse como comparación actual hasta adaptarla. No se alteró para esta integración.

## Revisión física del build integrado

Para `36584f015fbe4758` se pidió al usuario revisar las tres actividades y sus operaciones en vertical y horizontal en el Infinix GT 20 Pro Android 15. El usuario respondió «FUNCIONAN BIEN»; es una valoración general, sin desglose por cada acción u orientación. Se cierra P5B-03 para el alcance informado por el usuario; quedan sin comprobar TalkBack, PWA instalada y otros dispositivos. No se atribuyen resultados específicos más allá de su respuesta.

Compatibilidad: la ocultación contextual emplea `:has()`. En navegadores sin soporte se conservan las acciones deshabilitadas visibles; no se ha comprobado en versiones antiguas. La respuesta física del usuario es general y no valida lectores de pantalla.

Las pruebas regeneraron 41 referencias históricas: los resultados regenerados se archivaron en `test-results/p5c5-generated-historical` y se restituyeron los bytes originales de la rama. `git diff --check` y comprobación de sintaxis JavaScript correctos. El build final es `36584f015fbe4758`. No se realizó commit de C.5, push, merge ni publicación.
