---
name: jardin-qa-android
description: Validar interfaz, controles, escritura, animación y audio de El jardín de Isis para Android mediante revisión de navegador y dispositivo cuando esté disponible. Distinguir emulación de prueba real; no es una autorización de rediseño.
---

# QA Android del jardín

## Contexto y límites

Leer `AGENTS.md`, memoria y [SISTEMA_VISUAL.md](../../../docs/SISTEMA_VISUAL.md). Consultar [PRUEBAS.md](../../../docs/PRUEBAS.md) para comandos/matriz y [REVISION_CON_ISIS.md](../../../REVISION_CON_ISIS.md) para dispositivo real. Usar herramientas de navegador ya disponibles; no instalar Playwright, navegadores, paquetes ni emuladores automáticamente.

No cambiar estilos o controles durante una revisión sin autorización de implementación. No limpiar datos del jugador para obtener un estado inicial. Capturas y textos de prueba deben ser ficticios y del origen de QA, sin notas personales.

## Procedimiento

1. Determinar flujo afectado, resultado esperado, rama y versión servida. Si se prepara vista local, ejecutar build y servir `_site/` en puerto libre según PRUEBAS; no reutilizar o detener servicios ajenos.
2. Comprobar origen y caché: `?preview=1` evita registro nuevo, pero un worker previo puede seguir controlando la página. Preferir origen aislado sin borrar partidas. No confundir un recurso obsoleto con lentitud del motor.
3. Recorrer el flujo real con controles visibles: entrar, actuar, salir y volver. Revisar foco, etiquetas, confirmaciones largas, paginación, controles deshabilitados y ausencia de superposiciones.
4. Revisar 320×640, 390×844, 844×390 y 1280×800 según el cambio; medir desbordamiento y zonas táctiles, no solo mirar una captura. Comprobar objetivos HTML de 44 px y alternativas para SVG pequeño.
5. Para escritura, probar borrador, cierre y altura visible; el teclado virtual y botón Atrás necesitan Android real. Para movimiento/animación/audio, comprobar pausa, movimiento reducido, gesto manual, silencio y retorno de segundo plano. No inferir volumen físico del medidor.
6. Si hay dispositivo disponible, ejecutar escenarios relevantes sin registrar estado emocional. Si no lo hay, marcar esa validación pendiente; no sustituirla por resize o throttling.

## Validación y evidencia

Registrar fecha, versión/origen, flujo, tamaños/dispositivo, resultado y errores de consola pertinentes. Guardar capturas sin datos personales fuera de `_site/` y restaurar ajustes de emulación temporales. No inventar FPS o accesibilidad integral.

Si se corrigió algo autorizado: regresión adecuada, `npm test`, `npm run build`, sintaxis afectada y diff; actualizar memoria y documentación pertinente. Una revisión sin cambio entrega hallazgos reproducibles y prioridad. No publicar ni instalar herramientas como consecuencia implícita de QA.
