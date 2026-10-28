# P2-A — herramientas, auditoría visual y catálogo

28-10-2026. Rama `codex/p2-a-playwright`, base P1-B.5 `76195eb` guardada exclusivamente después de repetir 305 pruebas y build. Esta fase queda **sin commit, push ni despliegue**. Ningún archivo de producción, estilo, mecánica, formato, arquitectura o configuración de publicación se modifica.

## Resultado y alcance real

Se preparó un servidor HTTP de QA con fixtures ficticios, recorridos declarativos, medidas DOM y 90 referencias visuales. Se utilizó el navegador conectado existente. **No se instaló ni integró un ejecutable Playwright CLI o @playwright/test**: se documenta la propuesta necesaria antes de solicitar aprobación. Las llamadas al navegador conectado tienen locators de estilo Playwright, pero no acreditan un runner autónomo en este repositorio.

Leídos AGENTS, memoria, arquitectura, sistema visual, pruebas, publicación y skill jardin-qa-android. Se revisó la [skill oficial OpenAI Playwright](https://github.com/openai/skills/blob/main/skills/.curated/playwright/SKILL.md): es un flujo CLI; su wrapper Bash usa npx y puede descargar software. No se ejecutó ese wrapper, instalador o init.

## Herramientas detectadas y Windows

| Comprobación | Resultado observado |
| --- | --- |
| Node | v24.14.1 |
| npm / npx | 11.11.0 / 11.11.0 |
| npm local | Sin dependencias |
| npm global | Solo @openai/codex 0.154.0; no CLI Playwright en PATH |
| Resolución local | playwright, playwright-core, @playwright/test y @playwright/cli no resolubles |
| Cachés examinadas | Sin navegadores en LOCALAPPDATA/ms-playwright ni instalación coincidente encontrada en caché npx examinada. No se afirma ausencia en todo el disco. |
| Navegador externo | Edge instalado en Program Files (x86); no se lanzó ni cambió su perfil |
| Shell | Git Bash disponible; PowerShell actual usado para diagnóstico |
| Navegador de QA | IAB conectado, viewport y locators disponibles; no binario npm instalado por esta fase |
| SO | Registro: ProductName Windows 10 Pro, build 26300, DisplayVersion 26H2. CIM no accesible; no se certifica la edición a partir de un nombre de registro potencialmente heredado. |

La [documentación actual de Playwright](https://playwright.dev/docs/intro#system-requirements) admite familias Node 22/24/26 y Windows 11+, Server 2019+ o WSL. Node pertenece a una familia admitida; confirmar edición de Windows antes de seleccionar el ejecutable a instalar. WSL no se considera obligatorio. El wrapper .sh necesita Bash; una invocación CLI equivalente puede usarse desde PowerShell cuando se apruebe y valide.

## Propuesta de instalación, no ejecutada

Recomendación para P2-B: **una sola vía de automatización**, @playwright/test como dependencia exclusiva de desarrollo. El [registro npm oficial consultado](https://registry.npmjs.org/@playwright/test/latest) publicó la versión 1.64.1. Propuesta fijada, sujeta a revisar nuevamente versión/requisitos al aprobar:

```powershell
npm install --save-dev --save-exact @playwright/test@1.64.1
npx --no-install playwright install chromium
```

El primer comando cambiaría package.json y crearía/actualizaría lockfile/node_modules. El segundo descargaría un navegador a la caché local; también necesita aprobación. No añade runtime al juego ni al build público. Tras instalación se comprobarían versión y disponibilidad antes de ejecutar pruebas.

Alternativa si se prefiere solo la skill CLI: el [package.json del repositorio oficial de CLI](https://github.com/microsoft/playwright-cli/blob/main/package.json) declara @playwright/cli 0.1.22, con dependencias Playwright alpha en esa revisión. **No se pudo verificar ese tag en el registro npm**: la consulta web falló y la consulta de PowerShell no resolvió el host. No recomendarla como instalación estable ya comprobada.

Comandos candidatos que deben revisarse antes de aprobar esa alternativa, sin ejecutarlos aquí:

```powershell
npm view @playwright/cli@0.1.22 version dependencies engines --json
npm exec --package=@playwright/cli@0.1.22 -- playwright-cli --help
```

El segundo puede descargar paquetes a caché npx aunque no cambie package.json. No usar @latest implícito ni instalar globalmente sin una decisión expresa. No instalar CLI y runner a la vez por inercia. P2-A no necesita detenerse en esa aprobación: el catálogo se realizó con el navegador existente.

## Entorno reproducible y evidencias

- Build servido por HTTP en 127.0.0.1:4203. No file:// para módulos/PWA. Origen exclusivo, tres claves ficticias conocidas; sin clear ni datos del jugador.
- [Servidor de QA](qa/serve-baseline.py), solo biblioteca estándar Python, validado por sintaxis y peticiones HTTP locales. [Instrucciones](qa/README.md). No forma parte de _site o precaché.
- [Recorridos](qa/recorridos.json): navegación por botones/pestañas/IDs observados. No ejecutan funciones privadas del juego. Cada escenario entra con fixture conocido; se modificaron notas y acciones solo ficticias.
- [Catálogo](qa/visual-baseline/README.md): **18 estados × 5 resoluciones = 90 imágenes JPEG**, unos 3.97 MB. [Medidas y SHA-256](qa/visual-baseline/mediciones.json); [consola](qa/visual-baseline/consola.json).
- Dimensiones de cada archivo verificadas: 320×640, 390×844, 412×915, 768×1024 y 1366×768. Se detectó JPEG nativo del proveedor y se corrigió la extensión; no se convirtió/editó la imagen. Las capturas inicialmente recortadas al redimensionar se sustituyeron por recapturas válidas. Viewport fijo para móvil y captura fullPage en escritorio evitaron el defecto de herramienta.
- Viewport restablecido, pestaña y servidor propios cerrados. Perfiles personales de Edge no se tocaron. PWA local con preview evita registro nuevo; no se validó offline instalado en esta fase.

## Pantallas y recorridos evaluados

Bienvenida inicial; jardín; mapa general/exploración; inventario; ajustes; diario con nota/borrador; confirmación de nota guardada; cuaderno/recuerdos; rincón; selector de minijuegos; postal con hojas; jardinería; río; carga protegida con JSON ficticio corrupto; ambiente pausado; sonido apagado; inicio rápido; ayuda. Las 18 tienen referencia en las cinco resoluciones.

Interacciones adicionales: cambio de pestañas, paginación de recuerdos, escribir/guardar nota, salir del campo, abrir/cerrar paneles, invitar pato/soltar barco y activar pausa ambiental. Se comprobó foco visible sólido al navegar con Tab a motion-toggle y el cambio motion-muted/aria-pressed al pulsarlo.

Las interacciones son clic/teclado con viewport móvil; el conector no ofrece en esta sesión un contexto hasTouch ni tap genuino. No se presenta esa aproximación como simulación táctil completa. La preferencia propia motionPaused se capturó y el control se comprobó; **prefers-reduced-motion del sistema operativo no se emuló**. No se cambió una preferencia del sistema.

## Hallazgos por severidad

Escala local: S1 impide usar/proteger datos; S2 dificulta lectura o acceso; S3 pulido. No se encontró un S1 reproducido en los recorridos, lo que no acredita ausencia global de fallos.

| ID | Severidad / evidencia | Hallazgo y grado de comprobación |
| --- | --- | --- |
| V01 | S2, [bienvenida 320](qa/visual-baseline/01-inicial/320x640.jpg), [carga bloqueada 320](qa/visual-baseline/14-carga-bloqueada/320x640.jpg) | **Visual confirmado:** controles del HUD del mapa/sentarse/cámara y acción del jardín quedan por encima o visibles sobre el contenido de bienvenida, compitiendo con título y mensaje. Revisar capas/estado de bienvenida en P2-C; no atribuir causa CSS concreta sin reproducir inspección. |
| V02 | S2, [selector 320](qa/visual-baseline/10-minijuegos/320x640.jpg), [postal 320](qa/visual-baseline/11-postal/320x640.jpg) | **Visual confirmado:** el cierre circular no se distingue en la cabecera larga «Un ratito para mí» a 320. El árbol accesible mantiene close-phase-two, pero no se verificó su clic en ese tamaño: no afirmar que sea funcionalmente imposible salir. Posible relación título/columna, por comprobar. |
| V03 | S3, mediciones de jardín a 768/1366 | game-rest y game-help miden 40 px de alto, por debajo del objetivo interno de 44. Confirmado por DOM; no se declara incumplimiento normativo integral. No se detectaron botones HTML menores de 44 en los paneles móviles medidos. SVG, radios, checkboxes y sliders necesitan medición específica adicional. |
| V04 | Observación de legibilidad, [jardinería 320](qa/visual-baseline/12-jardineria/320x640.jpg) | Etiquetas de los lugares de siembra y textos secundarios son visualmente pequeños. Es hipótesis de comodidad; falta tipografía/contraste efectivos y prueba con Isis. No confundir el tamaño del texto con el tamaño del objetivo táctil. |
| V05 | Límite de escritura, [diario 320](qa/visual-baseline/06-diario/320x640.jpg) | El texto de ayuda y lista de notas dejan parte del editor bajo el primer viewport. Hay scroll visible: no se clasificó como contenido inaccesible. Validar coste de desplazamiento y teclado real antes de rediseñar. |

No hubo desbordamiento horizontal de documento en las 90 mediciones ni del diálogo abierto en las muestras. Se observó un solo diálogo HTML abierto por estado; bienvenida no es dialog y V01 muestra por qué ese contador no detecta todas las superposiciones. Los cuerpos desplazables pueden tener scrollHeight mayor que clientHeight sin ser un fallo. Algunos controles abajo se alcanzaron automáticamente mediante locators, pero no se hizo un barrido manual de cada scroll en las 90 referencias.

Contraste/legibilidad se revisaron visualmente; no se instaló axe ni un analizador WCAG, ni se calculó contraste exhaustivo sobre gradientes/SVG. Foco verificado en un recorrido, no auditoría completa de teclado o lector de pantalla. JPEG no es formato adecuado para nuevos golden tests exactos.

## Diagnóstico del navegador

La consola expuesta por el conector no registró errores ni warnings durante los recorridos. No equivale a instrumentar cada pageerror, unhandledrejection, response y requestfailed: esas capturas por evento quedan para el runner P2-B. Build validó referencias locales; no se afirma que cada recurso/red/PWA haya sido inspeccionado con una traza de red completa.

Se encontraron dos problemas de **automatización**, no de la app: el nombre de acción omite «E» en móvil y el AX muestra un botón aria-pressed como checkbox aunque Playwright lo localiza como button. Se corrigieron los locators de QA a IDs observados. No son errores JavaScript ni fallos funcionales del jugador.

No se instaló Playwright, no se ejecutó tap/teclado virtual, no hubo navegador externo ni grabación de textos personales. Los fixtures pueden producir fechas localizadas diferentes del literal UTC de entrada; se mantuvieron ficticias.

## Propuesta de suite P2-B, sin implementación

```text
e2e/
  fixtures/                 # contextos efímeros, semillas y errores simulados
  specs/                    # navegación, diario, copias, jardinería, audio/PWA
  visual/                   # referencias PNG revisadas para entorno fijado
playwright.config.mjs       # exclusivo de desarrollo, futura aprobación
```

Mantener node:test actual intacto y separado: npm test sigue ejecutando tests/*.test.mjs; proponer test:e2e y test:visual solo al aprobar P2-B. El build debe ejecutarse antes del servidor de pruebas. No cambiar pages.yml en P2-A.

Primera configuración propuesta: Chromium, contextos nuevos sin perfil/storageState real, locale es-MX, timezone America/Mexico_City, deviceScaleFactor 1, cinco viewports exactos; isMobile/hasTouch en los tres teléfonos. Tablet y escritorio separados. Otro proyecto/test con reducedMotion reduce. No llamar Android real a esa emulación. Firefox/WebKit quedarían para una ampliación aprobada.

Recorridos críticos: bienvenida/salida/foco; capas y cierre con título largo; mochila y scroll; editar/cambiar/cerrar/reabrir diario; cuotas/lectura bloqueada y mensajes; restauración interrumpida y exportación normal/parcial con Blob; jardinería y permanencia al nuevo día; río y pausa; audio por gesto/silencio; PWA offline y actualización voluntaria en pruebas independientes que sí permitan service worker.

Registrar pageerror, console error/warn, requestfailed, respuestas HTTP fallidas y promesas rechazadas, sin volcar notas ni partidas. Separar recursos externos opcionales de errores del juego; no ignorar silenciosamente todos los errores de red. Usar assertions DOM y mensajes antes de comparaciones visuales.

Para PNG determinista: fijar reloj, fecha local, fixture, azar y fuentes, esperar recursos, pausar animaciones y estabilizar rAF cuando corresponda. Las referencias JPEG de P2-A son un catálogo humano, no se importan automáticamente como golden snapshots. Calibrar tolerancias y revisar diferencias, sin aceptar actualizaciones masivas para hacer pasar CI.

Propuesta de CI separada y sin deploy: node:test/build primero, luego E2E Chromium; instalar binarios solo dentro del job autorizado, publicar artefactos solo ante fallo, trace en primer reintento, video apagado inicialmente y retención 7 días. Mantener herramientas fuera de _site. Un trace contiene DOM completo: usar únicamente datos ficticios y no subirlo al repositorio.

## Política y siguiente fase

El catálogo inicial tiene presupuesto 5 MiB, una referencia por estado/tamaño y hashes. Reemplazos por revisión, sin duplicados fechados. docs/qa/.gitignore excluye crudos, videos, traces y reportes pesados; esta política no elimina archivos ajenos. No usar el commit como almacén de cada ejecución.

P2-C propuesta: corregir primero V01/V02, después V03, y evaluar V04/V05 con Isis. Reproducir cada hallazgo, añadir regresión, aplicar cambio localizado y comparar referencia antes/después. No implementado aquí.

Android físico pendiente: teclado/IME, Atrás, orientación, suspensión/retorno, objetivos táctiles reales, volumen/salida, PWA instalada/offline/descargas y preferencia de movimiento del sistema. No se declaran FPS, experiencia terapéutica o accesibilidad total a partir de capturas.

## Validación final

305/305 pruebas aprobadas; build `39d7b7aa70a4a2a4`, idéntico al de P1-B.5. Diff sin errores, servidor Python compilado y comprobado por HTTP con fixtures; 90 dimensiones JPEG y enlaces comprobados. Integridad de todos los archivos de producción/configuración/tests originales verificada contra `76195eb`. Historial previo de MEMORIA conservado. Solo documentación, herramientas de QA y referencias nuevas; P2-A sin commit/push/publicación.
