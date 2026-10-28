# Publicación PWA y GitHub Pages

Este procedimiento documenta el flujo existente; no autoriza ejecutarlo. P0 queda local en rama independiente y no activa despliegues. La última versión pública comprobada y sus evidencias se consultan en [MEMORIA.md](../MEMORIA.md), sin repetirlas como estado dinámico aquí.

## Infraestructura

- Repositorio: https://github.com/LuisP09/el-jardin
- Público: https://luisp09.github.io/el-jardin/
- Workflow: `.github/workflows/pages.yml`. Push a `main` y ejecución manual publican; pull requests a `main` ejecutan verificaciones sin deploy.
- Build comprueba sintaxis y pruebas, prepara `_site/`, configura Pages y sube artefacto. Deploy utiliza permisos `pages: write`, `id-token: write` y entorno `github-pages`.
- `_site/` está ignorado. No necesita credenciales API dentro del juego. No confundir acceso Git existente con autorización del usuario para publicar.

## Preparación local

1. Leer autorización y alcance; revisar rama, diff y cambios ajenos. Sin autorización, limitarse a preparar una entrega local y señalar lo pendiente.
2. Ejecutar `npm test`, `npm run build`, sintaxis afectada y `git diff --check`; registrar resultados. Revisar escenarios pertinentes de [PRUEBAS.md](PRUEBAS.md).
3. Si hay archivos públicos nuevos, comprobar listas de build y worker, pruebas offline y workflow. No incluir `docs/`, `.agents/`, notas reales, secretos ni herramientas de desarrollo en el sitio generado.
4. Revisar compatibilidad de partidas, copias y recursos relativos bajo `/el-jardin/`. Guardar evidencia sin datos personales.

## Publicar solo con autorización vigente

Preparar commit con alcance revisado y subir/integrar a `main` únicamente según lo autorizado. No forzar historial ni incluir cambios ajenos. La selección de una skill o una aprobación pasada de otra versión no autoriza una nueva publicación.

Comprobar la ejecución asociada al SHA funcional exacto, no solo la última ejecución listada. Si falla, inspeccionar logs y reparar únicamente dentro del alcance; no lanzar reintentos indefinidos ni alterar permisos para esquivar fallos. GitHub CLI es opcional y actualmente no es requisito del proyecto: usar un conector suficiente, interfaz o API de lectura según disponibilidad. No instalar `gh` automáticamente.

## Verificación posterior

- Confirmar `build` y `deploy` exitosos para el commit correcto.
- Comprobar archivos públicos modificados y worker generado sin depender de una pestaña controlada por caché antigua. Normalizar CRLF/LF al comparar código cuando corresponda.
- Verificar que la versión de caché pública corresponde al artefacto de ese build. Puede diferir del hash local por finales de línea; un hash diferente por sí solo no demuestra un fallo.
- Abrir la app, aplicar la actualización voluntaria y comprobar un flujo relevante. No tocar notas reales para validar el diario.
- Registrar SHA funcional, URL de Actions, resultado público y limitaciones en memoria. Un commit posterior solo documental no es una nueva versión funcional.

## Contrato offline/actualización

`sw.js` precachea una versión completa con prefijo ligado al scope para aislar repositorios del mismo dominio. Activa `skipWaiting` por mensaje; el usuario aplica la actualización. `pwa.js` registra con `updateViaCache: 'none'`, ofrece comprobación manual/automática y emite `garden-before-update` antes de recargar. Dibujo y postal en curso pueden perderse al recargar; el guardado de paseo/diario debe vaciarse antes.

Instalación Android desde HTTPS; dentro de la app: Mi mochila → Ajustes → Instalar / actualizar. No recomendar borrar datos del sitio como actualización normal: puede borrar partidas. Primera carga necesita red; fuentes externas tienen respaldo local.

## Recuperación

Ante una regresión pública, identificar commit y datos afectados, preservar copias y proponer un cambio correctivo o reversión no destructiva. No hacer reset/force-push ni desplegar una versión anterior que no entienda partidas nuevas sin revisar compatibilidad y autorización. Un rollback de publicación no restaura automáticamente `localStorage`.
