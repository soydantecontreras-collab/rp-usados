# Verificación de Papelera · 14 de diciembre de 2026

- Vite y manifests correctos. Sintaxis PHP correcta. WordPress local: 152 comprobaciones de servicio y REST, 118 de HTTP e interfaz. La suite confirma el rol gestor, los permisos por objeto, los nonces, el bloqueo ante revisiones antiguas y la conservación frente al vaciado programado.
- Respaldo del alojamiento completado a las 23:31 hora argentina. ZIP privado de 462.028.559 bytes, prueba 7-Zip correcta, con archivos de producción y staging y dos dumps SQL. La configuración del ZIP confirma bases de datos separadas. SHA-256: 3063ff8936ce012d432fc7923c12eec131714cc29e14d0cbe5365ec60bfa275d.
- Se reemplazó únicamente el plugin en staging_html. El tema, el código de producción y los 31 vehículos reales se mantuvieron intactos.
- Fixture sintético de staging ID 15 con dos fotos sintéticas. Confirmación con nombre en escritorio y ancho móvil, retiro de Home y catálogo, ficha 404 y ambas imágenes HTTP 200. Restauración a borrador desde vista móvil con precio, moneda, kilómetros, estado, descripción, portada y orden de galería verificados. El fixture se dejó recuperable en Papelera para revisión.
- La invalidación interna incluyó Home, archivo y el permalink público anterior. Las respuestas de staging durante la comprobación fueron BYPASS en origen y CDN. No se certificó la expulsión de una respuesta HIT de la caché externa.
- ZIP de staging: SHA-256 4909adbb73d433d9af7779b2fd960833ca5d27656ada052af8f13e5719be2d06. No desplegar a producción sin aprobación.
