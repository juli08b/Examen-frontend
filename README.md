# Plantilla de tienda para el examen

Proyecto de React + Vite con un catálogo editable y un carrito de ejemplo. Permite elegir productos locales o consultar las APIs públicas de Fake Store y DummyJSON. No procesa pagos.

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
3. En la página «Vitrina» se carga Fake Store por defecto. Usa el selector «Catálogo» para elegir también datos locales o DummyJSON. En DummyJSON, seleccionar una categoría consulta su endpoint; en las otras fuentes el filtro se aplica a los productos cargados. La búsqueda filtra por nombre.
4. Cambia el formato de precios en `src/utils/formato.js`. Los productos locales usan COP; los precios de ejemplo de las APIs se muestran como USD, sin conversión. El carrito muestra totales separados por moneda.
5. Cambia colores y estilos en `src/App.css` y `src/index.css`. El encabezado y el pie están en `src/components/`.

### Imágenes

Para una imagen de producto, guárdala por ejemplo en `public/imagenes/cuaderno.jpg` y añade `imagen: '/imagenes/cuaderno.jpg'` al producto correspondiente en `src/data/tienda.js`. No necesitas importarla.

También puedes guardar la imagen en `src/assets/`, importarla al principio de `src/data/tienda.js` y asignarla al campo `imagen`. Si quieres una imagen general en el Home, hay un ejemplo comentado en `src/pages/Home.jsx`. Cambia la descripción de `alt` para que describa tu imagen.

El logo de Frutivalle se importa desde `src/assets/logo.avif` en `src/components/Header.jsx`. Si cambias el archivo o su extensión, actualiza esa importación.

## Carrito y estructura

- `src/pages/Carrito.jsx`: vista del carrito; permite cambiar cantidades, eliminar productos y vaciarlo.
- `src/pages/Home.jsx` y `src/pages/Vitrina.jsx`: presentación y catálogo, respectivamente.
- `Vitrina.jsx` utiliza `useState` para la respuesta, el buscador y los filtros; `useEffect` carga los datos y `AbortController` cancela las peticiones al cambiar de vista o fuente.
- `src/pages/Pedido.jsx`: resumen de la canasta actual; no confirma ni guarda pedidos.
- `src/store/useCarritoStore.js`: estado compartido con Zustand. Se guarda en el almacenamiento local del navegador y permanece al recargar.
- `src/utils/carrito.js`: funciones para contar artículos y calcular el total.
- `src/utils/formato.js`: formato de precios reutilizable.
- `src/components/Layout.jsx`: mantiene el encabezado y el pie de página, y muestra cada página dentro de `Outlet`.
- `src/App.jsx`: rutas de inicio, vitrina, canasta y pedido; agrega nuevas rutas dentro de la ruta de `Layout`. La navegación está en `src/components/Navbar.jsx` y usa `useNavigate`.
- `src/services/apiDummy.js`: consulta Fake Store y DummyJSON y adapta sus productos al formato que usa la tienda. Para DummyJSON usa `/products`, `/products/categories` y `/products/category/{categoría}`. Las APIs requieren conexión a Internet; si fallan, la página muestra el error y permite reintentar.

El carrito guarda una copia de los datos seleccionados: si cambias los productos o precios de ejemplo, vacía el carrito para comenzar con los datos nuevos. Si adaptas la plantilla a un hospital o una biblioteca, cambia también los textos y la lógica según lo que pida el ejercicio; el carrito es solo un ejemplo de selección, no un sistema de citas o préstamos.
