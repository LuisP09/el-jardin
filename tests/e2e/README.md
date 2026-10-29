# E2E de El jardín de Isis

Suite de desarrollo con @playwright/test 1.64.1, separada de node:test. Solo contextos efímeros y datos ficticios; no usar storageState o perfiles de una persona.

Desde la raíz, PowerShell:

```powershell
npm ci
npx --no-install playwright install chromium --no-remove
npm test
npm run test:e2e
npm run test:e2e:headed -- --project=chromium-390x844
npm run test:e2e:report
npm run test:e2e:known
```

El runner construye _site antes de iniciar automáticamente el servidor P2-A en 127.0.0.1:4210. No reutiliza servidores existentes; si el puerto está ocupado, falla sin tocar ese servicio. Python debe estar en PATH. Playwright cierra sus contextos, procesos y servidor al terminar.

- `test:e2e`: suite estable, 16 escenarios por cinco viewports (80 ejecuciones), Chromium Headless Shell predeterminado.
- `test:e2e:headed`: misma suite con ventana. En Windows selecciona el Edge ya instalado porque el Chrome completo descargado presenta un error side-by-side en el equipo de desarrollo. En otros SO selecciona Chromium completo. No se han instalado otros navegadores.
- `test:e2e:report`: HTML de la suite estable. Para incidencias: `npx --no-install playwright show-report playwright-report/known`.
- `test:e2e:known`: cinco comprobaciones independientes con aserciones esperadas estrictas. Su salida puede ser 1 porque hay defectos pendientes. No usar ese código como resultado de la suite estable.

Los scripts headed/known usan pequeños lanzadores Node para elegir variables de forma portable, sin cross-env ni sintaxis Bash. Los informes se separan en playwright-report/stable, known y headed; datos/traces en test-results con la misma separación. Están ignorados por Git. No hay reintentos automáticos ni test.fail/test.skip para esconder incidencias.

## Canales y referencias

```powershell
$env:JARDIN_E2E_CHANNEL = 'msedge'
npm run test:e2e -- --project=chromium-390x844
Remove-Item Env:JARDIN_E2E_CHANNEL
```

Canales aceptados: headless-shell (predeterminado), msedge o chromium (Chrome completo). No se cambia la protección del sistema para ejecutar un canal bloqueado. Las referencias PNG se separan por sistema operativo/canal/proyecto bajo snapshots/. Actualizarlas requiere revisar la diferencia; no regenerar todo para hacer pasar un fallo.

Solo hay comparación de píxeles para `#help-dialog`, estático, con fuentes de respaldo controladas y movimiento reducido. El jardín, las postales aleatorias y el río usan aserciones DOM/estado y el catálogo humano de P2-A. Una actualización dirigida se ejecuta, tras revisar el cambio, con:

```powershell
npx --no-install playwright test presentation.spec.mjs --project=chromium-390x844 --grep 'Referencia PNG' --update-snapshots
```

Las tres resoluciones de teléfono usan isMobile/hasTouch y tap real de Playwright en jardinería. No es Android físico. La nota estable se activa por teclado: el fallo de puntero mientras se oculta el control de reintento permanece en notes.known.spec.mjs, sin rebajar las aserciones de contenido/persistencia.

El fixture diagnostica pageerror, rechazo detectable de promesas, consola error/warn, requestfailed y HTTP >=400. No registra cuerpos, notas ni payloads de consola. Traces y capturas pueden contener DOM completo: deben proceder siempre de fixtures ficticios. Las fuentes Google opcionales se sustituyen expresamente por CSS vacío para usar el respaldo local; no se ignoran errores del resto de recursos.

[Informe P2-B](../../docs/P2-B_PRUEBAS_E2E.md). No modifica producción ni publica.


## Actualización P2-C

La suite estable ahora ejecuta 110 casos (80 anteriores + 30 regresiones de UI). Los cinco casos @known se conservan como verificación histórica estricta y pasan tras las correcciones; N04 también se verifica con mouse/tap y recarga en la suite estable. No se borraron o rebajaron pruebas.

Captura dirigida de pantallas afectadas: `node tests/e2e/capture-ui.mjs test-results/ui-review`. Inicia su propio servidor 4211 con fixtures ficticios, captura cuatro pantallas en cinco tamaños y cierra recursos propios. Si el puerto está ocupado falla. `--online-fonts` comprueba a 320 fuentes principales y cierre por teclado con título largo, también en reflujo 160×320; requiere red y no es parte del runner determinista. La reducción de viewport no sustituye zoom real de Android.

Las referencias originales no se actualizan automáticamente. [Informe P2-C](../../docs/P2-C_CORRECCIONES_UI.md), [seis comparaciones revisadas](../../docs/qa/p2c/README.md). Sin instalación de dependencias ni publicación.
