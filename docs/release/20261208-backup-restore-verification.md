# Comprobación operativa de backups y restauración — 08/12/2026

## Alcance y seguridad

Servicio de INOVANEX identificado como WordPress Personal, dominio rpusados.com.
No se modificó código de aplicación, DNS, protección de staging ni indexación.
No se restauró sobre `public_html`, `staging_html` ni sus bases activas.

## Frecuencia y retención

Timeline Backups figura activo para el espacio web y las dos bases.
El calendario del espacio web permite seleccionar todos los días del 3 al 7 de
diciembre. El de producción permite los días 3 al 8. Hay evidencia de frecuencia
diaria y, en esta cuenta reciente, cinco días recuperables de archivos y seis
de base de datos al momento de la inspección.

Últimas instantáneas mostradas en el listado, hora del panel:

| Recurso | Fecha |
| --- | --- |
| Espacio web | 07/12/2026 23:15:58 |
| Base de staging | 08/12/2026 02:53:33 |
| Base de producción | 08/12/2026 02:56:06 |

La documentación oficial de Timeline Backups especifica snapshots diarios y
retención de 30 días; INOVANEX anuncia esa política para su hosting WordPress.
La pantalla de esta cuenta y el detalle del plan contratado no muestran un
parámetro numérico de retención. No se afirma haber observado treinta días de
historial ni verificado por soporte una excepción o condición contractual.

Referencias:

- https://docs.20i.com/databases/restore-site-timeline-backups
- https://docs.20i.com/reseller-hosting/automatic-timeline-backups
- https://inovanex.com/hosting-wordpress/

Pendiente para INOVANEX: confirmar por escrito frecuencia y retención efectivas
de archivos y de ambas bases de este servicio, cobertura/ubicación de las copias,
y condiciones o coste de restauración. No se envió un ticket en nombre del cliente.
La caducidad de 12 horas de ZIP manuales no equivale a retención de Timeline.

## Recuperación real de archivos en el hosting

Fuente: ZIP original generado por el panel el 06/12/2026, previamente descargado
y validado. 167.153.123 bytes; SHA256
`253298e54c155d902886deeb30131b20c4c6853cbebe0f45b2879a48a32f5358`.
Es un punto anterior a la optimización mobile; no se usó para reemplazar la web.

En Copia de seguridad / Restaurar se seleccionó exclusivamente
**Descomprimir todos los archivos en un directorio temporal**. La casilla
**Restaurar bases de datos** permaneció desmarcada. El trabajo del panel,
iniciado el 08/12/2026 a las 15:54:30 según el panel, informó
**Website restore completed** y confirmó restauración de bases **No**.

El File Manager mostró `restore-69f5-2026-12-08/` en la raíz privada del paquete,
como hermana de `public_html/` y `staging_html/`. Dentro se comprobaron
`public_html/`, `staging_html/`, `database_backups/`, `manifest.json` y los
archivos de raíz del respaldo. No se abrió ni ejecutó el WordPress de esa copia
en el servidor y no se expusieron credenciales.

No se ejecutaron los botones finales de restauración de Timeline sobre bases
existentes. La prueba de archivos utilizó el ZIP manual, no un snapshot directo
de Timeline: no confundir los dos mecanismos.

## Recuperación de SQL y arranque en destino local aislado

Destino desechable fuera del repositorio:
`%LOCALAPPDATA%/RPUsadosRestoreTest/20261208-155457/`.

- Se extrajeron 3.892 archivos del sitio público del mismo ZIP. Se excluyó el
  `wp-config.php` de producción para no ejecutar sus conexiones reales.
- Se recuperó el SQL de producción incluido en el ZIP, sin cambiar su contenido.
- Instancia MariaDB propia con directorio de datos nuevo, enlazada sólo a
  `127.0.0.1:33387`, base `rp_restore_verification` y credencial temporal privada.
  No se utilizó ni alteró una instancia local preexistente.
- El cliente mysql antiguo de esta PC rechazó la cabecera sandbox del dump.
  La importación final se hizo por mysqli, sin comandos de cliente ni reescritura
  del SQL original. Terminó correctamente.
- **12 tablas recuperadas; CHECK TABLE: OK en las 12**. Conteos del snapshot:
  un usuario, seis posts, cero vehículos y cero attachments en producción.
- Con configuración exclusivamente local, WordPress **7.1.5** arrancó y reconoció
  el tema `rp-usados`, sus archivos/manifest, el CPT `vehiculo`, el rol
  `rp_stock_manager` y el plugin `rp-usados-security` activo.
- Se deshabilitaron cron, actualizaciones y HTTP externo en la configuración de
  la copia. No se abrió un servidor HTTP, no se enviaron correos ni se hicieron
  operaciones sobre usuarios reales.
- La instancia temporal se apagó al terminar; no quedó escuchando el puerto.

Entorno de ensayo: PHP 8.2.12 / MariaDB 10.4.32 ya disponibles en esta PC.
No certifica una recuperación completa online sobre PHP 8.4 / MariaDB 10.11 del
hosting ni sustituye una prueba de recuperación de contraseña. No se repitió
la QA funcional de catálogo/galería/gestión previamente aprobada.

Las copias privadas de prueba se conservan para trazabilidad; no están en Git
ni en directorios web públicos. Los secretos temporales no se incluyen en este
informe. No se crearon cuentas del dueño ni stock de ejemplo.

## Comprobación posterior de no afectación

- Producción responde 200, conserva noindex y la referencia mobile aprobada
  `hero-mobile-v4-720-30-g1-crf18.mp4`.
- Staging responde 401 sin autenticación HTTP Basic.
- La URL pública `/restore-69f5-2026-12-08/manifest.json` responde 404.

Resultado: recuperación de archivos en carpeta privada del hosting, importación
real del SQL y arranque de WordPress en copia local aislada comprobados.
Pendiente: confirmación contractual de retención por INOVANEX. No presentar
estos resultados como una restauración online integral de producción.
