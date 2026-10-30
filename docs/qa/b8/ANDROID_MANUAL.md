# B.8 — guía concreta de Android físico (pendiente)

29-10-2026. Build de referencia local `9e147d633208087e`. **Ningún escenario físico ejecutado.** ADB no localizado en PATH ni rutas habituales revisadas; Windows no mostró una interfaz Android/ADB/MTP/WPD coincidente. No acredita ausencia de un teléfono: no hay acceso físico confirmado, modelo o versión Android/Chrome. No se instaló ADB ni se inició depuración o conexión. P2-D D01–D10 siguen pendientes; [matriz original](../../P2-D_QA_ANDROID.md).

## Acceso, solo si hay dispositivo y autorización posterior

1. Registrar modelo, versión Android/Chrome, modo Chrome/PWA, orientación, escala de texto, ahorro de energía, red y temperatura aproximada; no serial, cuenta, notificaciones ni notas reales.
2. Usar perfil/dispositivo ficticio. No borrar la partida de Isis. Construir y servir el origen QA en loopback mediante `python docs/prototypes/vegetation/serve-pilot.py`; no exponer LAN, túneles o certificados automáticamente.
3. Solo con ADB ya disponible y conexión expresamente autorizada, consultar dispositivos y configurar `adb reverse tcp:4226 tcp:4226` para el teléfono de prueba elegido. Si hay varios, identificarlo localmente sin publicar el identificador. Abrir Chrome Android en `http://localhost:4226/qa/world`. localhost del teléfono no apunta por sí solo al PC. Retirar únicamente ese reverse al terminar. No ejecutar estos pasos como parte de B.8 sin esa autorización.
4. Si falta el método autorizado de acceso, mantener «no ejecutado». La emulación Windows no sustituye el teléfono. Preview no valida instalación/offline; usar las condiciones separadas de D08/D09 para esos escenarios.

## Paseo físico propuesto

| ID B.8 / P2-D | Pasos concretos | Esperado | Estado |
| --- | --- | --- | --- |
| A01 / D10 | En parterres, copas junto a margaritas y pradera: tres paseos de 20 s por zona; mantener cruceta 5 s, soltar, tocar un punto libre, abrir/cerrar mapa. | Movimiento continuo, parada coherente, cámara y minimapa acompañan; señalar tirones y lugar exacto, sin inventar FPS. | No ejecutado |
| A02 / D10 | Repetir día y noche; alternar tres veces; observar personaje, bordes de camino, flores, copas y texto de botones. | Isis distinguible, texto legible, controles accesibles; transición sin destellos molestos. | No ejecutado |
| A03 / D10 | Caminar alrededor del estanque y borde del río; tocar suelo visible sin HUD encima; usar controles cerca de copas. | No atraviesa agua; rodeo llega; no hay controles tapados. Árboles decorativos no son obstáculos físicos nuevos. | No ejecutado |
| A04 / D10 | Abrir margaritas/girasoles, plantar y regar; abrir mochila y ayuda; salir con controles y con Atrás, registrando la diferencia. | Herramientas utilizables, flores refinadas claras, salida comprensible. | No ejecutado |
| A05 / D10 | Activar pausa ambiental en Ajustes; después movimiento reducido del sistema si existe; repetir desplazamiento y actividad. | Ambiente quieto, imagen comprensible; salida y controles siguen operables. No confundir pausa ambiental con detener toda la lógica. | No ejecutado |
| A06 / D03 | Con partida ficticia, cambiar a otra app 30 s; volver; bloquear/desbloquear; repetir junto al estanque. | Sin salto de posición ni recuperación acelerada de tiempo; progreso ficticio conservado. | No ejecutado |
| A07 / D04 | Rotar vertical/horizontal en jardín y diálogo; comprobar específicamente acceso al mapa gráfico (B8-04 oculta su botón a baja altura); probar escala de texto habitual y una mayor; repetir tres botones pequeños. | Sin recortes/solapamientos, objetivos táctiles cómodos. | No ejecutado |

Registrar por fila: dispositivo/Chrome, build/origen, pasos realizados, resultado aprobado/fallido/bloqueado/no ejecutado, evidencia ficticia y reproducibilidad. Capturas físicas separadas y revisadas antes de añadirlas a Git. No registrar estado emocional. Si hay tirones, anotar ahorro/temperatura y repetir sin otras apps; un perfil de Chrome del teléfono es evidencia adicional, no inferirlo desde escritorio.

Antes de continuar arte o publicación, priorizar fallos físicos de entrada/suspensión y legibilidad. Las pruebas de notas, IME, descarga/restauración, audio, PWA y actualización de D01–D09 no se dan por aprobadas con este paseo.
