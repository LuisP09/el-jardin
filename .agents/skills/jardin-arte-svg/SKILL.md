---
name: jardin-arte-svg
description: Diseñar o revisar ilustraciones SVG, vegetación, personajes, ambiente y componentes visuales de El jardín de Isis conservando su lenguaje artístico. Usar para trabajo artístico del juego; no para persistencia, nuevas mecánicas o publicación.
---

# Arte SVG del jardín

## Contexto y autorización

Trabajar desde la raíz del repositorio. Leer AGENTS.md, MEMORIA.md y docs/SISTEMA_VISUAL.md; consultar docs/ARQUITECTURA.md para localizar al propietario del arte. Una propuesta o auditoría produce recomendaciones, no cambios de producción. Implementar solo el alcance artístico autorizado por el usuario; no solicitar otra autorización para lo ya aprobado. La invocación de la skill no autoriza publicar, instalar herramientas o cambiar mecánicas.

Conservar ilustración natural, verdes suaves, papel crema, dorados, girasoles, margaritas y legibilidad en español. No adoptar por defecto neón, futurismo, glassmorphism o interfaz corporativa. Las variantes deben leerse como habitantes del mismo jardín, no como otro sistema gráfico.

## Referencias según la tarea

- Colores, tipografía, luz/sombra: [paleta](references/paleta.md).
- Formas, flores, animales, personajes y profundidad: [ilustraciones](references/ilustraciones.md).
- Movimiento, pausa y coste móvil: [animaciones](references/animaciones.md).
- Iconos, ventanas, estados y límites de interacción: [componentes](references/componentes.md).

Los valores son muestras extraídas, no una nueva especificación universal. Abrir el código fuente actual antes de reutilizarlos. Rutas de código de estas referencias son relativas a la raíz del repositorio; las referencias de la skill están enlazadas entre sí.

## Procedimiento artístico

1. Identificar elemento, función generadora, consumidor, viewBox, IDs, capas y controlador. Leer la cascada CSS en el orden de index.html. Comparar con el catálogo docs/qa/visual-baseline/README.md y con docs/qa/p2c/README.md para controles corregidos. El catálogo original es histórico, no necesariamente el estado vigente.
2. Consultar las referencias pertinentes y estudiar una ilustración vecina en su tamaño real. Reutilizar gardenIcon, specialArt, animalArt, riverSceneSVG u otros generadores cuando el significado coincida; no forzar un icono sobre un componente interactivo distinto.
3. Proponer mejora, motivo, archivos afectados, riesgo y aceptación visual; distinguir datos extraídos de decisiones nuevas. Si la petición es solo análisis, detenerse con esa propuesta. Antes de implementación autorizada obtener una captura de referencia con datos ficticios.
4. Diseñar en el sistema de coordenadas existente, usando curvas y siluetas legibles. Conservar IDs funcionales, hitboxes, tabulación y roles. No interpolar texto arbitrario sin escape en SVG/innerHTML. Para SVG repetidos con defs, evitar colisiones de IDs/URL y verificar el consumidor; no copiar indiscriminadamente defs de una escena completa.
5. Controlar profundidad con orden DOM/SVG y clipPath, no solo z-index. Mantener el puente sobre flotantes y al personaje en su capa. No cambiar colisiones, rutas, coordenadas persistidas ni tamaños funcionales para resolver un dibujo.
6. Si hay animación autorizada, preferir transform/opacity y reutilizar pausa/movimiento reducido. No animar filtros ni crear nodos por fotograma. Conservar una postura estática comprensible. Revisar cancelación de rAF/timers al salir y segundo plano, sin crear otro bucle global.
7. Capturar después en el mismo origen ficticio, viewport, fuentes, estado y preferencia de movimiento. Revisar silueta, escala, foco, mensajes largos y salida en 320×640, 390×844, 412×915, 768×1024 y 1366×768; añadir orientación según el elemento. SVG pequeños necesitan alternativas HTML existentes; objetivo de botones HTML: 44 px. Android físico se registra aparte, nunca se infiere de hasTouch.
8. Ejecutar npm test, npm run build, sintaxis del JS modificado y git diff --check. Para cambios visuales/entrada ejecutar npm run test:e2e y los escenarios pertinentes; consultar docs/PRUEBAS.md y jardin-qa-android para QA. No regenerar masivamente snapshots: comparar y explicar cada diferencia. Evitar igualdad de píxeles en escenas animadas/aleatorias sin estabilizarlas.
9. Revisar coste antes/después: nodos SVG, filtros, superficies repintadas, número de partículas, bucles y perfiles disponibles. No inventar FPS o presupuestos medidos. Si faltan dispositivo/perfil, declarar el límite y evitar afirmar optimización validada.
10. Actualizar MEMORIA.md y documentación temática con qué cambió, archivos, evidencia, pruebas, riesgos y estado local/publicado. Conservar capturas históricas; no publicar sin autorización vigente. Si aparecen recursos públicos nuevos, revisar listas de build/worker, sin incluir esta skill en precaché.

## Límites que no deben perderse

Mantener geometría estable del botón Guardar y sus estados; HUD apartado/inert durante bienvenida; botones inferiores de 44 px; salida reservada y cabecera acotada de P2-C. No convertir una mejora artística en una migración de formatos o un cambio de guardado. Consultar jardin-persistencia si una tarea autorizada realmente afecta esos contratos. P2-D física sigue pendiente: esta skill prepara arte, no certifica Android ni efectos terapéuticos.
