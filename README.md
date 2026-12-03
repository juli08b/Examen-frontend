# FrutiValle

Tienda de demostración construida con React y Vite. Permite explorar un catálogo local sin conexión, consultar catálogos externos, agregar productos al carrito y completar un pedido de demostración. No procesa pagos ni envíos reales.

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

## Catálogo

- `/catalogo`: productos editables de `src/data/tienda.js`, disponibles sin conexión. Cada producto requiere `id`, `nombre`, `descripcion`, `categoria` y `precio`; `imagen` es opcional.
- `/catalogo/fetch`: catálogo de ejemplo de FakeStore API.
- `/catalogo/axios`: catálogo de ejemplo de DummyJSON con filtro por categoría.
- Los dos catálogos externos requieren internet y muestran precios en USD; el catálogo local usa COP. El carrito separa los totales por moneda.

## Carrito y pedido

- El carrito permite agregar productos, cambiar cantidades, quitar artículos y vaciar la selección.
- Zustand persiste el carrito en el navegador para mantenerlo al recargar.
- `/pedido` valida los datos básicos y muestra una confirmación local de demostración. No crea una orden en un servidor, no procesa pagos y no coordina envíos.

Edita la información de la tienda y sus productos en `src/data/tienda.js`. Los estilos están en `src/App.css` y `src/index.css`.
