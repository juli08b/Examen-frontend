import { calcularTotalesPorMoneda, contarArticulos } from '../utils/carrito.js'
import { formatearPrecio } from '../utils/formato.js'

export default function ResumenCarrito({ productos }) {
  return (
    <aside className="resumen">
      <h2>Resumen</h2>
      <p><span>Artículos</span><strong>{contarArticulos(productos)}</strong></p>
      {calcularTotalesPorMoneda(productos).map(({ moneda, total }) => (
        <p className="total" key={moneda}><span>Total {moneda}</span><strong>{formatearPrecio(total, moneda)}</strong></p>
      ))}
      <small>Esta plantilla no procesa pagos.</small>
    </aside>
  )
}
