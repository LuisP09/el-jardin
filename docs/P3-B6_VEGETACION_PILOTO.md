# P3-B.6 — refinamiento y piloto de vegetación

28-10-2026. Rama `codex/p3-b6-vegetacion-piloto`; B.5 guardada exclusivamente en `0c749c0`. Trabajo local, sin commit B.6, push ni despliegue.

## Preparación y criterio artístico

Consultados AGENTS, MEMORIA, arquitectura, sistema visual, P3-A, B.5, skill `jardin-arte-svg` y sus cuatro referencias, generadores `game.js/tree`, `world-art.js/drawWorld` y las nueve capturas B.5 (viewport, completas y 1:1). La skill está disponible en el catálogo y sus instrucciones se aplicaron manualmente. No se instalaron herramientas.

| Variante B.5 | Evaluación | Decisión B.6 |
| --- | --- | --- |
| Copa con sombra interior | Aporta separación de masas; silueta y tonos compatibles con las flores integradas | Seleccionada, una sola variante en doce árboles existentes |
| Arbusto derivado | Silueta compacta reconocible, pero no hay generador independiente ni ubicaciones actuales de arbusto | No integrar: reemplazar árboles por arbustos o añadir posiciones necesita otro alcance. Se conserva el estudio B.5 |
| Nervadura de maceta | Diferencia mínima a escala móvil, coste adicional por instancia | Conservar original |
| Hierba curva | Muy tenue, poca ganancia perceptible al explorar | Conservar original y su único path agrupado |
| Piedra | Idéntica en ambas columnas | Conservar original |

Refinamiento de copa: sombra `#32594b` de .22 (B.5) a .18; luz `#a9b786` de .4 a .38 frente a .3 original. No se añaden hojas microscópicas: permanece un único nuevo path de volumen. Contorno, sombra de suelo, tronco y hojas originales intactos. Mejora sutil propuesta para evaluación, no aprobación artística definitiva.

## Implementación del piloto

[Módulo QA](prototypes/vegetation/pilot.mjs), importado explícitamente por Playwright o por el servidor de revisión. No hay imports, flags, CSS o archivos nuevos de producción. El build y el precaché no lo incluyen.

`installVegetationPilot()` obtiene los árboles reales de `map-scenery`, selecciona determinísticamente seis cercanos a (470,540) y seis adicionales cercanos a (850,340), máximo doce. No cambia sus coordenadas. Solo inserta un path dentro de la copa, antes del reflejo, y ajusta su opacidad. Mantiene el grupo animado, su contorno y todos los IDs/capas existentes. El path nuevo tiene `pointer-events="none"` y no es foco ni hitbox.

Original predeterminado incluso después de instalar el control. Activar desde **Mochila → Ajustes → QA: probar 12 copas refinadas**. El control QA tiene altura mínima 44 px y no ocupa el campo de juego. No hay preferencias QA en localStorage ni URLs públicas del juego. `setEnabled(false)` revierte el arte; `uninstall()` además retira el control, es idempotente y restaura el HTML original. Recargar elimina la activación; el servidor de revisión vuelve a instalar únicamente el control apagado.

No se modifican mundo 3000×2000, rutas, límites de agua, colisiones, cámara, movimiento, estaciones, flores B.2/B.3, crecimiento, restauración o exportación. No se introducen observadores ni bucles de animación en el piloto.

### Revisar localmente

Desde la raíz, con `_site` actualizado mediante `npm run build`:

```powershell
python docs/prototypes/vegetation/serve-pilot.py
```

Abrir `http://127.0.0.1:4226/qa/world`. Es un origen de QA dedicado con partida ficticia y sin sincronización. El servidor reutiliza el handler de QA existente; sirve el build original e inyecta el módulo de desarrollo solo en memoria. No edita `_site`. Apagar con Ctrl+C. No usar datos reales en ese origen. El estudio estático B.5 y sus referencias permanecen intactos.

### Reproducir pruebas

```powershell
npm run test:e2e -- tests/e2e/vegetation-pilot.spec.mjs
```

Las rutas `/__qa/vegetation.mjs` se interceptan solo dentro de Playwright. El archivo no debe añadirse a listas públicas de build, workflow ni service worker.

## Evidencia visual

Carpeta `docs/prototypes/vegetation/evidence-b6/`, sin sustituir capturas históricas. Dos zonas del jardín real, cada una original/piloto, en 320×640, 390×844 y 768×1024: doce PNG de viewport exacto.

| Zona | 320 | 390 | 768 |
| --- | --- | --- | --- |
| Parterre, caminos e interacciones próximas | [Original](prototypes/vegetation/evidence-b6/chromium-320x640-flores-original.png) / [Piloto](prototypes/vegetation/evidence-b6/chromium-320x640-flores-piloto.png) | [Original](prototypes/vegetation/evidence-b6/chromium-390x844-flores-original.png) / [Piloto](prototypes/vegetation/evidence-b6/chromium-390x844-flores-piloto.png) | [Original](prototypes/vegetation/evidence-b6/chromium-768x1024-flores-original.png) / [Piloto](prototypes/vegetation/evidence-b6/chromium-768x1024-flores-piloto.png) |
| Copas agrupadas y senderos | [Original](prototypes/vegetation/evidence-b6/chromium-320x640-copas-original.png) / [Piloto](prototypes/vegetation/evidence-b6/chromium-320x640-copas-piloto.png) | [Original](prototypes/vegetation/evidence-b6/chromium-390x844-copas-original.png) / [Piloto](prototypes/vegetation/evidence-b6/chromium-390x844-copas-piloto.png) | [Original](prototypes/vegetation/evidence-b6/chromium-768x1024-copas-original.png) / [Piloto](prototypes/vegetation/evidence-b6/chromium-768x1024-copas-piloto.png) |

Cada pareja usa la misma página, posición ficticia, viewBox y preferencia de movimiento reducido; capturas con animaciones CSS detenidas. La pareja de zonas no pretende mostrar arbustos nuevos: no se integró esa variante y el jardín actual carece de instancias independientes. No se confunde arbusto de estudio con árbol del mundo. La escena conserva animaciones/controladores del juego fuera de la captura; no son snapshots de igualdad de píxeles de fauna temporal.

## Métricas y metodología

`map-scenery`: 4714→4726 nodos, **+12 (~0.25%)**; 255 árboles y 78 flores ambientales en ambos. Cinco gradientes y un filtro declarados en el mapa, sin incremento. Se mantienen 243 árboles originales y doce copas refinadas activables. Los conteos B.5 (4738/4993) incluían defs dentro de otro SVG; no son una comparación directa del mismo contenedor.

Tres rondas por viewport; cinco iteraciones de calentamiento descartadas y veinte muestras por variante/ronda. Orden original/piloto alternado. Se mide escritura DOM por separado de lectura geométrica forzada del paisaje. No se recrea la escena completa: son toggles de doce copas existentes. Se registran medianas, P95 y extremos en JSON. Tiempos pequeños pueden redondearse a cero por resolución del reloj; cero no equivale a coste nulo.

El desplazamiento por la zona de copas comienza en (850,340) para ambas variantes después de recargar la misma partida ficticia. Se registra respuesta hasta superar 30 unidades, cambio del personaje y cámara. Es una comprobación funcional bajo automatización/polling, **no FPS, frame time ni benchmark de velocidad**. Planificación alrededor del estanque y normalización del punto de agua se comparan con piloto apagado/encendido, sin cambiar los módulos reales.

`performance.memory.usedJSHeapSize`, si existe, se registra apagado/encendido después de cada ronda; no hay GC controlado, aislamiento de asignaciones del juego ni medición GPU. Valores gruesos o iguales no prueban ausencia de fuga ni ahorro de memoria. No se afirma rendimiento Android.

### Resultado aislado de esta sesión

Tras la suite completa se repitieron solo los tres casos de medidas con `--workers=1`: 3/3 aprobados. Los JSON de 320/390/768 corresponden a esta repetición; los de 412/1366 proceden de la suite con dos workers. Tres rondas × veinte muestras por variante y tamaño en ambos casos.

| Viewport | Mediana layout original, rango entre rondas (ms) | Piloto (ms) | Mayor P95 layout original / piloto (ms) |
| --- | ---: | ---: | ---: |
| 320×640 | 0.1–0.2 | 0.1–0.2 | 0.4 / 0.6 |
| 390×844 | 0.2 | 0.2–0.3 | 0.6 / 2.0 |
| 768×1024 | 0.1–0.2 | 0.2–0.3 | 0.5 / 1.5 |

Medianas de actualización DOM: original 0–0.1 ms y piloto 0 ms a la resolución disponible; no significan coste nulo ni ventaja demostrada. Hay dispersión en P95 y no se establece significación estadística. La lectura de heap devuelve 10 000 000 bytes en ambas variantes y todas las rondas: su granularidad impide atribuir una diferencia de memoria. No se midieron FPS ni Android real.

[Resumen de validación](prototypes/vegetation/evidence-b6/validation.json). Métricas crudas: [320](prototypes/vegetation/evidence-b6/chromium-320x640-metrics.json), [390](prototypes/vegetation/evidence-b6/chromium-390x844-metrics.json), [768](prototypes/vegetation/evidence-b6/chromium-768x1024-metrics.json).

## Validación

**307/307 unitarias dos veces y 160/160 E2E completas aprobadas**, cero omitidas/fallidas/inestables. Son las 145 anteriores más quince nuevas; 35 casos relacionados con N04 (incluyen cinco del piloto). Repetición aislada de medidas: 3/3 aprobada. Build final secuencial `b8b2e8c8e2f0d40e`, igual al original: el arte de QA no se distribuye. Sintaxis JS/Python y `git diff --check` correctos. El servidor de revisión se comprobó con original apagado, doce copas activadas, reversión a cero y sin errores JS. Las doce capturas tienen las dimensiones solicitadas. Producción y capturas históricas conservadas; documentación previa preservada y ampliada. No se repitió el experimento de veinte iteraciones de B.4 ni se ejecutaron pruebas Android físicas en B.6. Quince casos nuevos en cinco tamaños (incluye 412×915 y 1366×768) protegen original predeterminado, doce instancias, restauración exacta, almacenamiento byte a byte durante toggles, capas/transformaciones, plantas y estaciones, controles QA, movimiento/cámara, pausa/movimiento reducido, jardinería real, cierre de diálogos y gesto N04. Los 307 unitarios originales se conservan.

## Riesgos y recomendación

- La ganancia es sutil; revisar en pantalla Android real antes de integrar. No convertir un prototipo en sustitución de 255 árboles por extrapolación de doce.
- Un path por instancia es acotado en este piloto, pero se acumula si se extiende; no agregar filtros o partículas por copa.
- La sombra permanece dentro del contorno original y hereda su animación. Aun así, revisar iluminación diurna/nocturna y fauna en Android, además de las capturas reducidas.
- La inyección de QA es local y reversible; no constituye una función distribuida ni permite activar el piloto en el sitio publicado.
- Propuesta futura: aprobar una sola variante y medir un pequeño sector en dispositivo físico. Mantener macetas/hierba/piedras originales; definir ubicación y presupuesto de arbustos en otra fase si se solicitan.

Servidor de revisión dejado activo en loopback 4226 para evaluación; servidor E2E 4210 finalizado. No equivale a publicación. B.6 permanece sin commit.
