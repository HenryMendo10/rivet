# 08 — SEO técnico y tarjeta WhatsApp / Open Graph

**Cuándo aplicar:** web pública con URL real, landing de cliente, demostración compartida por WhatsApp y redes.

## Metadatos mínimos
- `title`, `meta description`, canonical y URL pública según la estrategia SEO real.
- `og:title`, `og:description`, `og:type`, `og:url`, `og:image` **URL absoluta** y accesible públicamente.
- `twitter:card=summary_large_image`; campos adicionales si aplica.
- En SSR/SSG/Next/Vite, configurar el método de metadatos que corresponda; comprobar el **HTML entregado al crawler** (no solo meta creada por JavaScript tras cargar).
- Una imagen social 1200×630 px JPG/WebP compatible es referencia útil; optimizar peso (p.ej. intentar <300 KB si calidad permite), no es requisito universal.
- Usar título y descripción concisos, relacionados con el negocio y sin datos inventados.
- `robots.txt`, sitemap, enlaces canónicos, 404 y estructurados según necesidad real. Evitar indexar páginas privadas o previews innecesarias.

## Prueba concreta de WhatsApp
1. Abrir URL pública de imagen directamente sin iniciar sesión.
2. Comprobar `og:image`, título, descripción y `og:url` en HTML público servido.
3. Verificar redirecciones y que bots/crawlers no estén bloqueados por autenticación, robots o firewall.
4. Probar compartir la URL cuando sea posible. La vista previa puede tardar o permanecer en caché; una variante `?v=2` de asset o URL puede ayudar si corresponde, pero **no garantiza** invalidar caché.
5. No afirmar que WhatsApp muestra preview sin probarlo.

## Entregable
Lista de metadatos configurados, URL de imagen, tamaño y peso reales si comprobados, prueba efectuada y faltantes.
