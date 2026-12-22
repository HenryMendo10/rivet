# 06 — GitHub, Codex Cloud y Vercel

## Source of truth y ramas
GitHub refleja únicamente lo confirmado/subido. En laptop consultar `git status` antes de `pull` y `push`; resolver cambios locales sin pisarlos. En Codex Cloud verificar repo, rama y permisos. Usar ramas descriptivas + PR para trabajos importantes; commits en español si es convención del proyecto.
No forzar push ni borrar ramas de terceros sin autorización.

## Desde celular
- Abrir Codex Cloud y seleccionar el **repositorio del proyecto**, no el Starter salvo que se modifique la biblioteca.
- Leer su `AGENTS.md`, docs pertinentes y skills disponibles localmente o de repos con acceso concedido.
- Para nuevos proyectos es más robusto crear desde el repo plantilla con `AGENTS.md`, `docs` y `.agents/skills` incluidos.
- Si es repo existente, incorporar una vez los documentos/skills necesarios o configurar acceso seguro. **El simple link a un privado NO significa acceso.**
- Pedir corrección en rama; revisar PR desde celular; aprobar merge; seguir el estado en Vercel.
- Al regresar a laptop, verificar cambios antes de actualizar.

## Vercel y entornos
1. Confirmar framework, comandos build, output, región y variables necesarias.
2. Vincular repositorio a Vercel o usar CLI cuando exista autorización.
3. Generar **Preview** para revisión. No asumir que cada push se publica en producción.
4. Confirmar que variables secretas residen en configuración del proyecto, no en cliente/repo.
5. Revisar logs de compilación y URL real, navegación, recursos, forms y OG.
6. Publicar a producción **solo con autorización explícita** y después de pruebas/seguridad.
7. Tras publicación, comprobar página real, errores de runtime, links, HTTPS y rollback disponible.

## Comandos orientativos (solo cuando encajen)
`git status` → `git fetch` → revisar diff → commit → push → PR; `vercel` para preview, `vercel --prod` solo con autorización. Los detalles dependen del repo y de permisos del agente.

## Protección comercial
Cliente nuevo = repo privado por defecto. No copiar código y datos entre clientes sin permiso. Evitar que un despliegue preview exponga datos reales. No modificar dominios, DNS, facturación, configuraciones de acceso o deploy production sin autorización.
