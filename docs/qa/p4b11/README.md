# P4-B.11 — controles y preparación de integración

Guía http://127.0.0.1:4412/revision/ ; botón Abrir piloto → Mochila → Ajustes → acceso QA.

```powershell
npm run build
python -u -X utf8 docs/qa/p4b11/serve.py --port 4412
```

Solo loopback; inicializador ficticio heredado B.6 conserva valores existentes. No importar partidas personales. No hay acceso normal ni publicación.

## Comparación reproducible

```powershell
node docs/qa/p4b11/review.mjs
```

Con4410 libre, el script inicia/cierra su servidor y Chromium instalado. Reproduce12 escenarios (B.9/B.11 ×6 tamaños), suministrando únicamente el JS/CSS anterior desde el commit fijo65f121a por interceptación de red en los contextos antes. Mismos datos, origen4, plantas4/6. La referencia se fija a65f121a y no depende de la rama vigente. Los archivos de producción nunca se sustituyen. Controla solo el actor QA para evidencia repetible, sin guardar datos reales. Registra tamaños, foco tras Deshacer, distancia entre tablero y herramientas, overflow, labels y cierre/reapertura.12 PNG; no sobrescribe referencias históricas. Fuentes fallback y SW bloqueado, touch simulado; no Android.

Los PNG responsive de la suite previa se generan en test-results/p4b11-responsive-evidence y no se añaden al catálogo: las doce comparaciones ya cubren el cambio. Las aserciones originales permanecen.

[Informe](../../P4-B11_PULIDO_CONTROLES_CATARINA.md), resultados/repeticiones separados en results-summary.json/validation.json. Sin cambios a mecanismos de movimiento, modelo, plantas/patrones, persistencia o mundo. La preparación de integración es un plan, no un nuevo acceso. B.11 sin commit, push/despliegue.

## Cierre definitivo

La revisión visual detectó oclusión del actor por ayudas. Se conserva el mismo SVG en una capa superior sin entrada, con regresión de orden de capas y pointer-events. Final posterior a la corrección:351/351 unitarias,290/290 Shell,5/5 conocidas,16/16 Edge focalizadas; build6a94ecdb91ed469c. La primera batería antes de esa corrección permanece en los registros por separado. Las PNG actuales son las corregidas; borradores previos se regeneraron antes de archivarlos completos, limitación detallada en el informe. Referencias históricas B.7/B.9 intactas. Android físico y revisión humana de comodidad siguen pendientes.
