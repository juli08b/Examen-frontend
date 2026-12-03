# FrutiValle

Tienda de demostración construida con React y Vite. Permite consultar catálogos externos, agregar productos al carrito y completar un pedido de demostración. No procesa pagos ni envíos reales.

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

- `/catalogo`: abre el catálogo de DummyJSON.
- `/catalogo/fetch`: catálogo de ejemplo de FakeStore API.
- `/catalogo/axios`: catálogo de ejemplo de DummyJSON con filtro por categoría; comienza en `groceries` (Mercado).
- Los dos catálogos requieren internet y muestran precios de ejemplo en USD. El carrito separa los totales por moneda.

## Carrito y pedido

- El carrito permite agregar productos, cambiar cantidades, quitar artículos y vaciar la selección.
- Zustand persiste el carrito en el navegador para mantenerlo al recargar.
- `/pedido` valida los datos básicos y muestra una confirmación local de demostración. No crea una orden en un servidor, no procesa pagos y no coordina envíos.

Los estilos están en `src/App.css` y `src/index.css`.
