# 07 — Mejorar proyectos existentes sin destruirlos

**Cuando leer:** un proyecto va al 80 %, hay errores, cambios de secciones o ajustes de rendimiento.

## Diagnóstico corto
- Abrir código y `AGENTS.md` del proyecto, identificar objetivos/decisiones ya aprobadas.
- Inventariar **qué funciona** y **qué falla**; no suponer que la crítica de una sección aplica a toda la web.
- Revisar cambios pendientes y piezas críticas (pedido, formularios, navegación, auth).
- Priorizar defectos por impacto: bloqueo funcional > seguridad > móvil > identidad visual > detalle ornamental.
- Elegir skills según fallo (ej. `break-ui` para revisión, `review-animations` para motion, `impeccable` para pulido).

## Implementación
1. Reproducir problema si el navegador está disponible.
2. Identificar causa, cambios mínimos y regresiones posibles.
3. Implementar sin rehacer el proyecto ni reemplazar stack por moda.
4. No modificar secciones aprobadas excepto si necesario para corregir incompatibilidades.
5. Probar la función y recorrido relacionado, desktop/móvil.
6. Registrar cambios/pendientes en decisiones del **proyecto**.

## Ejemplo: hamburguesería existente
Si home y última página agradan pero páginas intermedias se ven demasiado corporativas: preservar las páginas aprobadas y reforzar fotografía de comida, identidad gastronómica y jerarquía en las páginas intermedias **sin perder formalidad**. Si las reseñas están inmóviles: inspeccionar causas, ampliar reseñas **reales**, evaluar dos filas de marquee opuesto, mejorar legibilidad y no inventar testimonios.
Este es un **ejemplo específico**, no una obligación de implementar hamburguesas en otros negocios.

## Entrega
Reportar problema/corrección, diferencias visibles, skills realmente utilizadas, pruebas reales y cualquier riesgo o cambio sin validar.
