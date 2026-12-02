# RC3 revisada — investigación y corrección de los siete avisos

> Registro histórico de preparación local. Revisión aprobada y publicada como v1.0.0-rc3 sobre bf523c9; ver [publicación y congelamiento](20261202_rc3-publicacion.md). Se conservan los resultados y límites de la fase local.

02/12/2026 · Revisión local para aprobación. Sin push, despliegue, cambio de hosting o dominio. Se conservan las cinco mejoras comerciales, el diseño y la animación.

## Por qué RC2 tenía cero y después aparecieron siete

**La causa comprobada es la incorporación de los avisos al registro consultado por la auditoría, sin cambios en las dependencias.** No se debe interpretar que los siete problemas se descubrieron recién después de RC2: sus autores ya los habían divulgado y había parches disponibles. La explicación anterior necesitaba esa precisión.

Se contrastaron tres fuentes de evidencia:

1. Los nueve resultados originales guardados del 29/11/2026: completos, desarrollo y producción de tema, plugin y herramientas; todos con cero avisos en esa fecha.
2. Las declaraciones, overrides y lockfiles del tag RC2 y de la primera RC3: iguales, salvo la incorporación de scripts de pruebas en el package.json raíz, sin cambiar sus dependencias. Node 24.18.0/pnpm 10.34.7 se mantuvieron; la prueba actual usó Windows x64 y registry.npmjs.org. No se atribuyen estos resultados al pnpm 11 que trae el lanzador del entorno: se invocó explícitamente el pnpm 10 fijado por el proyecto.
3. Una prueba de control actual sobre RC2 intacta y RC3 intacta: **ambas devuelven los mismos siete IDs, versiones y rutas**. Las fechas de alta del registro npm coinciden con las de GitHub Advisory Database. Las APIs oficiales de los repositorios permiten distinguirlas de la divulgación original.

| Aviso | Paquete | Divulgado por el repositorio | Incorporado a Advisory Database / feed de auditoría |
| --- | --- | --- | --- |
| [GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c) | glob | 12/11/2026 | 01/12/2026 |
| [GHSA-cf2h-pxjq-68xw](https://github.com/advisories/GHSA-cf2h-pxjq-68xw) | minimatch | 10/11/2026 | 01/12/2026 |
| [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) | minimatch | 11/11/2026 | 01/12/2026 |
| [GHSA-6fxm-h49m-4fg3](https://github.com/advisories/GHSA-6fxm-h49m-4fg3) | isomorphic-git | 11/07/2026 | 30/11/2026 |
| [GHSA-pvh8-4vwp-j58p](https://github.com/advisories/GHSA-pvh8-4vwp-j58p) | isomorphic-git | 05/08/2026 | 30/11/2026 |
| [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr) | ws | 12/11/2026 | 01/12/2026 |
| [GHSA-7cfw-w2rf-f3jc](https://github.com/advisories/GHSA-7cfw-w2rf-f3jc) | fast-xml-parser | 13/11/2026 | 01/12/2026 |

Las fechas de la tabla son UTC; la evidencia conserva los timestamps completos. El “cero avisos” del 29/11 describe correctamente lo que devolvía el feed entonces, **no ausencia universal de vulnerabilidades ni de avisos en otros canales**. No hay evidencia de que las mejoras SEO hayan introducido esos paquetes. No se conserva una copia íntegra del servidor remoto de auditoría de aquel día; sí sus respuestas locales guardadas, los archivos versionados y la comparación controlada actual.

## Impacto real antes de corregir

| Grupo | Riesgo descrito | Exposición concreta en RP Usados |
| --- | --- | --- |
| glob: moderado | Consumo excesivo de CPU al recibir patrones ignore adversos | Cadena Archiver → archiver-utils. El empaquetador usa una allowlist explícita de archivos, no patrones recibidos desde /gestion; riesgo en herramientas si se incorporan entradas hostiles. |
| minimatch: alto | Compilación costosa de patrones de comodines largos | Mismo ámbito de empaquetado. No es un motor de búsqueda del catálogo ni procesa datos de compradores. |
| minimatch.escape: moderado | Un escape incorrecto puede permitir coincidencias inesperadas y afectar reglas de inclusión/exclusión | Relevante para integridad de archivos al usar patrones. Se conserva la comprobación de contenido exacto del ZIP, además del parche y el test de nombres literales. |
| isomorphic-git: dos altos | Escritura en archivos/metadatos de Git mediante un repositorio malicioso o symlinks; el alias NTFS es particularmente relevante en Windows | Dependencia de Playground/storage. Puede comprometer el equipo o la cadena de desarrollo si se clona material hostil. Las pruebas locales usaron archivos confiables y un repositorio sintético propio; no se ejecutaron PoCs contra archivos del usuario. |
| ws: alto | Agotamiento de memoria por un par WebSocket que fuerza acumulación de respuestas pong | Dos consumidores de Playground: php-wasm/node y xdebug-bridge. El aviso inicial mostraba una ruta representativa; la inspección completa detectó ambas y se corrigieron ambas. Los servidores de prueba permanecen en loopback y se detienen al finalizar. |
| fast-xml-parser: moderado | Bloqueo de CPU al validar XML adverso con atributos malformados | Se utiliza en herramientas/importación de Playground, no en el formulario PHP de vehículos. No se importaron XML no confiables; se probaron parseo, construcción, atributos y rechazo de XML inválido. |

Ninguno de estos paquetes se ejecuta como dependencia dentro del tema/plugin WordPress instalable. Eso limita la exposición directa del sitio, pero **no vuelve inocuo un fallo que pudiera comprometer una herramienta o producir un artefacto alterado**. Por eso se corrigieron; no se aceptaron simplemente por estar en desarrollo. Los siete avisos sumaban cuatro altos y tres moderados; no hay evidencia en esta auditoría de explotación efectiva.

## Corrección mínima aplicada

| Paquete | Antes | Después | Alcance |
| --- | --- | --- | --- |
| glob | 14.0.2 | 14.0.6 | Parche, sólo bajo archiver-utils@5.0.2 |
| minimatch | 11.0.1 | 11.0.8 | Parche mínimo que cubre sus dos avisos, bajo glob@14.0.6 |
| isomorphic-git | 1.38.6 | 1.38.8 | Parche que cubre sus dos avisos, en la cadena de storage |
| ws | 8.21.0 | 8.23.0 | Menor dentro de major 8; mínimo fijo, limitado a los dos consumidores de Playground 3.1.57 |
| fast-xml-parser | 5.12.0 | 5.12.1 | Parche en la cadena cli-util |
| fast-xml-builder | 1.3.1 | 1.3.2 | Único cambio transitivo adicional requerido por el parser actualizado |

No se forzó ninguna versión mayor ni se utilizó audit fix --force. Se conservaron Archiver, Playground, Playwright, Vite, GSAP y los demás paquetes fijados. El diff de ambos lockfiles contiene exactamente esos seis cambios de versión; no hubo una actualización general del árbol. Los paquetes auxiliares de matching/nombres/XML ya estaban en el lockfile y no requirieron actualizarse.

minimatch ahora exige Node 20 o >=22; el proyecto ya exigía Node 24 y se probó con 24.18.0. No se cambió el runtime. ws incorpora un límite a respuestas pong pendientes; los casos normales de echo y ping/pong siguen funcionando. Las versiones y sus metadatos se contrastaron con el registro npm y las notas oficiales.

## Compatibilidad y pruebas

Pasaron siete tests de contrato, que cubren expansión/mapping CommonJS de Archiver, cancelación de recorrido, coincidencias ordinarias, rechazo de expansión excesiva, escape literal, Git local real, WebSocket en las dos rutas y parseo/build/validación XML. Algunas comprobaciones comparten un test; el informe conserva los nombres y resultados exactos.

El único ajuste de una expectativa heredada es importante: el minimatch corregido **rechaza** un patrón sintético de expansión excesiva con RangeError en lugar de truncarlo silenciosamente a 64 filas. El test ahora exige ese rechazo; conserva los casos válidos. No se debilitó la validación ni se modificó un consumidor de producción para ocultar errores.

| Verificación repetida | Resultado |
| --- | --- |
| Instalación congelada de dependencias | Aprobada, pnpm 10.34.7 |
| Compilación pública/privada y manifests | Aprobada |
| Sintaxis | 79 archivos JS y 47 PHP válidos |
| Tests Node / controlador | 18 tests aprobados; 23 aserciones del controlador |
| Seguridad / servicio REST / caché | 161 / 135 / 28 controles aprobados |
| Seguridad HTTP / gestión HTTP/UI | 18 / 106 controles aprobados |
| Frontend público / SEO y contacto | 230 / 168 controles aprobados |
| Circuito de vehículos en una DB | 40 controles aprobados |
| Instalación de los ZIP en WordPress nuevo | 39 controles aprobados |
| Auditorías completa/dev/prod de los tres proyectos | 9 de 9 aprobadas; cero avisos |

La instalación congelada volvió a pasar; el comando completo verify:rc terminó correctamente, incluida la auditoría que antes lo detenía. No se añadieron ignores, excepciones, flags de supresión o cambios al umbral de severidad para obtener el resultado.

## Conservación de RC3 y artefactos

Los dos ZIP tienen exactamente los mismos bytes y SHA-256 que la primera RC3 instalada y comprobada:

| Archivo | SHA-256 conservado |
| --- | --- |
| rp-usados.zip | `0c704ac3ecb871f6de311917ad782ef802e801627bbaf7f31b7d71d878092e60` |
| rp-usados-security.zip | `7722d8f68665d3209b2c618d2f1dca6311f5e20cb6017205b4f4344e606be731` |

Los builds y todos los archivos de aplicación protegidos se conservaron. Comparación visual: **37 de 39 capturas idénticas**. Dos muestran diferencias mínimas de texto de selects nativos, 177 y 702 píxeles (0,0141% y 0,0498%), con las mismas dimensiones, valores y geometría; no se modificó ningún estilo ni el panel. Las pruebas funcionales y la igualdad de ZIPs acompañan esa revisión.

Se preservan los cinco cambios comerciales: horarios pendientes omitidos, descripciones dinámicas, Open Graph con fotos existentes, canonical sin duplicados y WhatsApp legible. No se cambió ningún PHP de aplicación, estilos/scripts, imágenes/videos, estructura de datos o funcionalidad respecto de la primera RC3. La comparación de ZIPs permite comprobarlo sobre los bytes que se instalarían, además de la revisión de fuentes.

Las respuestas y el informe de la primera RC3, con siete avisos, se conservan como historia. El registro nuevo no reescribe esos resultados ni mueve los tags previos. La revisión corregida tiene identidad propia en su commit, manifest y etiqueta local de revisión; no se publicó ninguna release.

## Riesgo residual y aprobación

**No queda pendiente ninguno de los siete avisos investigados.** No fue necesario aceptar un riesgo temporal, eliminar funcionalidades ni elegir una alternativa incompatible. Si un parche hubiese fallado, estaba previsto restaurar la configuración respaldada y documentar la excepción; no se necesitó ese rollback.

“Cero avisos” sigue siendo una observación del registro y de las versiones auditadas el 02/12/2026, no una garantía permanente. La propia investigación demuestra por qué hay que mantener la revisión periódica de avisos y contrastar fuentes del proveedor, sin depender sólo de una ejecución pasada.

La validación es local en Windows/Chromium/WordPress Playground con SQLite y datos sintéticos. No se ejecutó CI remoto para esta revisión, no se probaron teléfonos físicos ni se certificó INOVANEX, MySQL/InnoDB, SMTP, HTTPS/CDN, recuperación o rendimiento real de la animación. Esas comprobaciones siguen siendo parte de la futura puesta en producción autorizada.

La candidata corregida queda **para aprobación final**, sin push ni despliegue. El hosting, dominio y arquitectura permanecen fuera de esta intervención.


## Identidad de la revisión

La revisión se identifica por su commit y release-manifest.json del árbol limpio, y por la etiqueta **local** `v1.0.0-rc3-revision.1`. Se preserva `v1.0.0-rc3` como snapshot histórico de 11f1425 y RC2 permanece intacta. Ninguna etiqueta o release se publica sin aprobación. La etiqueta de revisión evita mover las referencias ya entregadas.
