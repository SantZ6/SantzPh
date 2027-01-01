# SANTZ__PH — prototipo web (v2)

Prototipo bilingüe ES/EN de la web pública SANTZ__PH. Incluye la portada con carrusel, portafolio Masonry, proyectos, About, precios de ejemplo editables, contacto y una página separada de circuito diario.

## Archivos principales

- `index.html`: estructura de la web pública y formulario.
- `styles.css`: estilos globales, colores, tipografías, diseño responsive y tarjetas de precios.
- `script.js`: carrusel, cambio de idioma, filtros, lightbox y acciones del formulario.
- `pricing-data.js`: **archivo que debes editar para cambiar precios, títulos, descripciones y qué incluye cada paquete**. Ya contiene cuatro tarifas de ejemplo, que debes revisar antes de publicar.
- `circuito.html`: página separada de fotografías diarias de circuito. Solo se llega desde el enlace “Circuito diario” del menú.
- `circuito.css`: estilos de la página de circuito.
- `circuito.js`: búsqueda, filtro por fecha y visor de fotos del circuito.
- `circuit-photos.js`: **archivo que debes editar para añadir fotos a la galería diaria**.
- `STORAGE-AND-PUBLISHING.md`: guía de almacenamiento, carga de fotos y publicación con enlace público.

## Cambiar las fotografías de la portada y el portafolio

En `index.html`, las cuatro diapositivas iniciales tienen una propiedad `--hero-image:url(...)`. Sustituye esa URL por la dirección de la foto que quieras usar en cada diapositiva. Más abajo, cada botón `.work-card` contiene `data-image` (versión grande para el visor) y un `<img src="...">` (miniatura de la cuadrícula). Actualiza ambas URLs con la misma fotografía en sus tamaños optimizados. Revisa también la imagen de `project-image` y la de `about-photo-wrap`.

## Cambiar la paleta morada

En `styles.css`, al comienzo del archivo, busca `:root` y modifica:

```css
--copper: #7650a8;
--purple-soft: #a98bd0;
--purple-deep: #38234f;
```

El nombre `--copper` se conserva por compatibilidad con las reglas CSS antiguas, pero su valor ahora es morado. Puedes renombrarlo más adelante si deseas limpiar el código.

## Actualizar precios (sin tocar el diseño)

Abre `pricing-data.js`. Cada objeto del arreglo `window.SANTZ_PRICING` es una tarjeta de servicio. Los cuatro importes actuales son inventados para que puedas ver cómo se presenta la sección; no son una cotización ni tarifas recomendadas.

Para actualizar una tarifa, cambia estos campos del paquete correspondiente:

- `amount`: precio visible. Ejemplos: `"$120.000 COP"`, `"DESDE $300.000 COP"` o `"Consultar"`.
- `unitEs` y `unitEn`: texto pequeño que aparece debajo del precio.
- `titleEs` y `titleEn`: nombre del paquete en español e inglés.
- `descriptionEs` y `descriptionEn`: descripción corta.
- `includesEs` y `includesEn`: listas de entregables. Cada texto entre comillas es un punto de la lista.

Puedes duplicar un bloque `{ ... }` para crear otro paquete. Ponle un `id` distinto y separa los objetos con una coma. No cambies `window.SANTZ_PRICING` ni los nombres de las propiedades. El diseño se genera automáticamente desde ese archivo: **no necesitas modificar `script.js`, `styles.css` ni `index.html` para cambiar una tarifa**.

Los precios de ejemplo incluidos son: fotografía individual en circuito ($25.000 COP), paquete de 5 ($100.000 COP), paquete de 10 ($180.000 COP) y sesión fotográfica desde $250.000 COP. También son de ejemplo los tiempos de sesión y la cantidad de fotografías prometidas; cámbialos por tus condiciones reales.

Consulta `GUIA-EDICION-PRECIOS.md` para ver un ejemplo paso a paso.

## Formulario de contacto

El formulario ahora pide nombre, celular/WhatsApp, tipo de proyecto y descripción. El correo electrónico es opcional. En `script.js`, configura `CONTACT_EMAIL` y `WHATSAPP_NUMBER` al inicio del archivo. El número de WhatsApp debe incluir el código de país y solo dígitos, por ejemplo `57...`.

El formulario de demostración usa `mailto:`. Para una web publicada recomendamos conectar un servicio de formularios (por ejemplo Formspree o Netlify Forms) para que los mensajes lleguen sin depender de que el visitante tenga una aplicación de correo configurada.

## Añadir fotografías a Circuito diario

Edita `circuit-photos.js` y añade un objeto por foto:

```js
window.SANTZ_CIRCUIT_PHOTOS = [
  {
    src: "https://tu-cdn.com/circuito/2027-01-01/foto-001.jpg",
    name: "Yamaha R3 · Rider 014",
    date: "2027-01-01",
    alt: "Motocicleta Yamaha R3 en circuito"
  }
];
```

`src` debe ser una URL pública HTTPS. `name` es el rótulo visible bajo la foto; `date` usa formato `AAAA-MM-DD` para que el filtro funcione. Evita nombres completos o datos personales de los pilotos si no tienes autorización para publicarlos.

La marca de agua de este prototipo es una superposición visual HTML/CSS. No está incrustada de forma permanente en el archivo original. Para la versión final, lo ideal es generar una copia pública con marca de agua aplicada en el servicio de imágenes (por ejemplo Cloudinary), conservando el original privado en tu archivo.

## Almacenamiento y publicación

Consulta `STORAGE-AND-PUBLISHING.md`. La recomendación inicial es Drive para el archivo privado de originales y Cloudflare R2 o Cloudinary para las copias públicas. La guía explica cómo conectar Drive mediante una futura automatización, cómo publicar gratis y qué costos podrían aparecer.

## Vista local

Abre `index.html` en un navegador. Para probar ambas páginas con rutas relativas, es mejor iniciar un servidor local desde esta carpeta, por ejemplo:

```bash
python3 -m http.server 8000
```

Después abre `http://localhost:8000/index.html` y `http://localhost:8000/circuito.html`.

## Antes de publicar

1. Sustituye imágenes de referencia por tus fotografías originales autorizadas.
2. Inserta el logo vectorial definitivo del fénix.
3. Define los precios y entregables reales en `pricing-data.js`.
4. Configura celular de WhatsApp y conecta un proveedor de formularios.
5. Configura el almacenamiento/CDN de la galería diaria.
6. Añade aviso de privacidad, autorización de uso de imagen y condiciones de compra/descarga.
7. Publica en Cloudflare Pages (la opción gratuita recomendada) y prueba ambas páginas.
8. Conecta un dominio propio únicamente cuando quieras comprarlo; no es obligatorio para tener una URL pública.

Este paquete es un prototipo; todavía no está publicado en Internet ni contiene una función segura de subida de archivos para administradores.


## Conexión de la galería con Google Drive

La página `circuito.html` ya incluye el conector preparado para leer automáticamente una carpeta pública de Drive. Sigue `GOOGLE-DRIVE-CONNECTION.md` para seleccionar o crear la carpeta, desplegar el Apps Script y pegar su URL en `drive-gallery-config.js`. No subas originales ni material privado a la carpeta pública. La integración está preparada pero no queda activa hasta que autorices y publiques el Apps Script con tu cuenta.
