---
name: jardin-publicacion-pwa
description: Preparar o verificar una publicación de El jardín de Isis en GitHub Pages con compatibilidad PWA, Actions y archivos públicos. Ejecutar una publicación solo con autorización vigente del usuario; invocar la skill no la concede.
---

# Publicación PWA del jardín

## Autorización y contexto

Leer `AGENTS.md`, `MEMORIA.md` y [PUBLICACION.md](../../../docs/PUBLICACION.md). Distinguir preparar, verificar y publicar. Sin autorización explícita para la entrega actual, hacer comprobaciones locales/lecturas permitidas y detenerse antes de push a `main`, merge o workflow de despliegue.

No instalar `gh`, dependencias ni herramientas. Usar conectores suficientes o medios disponibles según la sesión. No sobrescribir cambios ajenos, forzar historial ni publicar notas privadas. El build local no es un despliegue.

## Procedimiento

1. Confirmar rama, diff, alcance autorizado y SHA que se pretende publicar. Conservar trabajo ajeno; no incluir todos los archivos sin revisar.
2. Validar según [PRUEBAS.md](../../../docs/PRUEBAS.md): pruebas pertinentes, `npm test`, `npm run build`, sintaxis y diff. Comprobar listas de archivos públicos en build/worker y subcarpeta `/el-jardin/`; documentación y skills no van en el precaché.
3. Preparar resultado revisable y comunicar límites relevantes. Si no hay permiso vigente, entregar estado local sin ejecutar la siguiente etapa.
4. Solo con autorización, realizar la integración/publicación acordada. Identificar la ejecución de Actions por SHA, comprobar `build` y `deploy`. Ante fallo, leer diagnóstico y corregir únicamente dentro del alcance; no reintentar indefinidamente ni ampliar permisos para sortearlo.
5. Comparar módulos públicos cambiados y worker con el build desplegado evitando caché antigua; considerar CRLF/LF antes de atribuir una diferencia. Confirmar hash público y flujo de actualización voluntaria, sin borrar almacenamiento.
6. Verificar un flujo relevante en la versión pública sin usar notas reales. La actualización debe guardar antes de recargar; las actividades temporales pueden reiniciarse como explica la interfaz.

## Cierre y validación

Declarar publicado solo tras Actions correcto y archivos públicos comprobados. Registrar en memoria SHA funcional, enlace de ejecución, versión de caché, comprobaciones y pendientes reales. Los commits solo documentales no cambian el SHA funcional de referencia.

Si faltan acceso, red o verificación, informar qué se completó y qué no; no afirmar despliegue terminado. La recuperación de una publicación también requiere revisar compatibilidad y autorización: no hacer reset/force-push ni asumir que volver al código anterior recupera partidas.
