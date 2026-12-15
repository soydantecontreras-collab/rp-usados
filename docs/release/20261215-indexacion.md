# Activación de la indexación pública — 15/12/2026

Se desactivó «Disuade a los motores de búsqueda de indexar este sitio» en Ajustes → Lectura de WordPress en producción. Se verificó el resultado sin sesión. La operación se limitó a ese ajuste y no modificó unidades, fotografías, estados ni cambios del equipo en el inventario.

- Home y catálogo responden con HTTP 200, una canonical propia, descripción y sin `noindex`. `robots.txt` anuncia `https://rpusados.com/wp-sitemap.xml`, que responde con HTTP 200.
- Las 35 URLs del sitemap del CPT Vehículo respondieron con HTTP 200, canonical propia, descripción, imagen Open Graph y enlace al WhatsApp confirmado. Este recuento corresponde a URLs del sitemap; no equivale al total de la vista de stock activo del panel.
- Se confirmaron la dirección Chacabuco 399, Ciudadela, la trayectoria desde 1990 y el destino de WhatsApp `wa.me/5491125348193`.
- `/gestion/` muestra el acceso sin sesión y conserva `X-Robots-Tag: noindex, nofollow, noarchive`. La API privada responde con HTTP 401 y el mismo encabezado. Staging conserva la protección HTTP Basic y responde con HTTP 401 sin credenciales.
- El sitemap nativo incluye la entrada «¡Hola mundo!», la «Página de ejemplo», el archivo de categoría y los archivos de autor públicos. Queda pendiente decidir la exclusión o retirada de ese contenido auxiliar.
- La Papelera se verificó en staging en `8e864dcee21b5914953f9be88406980e4d507b01`. La verificación autenticada en producción no mostró la Papelera ni la acción de eliminar. El despliegue del plugin permanece pendiente de confirmación.
- Se inició la verificación de la propiedad de dominio `rpusados.com` en Google Search Console. El envío del sitemap queda pendiente de que Google valide el registro TXT de titularidad.

## Cierre de Papelera y sitemap

- INOVANEX generó un respaldo de archivos y bases de datos antes de instalar el plugin. Se descargó `rpusados.com-5ff7-2026-12-15.zip` (505.329.297 bytes) y se comprobó su integridad con 7-Zip. Se preparó y verificó también `rp-usados-security-rollback-20261215.zip`, extraído del plugin de producción anterior. Si se requiere rollback, reinstalar únicamente ese ZIP del plugin. La base de datos y los archivos de stock se conservan en producción.
- Se actualizó exclusivamente el plugin `rp-usados-security` mediante el instalador de WordPress. El ZIP aplicado contiene 23 archivos y tiene SHA-256 `af64a8d60e5eafe3c8979cbfe6299ba6b8220cc0bfd726ccc94d93cfd0ccc251`. La Papelera cargó vacía y se abrió y canceló una confirmación desde Stock activo. La prueba funcional de mover y restaurar se hizo en staging con datos ficticios y no se repitió sobre stock real.
- Antes y después se verificaron 30 unidades en la vista Stock activo y 35 URLs de vehículos en el sitemap. Las 35 fichas dieron HTTP 200 y coincidió la huella del contenido principal de sus páginas. No se actualizó el tema ni se editaron datos del stock.
- El sitemap nativo conserva la Home y el sitemap de Vehículos. Excluye las entradas y páginas de ejemplo por su slug conocido y el proveedor de autores. Las rutas del sitemap de autores y del sitemap de entradas que sólo contenía «¡Hola mundo!» devolvieron HTTP 404. La publicación de las páginas de ejemplo quedó intacta.
- Se agregó el TXT de Google en la raíz del dominio y se comprobó que el SPF existente siguiera publicado. Search Console confirmó la propiedad por DNS. Se envió `https://rpusados.com/wp-sitemap.xml` y el informe de detalle confirmó que el índice se procesó correctamente. El recuento inicial de páginas descubiertas era 0.
- La Home y el catálogo mantienen su canonical y permiten indexación. Staging conserva HTTP Basic, `/gestion/` conserva `noindex` y la API privada devuelve HTTP 401 sin sesión.
- Vite y ambos manifests, sintaxis PHP (51 archivos), Gestión (152 comprobaciones) y SEO con WordPress local (171 comprobaciones) pasaron.
