# Plantilla de tienda para el examen

Proyecto de React + Vite con un catálogo editable y un carrito de ejemplo. Puede adaptarse a una tienda de ropa, cocina, libros o a un catálogo de servicios, como un gimnasio. No procesa pagos ni se conecta a un servidor.

## Ejecutar

```bash
npm install
npm run dev
```

Abre la dirección que aparece en la terminal. Para comprobar el proyecto:

```bash
npm run lint
npm test
npm run build
```

## Adaptarlo rápidamente

1. Edita `src/data/tienda.js`: cambia el nombre, título, descripción y los productos. Para cambiar el título de la pestaña, edita también `index.html`.
2. Cada producto necesita un `id` único y estable, `nombre`, `descripcion`, `categoria` y `precio` numérico. Opcionalmente agrega `imagen`, con una URL o una ruta como `/imagenes/producto.jpg` para un archivo dentro de `public/`.
3. La búsqueda y las categorías se generan a partir de esos productos. Para cambiar el contenido o la distribución, edita `src/pages/Home.jsx` y `src/components/TarjetaProducto.jsx`.
4. Cambia la moneda o el formato de precios en `src/utils/formato.js`. El ejemplo usa pesos colombianos.
5. Cambia colores y estilos en `src/App.css` y `src/index.css`. El encabezado y el pie están en `src/components/`.

### Imágenes

Para una imagen de producto, guárdala por ejemplo en `public/imagenes/cuaderno.jpg` y añade `imagen: '/imagenes/cuaderno.jpg'` al producto correspondiente en `src/data/tienda.js`. No necesitas importarla.

También puedes guardar la imagen en `src/assets/`, importarla al principio de `src/data/tienda.js` y asignarla al campo `imagen`. Si quieres una imagen general en el Home, hay un ejemplo comentado en `src/pages/Home.jsx`. Cambia la descripción de `alt` para que describa tu imagen.

## Carrito y estructura

- `src/pages/Carrito.jsx`: vista del carrito; permite cambiar cantidades, eliminar productos y vaciarlo.
- `src/store/useCarritoStore.js`: estado compartido con Zustand. Se guarda en el almacenamiento local del navegador y permanece al recargar.
- `src/utils/carrito.js`: funciones para contar artículos y calcular el total.
- `src/utils/formato.js`: formato de precios reutilizable.
- `src/App.jsx`: rutas de inicio y carrito; agrega aquí las rutas de nuevas páginas.
- `src/services/apiDummy.js`: archivo vacío disponible si el examen requiere conectar una API. El catálogo actual usa datos locales.

El carrito guarda una copia de los datos seleccionados: si cambias los productos o precios de ejemplo, vacía el carrito para comenzar con los datos nuevos. Si adaptas la plantilla a un hospital o una biblioteca, cambia también los textos y la lógica según lo que pida el ejercicio; el carrito es solo un ejemplo de selección, no un sistema de citas o préstamos.
