import { formatearPrecio } from '../utils/formato.js'

// Componente que muestra un resumen del carrito de compras, incluyendo la cantidad de artículos y el total.
export default function ResumenCarrito({ cantidad, totales }) {
  return (
    <aside className="resumen">
      <h2>Resumen</h2>
      <p><span>Artículos</span><strong>{cantidad}</strong></p>
      {totales.map(({ moneda, total }) => (
        <p className="total" key={moneda}><span>Total {moneda}</span><strong>{formatearPrecio(total, moneda)}</strong></p>
      ))}
      <small>Esta plantilla no procesa pagos.</small>
    </aside>
  )
}
