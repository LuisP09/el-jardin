# El jardín de Isis — instrucciones del proyecto

## Contexto y fuentes

- Juego web/PWA en español, prioritariamente para Android. Usa HTML, CSS, JavaScript nativo, SVG, Canvas y Web Audio; no requiere dependencias npm.
- Lee [MEMORIA.md](MEMORIA.md) antes de modificar el proyecto, especialmente antes de cambios importantes. Conserva su historia y consulta el estado de publicación vigente.
- Lee solo la documentación pertinente: [arquitectura](docs/ARQUITECTURA.md), [mecánicas](docs/MECANICAS.md), [persistencia](docs/PERSISTENCIA.md), [sistema visual](docs/SISTEMA_VISUAL.md), [pruebas](docs/PRUEBAS.md), [publicación](docs/PUBLICACION.md) y [roadmap](docs/ROADMAP.md).
- La documentación describe el estado comprobado; el roadmap propone trabajo. Si el código y un documento discrepan, investiga y comunica la diferencia antes de asumir una regla.

## Alcance y protección del trabajo

- Revisa `git status` antes de editar y respeta cambios locales ajenos. Trabaja en una rama independiente cuando corresponda, sin resetear, limpiar ni sobrescribir trabajo existente.
- Distingue diagnóstico, propuesta, implementación y publicación. Una solicitud de auditoría no autoriza implementar sus recomendaciones.
- Prefiere cambios pequeños y localizados. No reescribas módulos funcionales, cambies mecánicas o migres de motor/framework fuera del alcance autorizado.
- No instales dependencias ni herramientas externas sin aprobación. No elimines archivos o información histórica ni ejecutes cambios destructivos sin autorización específica.
- No edites `_site/` como fuente: es salida generada de `npm run build`.

## Contratos que se deben preservar

- Conserva partidas `isis-game-v2`, lectura de partidas antiguas y copias `isis-garden` versión 1. Consulta normalizadores y pruebas antes de cambiar formatos, límites o identificadores.
- El reinicio diario afecta parterres y hallazgos del día. Conserva notas, flores especiales, decoración y recuerdos permanentes; no adelantes el reinicio al abrir un diálogo.
- Los datos son locales al origen. No presentes cartas, notas o copias como sincronización entre teléfonos.
- No copies notas personales, partidas reales o información sensible a documentación, capturas ni fixtures. Usa datos inventados y un origen de prueba separado.

## Experiencia y diseño

- Mantén el español, la identidad del jardín, girasoles, margaritas y arte existente. Reutiliza componentes, iconos y estilos antes de crear variantes.
- Respeta movimiento reducido, pausa, activación voluntaria del sonido y salida libre de las actividades. Evita rachas, penalizaciones, cuidados obligatorios y promesas terapéuticas.
- Prioriza controles táctiles cómodos, lectura y navegación por teclado; comprueba que los mensajes no tapen el juego.

## Validación de una entrega

- Ejecuta las pruebas pertinentes al comportamiento afectado; añade regresiones cuando corrijas un fallo significativo.
- Antes de entregar cambios del proyecto ejecuta `npm test` y `npm run build`. Comprueba también la sintaxis de los módulos JavaScript modificados y `git diff --check`.
- Para cambios visuales o de entrada, revisa tamaños móviles, foco, salida y preferencias; aporta evidencia sin datos personales. Consulta la matriz de [PRUEBAS.md](docs/PRUEBAS.md).
- Para nuevos archivos públicos verifica su inclusión en `scripts/build.mjs`, `sw.js`, pruebas offline y workflow cuando corresponda. Documentación y skills de desarrollo no deben añadirse al precaché del juego.
- No cambies pruebas únicamente para aceptar una regresión. Distingue simulación, navegador y Android real; informa las comprobaciones no realizadas y los bloqueos.

## Documentación y entrega

- Actualiza `MEMORIA.md` en cada entrega que cambie código, contenido, diseño, configuración o estado de publicación: resumen vigente y entrada breve con fecha, cambio, validación y estado local/publicado. Conserva las entradas históricas.
- Actualiza el documento temático cuando cambie su contrato; evita copiar el mismo historial a todos los archivos. No marques recomendaciones como implementadas.
- Resume qué cambió, por qué, validación, límites y qué queda local. Las skills del repositorio están en `.agents/skills/`; su alcance no amplía la autorización de la tarea.

## Publicación

- Trabaja en local y publica solo cuando el usuario lo autorice expresamente. Un push a `main` activa Pages: no lo uses como respaldo de cambios locales.
- No hagas push a `main`, merge hacia esa rama ni ejecutes despliegues sin esa autorización. La skill de publicación tampoco la concede.
- Comprueba GitHub Actions y los archivos de la versión pública antes de declarar completo un despliegue. No atribuyas una nueva publicación a un build local.

Estas instrucciones conservan los acuerdos previos del proyecto. Las instrucciones posteriores del usuario tienen prioridad dentro de las reglas de la sesión.
