# 04 — Seguridad por riesgo: antes, durante y después

**Cuándo activar:** auth, datos personales, bases de datos, servicios, APIs, pagos, archivos y antes de publicar. No asumir que «web generada por IA» significa segura; este checklist **no sustituye** una auditoría humana cuando hay riesgos altos.

## Matriz de 12 controles
Para cada control informa **PASA / FALLA / NO APLICA / NO VERIFICADO**, evidencia (archivo, configuración o test), severidad y corrección:

1. **Autenticación y contraseñas:** usar proveedor/método robusto, hashing moderno si se gestionan contraseñas; sesiones/cookies seguras; no guardar contraseñas en texto plano.
2. **Claves/secretos:** API keys privadas, tokens y credenciales fuera del cliente y Git; servidor y almacén seguro de variables; rotación si hay exposición.
3. **Datos/tenant isolation:** privilegios mínimos, acceso por usuario/organización; verificar RLS real en Supabase u otro control equivalente. **No confiar solo en filtros frontend**.
4. **HTTPS/transporte:** TLS público, redirecciones seguras, cookies Secure cuando aplique; revisar encabezados según riesgo.
5. **Validación de entradas:** validar en servidor tipos, longitudes, formatos, permisos y esquema; cliente solo para UX.
6. **Ataques comunes:** SQL injection (consultas parametrizadas), XSS (escapado/sanitización), CSRF (protección si cookies), SSRF y exposición de errores según superficie.
7. **Rate limiting:** límites por identidad, IP o endpoint sensible; antiabuso de login, contacto, correo, IA, recuperación y APIs; **5/min es un ejemplo, no regla universal**.
8. **Admin, roles y rutas:** controles server-side en cada acción/endpoint; evitar IDOR/BOLA; MFA para privilegios altos si corresponde.
9. **Precios, pagos y pedidos:** verificar precio, descuentos, totales, estado de pago y webhooks en servidor; nunca confiar en monto enviado por cliente.
10. **Subida de archivos:** allowlist de tipo real, tamaño máximo, escaneo si justifica, nombres/rutas seguros y acceso restringido.
11. **Dependencias:** revisar CVEs y lockfile, minimizar paquetes, actualizar con pruebas de compatibilidad.
12. **Secretos históricos:** inspeccionar código, commits e historial Git; si hubo filtración, **revocar/rotar**, no basta con eliminar archivo en último commit.

## Cuándo ejecutar
- **Al diseñar:** modelo de amenazas básico (qué datos, roles, canales, pérdidas posibles).
- **En desarrollo:** cada función nueva de auth/API/pagos/archivos implica revisión de permisos, validación y error handling.
- **Antes del PR/merge:** lint/tests, revisión de cambios, secretos y dependencias pertinentes.
- **Antes de producción:** ejecutar los controles aplicables y comprobar entorno real; no liberar con hallazgos críticos o altos conocidos sin resolver o aceptación formal adecuada.
- **Después de desplegar:** comprobar logs, accesos, errores, registros de seguridad, monitoreo y respuesta a incidentes; revisar tras cambios de configuración.

## Reglas técnicas
- Mantener `.env.example` sin valores reales; ignorar `.env*` sensibles cuando corresponda.
- No imprimir secretos ni datos personales en logs, capturas, respuestas o tickets.
- No usar llaves de servicio Supabase en frontend ni llamar «RLS segura» sin inspeccionar políticas.
- Validar origen y firma de webhooks; proteger contra replays e idempotencia si el proveedor lo exige.
- Política de CORS es **no** un control de autorización.
- Revisar autenticación separada de autorización; un usuario autenticado no puede leer datos de otro.
- Headers CSP/HSTS solo cuando encajen y se hayan probado, para no romper recursos.
- Datos de clientes en repos privados y permisos restringidos. No incluir claves en documentación.
- Un resultado no verificado **no cuenta como aprobado**.

## Plantilla de reporte
`Control | Estado | Severidad | Evidencia | Corrección/Responsable`
Añadir alcance, entorno revisado (dev/preview/prod), riesgos residuales, pruebas ejecutadas y pasos de remediación.
No afirmar «100 % seguro», «pentest superado» ni «cero vulnerabilidades» sin una auditoría demostrable.
