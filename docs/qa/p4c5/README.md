# Diagnóstico C5, acotado

Desde la raíz, sin instalar herramientas:

- `node docs/qa/p4c5/run.mjs individual`: seis procesos secuenciales, un test exacto por proceso/contexto.
- `node docs/qa/p4c5/run.mjs group`: seis juntos, dos workers originales y30s por test.
- `node docs/qa/p4c5/run.mjs prepared-base`: seis con montaje original preparado en fixture separada.
- `node docs/qa/p4c5/run.mjs after-miradas`: mismo brazo preparado, pero usando/cerrando Miradas en la misma página antes de catarina.
- `node docs/qa/p4c5/run.mjs final-six`: repetición final del grupo original sin preparación especial.

Las listas están verificadas con `npx playwright test --test-list docs/qa/p4c5/six.txt --list`. No usar JARDIN_C5_PREP para una suite completa: es solo comparación diagnóstica de estos seis casos (todos usan enter/hold predeterminado). Runner establece la variable solo en sus subprocesos preparados; no la guarda ni cambia configuración global. Cada brazo tiene una ejecución, no bucles hasta obtener verde. Resultados iniciales y repeticiones se conservan en test-results/p4c5/<nombre>/results.json y stdout.txt; los grupos retienen trazas locales, nunca se incluyen en build o precaché. El exit del runner refleja cualquier fallo, además del resultado por caso.

Edge instalado: `$env:JARDIN_E2E_CHANNEL='msedge'; node docs/qa/p4c5/run.mjs edge-all; Remove-Item Env:JARDIN_E2E_CHANNEL` ejecuta los seis y12 casos focales de Miradas definidos en edge.txt. group-edge selecciona solo los seis. No instalar navegadores.

La preparación opt-in tiene30s propios y deja el test con sus30s originales. Ambos brazos usan la misma preparación y postcondiciones; no se emplea para hacer pasar la validación global. Flag ausente: enter original completo y ninguna preparación de actividad adicional. Spy/estado adjunto es ficticio y limitado a datos de fase/recorrido/raíces, no notas o guardados completos.

Revisión visual breve, sin otras suites: con servidor4452 activo ejecutar `node docs/qa/p4c5/review.mjs`. Abre Miradas normal, selector y ampliación, regresa a estantería, abre catarina, invita/pausa/reanuda y regresa. Comprueba raíces/animaciones/listeners (también MediaQueryList), Storage y foco. Separa únicamente el script de listeners que contiene __playwright_global_listeners_check__; conserva totales brutos. Tres capturas nuevas. No es un benchmark ni Android/TalkBack físico.

Revisión humana: http://127.0.0.1:4452/revision/iniciar → Mochila → Mis cosas → Minijuegos → Miradas → Elegir detalle → otra opción → ampliar → volver → catarina → invitar → volver. El servidor se inicia con `python -u -X utf8 docs/qa/p4c4/serve.py --port 4452`, solo loopback/datos ficticios en clave ausente. La aceptación corresponde al usuario; no solicitar otra evaluación artística completa.
