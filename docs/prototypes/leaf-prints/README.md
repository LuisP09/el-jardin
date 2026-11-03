# Impresiones de hojas · D3 móvil (aislado)

Desde raíz: `python -u -X utf8 docs/prototypes/leaf-prints/serve.py --port 4472`.

Revisión: http://127.0.0.1:4472/revision/ → D1/D3, instrucciones y candidatas. Taller principal: http://127.0.0.1:4472/docs/prototypes/leaf-prints/?layout=9. `?layout=12` es solo comparación temporal; no se guarda. Nueve es la propuesta principal por separación táctil a320 y en horizontal; ambas cumplen44px. No integración en juego, partidas, recompensas o exportación.

- Elige tipo y toca vacío para colocar. Puedes seguir tocando vacíos con el mismo tipo.
- Toca una hoja: ✓ y paleta Cambiar hoja N. Toca otro lugar para mover/intercambiar sin perder ninguna.
- Con hoja seleccionada, toca otro tipo para cambiarla. Quitar hoja libera su lugar. Cancelar o tocar origen conserva composición y vuelve a colocar.
- Mover/intercambiar termina en modo colocar; un cambio de tipo mantiene selección para seguir editando. Los giros dependen del lugar, no de una identidad persistente.
- Imprimir limpia solo selección; Volver a editar conserva todas las hojas. Reiniciar limpia papel/pincel/selección. Escape sale siempre. No drag/drop.

Teclado: Tab entra al papel, flechas recorren sin colocar, Enter/Espacio actúan, Home/End van a extremos. Foco, estado seleccionado y mensajes son distintos. Movimiento reducido no cambia la experiencia estática. Android/TalkBack físicos pendientes.

Pruebas: `node --test tests/leaf-prints.test.mjs`; `npx playwright test --config docs/prototypes/leaf-prints/playwright.config.mjs`. Edge instalado: `$env:JARDIN_PRINTS_CHANNEL='msedge'` antes del mismo comando y retirar variable después. Seis casos×seis tamaños, sin cambiar timeout del juego. Evidencia adicional: con4472 activo, `node docs/prototypes/leaf-prints/review-d3.mjs`. Datos ficticios, Storage espiado sin escribir.

Arte art.mjs idéntico aD1 y escala1.45, renderer compartido con modelo limitado9/12. Sin Canvas, filtros, animaciones, timers o listeners globales del componente. Archivo review.mjs/evidence/ corresponden aD1 histórico (commit317e8f0); no ejecutarlo contra D3 para sobrescribir imágenes antiguas. Nuevas capturas en evidence-d3/, datos en *-d3.json. No copiar CSS/landing global a producción sin adaptar host y estilos acotados.

Decisión no es aceptación humana: revisar comodidad de colocar en serie, mover/intercambiar, cambiar tipo, quitar/cancelar y libertad creativa. Sin despliegue ni commit D3 hasta revisión.


## P4-D.5 — implementación canónica compartida

D.3 preservada en d504830 y aceptada humanamente en D.4 (ocho sí, ninguna observación). model.mjs/art.mjs/impressions.mjs reexportan leaf-prints-core.js/leaf-prints-art.js/leaf-prints.js; styles.css importa leaf-prints.css. Mantener modificaciones funcionales en canónicos, no duplicarlas aquí. Servidor de muestra permite esas dependencias. El juego monta nueve; doce solo comparación de esta muestra. El demo no añade persistencia ni acceso normal. [Integración QA y resultados](../../P4-D5_PILOTO_IMPRESIONES.md).

Los servidores Python iniciados antes de D.5 necesitan reiniciarse para cargar la nueva lista de dependencias permitidas; los archivos JS/CSS compartidos no se resuelven con el handler antiguo. Las pruebas crean su servidor nuevo automáticamente.
