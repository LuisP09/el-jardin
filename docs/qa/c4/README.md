# C.4 — aceptación acotada del río

Solo datos ficticios, herramientas instaladas y ejecución local. Original sigue predeterminado; no se modifica producción. C.3 guardada en e8a5fbf.

## Evidencia reutilizada

Las capturas C.3 de320/390/768, originales/simplificadas, siguen siendo válidas porque los archivos de producción son idénticos. C.2/C.3 conservan sus datos/trazas y errores iniciales. No se regeneran ni sustituyen referencias históricas.

## Comprobación visual adicional

```powershell
npm run build
node docs/qa/c4/accept-visual.mjs
```

Seis capturas completas y seis recortes: original/simplificada ×320/390/768. Actividad real con un barco y dos patos; pausa, fase CSS6000ms, barco situado antes del puente (C.3 a10000ms mostraba su ocultación legítima bajo él). Misma escala/fondo/posición, sin inventar otra variante. No es Android físico.

## Diagnóstico de pausa Edge — límite fijado

```powershell
node docs/qa/c4/pause-edge.mjs
```

Solo Edge instalado con ventana,390×844, original/simplificada. **18 ventanas de3s**, sin ampliar a movimiento, otros viewports o batería general:

1. c3-match: reproduce foco nativo tras último botón/scroll y espera1.8s de C.3.
2. settled-focus: mismo controlador, foco en mapa y espera4s; controla conjuntamente foco/scroll/estabilización, no separa causalidad de cada factor.
3. hidden-world: condición2 más visibility:hidden temporal sobre .game-stage, exclusivamente en página QA. Conserva layout y los bucles reales; elimina su pintura visible/fondo del diálogo como diagnóstico. No representa la experiencia normal ni es una optimización de producción.

Tres pares AB/BA/AB por condición. Ninguna preferencia QA en partidas. Hashes, foco, scroll, animaciones, raíz de layout y nodos Paint registrados. Raíces múltiples en un evento no permiten repartir su duración entre nodos. JS/CDP son totales de renderer; Paint/Layerize no son FPS/GPU final. Las trazas representativas gzip se guardan ignoradas en test-results/p3c4-traces.

Justificación: C.3 reportó costes de pausa superiores frente a B antigua de7 nodos, pero no mayores layout/Paint frente al original. Se comprueba específicamente si original/simplificada mantienen diferencias en condiciones normales y controladas. No se vuelve a medir B antigua ni se crea otra variante. Si no se obtiene atribución concluyente con este límite, se documenta y se cierra la investigación sin más benchmarks del río.

Ejecutar estos instrumentos **después** de las suites, sin benchmarks simultáneos. No instalar dependencias/ADB ni exponer red LAN. Android físico requiere una sesión accesible y autorizada; no se sustituye por estas herramientas.
