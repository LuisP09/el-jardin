# Comparación SVG B.11

Herramientas de desarrollo. No forman parte del build, precaché ni preferencias del jugador. Skill jardin-qa-android consultada. Baseline local B.10: `a0845c5`. No instalar dependencias.

```powershell
npm run build
node docs/qa/b11/compare.mjs --smoke
node docs/qa/b11/compare.mjs
node docs/qa/b11/summarize.mjs
```

Ejecutar después de E2E, en serie y sin otros benchmarks propios. Servidor propio loopback 4236; falla si el puerto está ocupado y cierra únicamente su proceso. Contextos nuevos con fixture ficticio; no usa el origen del jugador. Fuentes remotas reemplazadas por CSS vacío, SW bloqueados. El script abre Edge con ventana deliberadamente. No minimizarlo ni cubrirlo durante medidas. Registrar si cambia el renderizador o la versión entre ejecuciones.

Ambas variantes interceptan `game.js`/`illustration.js` de la misma forma: before desde Git B.10, after desde fuentes actuales; todo lo demás procede del mismo build. No se publica un selector QA. El origen aislado evita tocar partidas reales; solo se modifica el fixture inventado. No sobrescribir evidencias B.10.

Matriz principal: Shell headless y Edge con ventana, 768×1024, DSF1, sin throttle. Zona de copas (850,340), normal día, normal noche y reducido día. Tres pares por condición, orden AB/BA/AB, cada variante en contexto nuevo. Se siembra posición/tema y espera 1.8 s normal o 10 s reducido para que Luci converja. Ventanas de 3 s reposo y 3 s marcha por teclado desde esa posición. Pausa modal, controles táctiles, orientación y recuperación externa se validan además en E2E; no se interpreta pausa ambiental como suspensión del motor.

72 ventanas totales. MutationObserver cuenta siete atributos de pose y todas las mutaciones de atributos del SVG del mapa. No cuenta animaciones CSS como escrituras DOM. No se instrumenta setAttribute con wrapper durante la medida. CDP Performance timeTicks rodea el timer: duraciones de script/estilo/layout, no CPU del proceso. Misma traza en ambas variantes; sin CPU profiler, con sobrecoste incluido en ambas. Paint/Layerize se calculan por unión temporal del mismo evento en el hilo renderer identificado por frameId; intervalos recortados a la envolvente CDP. Categorías distintas siguen siendo no aditivas. rAF no equivale a FPS presentado; composición final/GPU/Android no medidos.

Se agregan medianas/P95/máximos y rangos entre tres ejecuciones. Tres pares cortos no dan significación estadística; no prometer porcentajes de FPS. El smoke solo verifica el instrumento y se guarda aparte. Se conservan ocho trazas representativas gzip en `test-results/p3b11-traces/` ignorado; todas las ventanas mantienen sus agregados, las demás trazas se procesan en memoria sin escribir grandes archivos al repo.

Además se comparan 240 estados idénticos de `createActor` original/piloto por navegador, con igualdad exacta de SVG. Se capturan cuatro estados originales y sus variantes en 320/390/768, reutilizando las reglas de frente/espalda del actor. Son composiciones QA estáticas; no constituyen pixel-diff de una escena completa animada. Se comprueban río, barcos/patos, salida y día/noche en el jardín real y se guardan capturas independientes.

Revisión focalizada opcional: `node docs/qa/b11/compare.mjs --movement-check`. Solo Edge/reducido/marcha, tres pares BA/AB/BA, 10 s de estabilización más 3 s quieto sin traza antes de medir marcha. Guarda `movement-check.json` y trazas con prefijo propio; no reemplaza resultados principales. Se utilizó para investigar layout inicialmente mayor. Un resultado adverso no se elimina ni se absorbe en una media favorable.

El screen/outerWidth registrado es el reportado por el contexto Playwright y puede estar emulado; no certifica resolución física ni frecuencia de refresco del monitor. El smoke es independiente: sus trazas llevan prefijo smoke y no se usan como repeticiones finales. Los escenarios Android físicos siguen pendientes.
