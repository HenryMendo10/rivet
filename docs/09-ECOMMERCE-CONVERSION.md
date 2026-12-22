# 09 — E-commerce y conversión

**Cuándo activar:** tiendas online, fichas de producto, catálogos con carrito, WhatsApp pedidos, Shopify u otros.

## Descubrir antes de diseñar
Producto, variantes, disponibilidad real, precio y moneda, despacho, cobertura, costos, medios de pago, políticas, atención, reclamos y CTA principal. Si no hay datos, poner pendiente o demo **claramente etiquetado**.

## Patrones comerciales opcionales
- Fotografía real y ficha descriptiva legible, CTA claro, variantes/tallas/ingredientes.
- **Bundles/packs** solo si existen precios/reglas reales.
- Estimador de envío solo con reglas de despacho verificables.
- Reseñas y prueba social reales, verificables; nunca inventar estrellas.
- Preguntas frecuentes sobre envío, cambios, pagos, garantía.
- Carrito deslizable, feedback de cantidad, subtotal transparente.
- Barra de «envío gratis» solo si existe umbral real.
- Temporizador de reserva **solo si hay reserva y vencimiento reales**; nunca escasez artificial.
- Optimización móvil, imágenes livianas, checkout con errores explicados.

## Seguridad operativa
- No confiar en precios/calculadoras del frontend para cobros.
- Validar inventario/descuentos/pagos del lado servidor o servicio confiable.
- Confirmar estado por webhook verificado y acciones idempotentes cuando corresponda.
- Para WhatsApp, distinguir **solicitud de pedido** de pago confirmado; no afirmar facturación si no existe.
- Integraciones Shopify/Sternify son opciones, no dependencias obligatorias; validar costo, compatibilidad y políticas reales.

## Pruebas
Producto → variantes → cantidad → carrito → descuento → envío → pago/pedido → confirmación. Probar estados sin stock, valor inválido, cancelación y móvil.
