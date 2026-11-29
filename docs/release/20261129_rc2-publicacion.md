# Publicación aprobada de v1.0.0-rc2

29/11/2026. [Pre-release publicada](https://github.com/soydantecontreras-collab/rp-usados/releases/tag/v1.0.0-rc2). **Validada localmente y en GitHub Actions; todavía no validada en producción.** No se desplegó la web ni se modificaron hosting, dominio, DNS o arquitectura.

## Identidad aprobada y publicada

- Commit RC2: `a91095968d499e5e933fdf65046d01e9c59fc73f`.
- Tag anotado: `v1.0.0-rc2`, objeto `0534f6a62bed3f905d6ad4a5349741bd5fdf58c9`, conservado sin moverlo.
- Release GitHub: `462663565`; prerelease=true, draft=false; publicada el `2026-11-29T21:06:13Z`.
- Main integra el commit aprobado. Esta actualización posterior sólo cambia documentación de entrega; no altera el código ni los paquetes del tag aprobado.

## GitHub Actions verificado

- [CI del push de main](https://github.com/soydantecontreras-collab/rp-usados/actions/runs/46309588400): commit `a91095968d499e5e933fdf65046d01e9c59fc73f`, resultado success. Jobs: build (windows-latest)=success, build (ubuntu-latest)=success, browser=skipped.
- [Workflow completo, navegador activado](https://github.com/soydantecontreras-collab/rp-usados/actions/runs/46309590685): commit `a91095968d499e5e933fdf65046d01e9c59fc73f`, resultado success. Jobs: build (windows-latest)=success, build (ubuntu-latest)=success, browser=success.

Se descargaron los artifacts de ambos sistemas operativos de ambas ejecuciones: cuatro conjuntos con ZIP y manifests idénticos a los aprobados localmente. Los manifests indican el commit RC2 y sourceDirty=false. El job browser omitido en el push normal está cubierto por la ejecución manual sobre el mismo tag, donde fue activado y aprobado.

## Archivos publicados y comprobados

Cada archivo se verificó en borrador y volvió a descargarse desde la URL pública después de publicar. SHA-256 calculado sobre los bytes recibidos:

| Archivo | Bytes | SHA-256 |
| --- | ---: | --- |
| [rp-usados.zip](https://github.com/soydantecontreras-collab/rp-usados/releases/download/v1.0.0-rc2/rp-usados.zip) | 15419146 | `416b635fc4a213f53c70e662ea8136c57807b48832b7d436fda757bbce81e574` |
| [rp-usados-security.zip](https://github.com/soydantecontreras-collab/rp-usados/releases/download/v1.0.0-rc2/rp-usados-security.zip) | 103802 | `7722d8f68665d3209b2c618d2f1dca6311f5e20cb6017205b4f4344e606be731` |
| [release-manifest.json](https://github.com/soydantecontreras-collab/rp-usados/releases/download/v1.0.0-rc2/release-manifest.json) | 3398 | `e18afe0138b525f6a39f80fdfa65a5dbe8300d112073dc11a5579091a66ccf5d` |
| [SHA256SUMS.txt](https://github.com/soydantecontreras-collab/rp-usados/releases/download/v1.0.0-rc2/SHA256SUMS.txt) | 257 | `37692ed4b409d38f0c3adeca4a103253d445d83d1ce8678d9107a41ec9cc638b` |

Los ZIP mantienen exactamente los bytes comprobados localmente; contienen el tema y plugin instalables, sin cuentas/fixtures, DB ni secretos. La coincidencia con RC1 es esperada: RC2 corrigió las herramientas de desarrollo/empaquetado excluidas del runtime WordPress. Los archivos release-manifest.json y SHA256SUMS.txt identifican y permiten verificar el par aprobado.

## Validación local conservada

[Registro de preparación y pruebas](20261129_rc2.md): 19 avisos originales resueltos; nueve auditorías completa/dev/prod sin avisos; seguridad, gestión/REST, caché, frontend, build e instalación aprobados; los mismos 40 controles integrales con una DB y 39 capturas idénticas. El registro de preparación se conserva como historia de esa fase.

## Pendientes que impiden certificar producción

Hosting y titularidad/dominio; staging real; MySQL/MariaDB e InnoDB; HTTPS/caché/CDN; correo/recuperación; backup y restauración de operación; cuenta del dueño; stock y fotografías autorizados; teléfonos físicos Android/iPhone. Playground SQLite y CI Linux/Windows no certifican la infraestructura final. No se da por elegido DonWeb, INOVANEX ni una migración a Next.js/Vercel.

La aprobación de push/pre-release no autoriza un despliegue. Cualquier publicación de la web o cambio de dominio requiere autorización expresa posterior.
