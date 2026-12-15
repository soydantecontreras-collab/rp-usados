## Context
El plugin ya tiene permisos específicos y hooks de caché.

## Decisions
POST con nonce por unidad y operación, control de revisión y el mismo bloqueo que el guardado. WordPress maneja trash/untrash, restaurando directamente en draft. Las unidades enviadas desde el panel quedan protegidas del vaciado automático. Se preservan fotos y metadatos. La invalidación existente captura también el permalink previo. La interfaz reutiliza el diálogo del panel y tiene confirmación HTML si JS falla.
