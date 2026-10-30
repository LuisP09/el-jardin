# Edge pausa — comparación acotada C.4

Cada fila: tres ventanas de3s. Medianas/rangos de renderer completo; no FPS. P95 rAF es la mediana de los P95 por run.

| Condición/variante | JS ms | Estilo ms | Layout ms | Paint ms | Layerize ms | P95 rAF ms |
|---|---:|---:|---:|---:|---:|---:|
|c3-match/original|23.178|0.822|2.922|34.511|68.453|10.100|
|c3-match/simplified|22.511|0.681|2.412|27.367|53.658|10.100|
|settled-focus/original|20.705|0.000|0.000|0.000|0.417|10.100|
|settled-focus/simplified|21.274|0.000|0.000|0.000|0.413|10.100|
|hidden-world/original|21.411|0.000|0.000|0.000|0.399|10.100|
|hidden-world/simplified|20.732|0.000|0.000|0.000|0.402|10.100|

## Rangos min–max (tres repeticiones)

| Condición/variante | JS | Estilo | Layout | Paint | Layerize |
|---|---:|---:|---:|---:|---:|
|c3-match/original|22.771–33.620|0.776–1.002|2.707–3.837|29.031–46.024|55.848–89.131|
|c3-match/simplified|21.572–24.635|0.513–0.962|1.943–3.474|21.824–42.215|43.373–86.789|
|settled-focus/original|20.377–26.381|0.000–0.000|0.000–0.000|0.000–0.000|0.399–0.419|
|settled-focus/simplified|20.356–21.417|0.000–0.000|0.000–0.000|0.000–0.000|0.406–0.418|
|hidden-world/original|20.697–23.958|0.000–0.000|0.000–0.000|0.000–0.000|0.396–0.401|
|hidden-world/simplified|20.305–23.818|0.000–0.000|0.000–0.000|0.000–0.000|0.400–0.405|
