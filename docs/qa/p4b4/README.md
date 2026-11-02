# P4-B.4 — correcciones del piloto

[Informe](../../P4-B4_CORRECCIONES_CLARO_ALAS.md). [Comparador](comparison.html). Los PNG de antes se enlazan desde B.3 y permanecen intactos; los nuevos se separan en shell/evidence y edge/evidence.

- `review.mjs`: conserva las comprobaciones B.3, incluida la condición de cierre dentro de safe rect, y añade combinaciones de insets/texto largo/texto200/reducido y un muestreo acotado de mutaciones en reposo.
- `shell/review.json` / `edge/review.json`: datos observados y errores, tamaños CSS, foco y limpieza de cinco ciclos sin recarga. No son métricas FPS ni Android físico.
- `validation.json`: resultados iniciales y repeticiones de las suites, archivos protegidos y limitaciones.
- Las15 regresiones adicionales están en `tests/e2e/clear-wings-accessibility.spec.mjs`; las329 unitarias y 235 E2E anteriores se conservan.

Desde la raíz, en serie con las herramientas ya disponibles:

```
npm test
npm run test:e2e
npm run test:e2e:headed
npm run test:e2e:known
npm run build
node docs/qa/p4b4/review.mjs
node docs/qa/p4b4/review.mjs --edge
```

El guion inicia/cierra solo su servidor4360 y navegador. El primer recorrido usa vuelo nativo; capturas/control posterior usa playbackRate0 y finish, sin modificar producción. CDP Emulation.setSafeAreaInsetsOverride cambia env; se comprueban los valores resultantes. Texto200 duplica los tamaños calculados de los elementos, no sustituye la escala del sistema, zoom, TalkBack ni notch real. El muestreo de 500 ms nominales en reposo es solo del componente; no es otro perfil del jardín.

Para ver el comparador por HTTP local: `python -u -X utf8 docs/prototypes/clear-wings/serve.py --port 4362`, luego http://127.0.0.1:4362/docs/qa/p4b4/comparison.html. No se añade al build/precaché público.

Android físico, aprobación de Isis/usuario, consumo/batería, suspensión real y TalkBack siguen pendientes. Solicitar la implementación B.4 no equivale a aceptar el resultado visual ni autorizar publicación.


## Resultado registrado

329 unitarias aprobadas. Suites completas: Shell245/250 y Edge245/250, con incidencias C2/V01 y una igualdad temporal del selector del río. Repeticiones acotadas5/6 y4/5; no se declara resuelto. Los40 casos del claro por canal pasan;36/36 comprobaciones adicionales por canal,68 PNG y5 conocidas por navegador. Consultar el informe para causas confirmadas, incertidumbre y trazas. Conservar QA; no publicar.
