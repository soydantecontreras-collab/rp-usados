## ADDED Requirements

### Requirement: Papelera privada de vehículos
El panel SHALL mover unidades autorizadas a la papelera y restaurarlas como borradores, conservando datos y fotos.

#### Scenario: Retirar y recuperar una unidad
- **WHEN** un gestor confirma una unidad identificada
- **THEN** la unidad sale del catálogo y se invalidan sus URLs
- **AND** permanece recuperable aun después de la limpieza automática
- **AND** se restaura como borrador con sus fotos y datos.

#### Scenario: Solicitud inválida
- **WHEN** falta un nonce válido, permiso por objeto o revisión vigente
- **THEN** la acción se rechaza sin cambiar la unidad.
