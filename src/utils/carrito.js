export function contarArticulos(productos) {
  return productos.reduce((total, producto) => total + (producto.cantidad || 0), 0)
}

export function calcularTotalesPorMoneda(productos) {
  const totales = {}

  productos.forEach((producto) => {
    const moneda = producto.moneda || 'COP'
    const subtotal = producto.precio * (producto.cantidad || 1)

    if (!totales[moneda]) {
      totales[moneda] = 0
    }
    totales[moneda] += subtotal
  })

  return Object.entries(totales).map(([moneda, total]) => ({
    moneda,
    total,
  }))
}
