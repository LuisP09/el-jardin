# Impresiones de hojas — muestra D1

Desde raíz: `python -u -X utf8 docs/prototypes/leaf-prints/serve.py --port 4462` → http://127.0.0.1:4462/. Solo loopback, sin inicializar partidas, controladores del juego, service worker ni datos personales. No sirve otras rutas de producción salvo tres módulos puros usados para arte.

Elegir una hoja y un lugar no coloca: pulsa Colocar hoja. En un lugar ocupado pasa a Cambiar hoja. Retirar afecta solo al lugar seleccionado. Crear impresión cambia a huellas; Volver a editar conserva las colocaciones. Reiniciar vacía el papel. Salir/Escape descarta la sesión y devuelve el foco a la entrada. No se guarda/exporta ni hay deshacer en D1. Cinco lugares numerados/✓ y tres tipos visibles; no drag/drop.

Pruebas: `node --test tests/leaf-prints.test.mjs`; `npx playwright test --config docs/prototypes/leaf-prints/playwright.config.mjs`. Edge instalado: `$env:JARDIN_PRINTS_CHANNEL='msedge'` antes del mismo comando y retirar variable después. Seis tamaños, cuatro casos por tamaño, sin cambiar el runner del juego ni su timeout. Datos inventados y spy de Storage por contexto. Evidencia extra móvil con servidor4462: `node docs/prototypes/leaf-prints/review.mjs`. Las capturas actuales de D1 pueden regenerarse durante revisión; no tocan catálogos históricos.

Arquitectura: modelo puro, adaptador SVG, montaje/controles/dispose, launcher nativo. Diseño estático y útil con movimiento reducido; zero rAF/timers/listeners globales del componente. No copiar el CSS global de esta página a producción: una futura integración requiere adaptar host/estilos acotados y validación propia. Recursos del modelo limitados y estáticos, sin textos arbitrarios en SVG.

Fuentes: gardenIcon leaf (ovalada), variante afilada por transform (alargada), bloomSVG etapa2 sin sombra (dos hojitas). Las figuras del juego no cambian; tinta conserva geometría. No interpretar esta selección como especies botánicas reales. No filtros, máscaras, Canvas, dependencias o exportación. Sin publicación.

Revisión humana: ¿se distinguen las tres opciones?, ¿queda claro qué hace elegir frente a colocar?, ¿la tinta se distingue de las hojas?, ¿puedes editar/retirar/reiniciar/salir cómodamente? Android, TalkBack, notch y Atrás reales siguen pendientes; no inferirlos de emulación.
