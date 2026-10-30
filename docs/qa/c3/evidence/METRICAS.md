# Métricas C.3

Medianas acumuladas por ventana de3s, tres repeticiones por fila. JS/estilo/layout de CDP y Paint/Layerize de trazas del renderer completo; no self-time, GPU final ni FPS. P95 es mediana de los P95 de intervalos rAF por run. Los rangos y extremos completos se conservan en summary.json/results.json; P95 de tres medianas no es una estimación estadística robusta.

| Condición | SVG | JS ms | Estilo ms | Layout ms | Paint ms | Layerize ms | P95 rAF ms | Long tasks |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|shell/normal/idle/original|154|34.980|14.175|11.640|101.321|146.395|16.700|0|
|shell/normal/idle/B|161|34.414|13.533|13.225|98.847|154.218|16.700|0|
|shell/normal/idle/simplified|159|36.970|14.829|13.319|106.574|162.044|16.700|0|
|shell/normal/moving/original|154|41.021|17.464|12.448|110.888|655.060|16.800|0|
|shell/normal/moving/B|161|35.675|15.883|11.744|93.073|697.350|16.800|0|
|shell/normal/moving/simplified|159|35.337|15.495|8.942|73.264|680.657|16.700|0|
|shell/paused/idle/original|154|20.551|1.071|4.408|41.880|77.927|16.700|0|
|shell/paused/idle/B|161|19.160|0.724|2.844|27.338|40.584|16.800|0|
|shell/paused/idle/simplified|159|19.514|0.732|2.701|28.045|47.742|16.800|0|
|shell/reduced/idle/original|154|18.600|0.081|0.220|1.491|2.848|16.800|0|
|shell/reduced/idle/B|161|19.743|0.081|0.209|1.408|3.567|16.800|0|
|shell/reduced/idle/simplified|159|20.081|0.097|0.229|1.707|3.283|16.800|0|
|shell/reduced/moving/original|154|33.461|6.900|6.178|2.009|272.428|16.700|0|
|shell/reduced/moving/B|161|34.900|7.036|6.711|1.846|288.673|16.700|0|
|shell/reduced/moving/simplified|159|32.414|6.875|6.341|2.086|265.227|16.700|0|
|edge/normal/idle/original|154|50.794|19.817|16.362|152.876|199.587|10.100|0|
|edge/normal/idle/B|161|49.825|19.466|16.554|142.779|169.903|10.100|0|
|edge/normal/idle/simplified|159|48.025|19.042|15.043|146.542|170.646|10.100|0|
|edge/normal/moving/original|154|85.133|28.109|18.628|159.250|932.510|10.100|0|
|edge/normal/moving/B|161|87.278|30.636|17.914|143.022|951.108|10.100|0|
|edge/normal/moving/simplified|159|76.309|27.836|16.197|157.111|1008.329|10.100|0|
|edge/paused/idle/original|154|27.912|0.856|2.936|30.964|62.481|10.100|0|
|edge/paused/idle/B|161|27.890|0.379|1.081|12.450|25.931|10.100|0|
|edge/paused/idle/simplified|159|29.256|0.640|2.568|27.396|46.470|10.100|0|
|edge/reduced/idle/original|154|26.515|0.097|0.226|1.444|2.815|10.100|0|
|edge/reduced/idle/B|161|27.948|0.079|0.203|1.476|2.799|10.100|0|
|edge/reduced/idle/simplified|159|29.918|0.113|0.268|1.757|3.026|10.100|0|
|edge/reduced/moving/original|154|53.099|8.698|8.959|1.971|446.748|10.100|0|
|edge/reduced/moving/B|161|60.296|10.097|11.067|1.896|487.068|10.100|0|
|edge/reduced/moving/simplified|159|49.341|9.100|9.665|1.835|437.470|10.100|0|

## Variabilidad de las tres ejecuciones

| Condición | JS min–max | Estilo min–max | Layout min–max | Paint min–max | Layerize min–max |
|---|---:|---:|---:|---:|---:|
|shell/normal/idle/original|29.704–37.100|12.469–15.227|11.452–13.713|97.626–104.155|146.391–163.197|
|shell/normal/idle/B|29.944–34.665|11.945–14.251|9.634–13.301|82.664–99.398|108.657–161.004|
|shell/normal/idle/simplified|29.301–38.298|12.091–15.447|10.012–14.536|81.731–107.575|116.425–162.732|
|shell/normal/moving/original|38.845–41.326|16.175–17.873|12.340–13.653|103.025–111.926|592.321–728.358|
|shell/normal/moving/B|33.505–45.478|14.704–18.889|9.621–13.088|87.081–104.305|687.860–795.903|
|shell/normal/moving/simplified|34.246–39.061|14.770–16.084|7.941–10.692|67.732–93.600|618.401–712.266|
|shell/paused/idle/original|20.534–21.163|0.988–1.113|4.145–5.297|38.980–44.114|73.550–78.368|
|shell/paused/idle/B|18.076–20.232|0.457–0.796|1.801–3.205|19.799–28.014|32.624–52.799|
|shell/paused/idle/simplified|18.770–20.414|0.402–0.837|1.590–3.725|14.752–29.345|24.354–56.273|
|shell/reduced/idle/original|18.136–20.035|0.080–0.083|0.211–0.226|1.431–1.645|2.839–3.247|
|shell/reduced/idle/B|17.339–21.871|0.078–0.086|0.202–0.224|1.282–1.418|3.016–3.568|
|shell/reduced/idle/simplified|18.352–23.082|0.085–0.097|0.218–0.238|1.414–3.000|2.533–3.399|
|shell/reduced/moving/original|33.203–34.182|6.834–7.044|6.010–6.470|1.875–2.186|248.069–280.912|
|shell/reduced/moving/B|32.715–44.044|6.722–8.942|6.310–8.383|1.814–2.035|236.204–328.607|
|shell/reduced/moving/simplified|31.346–32.590|6.637–6.984|6.002–6.772|2.071–2.153|260.350–287.908|
|edge/normal/idle/original|49.035–60.536|19.123–22.525|15.828–18.180|150.726–157.691|188.644–200.200|
|edge/normal/idle/B|48.866–50.960|19.091–20.335|14.070–16.692|126.507–143.762|143.882–173.106|
|edge/normal/idle/simplified|47.521–61.484|19.027–21.970|14.819–18.070|140.958–155.872|169.357–192.733|
|edge/normal/moving/original|81.904–102.802|27.343–35.541|17.475–22.747|154.517–173.121|901.144–1000.845|
|edge/normal/moving/B|75.487–87.628|25.601–31.749|15.248–19.849|133.349–148.488|924.770–970.704|
|edge/normal/moving/simplified|68.243–84.194|25.674–28.888|16.158–19.651|140.105–157.729|905.549–1019.162|
|edge/paused/idle/original|27.142–28.428|0.732–1.153|2.828–3.900|29.812–40.963|60.588–72.274|
|edge/paused/idle/B|26.983–29.559|0.273–0.411|0.832–1.348|6.916–15.590|18.405–29.186|
|edge/paused/idle/simplified|27.968–37.714|0.639–0.762|2.377–3.179|26.683–29.406|42.613–52.284|
|edge/reduced/idle/original|25.050–34.881|0.081–0.109|0.203–0.337|1.221–1.511|2.811–2.952|
|edge/reduced/idle/B|24.813–29.009|0.074–0.087|0.202–0.241|1.264–1.739|2.678–3.168|
|edge/reduced/idle/simplified|24.495–36.766|0.078–0.146|0.224–0.367|1.301–1.933|2.722–3.934|
|edge/reduced/moving/original|50.172–57.899|8.374–10.268|8.770–10.413|1.846–2.483|444.900–447.506|
|edge/reduced/moving/B|46.247–84.768|8.167–15.062|8.718–15.983|1.612–2.625|453.754–551.647|
|edge/reduced/moving/simplified|47.154–56.663|8.090–10.351|8.684–11.406|1.699–2.035|417.152–453.130|
