# P4-B.6 · revisión acotada del claro

[Informe](../../P4-B6_ACEPTACION_CLARO_ALAS.md). Skill de arte y QA Android consultadas manualmente. Arte, mecánicas, persistencia y las250 E2E originales permanecen intactos.

## Para revisar

```powershell
npm run build
python -u -X utf8 docs/qa/p4b6/serve.py --port 4372
```

Guía: http://127.0.0.1:4372/revision/

El botón lleva a /revision/iniciar, que prepara datos ficticios **solo si isis-game-v2 no existe** y abre la URL QA con gate explícito. En un origen existente no reemplaza la clave. No importa/borra datos ni afecta otros puertos o el sitio público. La guía no guarda ni transmite respuestas. Solo loopback, no Android remoto ni hosting. El servidor reutiliza el handler de build/fixtures existente y añade rutas allowlist para la guía y seis PNG; no sirve estos documentos como recursos del juego.

## Reproducir comprobaciones de navegador

Con4370 libre y sin otra batería de navegador propia en ejecución:

```powershell
node docs/qa/p4b6/review.mjs
node docs/qa/p4b6/review.mjs --edge
```

Guion inicia y cierra su propio servidor4370 y navegador. Shell genera exactamente6 PNG en evidence; Edge registra el mismo recorrido y las medidas sin duplicar imágenes. No sobreescribir las seis evidencias revisadas sin preservar antes la ejecución anterior. Los resultados originales de B.6 también están archivados como test-results/p4b6-review-*-first.json.

No controla el reloj, playbackRate ni currentTime. Cambia de destino con un tap real mientras el estado anterior aún es approaching; comprueba ese dato con listener de captura de solo lectura. Espera aterrizaje observable, pausa/reanuda, teclado/Escape, foco, reduced y safe areas CDP. Los checkpoints de bytes/todas las claves y de Storage.setItem empiezan después de abrir el piloto y alcanzan su cierre/retorno a Ajustes. La preparación inicial y apertura ordinaria de mochila conservan sus operaciones habituales de guardado en datos ficticios; no se presentan como ausencia global de escrituras del juego.

Se comprueban320×640,390×844,412×915,640×320,844×390,768×1024. Botones alcanzables por scroll y hit test de controles habilitados; disabled se mide pero no debe activarse. Insets390 top40/bottom24 y844 left/right44/bottom21, observados mediante env real. No son notch físico ni escala del sistema.

## Archivos

- index.html: guía, siete preguntas sin responder, seis imágenes y límites de decisión.
- serve.py: servidor loopback del build y guía, sin nuevo formato de guardado.
- review.mjs:10 comprobaciones por canal; no se añade a la suite pública ni al precaché.
- shell/review.json, edge/review.json: estado funcional, tamaños, fuentes, colores nominales y límites.
- evidence/:6 referencias nuevas; no sustituyen el catálogo histórico.
- source-audit.json:132 fuentes/tests/skills/configuración existentes intactos desde a0ffbb4.
- validation.json: resultados iniciales, sin combinarlos con repeticiones o con B.5.

Logs, reportes completos y trazas grandes bajo test-results/p4b6-* (ignorados). La suite completa Shell se ejecuta una vez; no se repite una completa Edge en B.6. Sus250/250 corresponden a B.5 y se citan solo como antecedente. No se modifica configuración, tolerancias o aserciones para conseguir verde.

## Aceptación pendiente

No contestar automáticamente las siete preguntas. Las alas conservan contraste suave (par nominal contra campo~1.02:1), aunque la mariposa mayor mide24.36×16.54CSSpx en320. Esto requiere valoración personal; no se rediseña ahora. No es una certificación de contraste integral ni una ilustración nueva.

Android físico/TalkBack/segundo plano real y rendimiento físico no ejecutados. Históricos C2/V01/renderer no se declaran resueltos por pruebas actuales. Mantener el claro y ríoB como pilotos, río original predeterminado. No hay aceptación artística humana, commit B.6, push ni publicación.
