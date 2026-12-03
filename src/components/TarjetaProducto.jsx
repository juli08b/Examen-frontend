import Boton from './Boton.jsx'
import useCarritoStore from '../store/useCarritoStore.js'
import { formatearPrecio } from '../utils/formato.js'

export default function TarjetaProducto({ producto }) {
  const agregarProducto = useCarritoStore((state) => state.agregarProducto)

  return (
    <article className="tarjeta">
      <div className="tarjeta-imagen">
        {producto.imagen
          ? <img src={producto.imagen} alt={producto.nombre} />
          : <span aria-hidden="true">✦</span>}
      </div>
      <div className="tarjeta-contenido">
        <span className="categoria">{producto.categoria}</span>
        <h3>{producto.nombre}</h3>
        <p>{producto.descripcion || 'Descubre este producto en nuestra tienda.'}</p>
        <div className="tarjeta-pie">
          <strong>{formatearPrecio(producto.precio, producto.moneda || 'COP')}</strong>
          <Boton onClick={() => agregarProducto(producto)} aria-label={`Agregar ${producto.nombre} al carrito`}>
            Agregar
          </Boton>
        </div>
      </div>
    </article>
  )
}
