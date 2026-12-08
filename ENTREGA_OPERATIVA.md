# Entrega operativa — RP Usados RC3

Procedimientos y comprobaciones operativas del 07/12/2026. Se distinguen resultados
verificados de acciones pendientes; no acredita pruebas que no se ejecutaron.

## Cuenta individual del dueño

1. Obtener nombre, email individual de recuperación y responsable de la casilla comercial. No registrar contraseñas en este documento ni en Git.
2. Con una cuenta técnica Administrador, abrir Usuarios → Añadir nuevo en **producción**, verificando el dominio antes de guardar.
3. Usar un usuario individual y email validado. Asignar exclusivamente **RP Usados - Gestor de stock** (`rp_stock_manager`); no Administrador ni Editor.
4. Entregar el acceso por canal privado o mediante el establecimiento de contraseña nativo de WordPress, una vez comprobada la entrega de correo. No reutilizar cuentas de staging.
5. El dueño entra en `https://rpusados.com/gestion/`. Comprobar lectura y guardado autorizados y ausencia de permisos sobre usuarios, plugins, temas, ajustes, entradas y páginas.
6. Probar recuperación de contraseña con participación del destinatario y cerrar sesión al terminar. Mantener una cuenta técnica separada y un contacto de emergencia.

## Casilla contacto@rpusados.com

La casilla fue solicitada; su creación y entrega no deben darse por realizadas hasta verificarlas en INOVANEX.

1. En el servicio correcto de StackCP, abrir **Cuentas de correo electrónico**. Comprobar capacidad disponible, cuota y posibles cuentas existentes antes de crear nada.
2. Crear `contacto` para `rpusados.com` y definir una contraseña robusta de forma privada. Registrar quién administra la casilla y su recuperación; no publicar ese secreto.
3. Copiar los parámetros que muestre **esa cuenta** para webmail, IMAP y SMTP. Verificar el certificado del hostname; no aceptar advertencias TLS ni desactivar la validación del certificado.
4. Verificar MX, SPF y DKIM del dominio. No reemplazar registros ni agregar un segundo SPF sin revisar los existentes. DMARC requiere definir destinatario de reportes y política; no inventarlos.
5. Probar recepción desde una cuenta externa y envío a una cuenta externa, con autorización de sus titulares. Comprobar carpeta de spam y cabeceras SPF/DKIM/DMARC.
6. Configurar teléfono/computadora con IMAP cifrado y autenticación SMTP. La referencia de plataforma publica IMAP 993 y SMTP 465 o 587; confirmar hostname y modalidad TLS concretos en INOVANEX.
7. Una casilla creada **no configura automáticamente el envío de WordPress**. Inspeccionar el transporte ya instalado; si falta, acordar la solución soportada sin editar RC3 ni instalar otro plugin por iniciativa propia. Probar recuperación de contraseña con recepción real.

Inspección de la cuenta el 07/12/2026: el resumen muestra **0/2 cuentas** y la
página Cuentas de correo indica que no hay buzones. `contacto@rpusados.com` no se
creó todavía. El panel permite crearlo y advierte que puede tardar hasta 30 minutos
en recibir correo. Antes de crearlo faltan responsable y entrega privada de acceso.
No se ingresó ninguna contraseña ni se enviaron mensajes de prueba.

Referencia técnica de plataforma, no prueba del plan INOVANEX: https://docs.20i.com/email-hosting/setup-mailbox-outlook y https://docs.20i.com/email-hosting/wordpress-smtp-plugin . Los nombres genéricos publicados son `imap.stackmail.com` y `smtp.stackmail.com`; los parámetros reales del servicio prevalecen.

Comprobación DNS sin credenciales del 07/12/2026: MX `mx.stackmail.com` (prioridad 10) y SPF `v=spf1 include:spf.stackmail.com a mx -all`. La consulta de `_dmarc.rpusados.com` no devolvió un registro TXT. Esto no acredita existencia de la casilla, DKIM activo ni entrega de mensajes. No se modificó DNS.

INOVANEX anuncia dos cuentas de correo para Personal en https://inovanex.com/web-hosting/ . Confirmar la cuota y disponibilidad actuales dentro de la cuenta antes de crear `contacto`.

## Respaldos y recuperación

Actualización 08/12/2026: ver el registro
`docs/release/20261208-backup-restore-verification.md`. Se comprobó una
recuperación real del ZIP en carpeta privada del hosting y la importación de su
SQL con arranque de WordPress en una instancia local aislada. No se restauró
ninguna base activa. La frecuencia diaria está evidenciada por el calendario;
la retención de 30 días es la política publicada, todavía sin confirmación
contractual específica ni treinta días observables en esta cuenta reciente.

- Inspeccionar Timeline Backups para **archivos y base de datos**: última copia exitosa, fechas disponibles, programación, retención y alcance de staging/producción.
- La existencia de una copia manual no demuestra que haya programación automática. La caducidad del enlace de descarga tampoco equivale a la retención de snapshots.
- La documentación de plataforma describe retenciones distintas según producto. No atribuir 7, 30 o 60 días a INOVANEX sin evidencia de la cuenta o confirmación contractual.
- Si frecuencia o retención no aparecen, solicitar a soporte: frecuencia efectiva de archivos y DB, retención de cada una, ubicación externa, coste de restauración y si las casillas de correo están incluidas.
- INOVANEX anuncia **backups diarios con retención de 30 días** en https://inovanex.com/hosting-wordpress/ . Es la referencia comercial relevante del proveedor; todavía debe cotejarse con la programación y snapshots efectivos de este servicio. No confundir esta referencia con un ensayo de restauración aprobado.
- Conservar una copia externa verificable de DB + uploads + configuración + ZIP oficiales RC3. Los respaldos creados en otra PC no se presuponen disponibles aquí.
- Un ensayo de restauración requiere un destino aislado identificado. No restaurar sobre producción ni sobrescribir el staging con pruebas en curso sin acordarlo. Procedimiento técnico: `BACKUP_RESTORE.md`.

Comprobación en **Timeline Backups**, fechas tal como las muestra el panel:

| Alcance | Estado | Última instantánea |
| --- | --- | --- |
| Espacio web rpusados.com | Activo | 06/12/2026 22:50:05 |
| Base de staging | Activo | 07/12/2026 02:52:38 |
| Base de producción | Activo | 07/12/2026 02:58:59 |

La frecuencia diaria y los 30 días constan en la oferta pública de INOVANEX,
pero esta pantalla no presenta calendario/retención contractual detallados.
El historial de acciones manuales está vacío; eso no invalida las instantáneas
automáticas activas. Falta confirmación del proveedor sobre retención efectiva,
ubicación externa, cobertura de correo y costes de restauración.

La pantalla de backup manual elimina los ZIP descargables tras 12 horas.
El respaldo previo al cambio mobile se descargó y validó íntegro localmente:
167.153.123 bytes, 7.829 archivos, sin errores de ZIP. Sus datos/hash y rollback
constan en `docs/release/20261207-mobile-720p30.md`. Esa inspección del 07/12 no
ejecutó restauraciones. El ensayo aislado posterior del 08/12 se documenta arriba;
no se sobrescribieron producción ni staging.

## Prueba final en staging y limpieza

Registrar URL/ID y archivos creados para una unidad inequívocamente **PRUEBA TÉCNICA**. No usar stock real ni datos personales.

1. Guardar borrador y verificar que no aparezca en catálogo.
2. Subir portada y fotos, ordenar, guardar y comprobar orden en ficha.
3. Publicar con datos válidos; comprobar portada, datos y precio sólo en ficha.
4. Editar precio y características existentes; verificar la actualización en sesión anónima del staging protegido.
5. Pasar Disponible → Reservado → Vendido; verificar identificación de reserva y exclusión del vendido. Volver a Disponible y verificar reaparición.
6. Inspeccionar WhatsApp general y contextual sin enviar mensajes. El destinatario confirmado es `5491125348193`; la consulta individual debe incluir identificación y URL de staging de la unidad.
7. Comprobar caché con respuestas reales antes/después de publicar o cambiar estado. Un `MISS` aislado no acredita invalidación; distinguir navegador, origen y CDN. No purgar producción para probar staging.
8. Retirar todos los objetos de prueba creados, incluidas fotos exclusivamente de esta prueba, mediante la cuenta autorizada. Quitar una asociación no elimina el attachment. No borrar medios preexistentes o compartidos. Registrar limpieza y comprobar catálogo final.

## Estado y pendientes

Registro del 07/12/2026: producción usa el hero mobile 720p30 GOP1 + RAF,
verificado y documentado en `docs/release/20261207-mobile-720p30.md`.
Staging sigue protegido y noindex. Se creó exclusivamente allí la unidad QA
ID 7, «PRUEBA TÉCNICA QA STAGING — ELIMINAR CONTROL QA 2020».
Guardado de borrador, subida de portada, edición de precio a ARS 12.500,
kilometraje a 42.000 y versión, y publicación: comprobados. Catálogo sin precio;
ficha con precio y datos correctos. La portada es `01-portada-QA.png`, imagen
sintética identificada como QA/no stock.

Galería múltiple: se subieron `02-vertical-QA.png` y `03-cuadrada-QA.png`, ambas
al 100 %. Se invirtió su orden con los controles del panel, se guardó y se
comprobó en la ficha: portada → cuadrada → vertical. Contador 02/03, navegación,
lightbox y cierre con Escape: correctos. Los tres ratios se mostraron sin romper
el layout. El ensayo de reordenamiento se hizo con botones; no se certifica aquí
el gesto drag & drop ni una prueba física mobile de gestión.

Estados: Disponible visible, Reservado identificado en card y ficha, Vendido
requiere confirmación y sale del catálogo manteniendo su ficha y datos. Los
cambios se reflejaron al recargar sin purga manual. No se ensayó en esta ronda el
retorno Vendido → Disponible ni la eliminación individual de una asociación.

El WhatsApp de staging estaba vacío. Se guardó **sólo en staging**, mediante el
personalizador existente, el número confirmado `5491125348193`. Se verificaron
el enlace general y el contextual con nombre y URL de la unidad; no se enviaron
mensajes. Producción no se cambió durante estas pruebas.

Limpieza completada: ID 7 movido a papelera y eliminado definitivamente; lista de
Vehículos Todos (0). Las tres imágenes exclusivamente QA se eliminaron y la
biblioteca mostró «No se encontraron elementos multimedia». Tras cerrar sesión
de WordPress se abrió el catálogo protegido: estado vacío, sin unidad QA, con
enlaces WhatsApp correctos. No se eliminó contenido previo ni stock real.

Alcance de caché: se verificaron cambios de datos/estados al recargar y catálogo
final vacío sin sesión WP. HTTP Basic y las sesiones administrativas pueden
evitar cachés compartidas: esto no certifica un ciclo HIT→invalidación de CDN
anónima en producción. Repetir esa comprobación con la primera unidad real
autorizada. No crear stock ficticio público para medirla.

Confirmado durante la comprobación sin credenciales: producción pública con 200 y noindex; staging con HTTP Basic/401; gestión muestra login privado/no-store; API de vehículos sin sesión devuelve 401. `/gestion/` entrega CSP restrictiva, `frame-ancestors 'none'`, `X-Frame-Options: DENY` y `nosniff`. La Home pública no entrega CSP en los headers observados; no se añadió una política global que pueda interferir con mapa o animaciones. Se cerró la sesión de pruebas de WordPress.

El manual sencillo del dueño está en `MANUAL_GESTION.md`. No se creó su cuenta,
no se configuró SMTP, no se certificó recepción/recuperación de contraseña y no
se cargó stock real: requieren datos y participación del destinatario. No se
modificaron código, diseño, animaciones, plugins ni DNS en esta ronda operativa.

Datos de entrega aún requeridos: **[dato pendiente — confirmar con el cliente]** (nombre y email individual del dueño, responsable de la casilla comercial y stock real autorizado).
