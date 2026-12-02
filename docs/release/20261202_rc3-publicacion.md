# Publicación aprobada de v1.0.0-rc3

02/12/2026. [Pre-release publicada](https://github.com/soydantecontreras-collab/rp-usados/releases/tag/v1.0.0-rc3). **Validada localmente y en GitHub Actions; todavía no validada en producción. Desarrollo congelado hasta la instalación en producción.** No se desplegó la web ni se contrataron o modificaron hosting, dominio o DNS.

## Identidad aprobada y publicada

- Commit aprobado: `bf523c911b679c9b68bd0c5e2459435b9e41b53a`.
- Tag público anotado: `v1.0.0-rc3`, objeto `b472ecdc996b905268b4ddcdafed0d1185f21444`, apunta exactamente al commit aprobado.
- Release GitHub: `466745881`; prerelease=true, draft=false; publicada el `2026-12-02T19:02:29Z`.
- Main se integró por fast-forward al commit aprobado. El commit posterior a esta publicación sólo actualiza documentación Markdown de entrega/congelamiento; el código, dependencias, compilados y ZIP del tag permanecen intactos.
- La etiqueta local de primera revisión v1.0.0-rc3 (11f1425) nunca estuvo publicada; se conserva en un bundle previo y como review/rc3-first-local. La revisión aprobada también conserva la referencia local v1.0.0-rc3-revision.1. El nombre público v1.0.0-rc3 identifica exclusivamente bf523c9.

## GitHub Actions comprobado

- [Workflow completo con navegador sobre main](https://github.com/soydantecontreras-collab/rp-usados/actions/runs/46944856175): commit `bf523c911b679c9b68bd0c5e2459435b9e41b53a`, success. Jobs: build (ubuntu-latest)=success, build (windows-latest)=success, browser=success.

Se descargaron y descomprimieron 2 artifacts CI de Windows/Ubuntu. Los dos ZIP y el manifest de fuentes limpias coinciden byte por byte con los aprobados localmente; sourceCommit=bf523c911b679c9b68bd0c5e2459435b9e41b53a, sourceDirty=false. La cobertura remota es la del workflow existente (build/check/Node, seguridad, gestión/REST, caché, auditorías, empaquetado/instalación y navegador HTTP/gestión/frontend). SEO/contacto 168 y los 40 controles integrales adicionales conservan su evidencia local; no se modificó el workflow para ampliar alcance.

## Descargas públicas verificadas

Los cuatro archivos se comprobaron en borrador y se descargaron nuevamente después de publicar. SHA-256 calculado sobre los bytes recibidos:

| Archivo | Bytes | SHA-256 |
| --- | ---: | --- |
| [rp-usados.zip](https://github.com/soydantecontreras-collab/rp-usados/releases/download/v1.0.0-rc3/rp-usados.zip) | 15420681 | `0c704ac3ecb871f6de311917ad782ef802e801627bbaf7f31b7d71d878092e60` |
| [rp-usados-security.zip](https://github.com/soydantecontreras-collab/rp-usados/releases/download/v1.0.0-rc3/rp-usados-security.zip) | 103802 | `7722d8f68665d3209b2c618d2f1dca6311f5e20cb6017205b4f4344e606be731` |
| [release-manifest.json](https://github.com/soydantecontreras-collab/rp-usados/releases/download/v1.0.0-rc3/release-manifest.json) | 3421 | `1eb4c99c49b1510d9e9b80d10c23adaef8c0885a0374533b833203c19a28faab` |
| [SHA256SUMS.txt](https://github.com/soydantecontreras-collab/rp-usados/releases/download/v1.0.0-rc3/SHA256SUMS.txt) | 257 | `1fb70e79c57c4fd4072456e37cce9d07ee72174a682d5610930714fb3d1b4278` |

Los ZIP contienen el tema/plugin instalables, sin DB, cuentas ni fixtures. Son idénticos a la RC3 comercial comprobada; la corrección posterior de siete avisos afecta herramientas de desarrollo. Los cinco cambios comerciales autorizados se conservan. No se optimizó el hero ni se modificaron diseño, animaciones, funcionalidades o arquitectura.

## Respaldos RC1 y RC2

Se verificaron sus tags anotados y commits originales, releases públicas y descarga completa de los ZIP. Permanecen disponibles sin cambios:

- [RC1](https://github.com/soydantecontreras-collab/rp-usados/releases/tag/v1.0.0-rc1): f9b9d9e3234bc6a325fb6f6c65fd29b48e21b206.
- [RC2](https://github.com/soydantecontreras-collab/rp-usados/releases/tag/v1.0.0-rc2): a91095968d499e5e933fdf65046d01e9c59fc73f.

Respaldos locales previos y bundle de publicación conservados. La copia original con documentación pendiente permanece intacta; no se mezcló con el código aprobado.

## Validación local conservada y producción pendiente

[Investigación y regresión de seguridad](20261202_rc3-security.md), [cinco mejoras comerciales](20261202_rc3.md). verify:rc completo; nueve auditorías sin avisos al 02/12; seguridad 161, servicio REST 135, caché 28, seguridad HTTP 18, gestión UI 106, público 230, SEO/contacto 168, instalación 39 y circuito integral de vehículos 40, en una única DB sintética. Comparación: builds/ZIP iguales; 37 de 39 capturas idénticas y dos variaciones mínimas del texto de controles nativos revisadas.

**Pendiente de producción:** confirmación técnica de INOVANEX y accesos definitivos; dominio/origen HTTPS; WordPress y MySQL/MariaDB/InnoDB; caché/CDN; SMTP/recuperación; backups y restauración; cuenta del dueño, stock/fotos autorizadas; teléfonos físicos Android/iPhone y rendimiento del hero en el hosting definitivo. No se da por resuelto ni contratado el hosting, no se migra a Next.js/Vercel y no se certifican esas condiciones por haber pasado Playground/SQLite o CI.

## Congelamiento

A partir de esta publicación se congela el desarrollo hasta la instalación en producción. No incorporar nuevas mejoras ni modificar código, dependencias, diseño, animaciones, funcionalidades o arquitectura. Se conserva este registro de entrega; cualquier problema que aparezca se informa antes de alterar el candidato. Publicar esta pre-release no autoriza despliegue, contratación ni cambios de dominio/DNS.
