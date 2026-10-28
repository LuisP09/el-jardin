# Skills externas: evaluación, sin instalación

Fuentes consultadas el 27-10-2026. Las ramas `main` pueden cambiar: volver a revisar contenido, licencia, scripts y requisitos antes de instalar. Son instrucciones de desarrollo, no librerías del juego ni autorización para modificar su diseño o publicar.

## OpenAI Playwright

[SKILL.md oficial](https://github.com/openai/skills/blob/main/skills/.curated/playwright/SKILL.md).

Compatible con HTML/JS/SVG/Canvas y flujos de nuestra PWA. Orientada a automatización mediante `playwright-cli`, no a introducir `@playwright/test` por defecto. Su wrapper `.sh` y ejemplos `export`/`command -v` son Bash, no PowerShell.

**Adaptación Windows:** comprobar herramientas existentes y escoger entorno aprobado: wrapper en un shell compatible o invocación CLI equivalente validada en PowerShell. No afirmar que WSL sea obligatorio ni instalarlo para adoptar la skill. `npx --package` puede descargar software: aunque no cambie `package.json`, requiere aprobación previa de herramientas externas. También revisar disponibilidad de navegadores y sus binarios. No ejecutar comandos de instalación como parte de una auditoría.

**Propuesta:** seguir usando el navegador conectado disponible para revisiones interactivas; evaluar esta vía si se necesita automatización reproducible y se aprueban herramientas. No duplicar a la vez varias soluciones Playwright. No usar `file://` para comprobar service workers.

## OpenAI Skill Creator

[SKILL.md oficial](https://github.com/openai/skills/blob/main/skills/.system/skill-creator/SKILL.md).

Compatible: define carpetas con `SKILL.md`, `name`/`description` YAML, instrucciones y recursos opcionales. Ya hay una versión instalada del sistema; se utilizó como guía en P0, sin copiar o reemplazar la skill global. La versión local puede diferir de la rama pública.

**Windows:** las skills de instrucciones Markdown no necesitan adaptación. Sus helpers Python se invocan con rutas entre comillas; para texto UTF-8 conviene `python -X utf8`. El validador usa PyYAML: comprobar si está disponible, sin instalarlo automáticamente. El inicializador es opcional; se pueden crear carpetas manualmente con formato válido. `agents/openai.yaml` es metadata opcional y no hace falta para estas tres skills de instrucciones.

**Propuesta:** conservar la herramienta instalada y validar nuevas skills con su `quick_validate.py` cuando esté disponible; no instalar otra copia del sistema ni añadir dependencias al juego.

## Anthropic Frontend Design

[SKILL.md oficial](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md).

Compatible como guía de composición, tipografía y dirección visual; el documento no exige React ni un framework. Es principalmente instruccional y no requiere un shell específico por sí mismo.

**Adaptación al proyecto:** sus sugerencias de diferenciación estética deben quedar subordinadas al estilo existente, SVG, accesibilidad, Android y alcance autorizado. No inferir que el usuario rechazó una estética porque el texto de la skill describa un cliente hipotético. No aplicarla como permiso para rediseñar la app completa o eliminar tonos crema, serif o marcos existentes.

**Propuesta:** candidata opcional para una tarea visual concreta. Revisar licencia y metadatos al importarla al formato de skills del repositorio, evitando colisiones de nombre. No fue instalada ni activada para cambiar estilos en P0.

## Descubrimiento de skills propias

[Documentación oficial de Codex Skills](https://learn.chatgpt.com/docs/build-skills) describe `.agents/skills` como ubicación de repositorio y exige `name`/`description` en `SKILL.md`. Las tres skills locales siguen ese formato y usan referencias relativas a `docs/`; no necesitan paquetes o configuración global.

Desde una sesión de Codex en la raíz, buscar `jardin-persistencia`, `jardin-qa-android` y `jardin-publicacion-pwa` en el selector de skills o invocarlas por nombre. La lista de una sesión ya iniciada puede necesitar el siguiente turno o reapertura si no se actualiza. Ubicación y validador comprueban elegibilidad; la confirmación de que aparecen en una UI concreta debe declararse aparte, sin inventarla.

En P0 se comprobó el descubrimiento con el método oficial [skills/list del app-server](https://learn.chatgpt.com/docs/app-server), recargando el cwd del repositorio: las tres aparecen habilitadas sin errores. No se verificó un selector gráfico concreto. La comprobación no requiere iniciar un turno del modelo ni instalar dependencias.
