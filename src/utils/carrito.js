export function contarArticulos(productos) {
  return productos.reduce((total, producto) => total + producto.cantidad, 0)
}

export function calcularTotal(productos) {
  return productos.reduce((total, producto) => total + producto.precio * producto.cantidad, 0)
}
