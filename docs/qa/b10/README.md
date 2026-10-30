# Perfil B.10 (solo desarrollo)

Producción de referencia: B.9 `08a7add`, build `7832dc94403a62e4`. No abrir el origen QA con datos personales. El runner crea contextos nuevos, bloquea SW y fuentes remotas, usa únicamente el fixture de `serve-baseline.py` y cierra su propio servidor al terminar.

Desde la raíz, con herramientas ya instaladas:

```powershell
npm run build
node docs/qa/b10/profile.mjs --smoke
node docs/qa/b10/profile.mjs
node docs/qa/b10/summarize.mjs
node docs/qa/b10/analyze-traces.mjs
```

Ejecutar en serie, después de E2E, sin otros benchmarks propios. Puerto loopback 4234; falla si está ocupado. La pasada abre Edge con ventana deliberadamente: no minimizar ni cubrir durante la medida. No instala navegadores. El smoke solo verifica instrumentación y no constituye evidencia de la matriz final.

Matriz: Shell headless y Edge con ventana; 768×1024 completa y 390×844 de control, DSF 1, isMobile/hasTouch false en ambos. En 768: tres zonas día/noche; además zona densa reducida día/noche y pausa ambiental diurna. En 390: zona densa normal día/noche y reducida diurna. Tres repeticiones por reposo/marcha: 144 ventanas. Cada repetición vuelve a sembrar la posición, espera 1.8 s, registra 3 s en reposo y luego 3 s caminando desde esa misma posición. Movimiento con el botón visible «Caminar a la derecha». No mide navegación a destino ni evita obstáculos modificando reglas. La pausa es la opción ambiental existente, no suspende el motor ni el navegador. Hay flores refinadas del fixture y doce copas refinadas normales; no existe A/B con arte anterior en esta fase.

`evidence/results.json` conserva intervalos y métricas por ventana; `summary.json` cuantiles y variabilidad. Los intervalos rAF describen entrega de callbacks, no FPS de presentación. CDP Performance usa el dominio temporal predeterminado (timeTicks): acumulados de duración de tareas/script/estilo/layout, no CPU de proceso del sistema operativo. Las deltas se convierten a ms en resumen; las lecturas CDP rodean la ventana del timer y añaden una envolvente de protocolo. Heap no fuerza GC ni demuestra fuga. Los observadores añaden coste y `TaskDuration` incluye parte de la instrumentación; no sumar métricas anidadas ni convertir TaskDuration en porcentaje de CPU física.

Trazas y profiler de CPU se toman en pasadas separadas a 768, zona densa diurna, normal/reducida y reposo/marcha. Los eventos X se agregan por nombre y pid:tid; duraciones inclusivas de categorías anidadas o hilos diferentes **no son aditivas**. El profiler estima self time por muestreo, no cronometra cada función. Datos crudos comprimidos quedan en `test-results/p3b10-traces/` ignorado por Git; manifiesto con tamaño/SHA256 en resultados. No incluyen screenshots ni notas reales. Abrir JSON descomprimido en el visor de Performance compatible con trazas Chrome; conservar localmente para revisión, no añadir masas de trazas al repo.

Otra pasada instrumenta temporalmente `Element.setAttribute` en la página QA durante 1.5 s, compara strings antes de escribir y restaura el método. Solo cuenta operaciones SVG; no usar sus tiempos para medir coste de producción. Las mutaciones hijo/atributo del muestreo principal no distinguen por sí solas una escritura redundante.

`node docs/qa/b10/profile.mjs --traces-only` permite renovar solo perfiles y conteos conservando la matriz ya existente. El profiler se detiene antes de transferir la traza. Añade una auditoría por navegador con 8 s extra de reposo antes de medir/contar, separada de las 144 ventanas repetidas. `analyze-traces.mjs` calcula unión temporal por nombre/hilo para evitar doble conteo del mismo evento anidado; distintos nombres/hilos siguen sin ser aditivos. Los datos finales de CPU son de esta pasada separada, no del smoke ni del primer perfil que incluía transferencia.

Sin CPU throttling. Versiones y GPU efectiva están en resultados, no asumir que la GPU del host es usada por Shell. Contextos de escritorio con viewport móvil no son Android. No hay conexión física/ADB en este runner. Las transiciones de día/noche se estabilizan antes de medir; su coste transitorio requiere una pasada específica si se desea atribuirlo.
