# 11 — Contexto persistente y decisiones

**Propósito:** preservar decisiones exactas cuando las conversaciones sean largas, se compacten o se cambie de laptop a Codex Cloud. No depender de la memoria del chat.

## Regla esencial
Este archivo es la **plantilla de procedimiento**. Cada repo de cliente puede tener `docs/PROJECT-DECISIONS.md` y `docs/PROJECT-PROGRESS.md` con su información propia. **No almacenar datos de múltiples clientes en este Starter**.

## Esquema corto de decisiones por proyecto
```md
# Decisiones del proyecto
- Objetivo:
- Stack/hosting:
- Público y propuesta de valor:
- Identidad visual aprobada (colores, fuentes, referencias):
- Secciones y páginas aprobadas:
- Funcionalidades terminadas:
- Restricciones explícitas / NO CAMBIAR:
- Animaciones aprobadas (tipo, tiempo, easing, responsive):
- Integraciones reales / demo / pendientes:
- Seguridad y acceso:
- Estado Git (repo, rama, PR):
- Estado de deploy (preview, producción):
- Próximas tareas prioritarias:
- Evidencia de las últimas pruebas:
- Última actualización (fecha):
```

## Cómo actualizar
- Registrar decisiones, no conversaciones completas.
- Dar prioridad a lo confirmado por el usuario; marcar experimentos como propuestas.
- Al terminar un hito: actualizar realizado, pendiente, riesgos y pruebas.
- Nunca incluir API keys, passwords, tokens, DNI de clientes, datos sensibles ni copias privadas que no deban versionarse.
- Al continuar una sesión: leer primero el resumen de decisiones **del proyecto destino**, después inspeccionar código vigente; no asumir que el documento está más actualizado que el código.
- Si decisiones y código difieren, registrar conflicto y resolverlo sin borrar lo aprobado.

## Política de contexto y tokens
`AGENTS.md` corto; abrir solo 1–3 guías necesarias y `SKILL.md` de skills realmente usadas. Consultar contexto del proyecto sin cargar archivos enormes cuando no corresponda. Compactar resúmenes de progreso, preservar IDs/colores/precios/reglas exactos donde son requisitos; no confundir una captura viral sobre límites de contexto de otros productos con especificaciones técnicas verificadas.

## Handoff entre dispositivos
Confirmar commit/push y nombre de rama al salir de laptop; al abrir Codex Cloud leer repo/PR vigente y resumen del proyecto; al regresar a laptop revisar diffs antes de pull.
