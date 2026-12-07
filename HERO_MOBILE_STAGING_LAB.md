# Hero mobile — laboratorio de staging

Acceso: **https://staging.rpusados.com/hero-lab/**. Requiere la protección HTTP Basic existente. No cambia producción ni la Home original de staging. Sin indexación. No hay nueva RC ni versión definitiva seleccionada.

## Qué probar en el teléfono

1. Abrir el índice y comenzar por **RC3 original**.
2. Repetir con **Original + controlador RAF**: usa exactamente el mismo video y permite aislar el cambio de controlador.
3. Comparar 720p48 GOP4, GOP2 y GOP1; después 720p30. Cada una tiene enlace con algoritmo original y otro RAF.
4. En cada página: primera carga, scroll lento, rápido, vuelta atrás, final negro/puente/curva y catálogo; luego recarga. Mantener la misma red, orientación y condiciones de batería en lo posible.
5. Plegar **Mediciones** mientras se evalúa visualmente. Abrirlo después; desplazarse dentro del panel hasta **Descargar JSON** para guardar el resultado. El JSON no se transmite a ningún servidor.
6. **Medir descarga red / caché** hace dos descargas del mismo recurso: `reload` y `force-cache`. Mide red solicitada y reutilización local; no purga la CDN. Para evaluar una primera visita realmente sin caché del navegador hay que limpiar la caché de ese sitio antes y anotar esa condición. No confundir `MISS` conservado en una respuesta cacheada con una nueva transferencia de red.

Los enlaces son páginas completas, no iframes ni paneles de scroll interno. El panel de métricas sí puede desplazarse para leer sus resultados; fuera de él el scroll es el del documento.

## Codificaciones verificadas

| Archivo | Frames | GOP | Bytes | Mbps aproximados | SSIM |
| --- | ---: | ---: | ---: | ---: | ---: |
| RC3 1080x1920 / 48 fps | 144 | 4 | 5.315.275 | 14,174 | Referencia |
| 720x1280 / 48 fps | 144 | 4 | 2.573.305 | 6,862 | 0,991302 |
| 720x1280 / 48 fps | 144 | 2 | 3.651.520 | 9,737 | 0,991791 |
| 720x1280 / 48 fps | 144 | 1 | 4.504.041 | 12,011 | 0,989778 |
| 720x1280 / 30 fps | 90 | 4 | 2.193.383 | 5,849 | 0,991741 |
| 720x1280 / 30 fps | 90 | 2 | 2.837.149 | 7,566 | 0,992540 |
| 720x1280 / 30 fps | 90 | 1 | 3.431.228 | 9,150 | 0,991748 |

Todas duran exactamente 3s, H.264 High/YUV420p, sin audio ni B-frames, CRF18/preset slow/faststart. Posters extraídos del primer frame de cada encode. Fuente disponible usada: MP4 aprobado de RC3, no un master sin pérdidas; las versiones 720p son recodificaciones derivadas. SSIM compara con ese MP4 escalado/muestreado al tamaño/fps correspondiente: **no** certifica calidad contra Blender ni mide fluidez temporal. 30fps muestrea el mismo recorrido sin optical flow ni acelerarlo.

## Controlador experimental

Mantiene destino más reciente y un solo seek pendiente, agenda escrituras mediante RAF y libera la búsqueda al terminar la decodificación. La presentación se sigue observando con requestVideoFrameCallback; el poster conserva su compuerta inicial. No hay reproducción automática, scroll interceptado, waits artificiales ni cambio del tramo de scroll. El algoritmo original se conserva como referencia; para 30fps sólo se adapta el número de muestras y su mapping. Desktop sigue usando media/controlador original.

## Mediciones preliminares: PC, no celular

Chrome de escritorio con DevTools a 400x816/DPR2. El user agent emulado dice Android/Pixel; **no es un teléfono físico ni prueba Safari**. Protocolo corto de rueda +230px, +230px, -260px, con pausas de observación; no es una medición de FPS sostenidos del teléfono.

| Perfil | Seeks completados | Callbacks de presentación | Seek p50 / p95 | Primer frame desde navegación |
| --- | ---: | ---: | --- | ---: |
| Original | 29 | 30 | 1,0 / 1,5 ms | 2741 ms |
| Original + RAF | 29 | 30 | 1,2 / 1,6 ms | 1030 ms |
| 720p48 GOP2 + RAF | 29 | 30 | 1,1 / 1,5 ms | 1605 ms |
| 720p30 GOP1 + RAF | 26 | 27 | 1,1 / 1,4 ms | 1628 ms |

Las cargas no tienen condiciones idénticas: original-RAF reutiliza un recurso visitado previamente. No atribuir su menor tiempo inicial al nuevo controlador. El muestreo de 30fps tiene menos posiciones posibles. No hay una mejora significativa de latencia demostrada en esta PC; no reproduce el problema del dispositivo real.

| Archivo | Descarga forzada (`reload`) | Reutilización (`force-cache`) |
| --- | ---: | ---: |
| Original | 1694,7 ms | 15,7 ms |
| 720p48 GOP2 | 1660,2 ms | 14,0 ms |
| 720p30 GOP1 | 1512,3 ms | 9,4 ms |

`force-cache` entrega un buffer completo desde la caché del navegador: sus bytes lógicos no equivalen a transferencia de red. No se certifica CDN fría. El heap JS observado varía con GC y no representa memoria del decodificador. GPU no disponible. Como cálculo, un frame YUV420 de 720p requiere 55,6% menos bytes que uno 1080p, sin inferir un consumo GPU real.

## Estado

Build del laboratorio y validaciones estáticas: OK. Índice con 14 perfiles: verificado en staging. Avance/retroceso en cuatro perfiles representativos, salida hacia catálogo y descarga/parseo de JSON: verificados en escritorio. MP4 original y archivos del tema/plugin RC3 no modificados. Las pruebas de los 14 perfiles en Android/iOS físicos y la elección definitiva quedan pendientes de comparación personal.

Fuentes reproducibles: `tools/hero-mobile-lab/encode.mjs`, `build.mjs`, `telemetry.js`. Salidas grandes y mediciones locales en `tools/.preview/` (ignoradas); paquete en Descargas `rp-hero-lab-staging-20261206.zip`. No importar el laboratorio a producción.
