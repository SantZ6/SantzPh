# SANTZ__PH — Conexión automática con Google Drive

Esta versión permite que la página `circuito.html` lea una carpeta de Google Drive y muestre automáticamente las fotografías que hay dentro. No necesitas volver a copiar enlaces ni editar `circuit-photos.js` cada vez que subas imágenes.

## Cómo funcionará

1. Mantienes tus archivos originales en tu computador, como ya haces.
2. Exportas tus fotografías con marca de agua y las subes a una carpeta exclusiva de Drive para publicaciones web.
3. Un pequeño Google Apps Script (que queda asociado a tu cuenta) lee los archivos de esa carpeta y entrega a la web un catálogo público con nombre, fecha y enlace de cada foto.
4. La página carga el catálogo y muestra las fotos en la galería. La búsqueda y el filtro por fecha trabajan sobre esos datos.
5. Las nuevas fotos aparecen automáticamente cuando el catálogo se vuelve a consultar. El script mantiene una caché de cinco minutos, por lo que una foto recién subida puede tardar hasta unos cinco minutos en aparecer.

Las imágenes siguen almacenadas en tu Google Drive. Este sistema no las copia a Cloudinary ni a R2.

## Paso 1 — Crear la carpeta pública correcta

Si ya tienes una carpeta que contiene exclusivamente las fotos con marca de agua que autorizas publicar, puedes usar esa misma carpeta. Si no, crea en Google Drive una carpeta con un nombre como:

`SANTZ__PH - FOTOS PUBLICADAS WEB`

Pon dentro únicamente fotografías JPG, PNG o WebP que:
- Ya tengan la marca de agua aplicada físicamente en el archivo.
- Estén listas para mostrarse públicamente.
- No sean RAW, originales sin marca de agua, material privado ni fotografías pendientes de aprobación.

Puedes organizarla con subcarpetas por fecha o evento. El conector recorre también las subcarpetas.

### Compartir la carpeta

1. Clic derecho sobre la carpeta y elige **Compartir**.
2. En **Acceso general**, cambia `Restringido` por **Cualquier persona con el enlace**.
3. El rol debe ser **Lector**.
4. Guarda los cambios.

Google indica que los archivos y subcarpetas dentro de una carpeta compartida heredan sus permisos. Por eso esta carpeta debe contener solo las copias que aceptas publicar. No compartas tu carpeta principal de respaldos ni toda tu unidad.

## Paso 2 — Obtener el ID de la carpeta

Abre la carpeta y mira la dirección del navegador. Tendrá una forma parecida a:

`https://drive.google.com/drive/folders/1AbCdefGHIjkLmNopQRstuVWxyz`

El ID es la parte que viene después de `/folders/`. Copia ese valor completo, sin espacios.

## Paso 3 — Crear el catálogo conectado a Drive

1. Entra a [Google Apps Script](https://script.google.com/).
2. Selecciona **Nuevo proyecto**.
3. Abre el archivo `Code.gs` que viene en esta carpeta del ZIP.
4. Copia todo su contenido y pégalo en el editor del nuevo proyecto.
5. Busca esta línea:

   `const SANTZ_DRIVE_FOLDER_ID = "PEGA_AQUI_EL_ID_DE_LA_CARPETA";`

6. Reemplaza el texto entre comillas por el ID real que copiaste en el paso anterior. Conserva las comillas.
7. Guarda el proyecto con un nombre como `SANTZ__PH - Catálogo de fotos`.
8. En el selector de funciones del editor, selecciona `testSantzDriveConnection` y pulsa **Ejecutar**.
9. Google te pedirá autorizar el acceso de este script a Drive. Revisa los permisos y autoriza el proyecto que acabas de crear. La función de prueba debe mostrar el nombre de tu carpeta y la cantidad de fotos encontradas en el registro de ejecución.

El script solo consulta la carpeta cuyo ID configuraste y sus subcarpetas. No necesita que pegues una contraseña, token ni clave privada en la página.

## Paso 4 — Publicar el Apps Script como aplicación web

1. En el proyecto de Apps Script pulsa **Implementar → Nueva implementación**.
2. En tipo de implementación, selecciona **Aplicación web**.
3. En **Ejecutar como**, selecciona **Yo** (tu cuenta).
4. En **Quién tiene acceso**, selecciona **Cualquier persona**. Esto permite que la web pública lea el catálogo sin pedir a cada visitante que inicie sesión en Google.
5. Pulsa **Implementar** y acepta los permisos si Google los solicita.
6. Copia la URL de la aplicación web. Debe terminar en `/exec` y parecerse a:

   `https://script.google.com/macros/s/ID_DE_IMPLEMENTACION/exec`

No compartas el editor de Apps Script con los visitantes. Solo se usa la URL `/exec`.

## Paso 5 — Conectar el sitio a ese catálogo

1. Abre `drive-gallery-config.js` dentro del proyecto web.
2. Pega la URL `/exec` en `webAppUrl`, conservando las comillas. Ejemplo:

   `webAppUrl: "https://script.google.com/macros/s/ID_DE_IMPLEMENTACION/exec",`

3. Guarda el archivo.
4. Publica o vuelve a desplegar la web en tu hosting (por ejemplo, Cloudflare Pages).
5. Abre `tudominio/circuito.html` en una ventana privada. Las fotos deberían aparecer sin tener una sesión de Google abierta.

## Cómo subir nuevas fotos desde ahora

Tu flujo habitual queda así:

1. Tomas y editas las fotos originales en tu computador.
2. Aplicarles la marca de agua y exportarlas en JPG/WebP.
3. Subirlas a `SANTZ__PH - FOTOS PUBLICADAS WEB` o a una subcarpeta dentro de ella.
4. Esperar hasta cinco minutos y actualizar `circuito.html`.

La foto aparecerá automáticamente después de que venza la caché (hasta cinco minutos). No tienes que editar `circuit-photos.js`, pegar enlaces, renombrar archivos ni modificar el HTML.

### Nombres de las fotografías: se conservan tal como están en Drive

**No necesitas renombrar las imágenes.** La galería muestra el nombre exacto del archivo que aparece en Google Drive, incluyendo extensión (`.jpg`, `.png`, `.webp`), mayúsculas, espacios, tildes, guiones y guiones bajos.

La fecha que aparece en el filtro se calcula por separado y no modifica el nombre visible:

1. Si el nombre comienza con una fecha `AAAA-MM-DD`, utiliza esa fecha.
2. Si no, busca una fecha al inicio de la carpeta o subcarpeta que contiene la foto, por ejemplo `2027-01-01 - Autódromo`.
3. Si tampoco hay fecha en la carpeta, utiliza la fecha de creación del archivo en Drive.

Puedes seguir utilizando los nombres que ya tienes. La búsqueda también utiliza el nombre original completo.

## Cómo ocultar o retirar una fotografía

- Para quitarla de la galería, muévela fuera de la carpeta pública o a una carpeta privada. También puedes eliminarla de la carpeta de publicaciones.
- Para ocultar todo el archivo público temporalmente, cambia el acceso general de la carpeta a `Restringido`. Las imágenes dejarán de estar disponibles para visitantes.
- Ten presente que cualquier persona con el enlace puede guardar o capturar una imagen pública. La marca de agua ayuda a identificarla, pero no impide por completo su copia.

## Seguridad y límites importantes

- La carpeta pública debe contener solo las copias con marca de agua que sí autorizas publicar. Compartir una carpeta hace que su contenido y subcarpetas hereden esos permisos.
- El endpoint devuelve nombres, fechas e identificadores (y, cuando aplique, la clave de recurso necesaria para abrir el archivo) de las fotos en esa carpeta. No lo configures para leer todo tu Drive.
- El catálogo se limita a las 3.000 fotos más recientes encontradas; puedes aumentar `SANTZ_MAX_PHOTOS` en `Code.gs` si hace falta. Para catálogos grandes, el tiempo de lectura y el tamaño de la respuesta pueden aumentar.
- Apps Script tiene cuotas y límites de ejecución. Google documenta, entre otros, un máximo de seis minutos por ejecución y límites diarios que pueden cambiar. Para un catálogo de tamaño normal y visitas moderadas puede servir, pero no reemplaza un CDN de imágenes para tráfico alto.
- Las imágenes se sirven desde enlaces de Drive. Google Drive es tu almacenamiento, pero no un servicio CDN diseñado para grandes volúmenes de visitas. Si la galería recibe mucho tráfico o Drive limita alguna imagen, el siguiente paso será poner una caché/CDN delante de las fotos. Eso no obliga a abandonar tu organización en Drive.
- La marca de agua debe estar incrustada en el archivo antes de subirlo. El sello superpuesto por CSS en el prototipo es decorativo y no protege el archivo por sí solo.

## Solución del problema JSONP (enero de 2027)

El catálogo JSON normal puede abrirse directamente, pero la galería del navegador necesita JSONP para evitar CORS. Esta revisión utiliza el parámetro `prefix`, que es el nombre empleado en el ejemplo oficial de Google para JSONP. El Apps Script acepta también `callback` por compatibilidad con enlaces anteriores.

Después de actualizar `Code.gs` en el proyecto Apps Script:

1. Conserva el valor real de `SANTZ_DRIVE_FOLDER_ID`.
2. Guarda el proyecto.
3. Entra en **Implementar → Administrar implementaciones**.
4. Edita la implementación de tipo Aplicación web y selecciona **Nueva versión**.
5. Pulsa **Implementar**. Conserva la URL `/exec` existente.
6. Actualiza los archivos del sitio en GitHub para que Cloudflare publique el nuevo `circuito.js`.

Puedes probar JSONP abriendo la URL `/exec` seguida de `?prefix=SANTZ_DRIVE_GALLERY_CALLBACK`. La respuesta debe comenzar con `SANTZ_DRIVE_GALLERY_CALLBACK(` y no con una página HTML de error.

## Actualizar el Apps Script en el futuro

Si modificas `Code.gs` después de publicarlo:

1. Abre el proyecto Apps Script que ya está desplegado en tu cuenta.
2. Conserva el valor real que tienes en `SANTZ_DRIVE_FOLDER_ID`; no lo reemplaces por el marcador del ZIP.
3. Pega el `Code.gs` actualizado y vuelve a colocar tu ID real en esa constante.
4. Guarda el proyecto.
5. Abre **Implementar → Administrar implementaciones**, pulsa el lápiz de la implementación web existente, selecciona **Nueva versión** y pulsa **Implementar**.
6. Si editas la implementación existente, normalmente conserva su URL `/exec`. Si creas una implementación nueva, copia la nueva URL a `drive-gallery-config.js` y vuelve a desplegar Cloudflare Pages.

La revisión actual usa una nueva clave de caché (`santz_drive_gallery_v2`) para evitar que el catálogo cacheado con los nombres anteriores siga mostrándose después de actualizar Apps Script. El catálogo se divide en fragmentos para que más galerías puedan aprovechar la caché de cinco minutos sin exceder el tamaño por entrada; los catálogos muy grandes pueden quedar sin caché.

## Archivos implicados en esta integración

- `google-drive-apps-script/Code.gs`: catálogo que consulta Drive.
- `drive-gallery-config.js`: URL pública `/exec` del catálogo.
- `circuito.js`: carga el catálogo con JSONP mediante el parámetro `prefix`, permite buscar y filtrar, y muestra las imágenes.
- `circuit-photos.js`: catálogo manual opcional de respaldo; normalmente se deja vacío.

## Importante para mantener el repositorio y la implementación sincronizados

`drive-gallery-config.js` contiene la URL pública de la implementación que utiliza la web. El archivo `google-drive-apps-script/Code.gs` del repositorio es una plantilla y conserva `PEGA_AQUI_EL_ID_DE_LA_CARPETA` como marcador para evitar publicar el ID de la carpeta. Si ya configuraste el ID en el proyecto de Apps Script de tu cuenta, **no vuelvas a reemplazar allí el código por esta plantilla sin volver a colocar el ID**. Editar el archivo `Code.gs` en GitHub no actualiza por sí solo la implementación de Apps Script: para aplicar cambios al conector debes editarlos en Apps Script, conservar el ID correcto y crear una nueva versión de la implementación.
