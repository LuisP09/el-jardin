# Revisión de Miradas C4

Build desde la raíz: `npm run build`. Servidor: `python -u -X utf8 docs/qa/p4c4/serve.py --port 4452`.

Normal: http://127.0.0.1:4452/revision/iniciar → Mochila → Mis cosas → Minijuegos → Miradas de cerca. QA: http://127.0.0.1:4452/revision/qa → Mochila → Ajustes → Probar Miradas de cerca(QA). Solo inicializa datos ficticios en clave ausente, nunca reemplaza datos existentes; no usar partidas personales.

`diagnose.mjs --after` captura la corrección con mouse/touch/teclado. Su modo sin --after es histórico y requiere servir9855a13 en4442 para reproducir C.2; no ejecutarlo sobre la versión nueva para sobrescribir evidencia previa. Los resultados originales están en diagnosis.json y las capturas c2 permanecen intactas.

Con servidor4452 y sin otras suites: `node docs/qa/p4c4/review.mjs` genera seis capturas nuevas y siete escenarios de geometría, doble origen y limpieza. El conteo CDP separa únicamente el script que incluye el marcador __playwright_global_listeners_check__, conservando total bruto/aplicación/instrumentación. Raíz abortada sin listeners, sin montajes ni animaciones residuales y bytes de Storage iguales. No es perfil FPS ni Android físico.

Revisar manualmente: Elegir detalle ofrece elección visible; cambiar opción muestra el arte y permite ampliar; cancelar/reset tienen respuesta; cierre normal vuelve a tarjeta/scroll y QA a Ajustes. Android físico, notch, Atrás, suspensión y TalkBack pendientes. No declarar aceptación humana nueva sin respuesta explícita.
