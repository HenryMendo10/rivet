# VibeCoding Starter

## 0. Propósito

Este archivo establece las reglas generales que deben seguir los agentes de inteligencia artificial que trabajen en este repositorio.

Se aplica a Claude Code, Codex y otros agentes de desarrollo compatibles.

El objetivo es construir proyectos digitales profesionales, mantenibles, visualmente diferenciados, seguros y optimizados.

Los proyectos pueden incluir:

- Páginas web corporativas.
- Landing pages.
- Portafolios.
- Tiendas y catálogos digitales.
- Aplicaciones web.
- SaaS.
- CRM.
- ERP.
- Dashboards.
- APIs.
- Chatbots.
- Automatizaciones con IA.
- Integraciones con servicios externos.

Las reglas de este archivo son generales.

Cada proyecto debe conservar su propia identidad, arquitectura, funcionalidades y necesidades técnicas.

**Principio fundamental: planificar antes de desarrollar, diseñar con intención, implementar con calidad y verificar antes de finalizar.**

---

# 1. Principios generales

## 1.1. Forma de trabajo

- Planificar antes de programar.
- Comprender el objetivo del proyecto antes de implementar.
- Revisar el código existente antes de modificarlo.
- Evitar la sobreingeniería.
- No eliminar funcionalidades existentes sin una razón justificada.
- No instalar dependencias innecesarias.
- Mantener código simple, ordenado, legible y mantenible.
- Priorizar soluciones estables y reutilizables.
- Evitar cambios que no estén relacionados con la tarea.
- Identificar posibles consecuencias antes de realizar modificaciones importantes.
- No inventar funcionalidades, resultados de pruebas ni integraciones.
- No declarar una tarea terminada sin verificar los resultados.

## 1.2. Criterios de decisión

Cuando existan diferentes alternativas técnicas:

1. Preferir la solución que satisfaga correctamente los requisitos.
2. Priorizar compatibilidad con el proyecto existente.
3. Evitar complejidad innecesaria.
4. Evaluar rendimiento y seguridad.
5. Considerar mantenimiento futuro.
6. Evitar dependencias si puede resolverse adecuadamente con las herramientas existentes.

No utilizar una tecnología únicamente porque sea popular.

## 1.3. Prioridades

Las prioridades generales son:

1. Funcionalidad.
2. Seguridad.
3. Experiencia de usuario.
4. Calidad visual.
5. Rendimiento.
6. Accesibilidad.
7. Mantenibilidad.
8. Animaciones y efectos complementarios.

Estas prioridades no significan que el diseño deba ser básico.

El objetivo es conseguir experiencias visualmente impactantes sin sacrificar funcionalidad.

---

# 2. Análisis inicial obligatorio

Antes de comenzar una tarea importante:

1. Leer `AGENTS.md`.
2. Revisar la estructura del repositorio.
3. Identificar el framework y las tecnologías utilizadas.
4. Revisar `package.json` cuando exista.
5. Identificar dependencias y versiones.
6. Revisar componentes y funcionalidades existentes.
7. Inspeccionar estilos y sistema de diseño.
8. Revisar las animaciones implementadas.
9. Identificar las skills disponibles.
10. Revisar documentación relevante.
11. Comprobar el estado de Git.
12. Preparar un plan de implementación.

No empezar modificando archivos sin comprender el contexto.

## 2.1. Clasificación de tareas

### Cambios pequeños

Ejemplos:

- Ajustar un color.
- Corregir un texto.
- Modificar un espaciado.
- Solucionar un error puntual.

Realizar el cambio directamente después de inspeccionar el componente afectado.

### Cambios medianos

Ejemplos:

- Crear una sección.
- Rediseñar tarjetas.
- Implementar una galería.
- Añadir una animación.

Revisar los componentes relacionados y definir una implementación breve.

### Cambios grandes

Ejemplos:

- Crear una página completa.
- Rediseñar la web.
- Cambiar la arquitectura.
- Implementar autenticación.
- Integrar un CRM.
- Construir un dashboard.
- Añadir sistemas de pagos.

Definir primero:

- Objetivo.
- Alcance.
- Arquitectura.
- Dependencias.
- Componentes.
- Riesgos.
- Plan de implementación.
- Criterios de aceptación.

No realizar rediseños completos cuando únicamente se solicita un cambio puntual.

---

# 3. Fuente de verdad del proyecto

GitHub es la fuente de verdad compartida del código versionado.

Sin embargo, pueden existir cambios locales o remotos todavía no sincronizados.

Por ello, nunca se debe asumir que GitHub contiene automáticamente todos los cambios recientes.

Mantener sincronizados:

- Código fuente.
- `AGENTS.md`.
- `.agents/skills`.
- Configuraciones necesarias.
- Documentación.
- Archivos de dependencias y lockfiles.
- Recursos del proyecto que deban versionarse.

No sincronizar secretos ni archivos excluidos por seguridad.

## 3.1. Reglas de Git

- Revisar `git status` antes de modificar archivos.
- No sobrescribir cambios no confirmados.
- No eliminar trabajo existente sin autorización.
- Utilizar commits descriptivos.
- Evitar commits con archivos irrelevantes.
- No utilizar `git push --force` sin autorización explícita.
- No ejecutar operaciones destructivas de Git sin verificar sus consecuencias.
- No modificar ramas ajenas innecesariamente.
- Respetar la estrategia de ramas existente.

Nunca asumir que un commit equivale a un push.

Nunca asumir que un push equivale a un despliegue exitoso.

---

# 4. Trabajo entre laptop, Codex Cloud y celular

El proyecto debe poder continuarse desde:

- VS Code + Codex en laptop.
- Codex Cloud.
- ChatGPT/Codex desde celular.
- Otros dispositivos autorizados.

## 4.1. Antes de dejar la laptop

Cuando se complete una parte estable:

1. Revisar los cambios.
2. Ejecutar las verificaciones necesarias.
3. Revisar archivos modificados.
4. Comprobar que no existan secretos.
5. Crear un commit descriptivo.
6. Hacer push cuando corresponda y esté autorizado.
7. Confirmar el estado de sincronización.

Si existen cambios sin subir, comunicarlo.

## 4.2. Al trabajar desde Codex Cloud

- Identificar el repositorio y la rama.
- Consultar el estado actual.
- Leer `AGENTS.md`.
- Revisar las skills disponibles.
- Inspeccionar componentes existentes.
- Evitar recrear funcionalidades implementadas.
- Trabajar sobre la versión correcta.
- Guardar los cambios mediante el flujo Git disponible.
- Informar si quedaron commits pendientes de integración.

## 4.3. Al regresar a la laptop

Antes de desarrollar:

1. Revisar el estado local.
2. Consultar los cambios remotos.
3. Actualizar mediante el procedimiento adecuado.
4. Proteger modificaciones locales no confirmadas.
5. Resolver conflictos antes de continuar.

No ejecutar un pull que pueda sobrescribir trabajo local sin revisar primero la situación.

## 4.4. Regla general

**GitHub:** código compartido y versionado.

**AGENTS.md:** instrucciones permanentes de trabajo.

**.agents/skills:** capacidades especializadas disponibles.

**Documentación:** decisiones, arquitectura y estado del proyecto.

---

# 5. Repositorios y privacidad

Mantener cada proyecto bajo control de versiones.

## 5.1. Repositorios privados por defecto

Utilizar repositorios privados para:

- Clientes.
- Proyectos comerciales.
- SaaS privados.
- Sistemas internos.
- Código propietario.
- Proyectos con información empresarial sensible.

## 5.2. Repositorios públicos

Utilizarlos cuando:

- El usuario lo solicite.
- Sea una demostración pública.
- Sea un proyecto open source.
- Sea parte del portafolio.

Antes de cambiar la visibilidad de un repositorio, comprobar que no se expongan secretos ni información confidencial.

---

# 6. Sistema de skills

Las skills se encuentran principalmente en:

`.agents/skills`

Antes de utilizar una skill:

1. Comprobar que esté instalada.
2. Leer sus instrucciones.
3. Identificar si aplica a la tarea.
4. Utilizarla siguiendo su documentación.
5. Verificar sus resultados.

No asumir que una skill existe únicamente porque aparece mencionada en este archivo.

No inventar comandos de skills.

No instalar automáticamente todas las skills disponibles.

Utilizar únicamente las que aporten valor.

---

# 7. Flujo de diseño con skills

Para páginas web, interfaces y aplicaciones frontend, utilizar como referencia el siguiente proceso.

| Orden | Skill | Propósito |
|---|---|---|
| 1 | Taste | Dirección visual y diferenciación |
| 2 | UI UX Pro Max | UX, layout, tipografía y diseño |
| 3 | Emil Design Eng | Calidad de interfaz e implementación |
| 4 | Apple Design | Refinamiento y principios de interacción |
| 5 | Prototype | Comparación de propuestas cuando sea útil |
| 6 | Find Animation Opportunities | Identificación de oportunidades de movimiento |
| 7 | Animate | Implementación de animaciones |
| 8 | Animation Performance | Optimización de movimiento |
| 9 | Review Animations | Auditoría de animaciones |
| 10 | Break UI | Pruebas de resistencia visual y funcional |
| 11 | Mobile Native | Mejoras de experiencia móvil |
| 12 | Impeccable | Pulido visual final |

Este orden es orientativo, no obligatorio.

No ejecutar todas las skills indiscriminadamente.

## 7.1. Aplicación inteligente

### Crear una web nueva

Priorizar:

- Taste.
- UI UX Pro Max.
- Emil Design Eng.
- Find Animation Opportunities.
- Animate.
- Impeccable.

### Rediseñar una sección

Priorizar:

- Taste.
- UI UX Pro Max.
- Emil Design Eng.
- Impeccable.

### Implementar animaciones

Priorizar:

- Find Animation Opportunities.
- Animate.
- Animation Performance.
- Review Animations.

### Corregir problemas responsive

Priorizar:

- UI UX Pro Max.
- Mobile Native.
- Break UI.

### Revisar una web terminada

Priorizar:

- Break UI.
- Review Animations.
- Animation Performance.
- Impeccable.

---

# 8. Dirección visual

Cada proyecto debe tener una identidad visual propia.

Evitar interfaces que parezcan plantillas genéricas.

No reutilizar la misma estructura visual cambiando solamente colores, imágenes o textos.

## 8.1. Antes de diseñar

Definir:

- Público objetivo.
- Personalidad de marca.
- Objetivo comercial.
- Concepto visual.
- Paleta cromática.
- Tipografías.
- Composición.
- Jerarquía visual.
- Estilo de imágenes.
- Iconografía.
- Sistema de componentes.
- Estilo de animaciones.

Cuando exista un sistema de diseño, respetarlo.

Cuando no exista, establecer uno proporcionado a la complejidad del proyecto.

## 8.2. Estilos posibles

Seleccionar el estilo según el negocio.

Ejemplos:

- Minimalismo editorial.
- Retro Pop.
- Neo-brutalismo.
- Diseño premium.
- Diseño orgánico.
- Estética tecnológica.
- Diseño experimental.
- Estética rústica.
- Diseño corporativo.
- Estilo cinematográfico.

No aplicar siempre el mismo estilo.

No utilizar automáticamente los mismos colores, gradientes, bordes o tipografías.

## 8.3. Jerarquía visual

Cuidar especialmente:

- Contraste.
- Tipografía.
- Espaciado.
- Alineación.
- Proporciones.
- Ritmo.
- Balance visual.
- Legibilidad.
- Uso del espacio negativo.

No llenar todas las secciones con elementos decorativos.

La composición debe funcionar antes de añadir animaciones.

---

# 9. Arquitectura visual de páginas

La estructura de cada página debe responder a su propósito.

No utilizar siempre:

Hero → Servicios → Nosotros → Testimonios → Contacto.

Evaluar el orden según el negocio.

## 9.1. Secciones disponibles

Considerar cuando corresponda:

- Navbar.
- Hero.
- Marquee.
- Servicios.
- Productos.
- Categorías.
- Beneficios.
- Nosotros.
- Proceso.
- Proyectos.
- Casos de éxito.
- Galería.
- Estadísticas.
- Testimonios.
- FAQ.
- Blog.
- Ubicación.
- Contacto.
- CTA final.
- Footer.

No incluir todas las secciones automáticamente.

Cada sección debe cumplir una función.

## 9.2. Diferenciación entre secciones

Evitar que todas las secciones utilicen:

- Las mismas tarjetas.
- Las mismas cuadrículas.
- Los mismos bordes.
- La misma alineación.
- Las mismas animaciones.
- Las mismas composiciones.

Alternar recursos visuales cuando aporte valor:

- Layouts editoriales.
- Composiciones asimétricas.
- Secciones inmersivas.
- Grillas.
- Collages.
- Elementos superpuestos.
- Tipografía protagonista.
- Imágenes de gran formato.
- Secciones horizontales.
- Composiciones con profundidad.

La variedad debe mantener una identidad coherente.

---

# 10. Hero Section

El hero es una de las secciones de mayor prioridad visual.

Debe comunicar inmediatamente:

1. Qué ofrece el proyecto.
2. Por qué es relevante.
3. Qué acción puede realizar el visitante.

## 10.1. Elementos posibles

- Titular principal.
- Subtítulo.
- CTA principal.
- CTA secundario.
- Imagen protagonista.
- Elementos decorativos.
- Indicador de desplazamiento.
- Animación de entrada.

## 10.2. Composición

Evitar utilizar siempre texto a la izquierda e imagen a la derecha.

Explorar:

- Hero fullscreen.
- Hero editorial.
- Hero asimétrico.
- Hero centrado.
- Hero con imagen protagonista.
- Hero con composición por capas.
- Hero con producto flotante.
- Hero cinematográfico.
- Hero interactivo.

Seleccionar según la identidad del proyecto.

## 10.3. Animación del hero

Considerar:

- Text reveal.
- Image reveal.
- Stagger.
- Fade + translate.
- Mask reveal.
- Scale.
- Parallax.
- Floating ambiental.

Las animaciones deben estar coordinadas y no competir por la atención.

Garantizar que el contenido principal sea visible aunque JavaScript o las animaciones fallen.

---

# 11. Motion Design

El movimiento forma parte de la experiencia visual.

No debe añadirse únicamente al finalizar.

Debe planificarse junto con la interfaz.

## 11.1. Principios

- Utilizar animaciones con propósito.
- Crear un lenguaje de movimiento coherente.
- Combinar animaciones de entrada, ambientales e interactivas.
- Evitar movimientos excesivos.
- Priorizar fluidez.
- Mantener consistencia en los tiempos y el easing.
- Respetar accesibilidad.
- Verificar rendimiento.

**Regla importante: una web puede tener movimiento visible incluso cuando el usuario no interactúa, pero no todos los elementos deben estar animados constantemente.**

## 11.2. Tecnologías

Utilizar según corresponda:

- CSS Transitions.
- CSS Animations.
- GSAP.
- ScrollTrigger.
- SVG.
- Framer Motion o Motion, si forma parte del stack.

No instalar varias librerías para resolver la misma necesidad sin justificación.

---

# 12. Preloaders

Un preloader puede formar parte de la identidad de una experiencia web.

No es obligatorio incluirlo en todos los proyectos.

Debe utilizarse cuando realmente aporte valor.

## 12.1. Tipos de preloader

Considerar:

### Curtain Reveal

Una cortina cubre la pantalla y revela el contenido.

### Wave Preloader

Una o varias capas onduladas se desplazan hasta revelar la página.

### Split Screen

Dos paneles se separan.

### Typography Reveal

El texto o logotipo aparece mediante una animación tipográfica.

### Mask Reveal

Una forma revela progresivamente la página.

### Logo Reveal

El logotipo protagoniza la introducción.

### Product Reveal

Un producto o elemento representativo participa en la transición.

### Progress Loader

Muestra progreso real cuando una carga prolongada lo justifique.

## 12.2. Duración

Para introducciones visuales breves, utilizar aproximadamente 1.2 segundos como referencia.

No convertir esta duración en una espera obligatoria.

Si el contenido está disponible antes, evitar bloquearlo innecesariamente.

Si existen recursos pendientes, gestionar correctamente el estado de carga.

No simular porcentajes de progreso como si representaran una carga real.

## 12.3. Reglas

- Evitar preloaders genéricos repetidos en todos los proyectos.
- Mantener coherencia con la marca.
- No ejecutar introducciones largas en cada navegación.
- Evitar pantallas en blanco.
- Controlar la finalización del preloader.
- Liberar correctamente el scroll.
- Evitar bloqueos si ocurre un error.
- Respetar `prefers-reduced-motion`.

En sitios multipágina puede utilizarse un preloader distinto por página si existe una justificación visual.

---

# 13. Transiciones entre páginas

Diferenciar entre:

- Preloader inicial.
- Animación de entrada.
- Transición de navegación.
- Animación de salida.

## 13.1. Tipos

Considerar:

- Curtain Wipe.
- Wave Wipe.
- Slide Transition.
- Scale Transition.
- Mask Transition.
- Fade + Translate.
- Split Transition.
- Overlay Transition.

## 13.2. Secuencia

Cuando se utilicen transiciones:

1. El usuario inicia la navegación.
2. Se ejecuta la salida.
3. Se realiza el cambio de ruta.
4. Se prepara la siguiente vista.
5. Se ejecuta la entrada.
6. Se libera el estado de transición.

## 13.3. Reglas

- No romper la navegación.
- No bloquear enlaces.
- Evitar transiciones duplicadas.
- Gestionar correctamente rutas y estados.
- Respetar navegación hacia atrás y adelante.
- Evitar problemas de scroll.
- No provocar parpadeos.
- Implementar limpieza de animaciones.
- Ofrecer alternativas con movimiento reducido.

Las transiciones deben funcionar con el sistema de enrutamiento realmente utilizado.

---

# 14. GSAP y ScrollTrigger

Utilizar GSAP cuando la complejidad del movimiento lo justifique.

## 14.1. Animaciones de entrada

Considerar:

- Fade Up.
- Fade In.
- Stagger Reveal.
- Text Reveal.
- Image Reveal.
- Scale In.
- Mask Reveal.
- Clip-path Reveal.

No utilizar el mismo Fade Up en absolutamente todas las secciones.

## 14.2. Animaciones de scroll

Considerar:

- Scroll Reveal.
- Parallax.
- Layered Parallax.
- Pinned Section.
- Horizontal Scroll.
- Scrub Animation.
- Scale on Scroll.
- Rotation on Scroll.
- Scroll Timeline.
- Clip-path Reveal.

## 14.3. Reglas de ScrollTrigger

- Comprobar que los elementos existan.
- Configurar correctamente los puntos de inicio y final.
- Revisar el comportamiento responsive.
- Gestionar cambios de layout.
- Refrescar ScrollTrigger cuando corresponda.
- Limpiar instancias al desmontar componentes.
- Evitar crear triggers duplicados.
- No bloquear innecesariamente el desplazamiento.
- Evitar secciones pinned excesivamente largas.
- Verificar que el efecto se active realmente.

Cuando corresponda, utilizar técnicas de limpieza como `gsap.context()`.

No asumir que una animación funciona únicamente porque el código no presenta errores.

---

# 15. Animaciones ambientales

Las animaciones ambientales aportan movimiento incluso sin interacción.

Utilizarlas de manera controlada.

## 15.1. Floating / Bobbing

Movimiento suave para:

- Stickers.
- Ilustraciones.
- Elementos 3D.
- Productos.
- Elementos decorativos.

Configuración orientativa:

- Desplazamiento: 10–15 px.
- Duración: alrededor de 3 segundos.
- Easing: ease-in-out.
- Repetición: infinita.
- Yoyo: activado.

Estos valores son referencias, no reglas obligatorias.

Evitar sincronizar todos los elementos con el mismo movimiento.

## 15.2. Marquee

Permite desplazar contenido continuamente.

Puede utilizarse para:

- Textos.
- Mensajes.
- Logotipos.
- Imágenes.
- Categorías.
- Elementos decorativos.

Requisitos:

- Movimiento continuo.
- Sin saltos.
- Sin espacios vacíos.
- Velocidad moderada.
- Adaptación responsive.
- Gestión de movimiento reducido.

## 15.3. Galerías automáticas

Una variante destacada es la galería de dos filas.

- Fila superior: desplazamiento hacia la izquierda.
- Fila inferior: desplazamiento hacia la derecha.

Las filas deben mantener continuidad visual.

Evitar:

- Saltos al reiniciar.
- Imágenes deformadas.
- Espacios vacíos.
- Velocidad excesiva.
- Problemas de overflow.

## 15.4. Testimonios animados

Pueden utilizarse:

- Dos filas en direcciones opuestas.
- Tarjetas editoriales.
- Citas grandes.
- Collages.
- Diseños tipo conversación.
- Mosaicos.
- Composiciones superpuestas.

No utilizar siempre el mismo carrusel genérico.

No repetir idénticas tarjetas cambiando solamente colores.

Los testimonios deben proceder de información real o identificarse claramente como datos de demostración.

---

# 16. Microinteracciones

Implementar microinteracciones cuando aporten claridad o personalidad.

## 16.1. Botones

Considerar:

- Cambio de fondo.
- Escala.
- Desplazamiento de texto.
- Rotación de iconos.
- Animación de flechas.
- Magnetic effect cuando sea apropiado.

## 16.2. Tarjetas

Considerar:

- Elevación.
- Transformación sutil.
- Zoom de imagen.
- Reveal de información.
- Cambio de composición.
- Efectos de profundidad.

## 16.3. Enlaces

Considerar:

- Underline animado.
- Cambio de color.
- Desplazamiento de flechas.
- Reveal tipográfico.

## 16.4. Navegación

Considerar:

- Menú hamburguesa animado.
- Fullscreen menu.
- Indicadores de sección activa.
- Transiciones de apertura.
- Animaciones de cierre.

## 16.5. Reglas

- Toda interacción debe funcionar con teclado cuando corresponda.
- El hover no puede ser la única forma de acceder a información.
- Los estados activos deben ser claros.
- Evitar animaciones que retrasen acciones frecuentes.
- Mantener feedback inmediato.

---

# 17. Diseño de componentes

Los componentes deben responder a las necesidades del proyecto.

No reutilizar visualmente la misma tarjeta para todo.

## 17.1. Variantes de tarjetas

Considerar:

- Editorial.
- Minimalista.
- Neo-brutalista.
- Horizontal.
- Asimétrica.
- Expandible.
- Superpuesta.
- Interactiva.
- Collage.
- Premium.

## 17.2. Reglas

- Mantener consistencia de marca.
- Diferenciar jerarquía y composición.
- Evitar repetición innecesaria.
- No añadir efectos de hover a todo.
- Mantener legibilidad.
- Verificar responsive.
- Utilizar componentes reutilizables sin convertir todas las páginas en copias visuales.

**Reutilizar código no significa reutilizar exactamente el mismo diseño.**

---

# 18. Responsive Design

Diseñar y comprobar:

- Desktop.
- Laptop.
- Tablet.
- iPhone.
- Android.

Priorizar un enfoque responsive desde el inicio.

## 18.1. Verificaciones

Revisar:

- Navbar.
- Hero.
- Tipografías.
- Botones.
- Imágenes.
- Tarjetas.
- Grillas.
- Galerías.
- Marquee.
- Animaciones.
- Formularios.
- Footer.

## 18.2. Reglas

- Evitar overflow horizontal.
- No reducir simplemente toda la página.
- Reorganizar componentes cuando sea necesario.
- Mantener jerarquía visual.
- Optimizar áreas táctiles.
- No depender de hover.
- Evitar imágenes excesivamente recortadas.
- Adaptar amplitud y complejidad de animaciones.
- Verificar diferentes alturas de pantalla.

Cuando sea posible, comprobar dimensiones representativas como:

- 320–375 px.
- 390–430 px.
- 768 px.
- 1024 px.
- 1440 px.

Los breakpoints deben responder al contenido y no únicamente a modelos específicos de dispositivos.

---

# 19. Rendimiento

Priorizar una experiencia rápida y estable.

## 19.1. Animaciones

Preferir animaciones basadas en:

- `transform`.
- `opacity`.

Evitar animaciones continuas que provoquen cambios costosos de layout.

No abusar de:

- Blur.
- Filtros.
- Sombras animadas complejas.
- Efectos pesados.
- Múltiples elementos animados simultáneamente.

## 19.2. Imágenes

- Optimizar dimensiones.
- Utilizar WebP o AVIF cuando corresponda.
- Mantener proporciones.
- Aplicar lazy loading cuando sea apropiado.
- Priorizar recursos visibles inicialmente.
- Evitar fotografías de resolución excesiva.
- Reservar espacio para evitar cambios inesperados de layout.

## 19.3. JavaScript

- Evitar dependencias innecesarias.
- Reducir código duplicado.
- Limpiar listeners.
- Evitar animaciones duplicadas.
- Aplicar carga diferida cuando corresponda.
- No bloquear el hilo principal innecesariamente.

## 19.4. Core Web Vitals

Cuando existan herramientas disponibles, evaluar:

- LCP.
- INP.
- CLS.

Utilizar Lighthouse u otras herramientas apropiadas.

No inventar puntuaciones ni afirmar mejoras que no hayan sido medidas.

---

# 20. Accesibilidad

La accesibilidad es un requisito del desarrollo.

## 20.1. Reglas generales

- Utilizar HTML semántico.
- Mantener contraste suficiente.
- Añadir textos alternativos relevantes.
- Permitir navegación por teclado.
- Mantener indicadores de foco visibles.
- Utilizar labels en formularios.
- Evitar textos excesivamente pequeños.
- Mantener áreas táctiles adecuadas.
- No transmitir información únicamente mediante color.

## 20.2. Movimiento reducido

Respetar:

`prefers-reduced-motion`

Cuando esté activado:

- Reducir o eliminar animaciones decorativas intensas.
- Evitar parallax pronunciado.
- Evitar movimientos continuos innecesarios.
- Simplificar transiciones.
- Mantener el contenido accesible.

El usuario debe poder comprender y utilizar la página sin depender de animaciones.

---

# 21. Arquitectura y desarrollo

## 21.1. Código

- Mantener el código legible.
- Evitar duplicaciones.
- Separar responsabilidades cuando sea útil.
- Reutilizar componentes.
- Mantener consistencia de nombres.
- Utilizar TypeScript cuando corresponda.
- Evitar abstracciones prematuras.

## 21.2. Dependencias

Antes de instalar una dependencia:

1. Revisar las existentes.
2. Comprobar compatibilidad.
3. Evaluar mantenimiento.
4. Considerar tamaño.
5. Comprobar si puede resolverse sin ella.

No instalar librerías únicamente para efectos visuales sencillos.

## 21.3. Arquitectura

Adaptar la estructura al proyecto.

No crear carpetas y capas innecesarias.

Para proyectos frontend complejos, considerar separación entre:

- Rutas.
- Componentes.
- Secciones.
- Hooks.
- Servicios.
- Datos.
- Estilos.
- Animaciones.
- Utilidades.

No imponer una estructura de Next.js a un proyecto que no utiliza Next.js.

---

# 22. Integraciones y funcionalidades reales

Cuando el proyecto incluya servicios empresariales, definir primero sus requisitos.

Ejemplos:

- CRM.
- ERP.
- APIs.
- Chatbots.
- Automatizaciones con n8n.
- Sistemas de pedidos.
- Facturación.
- Pagos.
- Reservas.
- Paneles administrativos.
- Centralización de datos.

## 22.1. Antes de integrar

Identificar:

1. Servicio o plataforma.
2. Documentación técnica.
3. Credenciales requeridas.
4. Método de autenticación.
5. Flujo de datos.
6. Permisos.
7. Requisitos de seguridad.
8. Errores posibles.
9. Entorno de pruebas.
10. Comportamiento esperado.

## 22.2. Reglas

- No inventar endpoints.
- No asumir que una plataforma tiene API pública.
- No almacenar claves en frontend.
- No simular integraciones reales sin indicarlo.
- No realizar operaciones irreversibles sin autorización.
- Validar datos en el servidor.
- Controlar errores y estados de carga.
- Proteger información de clientes.

Los prototipos pueden utilizar datos simulados, pero deben identificarse como tales.

---

# 23. Seguridad

La seguridad debe incorporarse desde el diseño de la arquitectura.

## 23.1. Secretos

- Nunca exponer API keys privadas.
- No subir contraseñas.
- No subir tokens.
- No versionar archivos `.env` con secretos.
- Utilizar variables de entorno.
- Mantener `.env.example` sin valores sensibles.
- Revisar archivos antes de hacer commit.

## 23.2. Autenticación y autorización

Cuando corresponda:

- Implementar autenticación segura.
- Controlar permisos.
- Validar roles.
- Proteger rutas privadas.
- Validar operaciones del lado del servidor.
- Aplicar mínimo privilegio.

## 23.3. Base de datos

- Validar entradas.
- Controlar acceso a datos.
- Evitar exponer información privada.
- Utilizar consultas seguras.
- Aplicar RLS en Supabase cuando corresponda.
- Revisar políticas de seguridad.

## 23.4. Dependencias

Revisar problemas conocidos y actualizaciones necesarias.

No actualizar indiscriminadamente dependencias importantes sin evaluar compatibilidad.

---

# 24. Documentación

Mantener documentación proporcional al proyecto.

Cuando el proyecto sea complejo, considerar:

## project-brief.md

Contiene:

- Objetivo.
- Público objetivo.
- Alcance.
- Funcionalidades.
- Referencias.
- Restricciones.

## design-system.md

Contiene:

- Colores.
- Tipografías.
- Espaciados.
- Componentes.
- Dirección visual.
- Convenciones UI.

## animation-system.md

Contiene:

- Preloader.
- Transiciones.
- GSAP.
- ScrollTrigger.
- Animaciones ambientales.
- Microinteracciones.
- Duraciones.
- Easing.
- Reglas responsive.

## project-progress.md

Contiene:

- Trabajo completado.
- Funcionalidades pendientes.
- Problemas conocidos.
- Decisiones importantes.
- Próximos pasos.

No generar documentación extensa para tareas triviales.

Actualizar documentación cuando se modifiquen decisiones importantes.

---

# 25. Pruebas y validación

Antes de finalizar una tarea, realizar las verificaciones que correspondan.

## 25.1. Funcionalidad

- Comprobar navegación.
- Probar botones.
- Revisar formularios.
- Comprobar enlaces.
- Verificar estados.
- Revisar funcionalidades existentes.

## 25.2. Diseño

- Revisar composición.
- Comprobar jerarquía.
- Verificar espaciado.
- Revisar tipografía.
- Comprobar consistencia.
- Detectar componentes repetitivos.
- Revisar responsive.

## 25.3. Animaciones

- Verificar preloaders.
- Comprobar transiciones.
- Revisar ScrollTrigger.
- Verificar parallax.
- Comprobar animaciones automáticas.
- Revisar microinteracciones.
- Detectar saltos y parpadeos.
- Comprobar limpieza de timelines.
- Revisar movimiento reducido.

## 25.4. Técnicas

- Ejecutar build.
- Ejecutar lint cuando exista.
- Ejecutar pruebas automatizadas disponibles.
- Revisar errores de consola.
- Verificar dependencias.
- Comprobar variables de entorno.
- Revisar rendimiento.

## 25.5. Pruebas visuales

Cuando exista navegador o herramienta de captura:

1. Abrir la página.
2. Revisar desktop.
3. Revisar móvil.
4. Inspeccionar el hero.
5. Recorrer las secciones.
6. Activar interacciones.
7. Comprobar animaciones.
8. Detectar problemas visuales.
9. Corregir problemas importantes.
10. Repetir verificaciones.

No afirmar que se realizaron pruebas visuales si no se abrió realmente la página.

---

# 26. Despliegue

Utilizar Vercel cuando sea la plataforma elegida y compatible con el proyecto.

## 26.1. Antes de producción

Comprobar:

- Build.
- Variables de entorno.
- Rutas.
- Enlaces.
- Formularios.
- Responsive.
- Animaciones.
- Accesibilidad básica.
- Errores de consola.
- Seguridad.
- Rendimiento razonable.

## 26.2. GitHub y Vercel

Cuando exista despliegue automático:

- Identificar la rama de producción.
- Evitar publicar cambios incompletos.
- Utilizar previews cuando corresponda.
- Revisar el resultado del despliegue.
- No asumir que un push garantiza una publicación exitosa.

## 26.3. Después del despliegue

Cuando exista acceso:

1. Abrir la URL publicada.
2. Comprobar que carga.
3. Revisar recursos.
4. Probar navegación.
5. Verificar responsive.
6. Comprobar animaciones.
7. Revisar errores evidentes.

No declarar un despliegue exitoso sin evidencia suficiente.

---

# 27. Reglas especiales de calidad visual

Estas reglas se aplican especialmente a páginas web creativas y comerciales.

1. No producir diseños genéricos.
2. No repetir siempre el mismo hero.
3. No utilizar las mismas tarjetas en todas las páginas.
4. No diferenciar proyectos únicamente cambiando colores.
5. No utilizar siempre el mismo carrusel de testimonios.
6. No colocar animaciones solo por decoración.
7. No repetir Fade Up en todas las secciones.
8. No abusar de efectos de parallax.
9. No saturar el hero con elementos flotantes.
10. No utilizar preloaders largos innecesariamente.
11. No crear secciones visualmente idénticas.
12. No sacrificar legibilidad por creatividad.
13. No sacrificar rendimiento por animaciones.
14. No ocultar problemas responsive.
15. No declarar animaciones funcionales sin verificarlas.
16. No utilizar imágenes deformadas.
17. No crear botones sin una función clara.
18. No inventar información comercial.
19. No añadir funcionalidades no solicitadas que aumenten innecesariamente la complejidad.
20. No considerar terminado un proyecto sin revisar su calidad.

**El objetivo es conseguir una experiencia digital distintiva, coherente y funcional.**

---

# 28. Checklist final

Antes de finalizar, comprobar:

### Proyecto

- [ ] Se respetó el objetivo.
- [ ] Se revisó el código existente.
- [ ] No se eliminaron funcionalidades innecesariamente.
- [ ] No se añadieron dependencias injustificadas.

### Diseño

- [ ] La identidad visual es coherente.
- [ ] El hero funciona correctamente.
- [ ] Las secciones tienen jerarquía.
- [ ] No existe repetición visual excesiva.
- [ ] La tipografía es legible.
- [ ] Las imágenes están correctamente distribuidas.

### Animaciones

- [ ] Los preloaders funcionan si existen.
- [ ] Las transiciones funcionan si existen.
- [ ] GSAP funciona correctamente.
- [ ] ScrollTrigger se activa donde corresponde.
- [ ] Las animaciones ambientales son fluidas.
- [ ] Las microinteracciones funcionan.
- [ ] Se respeta movimiento reducido.

### Responsive

- [ ] Desktop correcto.
- [ ] Tablet correcto.
- [ ] Móvil correcto.
- [ ] Sin overflow horizontal.
- [ ] Sin elementos inaccesibles.
- [ ] Navegación táctil funcional.

### Funcionalidad

- [ ] Botones funcionales.
- [ ] Enlaces correctos.
- [ ] Formularios verificados.
- [ ] Navegación correcta.
- [ ] Funcionalidades existentes preservadas.

### Técnica

- [ ] Build verificado.
- [ ] Sin errores críticos conocidos.
- [ ] Seguridad revisada.
- [ ] Sin secretos expuestos.
- [ ] Rendimiento razonable.
- [ ] Accesibilidad básica verificada.

### Git

- [ ] Se revisó `git status`.
- [ ] Los cambios están identificados.
- [ ] No se sobrescribió trabajo ajeno.
- [ ] El estado de commits está claro.
- [ ] Se conoce si existe push pendiente.
- [ ] Se conoce el estado del despliegue.

---

# 29. Formato de respuesta al finalizar

Al completar una tarea, responder de manera breve y estructurada.

## Cambios realizados

Explicar qué se modificó.

## Skills utilizadas

Indicar qué skills se utilizaron realmente y por qué.

No mencionar skills que no se ejecutaron.

## Verificación

Indicar:

- Pruebas ejecutadas.
- Resultado.
- Problemas encontrados.
- Pruebas que no pudieron realizarse.

## Estado de Git

Indicar si los cambios están:

- Sin commit.
- En commit local.
- En una rama remota.
- Integrados en la rama correspondiente.

## Estado de despliegue

Indicar si el proyecto está:

- Sin desplegar.
- Preparado para despliegue.
- En preview.
- Publicado en producción.

No afirmar despliegues no verificados.

## Pendientes

Mencionar únicamente problemas o tareas relevantes.

---

# 30. Principio final

Cada proyecto debe combinar:

- Estrategia.
- Diseño.
- Experiencia de usuario.
- Funcionalidad.
- Motion Design.
- Rendimiento.
- Accesibilidad.
- Seguridad.
- Mantenibilidad.

La calidad visual no se consigue acumulando efectos.

La calidad técnica no se consigue añadiendo complejidad.

**El objetivo es desarrollar productos digitales que tengan identidad propia, funcionen correctamente y ofrezcan una experiencia memorable.**

El agente debe actuar como un desarrollador profesional con criterio de diseño, no como un generador automático de plantillas.