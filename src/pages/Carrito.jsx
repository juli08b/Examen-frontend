import { Link } from 'react-router-dom'
import Boton from '../components/Boton.jsx'
import useCarritoStore from '../store/useCarritoStore.js'
import { calcularTotal, contarArticulos } from '../utils/carrito.js'
import { formatearPrecio } from '../utils/formato.js'

export default function Carrito() {
  const { productos, cambiarCantidad, eliminarProducto, vaciarCarrito } = useCarritoStore()

  return (
    <section className="carrito">
      <Link className="volver" to="/">← Seguir explorando</Link>
      <h1>Tu carrito</h1>
      <p>Revisa los productos que has seleccionado.</p>
      {productos.length === 0 ? (
        <div className="vacio">
          <h2>Tu carrito está vacío</h2>
          <p>Agrega productos desde el catálogo para verlos aquí.</p>
          <Link className="boton boton--principal" to="/">Ir al catálogo</Link>
        </div>
      ) : (
        <div className="carrito-distribucion">
          <div className="lista-carrito">
            {productos.map((producto) => (
              <article className="item-carrito" key={producto.id}>
                <div>
                  <span className="categoria">{producto.categoria}</span>
                  <h2>{producto.nombre}</h2>
                  <p>{formatearPrecio(producto.precio)} por unidad</p>
                </div>
                <div className="item-acciones">
                  <div className="cantidad" aria-label={`Cantidad de ${producto.nombre}`}>
                    <button type="button" aria-label={`Disminuir cantidad de ${producto.nombre}`} disabled={producto.cantidad === 1} onClick={() => cambiarCantidad(producto.id, producto.cantidad - 1)}>−</button>
                    <span>{producto.cantidad}</span>
                    <button type="button" aria-label={`Aumentar cantidad de ${producto.nombre}`} onClick={() => cambiarCantidad(producto.id, producto.cantidad + 1)}>+</button>
                  </div>
                  <strong>{formatearPrecio(producto.precio * producto.cantidad)}</strong>
                  <button className="enlace-boton" type="button" onClick={() => eliminarProducto(producto.id)}>Eliminar</button>
                </div>
              </article>
            ))}
            <Boton variante="secundario" onClick={vaciarCarrito}>Vaciar carrito</Boton>
          </div>
          <aside className="resumen">
            <h2>Resumen</h2>
            <p><span>Artículos</span><strong>{contarArticulos(productos)}</strong></p>
            <p className="total"><span>Total</span><strong>{formatearPrecio(calcularTotal(productos))}</strong></p>
            <small>Esta plantilla no procesa pagos.</small>
          </aside>
        </div>
      )}
    </section>
  )
}
