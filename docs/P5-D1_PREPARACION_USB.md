# P5-D.1 — Preparación PWA por USB

Fecha: 4 de noviembre de 2026. Rama `codex/p5-d-qa-talkback-pwa`, HEAD `83995db`. P5-D y D.1 sin commit. No se modificaron producción, persistencia ni el worktree del diario. Sin push, merge o publicación.

## Herramientas y servidor

- Python 3.12.10 y Node 24.14.1/npm 11.11.0 disponibles. Scripts existentes: `scripts/build.mjs`, `docs/qa/serve-baseline.py` y `docs/qa/p5c2b/server.py`.
- Chrome de escritorio y ADB no se localizaron en PATH, ubicaciones habituales ni registro de App Paths revisados; Android SDK/platform-tools no localizado en rutas consultadas. No se inspeccionaron todos los discos y la ausencia de controladores USB no se ha comprobado. No se instaló ninguna herramienta.
- Edge 156.0.4314.58 y sus DevTools están disponibles; Microsoft documenta `edge://inspect` para Edge Android. **No se comprobó que inspeccione Chrome Android ni que el reenvío funcione en este teléfono**. Chrome DevTools de escritorio no se ha encontrado; no asegurar que `chrome://inspect` esté disponible. [Microsoft](https://learn.microsoft.com/microsoft-edge/devtools/remote-debugging/).
- Servidor temporal, proceso PID 31688 en el momento del inicio: `python -m http.server 4572 --bind 127.0.0.1 --directory _site`, desde este worktree. Solo escucha en `127.0.0.1:4572`, no todas las interfaces; sirve `_site/`. El puerto 4572 del teléfono representa un origen distinto y hay que comprobar que no contenga datos existentes antes de usarlo.
- Ordenador: `http://127.0.0.1:4572/` y `http://127.0.0.1:4572/manifest.webmanifest`: HTTP 200. Hash calculado de 60 fuentes y hash del worker servido coinciden: `36584f015fbe4758`. Para detener **este proceso** sin afectar otros, comprobar primero que PID 31688 sigue siendo este servidor y terminarlo con `Stop-Process -Id 31688`; el PID puede cambiar o reutilizarse. No detener procesos ajenos.
- Edge de escritorio, contexto temporal aislado sin datos reales: origen seguro `true`; manifest/SW HTTP 200; `navigator.serviceWorker.ready` resolvió y control tras recarga `true`; sin errores de consola/página/red observados. Esto no valida Chrome Android, instalación ni offline físico.

## Conexión voluntaria

1. Usar un cable de datos y conectar directamente el Infinix desbloqueado. Localizar **Número de compilación** en Ajustes → Acerca del teléfono o Información del software; si el usuario desea activar opciones de desarrollador, tocarlo siete veces y confirmar en el propio dispositivo. La ruta exacta depende de XOS. [Android](https://developer.android.com/studio/debug/dev-options?hl=es).
2. Buscar **Opciones de desarrollador** en Ajustes y activar **Depuración USB** solo si se acepta. Confirmar el aviso RSA exclusivamente si corresponde al ordenador de confianza; no compartir huellas ni número de serie. No activar depuración inalámbrica.
3. Con Chrome de escritorio disponible, abrir `chrome://inspect/#devices`, activar descubrimiento de dispositivos USB y comprobar que aparece el teléfono. Actualmente Chrome no se ha localizado en el ordenador: no se promete detección. Edge ofrece `edge://inspect` como alternativa exploratoria sin garantizar compatibilidad con Chrome Android. Si falta un driver o herramienta, detenerse y pedir autorización; no instalar automáticamente.
4. En el inspector que detecte realmente el dispositivo, abrir **Port forwarding**, activar reenvío y asignar puerto del teléfono `4572` a `localhost:4572` del ordenador. Verificar que este puerto del teléfono no se utiliza y que el origen no contiene datos reales. Si hay duda, elegir otro puerto libre en el teléfono, sin borrar datos, y documentarlo. [Chrome DevTools](https://developer.chrome.com/docs/devtools/remote-debugging/local-server?hl=es).
5. Abrir en Chrome Android `http://localhost:4572/` solo tras confirmar el reenvío y el origen aislado. Sin `?preview`; en localhost activaría el modo que evita registrar SW. Si se eligió otro puerto del teléfono, sustituirlo. No instalar la PWA en esta fase.
6. En DevTools del teléfono, comprobar `location.origin`, `window.isSecureContext`, `navigator.serviceWorker.controller` y `navigator.serviceWorker.getRegistration()`, y que `/manifest.webmanifest` y `/sw.js` responden. En el SW servido, buscar el hash `36584f015fbe4758`; leer errores de consola sin copiar datos personales. El control del primer cliente puede requerir recargar. No asumir nada hasta obtener resultados reales en Android.
7. Al terminar, desconectar USB y desactivar depuración USB si se activó para la prueba. **Revocar autorizaciones de depuración USB puede revocar las de todos los ordenadores**, no solo esta; hacerlo únicamente si el usuario lo desea y entiende el efecto. No borrar datos ni service workers.

## Estado y límites

USB, detección, port forwarding, contexto seguro, manifest, SW, versión y consola **en Android: pendientes**; no hay validación física en esta fase. TalkBack, instalación, offline, P5B-01/notas, P5-C.1, R21 e intermitencia histórica siguen pendientes. Tras la preparación se necesita autorización adicional antes de instalar la PWA o realizar pruebas offline; no se realizará ninguna de esas acciones por ahora.

## Cierre de la preparación

Por decisión del usuario se omiten USB, DevTools/reenvío y TalkBack. El teléfono fue detectado a nivel de interfaz, pero Edge permaneció sin conexión con autenticación pendiente; no hubo reenvío ni validación física de PWA instalada u offline. No se borraron datos ni se instalaron herramientas. Las pruebas de escritorio indicadas arriba no sustituyen estas validaciones.
