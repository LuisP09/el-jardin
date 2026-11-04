# P5-C.3 — Estudio de controles móviles

Estado: prototipo aislado, sin aceptación humana ni integración. Compara los módulos reales, sin guardado, desde `docs/prototypes/mobile-controls/`. El servidor admite únicamente una lista explícita de archivos; ejecutarlo con `python docs/prototypes/mobile-controls/serve.py --host 127.0.0.1 --port 4563`. Para el Infinix se inició también en la interfaz privada autorizada `192.168.1.74:4563`.

## Auditoría y propuestas

Los recuentos corresponden a botones renderizados y visibles en el documento inicial, **incluidos los que requieren desplazamiento**, no a controles simultáneamente dentro de la pantalla. En los cinco tamaños: Impresiones 17→15, Catarina 26→23, Miradas 8→8. El botón adicional `Editar plantas` es un `summary`, por tanto no figura en el recuento de botones. Las posiciones del papel y tablero también son botones.

| Experiencia | Flujo actual y propuesta | Coste y accesibilidad |
|---|---|---|
| Impresiones | Elegir una de tres hojas (opcional si la ovalada ya está elegida), tocar papel; tocar una hoja y otro lugar para mover/intercambiar; crear impresión; Salir/Escape. La propuesta solo oculta Quitar/Cancelar mientras están deshabilitados y los muestra al seleccionar. | Colocar 1–2 toques, mover 2 y crear 1, iguales; quitar sigue disponible al seleccionar. La selección, instrucciones y foco son del módulo real. |
| Catarina | Elegir una de siete plantas y tocar lugar; Invitar; Salir/Escape. Mover requiere activar modo, elegir origen y destino. Se conservan seis patrones en Ideas. La propuesta agrupa herramientas existentes en Editar plantas. | Colocar 2 toques; invitar 1; mover pasa de 3 a 4 si el grupo está cerrado. Pausa sigue visible. El cambio debe evaluarse, pues sacrifica un paso de edición por menos controles iniciales. |
| Miradas | Elegir detalle mediante selector explícito, acercar y volver; reiniciar o salir. La propuesta mantiene todo y prueba acciones pegajosas al pie. | El flujo no reduce toques ni botones. Comprobar si la barra tapa contenido en teléfono: no se propone integrarla sin revisión. |

Las distancias de los controles dependen del ancho, el scroll y el contenido; no se ha realizado una medición física de alcance. La comparación usa una página de estudio con navegación propia y puede diferir del diálogo de producción. Los estilos de origen y los módulos no se modificaron. Los controles originales de Impresiones ya son contextuales en cuanto a disponibilidad; la propuesta cambia visibilidad, no sus reglas.

## Evidencia y pruebas

`evidence/results.json` registra mediciones automatizadas, incluyendo altura total del documento. Por ejemplo, a 736 × 280 las alturas original/propuesta son 481/481 px para Impresiones, 979/917 para Catarina y 642/638 para Miradas: **requieren scroll** en esta muestra; no se demuestra una solución completa en horizontal. Las capturas comparativas en `evidence/` corresponden a 390 × 844 y 736 × 280, sin datos reales.

Se ejecutaron 30 combinaciones (cinco tamaños × tres actividades × dos variantes) con Chromium Headless, touch simulado y movimiento reducido: colocar, mover e intercambiar hojas, imprimir y salir; elegir planta, colocar, invitar, pausar/reanudar y mover; elegir detalle, ampliar, volver, reiniciar y Escape. Siete plantas y seis patrones presentes. La repetición con intercambio pasó 30/30. Esta batería no prueba por sí misma navegación completa por teclado, safe areas reales ni satisfacción táctil: quedan pendientes de verificación específica. La primera ejecución falló porque el servidor entregaba `.mjs` como texto; se corrigió el MIME y la segunda terminó 30/30. No se modificaron tests de producción ni se presenta esta batería como suite E2E completa.

`npm test`: 381/381. `npm run build`: correcto, versión 90c6012febff6956; prototipo excluido del build. Sintaxis de JS y servidor comprobada. El resultado anterior de 410 E2E corresponde a P5-C.2b y no sustituye una ejecución nueva.

## Evaluación humana pendiente

En el Infinix comparar ambas versiones de cada actividad y valorar: claridad, facilidad para colocar y editar, comodidad táctil, acciones que sobran o faltan y preferencia. También comprobar desplazamiento horizontal, foco, TalkBack y PWA instalada cuando corresponda. El acceso HTTP privado es una muestra de navegador, no una instalación PWA. No se han medido FPS ni rendimiento físico. No hay aprobación de esta propuesta; P5B-03 permanece abierto. P5-C.1/diario y R21 siguen pendientes y fuera de este estudio.

## P5-C.4 — aceptación física comunicada por el usuario

En Infinix GT 20 Pro con Android 15 se aprobaron las tres propuestas: colocación y edición de hojas; comprensión y uso de «Editar plantas»; y barra, selección y ampliación en Miradas. Preferencia por las tres variantes, sin observaciones. Esta aceptación corresponde al prototipo; la integración real debe comprobarse de nuevo físicamente antes de cerrar P5B-03. TalkBack y PWA instalada siguen pendientes.
