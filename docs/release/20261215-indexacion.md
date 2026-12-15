# Activación de la indexación pública — 15/12/2026

Se desactivó «Disuade a los motores de búsqueda de indexar este sitio» en Ajustes → Lectura de WordPress en producción. Se verificó el resultado sin sesión. La operación se limitó a ese ajuste y no modificó unidades, fotografías, estados ni cambios del equipo en el inventario.

- Home y catálogo responden con HTTP 200, una canonical propia, descripción y sin `noindex`. `robots.txt` anuncia `https://rpusados.com/wp-sitemap.xml`, que responde con HTTP 200.
- Las 35 URLs del sitemap del CPT Vehículo respondieron con HTTP 200, canonical propia, descripción, imagen Open Graph y enlace al WhatsApp confirmado. Este recuento corresponde a URLs del sitemap; no equivale al total de la vista de stock activo del panel.
- Se confirmaron la dirección Chacabuco 399, Ciudadela, la trayectoria desde 1990 y el destino de WhatsApp `wa.me/5491125348193`.
- `/gestion/` muestra el acceso sin sesión y conserva `X-Robots-Tag: noindex, nofollow, noarchive`. La API privada responde con HTTP 401 y el mismo encabezado. Staging conserva la protección HTTP Basic y responde con HTTP 401 sin credenciales.
- El sitemap nativo incluye la entrada «¡Hola mundo!», la «Página de ejemplo», el archivo de categoría y los archivos de autor públicos. Queda pendiente decidir la exclusión o retirada de ese contenido auxiliar.
- La Papelera se verificó en staging en `8e864dcee21b5914953f9be88406980e4d507b01`. La verificación autenticada en producción no mostró la Papelera ni la acción de eliminar. El despliegue del plugin permanece pendiente de confirmación.
- Se inició la verificación de la propiedad de dominio `rpusados.com` en Google Search Console. El envío del sitemap queda pendiente de que Google valide el registro TXT de titularidad.
