import { Link } from 'react-router-dom'
import ResumenCarrito from '../components/ResumenCarrito.jsx'
import useCarritoStore from '../store/useCarritoStore.js'
import { formatearPrecio } from '../utils/formato.js'

export default function Pedido() {
  const productos = useCarritoStore((state) => state.productos)

  return (
    <section className="carrito">
      <Link className="volver" to="/carrito">← Volver a mi canasta</Link>
      <h1>Mi pedido</h1>
      <p>Este es un resumen de tu canasta actual. No se ha realizado ninguna compra.</p>
      {productos.length === 0 ? (
        <div className="vacio">
          <h2>No hay productos en tu pedido</h2>
          <p>Agrega productos desde la vitrina para verlos aquí.</p>
          <Link className="boton boton--principal" to="/vitrina">Ir a la vitrina</Link>
        </div>
      ) : (
        <div className="carrito-distribucion">
          <div className="lista-carrito">
            {productos.map((producto) => (
              <article className="item-carrito" key={producto.id}>
                <div>
                  <span className="categoria">{producto.categoria}</span>
                  <h2>{producto.nombre}</h2>
                  <p>Cantidad: {producto.cantidad}</p>
                </div>
                <strong>{formatearPrecio(producto.precio * producto.cantidad, producto.moneda)} {producto.moneda || 'COP'}</strong>
              </article>
            ))}
          </div>
          <ResumenCarrito productos={productos} />
        </div>
      )}
    </section>
  )
}
