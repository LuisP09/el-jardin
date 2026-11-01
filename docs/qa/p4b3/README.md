# P4-B.3 — evidencia de aceptación

Revisión del piloto real con datos ficticios; fuentes de producción intactas. [Informe](../../P4-B3_ACEPTACION_CLARO_ALAS.md).

- `review.mjs`: recorrido nativo, foco/teclado, seis viewports, duplicación local de tamaños de texto y cinco reaperturas sin recargar para contar listeners/nodos. No perfila el mundo ni modifica código del juego.
- `review.json`: 33 comprobaciones, 31 aprobadas y dos fallos de safe areas simuladas; no se relajan aserciones. Dos capturas adicionales documentan insets sintéticos.
- `evidence/`: reposo, pausa, posada, reducido y texto200 a320×640,390×844,412×915,640×320,844×390,768×1024. Solo se capturan los estados alcanzados; consultar JSON.
- `edge-b2-traces.json`: resumen y hashes de las dos trazas originales B.2. Los zip originales permanecen en test-results/p4b2-edge-first-evidence, sin duplicarlos en Git.
- `validation.json`: baterías actuales, resultados iniciales/repetidos y protección de fuentes.

Desde la raíz, con Playwright y navegadores ya instalados:

```
npm test
npm run test:e2e
npm run test:e2e:known
npm run build
node docs/qa/p4b3/review.mjs
```

Ejecutar navegadores en serie. El script inicia/cierra únicamente su servidor4350 y navegador propios. La captura/foco usa un vuelo controlado por playbackRate0; el primer recorrido usa vuelo nativo. La escala de texto duplica font-size calculado en elementos del diálogo, no simula Android/zoom/TalkBack. La limpieza cuenta listeners durante cinco aperturas/cierres en la misma página, sin benchmark general de FPS. Se usa Emulation.setSafeAreaInsetsOverride, definido en el protocolo instalado de Playwright, y se comprueban los valores env resultantes. El primer intento usó un método incorrecto; quedó archivado como error del instrumento, no como prueba física ni fallo del juego.

## Revisión humana

El usuario respondió explícitamente: «Aún no lo hemos revisado; dejar pendiente». Esta respuesta no aprueba el aspecto, ritmo ni experiencia de Isis. Todas esas aprobaciones permanecen pendientes.

## Android físico — todas no ejecutadas

| Comprobación | Estado |
| --- | --- |
| Elegir ambas flores mediante toque; retarget en vuelo | No ejecutada |
| Percepción de vuelo/posado y fluidez | No ejecutada |
| Vertical/horizontal y giro durante vuelo | No ejecutada |
| Escala de texto del sistema/teclado si aparece | No ejecutada |
| Notch, safe areas y acciones alcanzables | No ejecutada |
| TalkBack: nombres, grupo, selección, estado y retorno de foco | No ejecutada |
| Pausa/reanudar; segundo plano/suspensión/regreso | No ejecutada |
| Cierre, retorno a Ajustes y posterior regreso al jardín | No ejecutada |
| Consumo/batería, calor y fluidez perceptible en uso prolongado | No ejecutada |

Registrar modelo, versión Android/navegador/PWA, orientación y preferencias cuando haya dispositivo accesible autorizado. No instalar ADB ni exponer servicios como consecuencia de esta revisión. Un servidor loopback de escritorio no es una conexión física al teléfono.
