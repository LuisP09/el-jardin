# Mecánicas implementadas

## P4-B.7 — El caminito de la catarina (piloto de sesión)

Acceso exclusivamente local/QA desde Ajustes; sin destino ordinario, guardado, recompensas o desbloqueos. Componer en9 lugares con Girasol, Margarita, Hojas verdes y Plantita. Elegir tipo y tocar coloca/cambia; Mover planta usa origen/destino y permite intercambio; Retirar vacía un lugar. No exige arrastrar. Todos son botones con alternativa por teclado.

El orden de colocación determina visitas; mover conserva el turno de la planta, retirar elimina su waypoint. Ideas de camino: línea3, curva6, zigzag6 y ronda/círculo aproximado de8 plantas con vuelta al primer lugar (9 visitas). Ideas usan el tipo elegido y se pueden editar. Un paseo finito camina con pausas cortas; cambiar composición replantea desde la posición visible, sin otra catarina. Pausa/reanudación/visibilidad y paso discreto en reducido. Volver a empezar vacía la sesión; salida textual y Escape devuelven a Ajustes. No cambia jardinería normal ni el mundo. [Detalle](P4-B7_CATARINA_CAMINOS.md).

Inventario del comportamiento actual, no una lista de funciones por construir. Fuentes: controladores y archivos `*-core.js` enlazados desde [ARQUITECTURA.md](ARQUITECTURA.md).

## Principios

Juego personal en español para Isis. Exploración, creación y compañía opcionales; no hay enemigos, puntuación, rachas, derrotas ni cuidados obligatorios. Se puede salir de una actividad sin terminar. No promete tratamiento ni mide el estado emocional.

## Mundo y navegación

- Mundo de 3000×2000 con seis regiones, cámara, minimapa y mapa general. Destinos: girasoles, margaritas, estanque, buzón, observatorio, taller, cine, invernadero, visitantes, río y momentos compartidos.
- Toque sobre terreno libre: recorrido directo si es transitable, con rodeos locales del agua. Elegir un destino conserva la navegación por senderos. No confundir ambos tipos de ruta.
- Flechas/WASD, cruceta táctil y tecla E o botón de interacción. Isis cambia de orientación y puede sentarse con Luci; moverse termina la postura sentada.
- Luci acompaña, señala encuentros cercanos y ofrece conversación contextual. Los mensajes están en una franja plegable fuera del mapa.

## Plantas, encuentros y permanencia

| Mecánica | Reglas actuales |
| --- | --- |
| Parterres | Dos de ocho espacios. Girasol/margarita: semilla (1), brote (2), flor (3). Plantar ocupa un espacio vacío; regar avanza hasta 3. No hay espera ni marchitamiento. |
| Ciclo diario | Nueva fecha local posterior: vacía parterres y `finds`. Primera asignación de fecha conserva plantas; retroceder el reloj no vuelve a reiniciar. Los encuentros rotan entre 24 posiciones y son estables durante el día. |
| Encuentros | Mariposa, hoja, piedra, deseo, caracol, pluma, pétalos, constelación, paseo de mariposa y sobre. Incluyen observación, elecciones o creación; el paseo tiene tres posiciones y puede repetirse. |
| Invernadero | Tres semillas, seis combinaciones sin importar el orden y tres etapas. Repetir mezcla no duplica ni reinicia la flor especial. Permanecen entre días. |
| Visitantes | Miso disponible; Nube se asoma con una flor abierta, incluyendo invernadero; Brisa con maceta/farol. Acompañar o acariciar registra la visita. No se alimentan. |
| Decoración | Hasta 30 macetas, faroles, bancas o piedras; colocar, traer junto a Isis y quitar. Persiste. |

El reinicio no borra notas, decoración, recuerdos permanentes ni progreso de `phase2`. Ver [PERSISTENCIA.md](PERSISTENCIA.md) para el contrato exacto.

## Actividades y minijuegos

- **Ventanas del jardín:** apartar doce hojas o revelar toda la postal; tres paisajes, selección distinta del anterior y recuerdo opcional.
- **Un ramo escondido:** tres coincidencias del objetivo entre 9 o 16 elementos; nueva distribución y objetivo variable. Elegir otro tipo no penaliza.
- **El sendero de Luci:** secuencias de 3, 4 o 5 luces. Ayuda visible por defecto o modo de memoria; pistas y cambios de ayuda conservan avance.
- **Nubes de paso:** nombre opcional de hasta 80 caracteres, temporal. Se descarta al soltar/salir; no entra en partidas ni copias.
- **Pétalos y constelaciones:** composición libre con posiciones y propuestas variables. El estanque ofrece ondas y sugerencias de observación.
- **Taller, observatorio y cine:** dibujo libre, estrellas con mensajes, escenas ilustradas y lista local editable de películas. Las escenas no son videos alojados.
- **Buzón:** 24 notas incluidas en código y frase personal. No es un sistema para enviar mensajes entre teléfonos.

## Río, recuerdos y escritura

- Río independiente con movimiento entre orillas mediante puente y tres hallazgos. Barcos y patos flotan en una capa de agua anterior al puente; Isis se dibuja después. Hasta cinco patos persistentes; los barcos animados son temporales y el contador se conserva.
- Cuaderno paginado reúne flores, visitantes, hallazgos, momentos y recuerdos. Algunos recuerdos pueden colocarse/recogerse del mundo sin perder propiedad; página elegida conservada durante la sesión.
- Momentos: picnic, cine y ramo, con paletas/detalles y exportación PNG. Mi rincón: banca con ubicación, tema, flores/luces y recuerdos próximos.
- Notas personales: borrador automático, guardar, editar y quitar; deshacer la última eliminación antes de salir de la sección. No existe papelera permanente ni sincronización.
- Inicio permite seguir paseo, jugar o escribir. Clima, día/noche, sonido y pausa son elecciones del jugador. `Probar juntos` es una guía opcional, no seguimiento analítico.

## Pendiente, no implementado

Papelera permanente, búsqueda de notas, nuevas historias y simplificación de mochila son propuestas del [ROADMAP.md](ROADMAP.md). No atribuirlas al juego actual.


## P4-B.2 — experiencia exclusivamente QA

«Un claro de alas» puede abrirse desde Ajustes con gate explícito local de preview; no es un desbloqueo ni destino del jardín. Elegir girasol/margarita, invitar una mariposa, cambiar posadero durante vuelo, observar, pausar, reiniciar y salir. Modelo de sesión reutilizado de B.1: cada reapertura empieza en reposo. Sin premios, consumo, temporizadores de éxito, sonido o progreso guardado. Movimiento reducido omite el vuelo; la pausa del jardín tiene prioridad sobre reanudar localmente. No sustituye el encuentro o paseo de mariposa existente. [Activación, arquitectura y evidencia](P4-B2_PILOTO_CLARO_ALAS.md).

## Piloto QA P4-B.9 — composición ampliada

Nueve lugares conservados; siete plantas y seis patrones, todos de sesión. Deshacer revierte una edición válida (colocar/cambiar/mover/retirar/patrón). Reiniciar recorrido conserva plantas; Vaciar tablero elimina composición. Editar mantiene destino actual si existe, resuelve el siguiente restante al retirar y replantea desde pose visible. Reducido sigue por pasos voluntarios. No afecta jardinería diaria ni añade progreso/recompensas. [Reglas exactas](P4-B9_EXPANSION_CATARINA.md).

## P4-B.11 — controles del piloto, reglas conservadas

Mover/intercambiar mantiene tres selecciones: herramienta, origen y destino. Casillas anuncian Mover aquí/Intercambiar/Origen; cancelar selección no edita la composición. Se conserva regreso automático a colocar, ahora confirmado con el tipo elegido. Deshacer sigue con una profundidad; foco vuelve al tablero. Flechas recorren casillas sin modificar ruta/movimiento. Siete plantas, nueve lugares/seis patrones y todo el modelo B.9 intactos. [Diagnóstico y plan de integración no implementado](P4-B11_PULIDO_CONTROLES_CATARINA.md).

## P4-B.12 — acceso normal a catarina

Mis cosas→Minijuegos→El caminito de la catarina funciona sin flags. Las reglas aprobadas de B.11 permanecen íntegras; solo cambian acceso/salida normal. Volver a Minijuegos/Escape devuelven a tarjeta y scroll. Reapertura vacía, sin progreso/recompensas/guardados. QA sigue en Ajustes con su retorno propio. Otras cuatro actividades y selector de Luci conservan sus reglas. [Detalles](P4-B12_INTEGRACION_CATARINA.md).

## P4-C.2 — Miradas de cerca, solo QA

Acceso optativo en Mochila → Ajustes con activación local explícita. Cuatro detalles aprobados: pétalos/corazón de girasol, centro de margarita y nervaduras de hoja. Selección, conjunto, encuadre cercano con referencia simultánea, cambio conservando vista, reinicio y salida a Ajustes. Experiencia estática, sin tiempo, fracaso, recompensas o persistencia. No modifica catarina ni río. [Uso y límites](P4-C2_PILOTO_MIRADAS.md).

## P4-C.4 — Miradas de cerca, entrada normal local

Después de reproducir y corregir la respuesta silenciosa de Elegir detalle y superar el punto de validación QA, Miradas se incorpora localmente en Mochila → Mis cosas → Minijuegos. Elegir detalle abre un modo explícito; elegir una opción devuelve la observación y permite ampliar directamente. Volver a observar cancela la elección; Reiniciar conserva su comportamiento original. Cierre/Escape normal vuelven a la tarjeta/scroll, QA vuelve a Ajustes. Los cuatro detalles, contexto, encuadres y ausencia de animaciones/persistencia/recompensas se conservan. [Contrato y evidencia](P4-C4_CORRECCION_INTEGRACION_MIRADAS.md).


## P4-D.5 — piloto QA de impresiones

Piloto optativo solo en Ajustes con leaf-prints-pilot=1 y preview local. Tres hojas y nueve lugares: toque coloca, hoja selecciona, destino mueve/intercambia, paleta cambia, Quitar/Cancelar; tinta reversible, reset/salida. Sin progreso, guardados, recompensas o tarjeta normal. Doce sigue exclusivamente comparativa del demo. [Alcance y evidencia](P4-D5_PILOTO_IMPRESIONES.md).

Retorno QA de Impresiones: conserva scroll cuando sigue siendo viable; tras cambios de orientación/safe areas ajusta únicamente lo necesario con nearest/instant para dejar el acceso enfocado totalmente visible. Estado efímero, sin animación ni preferencia guardada.


## P4-D.7 — navegación normal de Impresiones

Impresiones de hojas se habilita localmente en Mochila → Mis cosas → Minijuegos. Conserva tres hojas/nueve lugares y todas las operaciones aprobadas, sin guardados/recompensas/exportación. Botón/Escape normal vuelven a Minijuegos, QA a Ajustes. Reapertura vacía, mismas reglas D.5; doce solo comparativa del prototipo. Ninguna mecánica de otras actividades cambia. [Informe](P4-D7_INTEGRACION_IMPRESIONES.md).

P5-C.5: en Impresiones, Quitar y Cancelar se muestran solo con una hoja seleccionada; en Catarina las herramientas de edición se abren desde «Editar plantas». Las operaciones y reglas no cambian. Véase P5-C5_INTEGRACION_CONTROLES_MOVILES.md.
