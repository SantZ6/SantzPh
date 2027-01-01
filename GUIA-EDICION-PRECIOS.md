# Guía rápida: editar las tarifas de SANTZ__PH

Los precios del prototipo son demostrativos. Antes de publicar la web, sustituye los valores y las condiciones por tus tarifas reales.

## 1. Qué archivo abrir

Abre `pricing-data.js` con Visual Studio Code, Bloc de notas u otro editor de texto. Allí encontrarás:

```js
amount: "$25.000 COP",
unitEs: "por fotografía",
unitEn: "per photograph",
```

Para cambiar el precio, modifica únicamente el texto entre comillas de `amount`. Por ejemplo:

```js
amount: "$30.000 COP",
```

No borres las comillas ni la coma final.

## 2. Cambiar el nombre y la descripción

Cada paquete tiene textos en español (`titleEs`, `descriptionEs`) y en inglés (`titleEn`, `descriptionEn`). Actualiza ambos idiomas para que el selector ES/EN continúe funcionando correctamente.

## 3. Cambiar lo que incluye

Las listas `includesEs` e `includesEn` controlan los puntos que aparecen en cada tarjeta. Cada punto debe estar entre comillas y separado por comas:

```js
includesEs: [
  "5 fotografías editadas",
  "Entrega digital",
  "Versión para redes sociales"
],
```

Puedes añadir o quitar líneas. Mantén el mismo contenido equivalente en inglés dentro de `includesEn`.

## 4. Añadir un paquete nuevo

Copia un objeto completo desde la primera llave `{` hasta su llave `}` final. Pégalo dentro del arreglo `window.SANTZ_PRICING`, separándolo de los demás objetos con una coma. Cambia todos sus textos y asígnale un `id` que no se repita, por ejemplo `circuito-pack-15`.

## 5. Qué no debes editar

Para actualizar las tarifas no hace falta tocar `script.js`, `index.html` ni `styles.css`. Esos archivos se encargan de mostrar los datos y mantener el diseño. Cambiar `pricing-data.js` es suficiente.

## 6. Verificar los cambios

Guarda el archivo y recarga la página en el navegador. Comprueba las tarjetas en español y en inglés. Si la web ya está publicada, tendrás que volver a desplegar el sitio para que se refleje la actualización.
