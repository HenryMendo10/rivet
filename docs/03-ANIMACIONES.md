# 03 — Biblioteca de animación y transiciones

**Cuándo activar:** preloader, scroll, interacciones, galerías, tema claro/oscuro, movimiento. Usa skills disponibles `find-animation-opportunities`, `animation-vocabulary`, `animate`, `choreograph`, `animation-performance`, `review-animations`, `improve-animations`, `remove-animations` según necesidad.

## Regla de opciones cerradas
Las categorías A–D tienen **exactamente cinco opciones autorizadas por categoría**. Cuando el usuario solicite una transición dentro de una categoría, **elige solo esas cinco**; si ninguna sirve, utiliza ninguna y explica por qué. No inventes una sexta alternativa ni sustituyas sin autorización. Puedes combinar hasta dos de forma justificada solo si no duplican efectos. Este catálogo no prohíbe CSS básico, animaciones de feedback, accesibilidad ni movimiento de otras clases fuera de las cuatro categorías.

## A. Navegación y transiciones entre vistas — 5
1. **View Transition:** elemento/imagen de una grilla viaja visualmente hacia el detalle; usar View Transitions API si está soportada, alternativa sencilla si no.
2. **Curtain:** cortina o capa cubre y revela al navegar; no bloquear enlaces ni producir flashes.
3. **Zoom Through:** entrada atravesando/agrandando una imagen, para portafolios editoriales; moderar zoom.
4. **Fade Through:** salida y entrada con opacidad y estado intermedio, útil en apps profesionales.
5. **Shared Element:** tarjeta/botón se expande y conecta con modal/ficha de manera contextual.

Seleccionar la más apropiada, no instalar librerías duplicadas. Gestionar back/forward, scroll restoration, cancelación, rutas y foco.

## B. Scroll-driven — 5
1. **Pin and Scrub:** contenido fijado y progreso de animación sincronizado al scroll.
2. **Image Sequence:** secuencia optimizada de cuadros en canvas o imágenes; precarga responsable y fallback.
3. **3D on Scroll:** movimiento/rotación de un modelo 3D; limitar complejidad, fallback móvil.
4. **Morph:** transformación de formas o elementos manteniendo continuidad.
5. **Scrollytelling:** narrativa por pasos y estados ligados al avance.

La sección fijada no debe retener al usuario de forma interminable. No añadir 3D ni 90 imágenes por defecto.

## C. Revelados editoriales tipo Apple — 5
1. **Image Sequence:** producto cambia por frames al avanzar.
2. **Pin and Scrub:** título fijo y contenido se desplaza/transforma progresivamente.
3. **Text Highlight:** palabras o frases ganan énfasis conforme se hace scroll.
4. **Scale Reveal:** fotografía aumenta desde recorte/clip a composición amplia.
5. **Stacked Cards:** tarjetas se apilan y superponen progresivamente.

La coincidencia de nombres con B no implica instalar dos veces la misma técnica. Para móvil suele convenir Text Highlight, Scale Reveal o sticky liviano, cuando sean pertinentes.

## D. Tema claro/oscuro — 5
1. **Circle Reveal:** revelado radial desde el control.
2. **Sun/Moon Switch:** switch ilustrado y accesible.
3. **Crossfade:** fundido breve y legible entre paletas.
4. **Pull Cord:** cordón/lámpara como acción temática creativa; solo si encaja con la marca.
5. **Auto:** seguir `prefers-color-scheme`, con persistencia de preferencia manual si aplica.

Evitar flash del tema incorrecto al hidratar/cargar; respetar contraste, reduced motion y preferencias almacenadas.

## Patrones complementarios fuera de las cuatro categorías
Estos patrones no son nuevas alternativas dentro de A–D; úsalos solo cuando el proyecto los requiera:

| Patrón | Uso | Referencia adaptable |
|---|---|---|
| Gentle Floating / Bobbing | Producto o personaje | 10–15 px vertical, ciclo ~3 s, ease-in-out, infinito |
| Floating secundario | Stickers, objetos | 3–5 px, ciclos desfasados ~4,2–4,8 s |
| Fade/Blur Reveal | Aparición moderada de contenido | ~0,2–0,45 s, sin bloquear lectura |
| Stagger de tarjetas | Entrada progresiva | 0,34–0,42 s cada una; desfases discretos |
| Pop de sticker | Decoración expresiva | Scale ~1,15→1, ~0,42 s; evitar si marca sobria |
| Header inteligente | Ocultarse al bajar y reaparecer al subir | ~0,24 s, conservar foco teclado |
| Marquee | Texto, fotos y experiencias | CSS lineal continuo, ciclo adaptado al tamaño |
| Double Marquee | Galería/testimonios dos filas opuestas | Fila 1 izq.; fila 2 der.; loop sin huecos |
| Cursor trail | Proyectos creativos con ratón | Activación moderada, cap de elementos, sin pointer events |
| Microinteracciones | Hover, +, modal, acordeón | ~0,15–0,35 s, feedback inmediato |
| Preloader de marca | Introducción cuando aporta valor | Duración justificada, nunca una espera artificial por defecto |

### Ejemplo reutilizable de una implementación previa, no valor universal
Un sitio gastronómico utilizó un preloader y hero coordinados mediante `gsap.timeline` (entrada total cercana a 3,6 s), imagen principal con bobbing de 12 px / 3 s, y decoraciones con 5 px / 4,2–4,8 s. Sus galerías utilizaban dos filas CSS con ciclos de ~48 s. **Estos números son referencias, no presets obligatorios.** Para un SaaS o web institucional pueden resultar excesivos.

## Marquee de fotos / testimonios
- Dos filas en direcciones opuestas: arriba derecha→izquierda; abajo izquierda→derecha.
- Duplicación o mecanismo equivalente para continuidad real, sin huecos ni teletransporte visible.
- Si se pide «sin pausa», no detener al hover, toque o scroll mientras esté visible; no montar infinitos nodos.
- Mantener tarjeta legible, accesible, responsive; respetar `prefers-reduced-motion` mostrando versión estática.
- No inventar reseñas. Usar contenido real o etiquetar demos.
- Referencia de comportamiento: https://magicui.design/docs/components/marquee .

## Implementación y rendimiento
Preferir CSS `transform` / `opacity` para movimientos sencillos. Usar GSAP/ScrollTrigger para coreografías complejas **solo si mejora la solución**. Evitar duplicación de timelines, listeners y triggers; limpiar en unmount, comprobar rutas y resize, evitar saltos de layout, optimizar imágenes/frame sequences.
Verificar movimiento en desktop y móvil, retorno al scroll, navegación hacia atrás, tap, foco y sensibilidad a movimiento. Si `prefers-reduced-motion: reduce`, eliminar trayectorias amplias y movimientos ambientales continuos; no ocultar contenido.
Animar elementos dentro de contenedores de dimensiones estables.

## Criterio de elección
Antes de implementar, documentar brevemente: **categoría, opción seleccionada, por qué, librería si aplica, fallback móvil/accesibilidad y prueba que demostrará que funciona**. Si el pedido no exige motion, no añadirlo para llenar la web de efectos.

Referencias: https://gsap.com/ ; https://reactbits.dev/ ; https://magicui.design/ ; https://ui.aceternity.com/ . Adaptar ideas sin copiar componentes/recursos sujetos a licencias incompatibles.
