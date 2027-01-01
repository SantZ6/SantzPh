# Revisión técnica del repositorio SANTZ__PH

## Resultado

La estructura del sitio es coherente para un sitio estático: la portada y la página de circuito tienen sus propios archivos HTML/CSS/JS, y la página de circuito carga el catálogo desde Google Apps Script mediante `drive-gallery-config.js`.

## Correcciones aplicadas en esta revisión

1. **Nombre original de Drive:** el conector ahora asigna `file.getName()` directamente a `photo.name`. La galería muestra el nombre completo tal cual, incluida extensión, mayúsculas, espacios, tildes, guiones y guiones bajos. La fecha se calcula por separado y no modifica el título.
2. **JSONP:** el frontend ahora utiliza `prefix=SANTZ_DRIVE_GALLERY_CALLBACK`, el parámetro mostrado en la documentación oficial de Google. Apps Script acepta tanto `prefix` como el alias anterior `callback`.
3. **Diagnóstico de carga:** se añadieron mensajes distintos para respuesta inválida, error de Drive, error de carga y tiempo de espera.
2. **Fecha:** continúa extrayéndose del prefijo `AAAA-MM-DD` si existe; si no, de la carpeta; si tampoco existe, usa la fecha de creación del archivo en Drive.
3. **Tiempo de espera:** el frontend ahora abandona el estado de carga después de 20 segundos si Apps Script no devuelve el JSONP esperado y muestra un mensaje útil.
4. **Caché:** se cambió la clave a `santz_drive_gallery_v2` para no servir el catálogo anterior y se implementó caché por fragmentos para soportar catálogos más grandes dentro de los límites aproximados de CacheService.
5. **Documentación:** se actualizó README y las guías para eliminar instrucciones antiguas que pedían editar manualmente el catálogo de fotos, y explicar que no hace falta renombrar imágenes.

## Hallazgos que debes tener presentes

- `drive-gallery-config.js` contiene una URL válida en formato de implementación `/exec` y tiene `enabled: true`. El formato es correcto, pero solo una prueba en vivo puede confirmar que esa implementación está disponible y devuelve fotos.
- `google-drive-apps-script/Code.gs` en GitHub conserva `PEGA_AQUI_EL_ID_DE_LA_CARPETA`. Esto es una plantilla y **no** refleja necesariamente el código del proyecto Apps Script que ya configuraste en tu cuenta. No copies esta plantilla encima de tu proyecto desplegado sin volver a colocar el ID real de la carpeta y volver a publicar una versión.
- La carpeta de Drive a la que apunta la implementación debe contener únicamente fotos con marca de agua que aceptas hacer públicas. La URL de las imágenes puede ser compartida y guardada por visitantes.
- El formulario principal sigue en modo `mailto:` y `CONTACT_EMAIL`/`WHATSAPP_NUMBER` siguen vacíos en `script.js`; contacto no queda completamente activado hasta configurarlos.
- Varias imágenes de portada/portafolio siguen siendo imágenes de referencia. Sustitúyelas antes de anunciar la web como portafolio final.
- `CONTACT_EMAIL` y `WHATSAPP_NUMBER` continúan vacíos; el formulario muestra un aviso de demostración y no enviará consultas hasta configurarlos. El formulario usa `mailto:`, no un backend.
- El catálogo del Apps Script tiene un límite de 3.000 fotos y no implementa paginación remota. Si el archivo supera ese volumen o recibe tráfico alto, habrá que optimizar la consulta o introducir una capa CDN.

## Comprobaciones ejecutadas

- `node --check` en `circuito.js`, `script.js`, `drive-gallery-config.js`, `circuit-photos.js` y `pricing-data.js`: correcto.
- Revisión de nombres de scripts y CSS referenciados desde los dos HTML: presentes en el ZIP.
- Revisión estática de HTML: correcta (sin análisis completo de accesibilidad ni prueba visual de todos los tamaños).
- La prueba de red directa al dominio `script.google.com` no pudo realizarse desde este entorno, así que no se certifica la respuesta en vivo de Google Apps Script ni la carga final en Cloudflare.
