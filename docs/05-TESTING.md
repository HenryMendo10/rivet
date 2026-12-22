# 05 — Testing y control de calidad

**Activar para:** nuevas funcionalidades, cambios de UI, cambios de seguridad, versiones candidatas a producción.

## Pirámide proporcional
1. Revisar objetivos y criterios de aceptación; distinguir proyecto de muestra frente a producción.
2. `lint`, typecheck, tests y build **según scripts disponibles**; no inventar comandos.
3. Verificar navegación, enlaces, formularios, estados de error/éxito, carrito, accesos y permisos donde aplique.
4. Revisar responsive en anchos 320–430, 768, 1024, 1440; header, hero, grids, overlays, sticky, modales, footer.
5. Revisar accesibilidad: teclado, tab, foco, semántica, imágenes, contraste, motion reduced, táctil.
6. Medir si herramientas existen: LCP, CLS, INP, recursos y tamaño de bundles; no inventar cifras.
7. Para scroll y motion: animaciones activadas en realidad, limpieza, retorno de ruta, loops sin saltos, CPU móvil.
8. Para DB/auth/pagos/APIs: pruebas de autorización, validación y fallos; consultar seguridad.

## Cuando haya navegador
Abrir la preview; hacer recorrido de página, probar CTA, menús, forms, modales, links y efectos. Corregir defectos y volver a comprobar.
Si el entorno no ofrece navegador, **declarar explícitamente «no se realizó verificación visual»**; build verde no equivale a revisión visual.

## Lista para release
- [ ] Funcionalidad principal demostrada.
- [ ] Sin secretos en cambios.
- [ ] Seguridad aplicable revisada.
- [ ] Build/test, con resultados y fallas.
- [ ] Responsive y accesibilidad con evidencia o limitación explícita.
- [ ] SEO/OG si web pública.
- [ ] Variables de entorno de destino verificadas sin revelar valores.
- [ ] Preview revisada, errores críticos resueltos.
- [ ] Aprobación para producción.

Reporte: `Prueba | Entorno | Resultado | Evidencia | Pendiente`. No marcar «pasa» lo que no fue ejecutado.
