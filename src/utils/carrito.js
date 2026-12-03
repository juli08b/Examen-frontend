export function contarArticulos(productos) {
  return productos.reduce((total, producto) => total + producto.cantidad, 0)
}

export function calcularTotal(productos) {
  return productos.reduce((total, producto) => total + producto.precio * producto.cantidad, 0)
}

export function calcularTotalesPorMoneda(productos) {
  const monedas = [...new Set(productos.map((producto) => producto.moneda || 'COP'))]
  return monedas.map((moneda) => ({
    moneda,
    total: calcularTotal(productos.filter((producto) => (producto.moneda || 'COP') === moneda)),
  }))
}
