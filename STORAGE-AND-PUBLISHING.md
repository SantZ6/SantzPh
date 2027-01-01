# SANTZ__PH — almacenamiento, Google Drive y publicación

Esta guía describe opciones disponibles a enero de 2027. Las cuotas y precios pueden cambiar; revisa siempre la página oficial antes de contratar.

## 1. La estructura elegida para este proyecto

Como las fotografías ya se suben a Google Drive con la marca de agua aplicada, la web puede leerlas directamente desde una carpeta dedicada. No hace falta duplicarlas en Cloudinary o R2 al comenzar.

- **Original privado:** se queda en tu computador, como ya lo haces.
- **Copia pública con marca de agua:** se sube a una carpeta específica de Drive destinada a las fotos aprobadas para publicar.
- **Catálogo automático:** un Google Apps Script lee esa carpeta y entrega a `circuito.html` los nombres, fechas y enlaces de las imágenes.

La integración está preparada en `GOOGLE-DRIVE-CONNECTION.md`. La carpeta debe compartirse como “Cualquier persona con el enlace — Lector”; por eso solo debes poner dentro fotos que sí aceptas mostrar públicamente. No compartas los originales ni la carpeta general de respaldos.

La marca de agua superpuesta por CSS en la tarjeta es solo decorativa. La marca de agua de protección debe estar incrustada en el archivo antes de subirlo.

## 2. Google Drive conectado a la galería

La integración elegida es Google Apps Script:

1. Se crea una carpeta pública exclusiva para las fotografías ya marcadas.
2. Un script ejecutado bajo tu cuenta consulta esa carpeta y sus subcarpetas.
3. La página usa el catálogo generado para mostrar nuevas fotos automáticamente.
4. Una caché de cinco minutos evita consultar la carpeta en cada recarga.

La conexión no está activa hasta que configures el ID de tu carpeta, autorices el script, publiques la aplicación web y pegues su URL `/exec` en `drive-gallery-config.js`. Sigue los pasos de `GOOGLE-DRIVE-CONNECTION.md`.

**Ventaja:** no duplicas las fotos ni pagas almacenamiento adicional para ellas. **Límite:** Drive no es un CDN; si la página recibe mucho tráfico, habrá que introducir una capa de caché/CDN y vigilar las cuotas de Apps Script y Google Drive.

## 3. ¿Cuánto almacenamiento gratuito hay?

### Google Drive / Google One

- Las cuentas Google personales incluyen **15 GB gratis** compartidos entre Drive, Gmail y Google Fotos; no son 15 GB exclusivos para Drive.
- En tu caso ya cuentas con **400 GB**, así que las fotografías que conectemos se alojarán dentro de ese espacio que ya tienes. El costo de esa capacidad corresponde al plan de Google que ya mantienes; la conexión de la web no te crea otro plan de almacenamiento.
- Drive no es un CDN profesional. Para comenzar, lo usaremos porque las imágenes ya tienen marca de agua y la galería tendrá un volumen moderado. Si el tráfico crece, añadiremos caché/CDN sin cambiar tu flujo de subir las fotos a Drive.

### Cloudinary — imágenes y CDN

- Tiene un plan gratuito de **US$0**, sin tarjeta, con **25 créditos al mes**.
- No equivale a 25 GB fijos. Un crédito representa 1 GB almacenado, o 1 GB de ancho de banda de imágenes, o 1.000 transformaciones; el consumo real combina almacenamiento, tráfico y transformaciones.
- Es cómodo para generar imágenes optimizadas, distintos tamaños y transformaciones de marca de agua. Hay que vigilar los créditos si la galería recibe muchas visitas.

### Cloudflare R2 — almacenamiento de objetos

- Tiene una cuota gratuita mensual de **10 GB-mes de almacenamiento Standard**, 1 millón de operaciones de clase A y 10 millones de clase B; la transferencia de salida a Internet es gratuita.
- Para nuevas suscripciones desde el 1 de enero de 2027, el almacenamiento Standard por encima de la cuota gratuita cuesta **US$0,0185 por GB-mes**. Por ejemplo, mantener 100 GB durante todo el mes supondría aproximadamente 90 GB facturables: **US$1,67/mes en almacenamiento**, más cualquier operación que supere las cuotas gratuitas. La transferencia de salida se mantiene gratuita.
- R2 no es un editor de fotos automático como Cloudinary; normalmente se suben las copias web ya optimizadas y con marca de agua.

**¿Qué escogimos para arrancar?** Google Drive como fuente de las fotos públicas, aprovechando los 400 GB que ya tienes. No pagarás R2 ni Cloudinary por duplicar esas imágenes. Esas plataformas quedan como alternativa futura si el volumen de visitas requiere un CDN.

## 4. ¿Cuánto puede costar mantener las fotos?

Ejemplos orientativos, no cotizaciones:

| Uso | Coste orientativo |
|---|---:|
| Google Drive, dentro de los 400 GB que ya tienes | Sin costo adicional de almacenamiento para esta integración |
| Google Apps Script, dentro de sus cuotas gratuitas | US$0 para un uso moderado |
| Cloudflare R2, si algún día se necesita CDN/almacenamiento adicional | Tiene cuota gratuita y cobro por excedentes |
| Cloudinary, si algún día se necesitan transformaciones/CDN | Plan gratuito limitado por créditos |

El espacio y las visitas son dos cosas distintas. Tu límite de 400 GB mide cuánto puedes guardar, no cuántas veces pueden descargar o ver las fotos. Apps Script también tiene cuotas y límites de ejecución; Google documenta, entre otros, seis minutos como duración máxima de una ejecución y límites diarios sujetos a cambios. Para un crecimiento alto conviene servir las imágenes a través de un CDN.

## 5. Publicar la web: opciones y costos

La web actual es estática (HTML, CSS y JavaScript), así que no necesita un servidor de pago para empezar.

### Recomendación: Cloudflare Pages

- Plan gratuito: **US$0**.
- Entrega una URL pública del tipo `nombre-del-proyecto.pages.dev` y HTTPS.
- El plan Free admite hasta 500 compilaciones al mes, 20.000 archivos por sitio y 25 MiB por archivo. Las fotos de circuito se cargarán desde Google Drive, por lo que no ocupan el límite de archivos estáticos de Pages.
- No necesitas comprar un dominio para publicar; el enlace `pages.dev` funciona.

### Otras opciones

- **Netlify:** plan Free de US$0 con 300 créditos al mes. Los créditos se comparten entre despliegues, ancho de banda, solicitudes y otras funciones; es importante vigilar el consumo.
- **Vercel Hobby:** US$0, con límites mensuales como 100 GB de transferencia rápida. Está más orientado a proyectos personales; para un sitio comercial conviene revisar sus condiciones y el plan adecuado antes de elegirlo.

### Dominio propio

El dominio sí suele ser el gasto inevitable si quieres una dirección personalizada como `santzph.com` o `santzph.co`. Se compra por año y el precio depende de la extensión y el registrador; también hay que pagar su renovación anual. No necesitas comprarlo ahora: puedes publicar gratis primero y conectarlo después.

## 6. Pasos para publicar en Cloudflare Pages

1. Crea o inicia sesión en una cuenta de Cloudflare.
2. Crea un repositorio en GitHub y sube el contenido de la carpeta `santz_ph_prototype` (los archivos `index.html`, `styles.css`, `script.js`, `circuito.html`, etc. deben quedar en la raíz del repositorio).
3. En Cloudflare, entra a **Workers & Pages** y crea un proyecto de **Pages** conectado a ese repositorio de GitHub.
4. Como es una web HTML/CSS/JS sin compilación, deja vacío el comando de build y utiliza `.` como directorio de salida si los archivos están en la raíz. Si subiste el proyecto dentro de una subcarpeta, configura esa carpeta como raíz del proyecto.
5. Pulsa Deploy. Cloudflare generará una dirección `pages.dev` con HTTPS.
6. Abre la portada y `tudominio.pages.dev/circuito.html`; revisa versión móvil, idioma, enlaces, precios, formulario y carga de fotografías.
7. Cuando tengas dominio propio, agrégalo desde la configuración de Pages y configura los DNS que te indique Cloudflare.

Cada vez que actualices el código y hagas un `push` al repositorio, Cloudflare puede volver a publicar automáticamente la página.

## 7. Qué debes preparar antes de hacerla pública

- Sustituir las imágenes temporales por fotografías tuyas que tengas permiso de publicar.
- Cambiar los precios de ejemplo en `pricing-data.js` (consulta `GUIA-EDICION-PRECIOS.md`).
- Configurar `CONTACT_EMAIL` y `WHATSAPP_NUMBER` en `script.js`.
- Reemplazar el formulario demostrativo `mailto:` por un servicio de formularios o backend real.
- Añadir aviso de privacidad, autorizaciones de uso de imagen y condiciones de compra/entrega.
- Verificar la carpeta y la respuesta del Apps Script conectado, siguiendo `GOOGLE-DRIVE-CONNECTION.md`.

**Estado según los archivos revisados:** `drive-gallery-config.js` ya tiene la URL pública `/exec` y la conexión está habilitada en el frontend. El código `Code.gs` guardado en GitHub es una plantilla con el ID de carpeta como marcador; no demuestra qué código/ID tiene el proyecto Apps Script desplegado en tu cuenta. El sitio se configura para leer esa URL, pero el ZIP no permite confirmar que Cloudflare ya haya publicado el último commit ni que el endpoint devuelva fotografías. Verifica ambos puntos desde la URL pública de Cloudflare.
