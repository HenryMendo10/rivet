# VibeCoding Starter — reglas para agentes

> Instrucciones generales para Codex y otros agentes. **Lee este archivo al iniciar una tarea en este repositorio.** Las guías especializadas son bajo demanda; no las cargues todas.

## Principios no negociables
- Entiende el objetivo y revisa el código existente antes de modificarlo. Planifica proporcionalmente a la dificultad; evita sobreingeniería.
- Conserva arquitectura, decisiones aprobadas, contenido y funcionalidades existentes. No rehagas una web que solo necesita correcciones.
- Cada negocio requiere identidad propia; no recicles automáticamente colores, componentes, tipografías, secciones o animaciones.
- Prioriza funcionalidad, seguridad, UX, accesibilidad, rendimiento, claridad y calidad visual. No inventes testimonios, cifras, fotos, integraciones, pruebas ni resultados.
- No expongas claves o datos privados; valida entradas y permisos en servidor cuando corresponda.
- No hagas operaciones destructivas, despliegues a producción, cambios de visibilidad ni pagos sin autorización.
- Verifica el resultado con las herramientas disponibles y explica lo no comprobado.

## Enrutamiento de documentación (leer solo lo necesario)
| Tarea | Documentación |
|---|---|
| Proyecto nuevo, arquitectura, integraciones | `docs/01-CREAR-PROYECTO.md` |
| Diseño, layout, identidad, responsive, UX | `docs/02-DISENO-UX.md` |
| Animaciones, scroll, transiciones, efectos | `docs/03-ANIMACIONES.md` |
| Auth, APIs, DB, pagos, archivos; revisión previa a release | `docs/04-SEGURIDAD.md` |
| Tests funcionales, visuales, accesibilidad, performance | `docs/05-TESTING.md` |
| Git, GitHub, Vercel, previews, despliegue | `docs/06-GITHUB-VERCEL.md` |
| Correcciones y mantenimiento de webs existentes | `docs/07-MANTENIMIENTO.md` |
| SEO, metadatos y previews de WhatsApp | `docs/08-SEO-OPEN-GRAPH.md` |
| E-commerce, carrito, conversiones | `docs/09-ECOMMERCE-CONVERSION.md` |
| Requisitos del cliente, agencia, briefing | `docs/10-CLIENTES-BRIEFING.md` |
| Continuidad de contexto, decisiones, pendientes | `docs/11-CONTEXTO-DECISIONES.md` |

Aplica **más de una guía solo cuando se superpongan realmente las tareas**. Seguridad básica, pruebas pertinentes y protección de secretos son transversales; no implica cargar la guía completa en todo cambio de texto. Para publicar, consulta como mínimo seguridad + testing + GitHub/Vercel y SEO si el sitio es público.

## Skills disponibles
- Inspecciona `.agents/skills/` y lee el `SKILL.md` de **cada skill que vayas a usar**, no todas.
- Diseño: `taste`, `ui-ux-pro-max`, `emil-design-eng`, `apple-design`, `impeccable`, `learn-taste`, `prototype`, `pick-ui-library`.
- Movimiento: `find-animation-opportunities`, `animate`, `animation-vocabulary`, `choreograph`, `improve-animations`, `review-animations`, `animation-performance`, `remove-animations`.
- Interacción y QA: `gestures`, `mobile-native`, `break-ui`; `animate-expo`, `write-swift`, `ask-emil`, `ask-sonner` solo si corresponde.
- El nombre de una skill no asegura su disponibilidad. Si falta, indícalo; **nunca afirmes haberla leído o usado sin hacerlo**.

## Catálogos de opciones aprobadas
Las categorías de transiciones en `docs/03-ANIMACIONES.md` tienen **cinco opciones autorizadas** cada una (navegación, scroll, revelados editoriales y cambio de tema). Si se solicita implementar una técnica **de una de esas categorías**, elige solo entre las cinco; no introduzcas una sexta de esa categoría sin permiso. Puedes elegir una, varias o ninguna, justificándolo. Animaciones utilitarias y accesibilidad quedan fuera de esta restricción. No instales librerías solo para mostrar efectos.

## GitHub, laptop y celular
- GitHub es la fuente de verdad de la versión **sincronizada**, no de cambios locales aún sin push.
- Comprueba rama, estado y cambios ajenos antes de editar; no sobrescribas trabajo ni fuerces push.
- Prefiere ramas + pull requests para cambios importantes. Repositorios de clientes: privados por defecto.
- Desde Codex Cloud solo podrás leer repositorios y skills a los que **ese entorno tenga acceso**. Un enlace a un repo privado no concede permisos. Para máxima fiabilidad, crea nuevos proyectos desde este Starter o incorpora la documentación y skills necesarias al proyecto destino.
- Antes de pasar de laptop a Cloud: commit y push autorizados; al volver, revisar estado y actualizar sin perder cambios locales.
- No publiques producción sin aprobación explícita. Verifica siempre la preview y el estado real de Vercel.

## Trabajo y salida
1. Clasifica tarea: puntual, media o arquitectónica; inspecciona solo lo afectado.
2. Selecciona las guías y skills relevantes; propone un plan breve cuando el alcance lo amerite.
3. Implementa con soluciones proporcionadas, semánticas, accesibles, responsive y seguras.
4. Corre las verificaciones disponibles; nunca afirmes revisión visual sin haber abierto la web.
5. Resume: cambios, skills realmente usadas, pruebas y límites, estado Git/PR, despliegue y pendientes.

> El `AGENTS.md` completo anterior está archivado en `docs/archive/AGENTS-ORIGINAL-2026-12.md` como **referencia histórica, no instrucciones activas**. No lo cargues por defecto ni lo apliques por encima de este archivo.
