> Registro histórico de la primera intervención. Los dos pendientes y el bloqueo de RC2 descritos abajo se resolvieron posteriormente con autorización de versiones mayores; el estado vigente está en [20261129_rc2.md](20261129_rc2.md).

# Corrección de dependencias — 29/11/2026

Base RC1: f9b9d9e3234bc6a325fb6f6c65fd29b48e21b206. Cambios autorizados aplicados en copia aislada; checkout original intacto. Respaldo completo Git verificado antes de editar y ZIPs RC1 conservados.

## Resultado
17 de 19 avisos resueltos, incluidos los tres altos. Quedan glob 10.5.0 (GHSA-3g3m-2fjr-6pw4) y minimatch 9.0.9 (GHSA-g3hv-75wg-m249), ambos moderados y sólo de desarrollo/empaquetado. No se usaron ignores ni overrides de versión mayor. Auditorías --prod de los tres proyectos: cero avisos. Ninguno de estos 19 paquetes afectados se ejecuta en los ZIP WordPress. Esto no certifica WordPress/hosting completos.

## Versiones
- Vite, tema: 6.4.3 → 6.4.5
- Vite, plugin: 6.4.4 → 6.4.5
- body-parser: 1.20.8 → 1.20.9
- fast-uri: 3.1.8 → 3.1.9
- qs: 6.16.0 → 6.16.1
- isomorphic-git: 1.37.6 → 1.38.6
- fast-xml-parser: 5.11.1 → 5.12.0
fast-xml-parser 5.12.0 exige además @nodable/entities ^3.1.0, is-unsafe ^2.0.3 y strnum ^2.5.1; se actualizan esos tres transitivos necesarios. Playground 3.1.57, PHP/WP y Playwright se conservan.

## Validación
Frozen setup, build, check (76 JS / 45 PHP / 11 tests y 23 aserciones del controlador), seguridad 161, servicio 135, caché 28, seguridad HTTP 18, gestión HTTP 106, frontend 230, instalación 39 y los mismos 40 controles integrales aprobados. audit:all falla por los dos avisos descritos. Se regeneraron ambos ZIP y son binariamente idénticos a RC1. Builds idénticos; fuentes runtime intactas. Comparación visual: 39 capturas, 39 idénticas en píxeles; detalles e interpretación en el informe externo.

## Alcance residual
El empaquetador usa entradas explícitas append(Buffer), sin patrones del usuario. Una comprobación fail-closed de exports glob/minimatch durante generación real y verificación de ambos ZIP terminó sin llamadas a sus funciones. Esto demuestra el recorrido probado; no corrige los paquetes ni autoriza una excepción. Archiver 8 cambia API/CommonJS a ESM y su rama readdir-glob aún requiere evaluación. No se fuerza esa migración.

## RC2
No creado: la condición del usuario exige todas las pruebas aprobadas y el audit sigue fallando. Sin commit, tag nuevo, push, release, hosting, DNS o arquitectura modificados. Los ZIP son artefactos de validación, no una release aprobada.

## Límites y continuidad
Playground SQLite y Chromium no certifican MySQL/InnoDB, SMTP, HTTPS/CDN, backup del hosting ni iPhone/Android físicos. Resolver los dos avisos restantes exige evaluar un cambio acotado del empaquetador o una excepción explícita; no se infiere ninguna aprobación.
