# 01 — Crear un proyecto

**Cuándo leer:** web/app nueva, arquitectura nueva, integración importante. Para un arreglo pequeño usa mantenimiento, no esta guía entera.

## Descubrimiento mínimo
- Tipo: landing, web corporativa, catálogo, e-commerce, app, SaaS, CRM, ERP, API, chatbot.
- Problema de negocio y objetivo prioritario: visitas, leads, reservas, pedidos, ventas o eficiencia.
- Público, propuesta de valor, funcionalidades imprescindibles, restricciones, presupuesto operacional si se conoce, criterios de éxito.
- Información real disponible: textos, logo, fotos, precios, locales, WhatsApp, canales. Marca faltantes como **pendiente**.
- Integraciones: proveedor, documentación real, autenticación, datos, cuotas, errores, permisos, entorno de prueba.
- Diferenciar **MVP** de fase futura. No añadir módulos porque se vean atractivos.

## Secuencia de implementación
1. Inspeccionar el repositorio y dependencias; si está vacío, proponer stack simple y adecuado. No imponer Next.js a Vite o viceversa.
2. Elegir arquitectura proporcional (rutas, componentes, servicios, assets); tipo de datos y despliegue.
3. Esbozar secciones **según objetivo**: no repetir siempre Hero → Servicios → Testimonios → Contacto.
4. Consultar `02-DISENO-UX.md`; identificar qué skills leer de `.agents/skills`.
5. Priorizar contenido y caminos de conversión antes de detalles de motion.
6. Implementar incrementalmente, comprobar lo que se construye y no inventar integraciones.
7. Si hay auth, pagos, DB o APIs, aplicar `04-SEGURIDAD.md` desde el diseño.
8. Cuando haya UI operativa, usar `05-TESTING.md`; preview mediante `06-GITHUB-VERCEL.md`.

## Casos particulares
- Web de cliente: SEO, OG/WhatsApp, contacto funcional, prueba de consentimiento y privacidad si corresponde.
- E-commerce: catálogo y estructura del pedido, inventario/precios en fuente autorizada, pago validado en servidor, guía 09.
- SaaS/CRM: usuarios/roles, tenant isolation, autorización server-side, auditoría, backups, migraciones; no simular seguridad con UI.
- Integraciones de boleta/factura: confirmar API, proveedor y requisitos regulatorios; no afirmar integración sin prueba real.

## Resultado
Entregar una primera versión usable, lista de decisiones, pendientes y tests. Guardar decisiones específicas de marca y alcance en el repositorio **del cliente** usando la guía 11.
