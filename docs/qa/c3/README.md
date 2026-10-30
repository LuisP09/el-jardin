# C.3 — comparación del río real

Solo QA local con datos ficticios. No ejecutar la siembra `/qa/river` en un origen con partidas reales.

1. `npm run build`
2. `python -X utf8 docs/qa/c3/serve.py --port 4250`
3. Abrir `http://127.0.0.1:4250/qa/river?river-pilot=1`, entrar al río y pulsar «Río B · QA». Ahora selecciona B simplificada. Original sigue predeterminado y vuelve al reabrir. No se guarda la selección.
4. Galería triple: `http://127.0.0.1:4250/comparison/`.

## Repetir evidencia

Con tests cerrados, build actualizado y sin otra medición simultánea:

```powershell
node docs/qa/c3/run.mjs
node docs/qa/c3/summarize.mjs
```

El instrumento deriva de C.2, usa Playwright ya instalado y servidor efímero loopback4246. Mide el controlador real, no la página de prototipo. B anterior se obtiene del módulo congelado `river-scene-c2.mjs`, extraído de24bbf1a y servido mediante intercepción **solo en el navegador de QA**. Los demás módulos y CSS son los mismos de la rama. No hay tercera variante pública, ruta de persistencia ni renderer nuevo. Hash del módulo de referencia en results.json.

Tres versiones × cinco estados (reposo/marcha normal, pausa, reposo/marcha reducida) × tres repeticiones × Shell/Edge =90 ventanas de3s. Orden rotado original/B/simplificada, B/simplificada/original, simplificada/original/B. Condiciones, versiones, hashes, datos crudos y trazas representativas en evidence/results.json y summary.json; las trazas gzip grandes quedan ignoradas en test-results/p3c3-traces.

36 capturas completas y36 recortes del mapa de la actividad real: tres versiones × tres tamaños × pausa/reducido × dos navegadores. Mismo fixture, avatar, barco/patos y tiempo CSS10000ms. Fijar animaciones es solo preparación de capturas, no cambio al controlador. No sobrescribir C.1/C.2.

Métricas de CDP son del renderer completo, incluido mundo detrás del modal y observadores, no self-time del río. Intervalos rAF no equivalen a FPS presentados. Paint/Layerize son unión de intervalos por categoría, no composición GPU final. Shell software y Edge con GPU se informan separados. Emulación/suspensión sintética no validan Android físico. No instalar navegadores ni publicar para ejecutar esto.

Los recortes aíslan el río para comparar arte con fase exacta; el mundo detrás del modal continúa vivo y su apariencia de fondo no se usa como oráculo de píxeles.
