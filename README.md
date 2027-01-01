# SANTZ__PH — sitio web (revisión del repositorio)

Sitio estático bilingüe ES/EN para SANTZ__PH. Incluye portada, portafolio, proyectos, presentación, precios editables, contacto y una página independiente de Circuito diario conectada a Google Drive mediante Google Apps Script.

## Archivos principales

- `index.html`, `styles.css`, `script.js`: portada, estilos y comportamiento de la página principal.
- `pricing-data.js`: precios, descripciones y entregables editables; consulta `GUIA-EDICION-PRECIOS.md`.
- `circuito.html`, `circuito.css`, `circuito.js`: página de Circuito diario, galería, búsqueda, filtro por fecha y visor de imágenes.
- `drive-gallery-config.js`: URL pública de Apps Script que alimenta la galería. Ya contiene una URL de implementación y `enabled: true` en esta copia del repositorio.
- `google-drive-apps-script/Code.gs`: código fuente/plantilla del catálogo de Drive. El ID de carpeta queda como marcador en este archivo; el proyecto Apps Script desplegado en Google es independiente del archivo que se guarda en GitHub.
- `circuit-photos.js`: catálogo manual opcional de respaldo; normalmente debe permanecer vacío cuando Drive está activo.
- `GOOGLE-DRIVE-CONNECTION.md`: configuración de Drive, despliegue, nombres de archivo y mantenimiento.
- `STORAGE-AND-PUBLISHING.md`: almacenamiento, hosting y publicación.

## Google Drive: cómo se incorporan las fotos

La página de Circuito diario consulta el catálogo publicado por Apps Script usando la URL indicada en `drive-gallery-config.js`. El catálogo devuelve los archivos de la carpeta pública dedicada y sus subcarpetas; la galería carga las imágenes desde Google Drive.

**No necesitas renombrar las fotografías.** La tarjeta muestra el nombre exacto del archivo que tiene en Drive, incluida su extensión, mayúsculas, espacios, tildes, guiones y guiones bajos. La fecha se calcula por separado: primero intenta leer `AAAA-MM-DD` al principio del nombre; luego busca esa fecha al principio de la carpeta; si no la encuentra, utiliza la fecha de creación de Drive.

Para publicar una foto nueva:

1. Exporta desde tu computador la versión que ya tiene la marca de agua incrustada.
2. Sube esa copia a la carpeta de Drive aprobada para publicación o a una subcarpeta.
3. Espera hasta cinco minutos por la caché y recarga `circuito.html`.

No debes subir originales, fotografías privadas ni imágenes que no quieras hacer públicas. La carpeta compartida como “Cualquier persona con el enlace — Lector” debe contener únicamente copias autorizadas para publicación.

### Configuración de la conexión

- `drive-gallery-config.js` contiene la URL `/exec` actualmente configurada para la web.
- `google-drive-apps-script/Code.gs` en el repositorio es una plantilla; mantiene `PEGA_AQUI_EL_ID_DE_LA_CARPETA` como marcador. El proyecto de Apps Script desplegado en tu cuenta no se modifica al cambiar el archivo de GitHub.
- Si modificas el código de Apps Script, conserva el ID de tu carpeta en el editor de Google y publica una nueva versión de la implementación.
- Si creas una implementación nueva, actualiza `webAppUrl` en `drive-gallery-config.js` y vuelve a desplegar Cloudflare Pages.

Sigue `GOOGLE-DRIVE-CONNECTION.md` para instrucciones detalladas y comprobaciones.

## Precios

Edita únicamente `pricing-data.js` para cambiar precios, textos e inclusiones. Los cuatro importes actuales son ejemplos: $25.000 COP por fotografía individual de circuito, $100.000 COP por 5, $180.000 COP por 10 y desde $250.000 COP por sesión. Revisa también los entregables y tiempos antes de publicar tarifas definitivas.

## Contacto

En `script.js` configura `CONTACT_EMAIL` y `WHATSAPP_NUMBER`. El correo debe ser una dirección que recibas y WhatsApp debe incluir el código de país y solo dígitos. El formulario actual utiliza `mailto:`; no envía mensajes a una base de datos ni a un buzón por sí solo. Para un formulario profesional conectado, integra un proveedor de formularios o un backend.

## Sustituir las imágenes de la portada

Las fotografías de ejemplo de la portada/portafolio son independientes de la galería de Circuito diario. Sustituye sus URLs en `index.html` por fotografías tuyas que tengas derecho a publicar. No edites los originales del computador para realizar este reemplazo: usa las copias optimizadas que desees mostrar en la web.

## Ejecutar en local

Desde la raíz del proyecto puedes iniciar un servidor estático:

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000/index.html` y `http://localhost:8000/circuito.html`.

## Publicar en Cloudflare Pages

El proyecto es HTML/CSS/JavaScript estático y no necesita un comando de compilación. Conecta el repositorio de GitHub a Cloudflare Pages, usa la raíz del repositorio como directorio de salida y deja vacío el comando de build. Cada `push` a la rama configurada puede disparar un nuevo despliegue.

## Antes de anunciar el sitio

- Sustituir imágenes temporales de portada y portafolio.
- Revisar los precios y entregables de `pricing-data.js`.
- Configurar correo y WhatsApp en `script.js`.
- Verificar la respuesta del endpoint Apps Script desde la web pública y comprobar que las imágenes de Drive se cargan en una ventana privada.
- Añadir aviso de privacidad, autorizaciones de uso de imagen y condiciones de compra/descarga.
- Probar la página en móvil y escritorio.

## Pruebas realizadas en esta revisión

Se revisó la estructura del ZIP del repositorio, la presencia de la URL `/exec` en `drive-gallery-config.js`, las referencias de scripts y hojas de estilo, y la sintaxis de JavaScript con `node --check`. Estas comprobaciones no validan las credenciales/autorizaciones de tu cuenta ni permiten confirmar que el endpoint de Apps Script entrega fotos en vivo; esa última prueba debe hacerse desde el navegador donde está publicado el sitio.


## Actualización del conector Google Drive

La galería utiliza JSONP con el parámetro `prefix`. Después de sustituir `google-drive-apps-script/Code.gs` en tu proyecto Apps Script, conserva el ID real de tu carpeta en `SANTZ_DRIVE_FOLDER_ID`, guarda y publica una **Nueva versión** de la implementación web existente. Luego publica los cambios de `circuito.js` en Cloudflare. Consulta `GOOGLE-DRIVE-CONNECTION.md`.
