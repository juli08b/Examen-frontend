import { useState } from 'react'
import { Link } from 'react-router-dom'
import Boton from '../components/Boton.jsx'
import ResumenCarrito from '../components/ResumenCarrito.jsx'
import useCarritoStore from '../store/useCarritoStore.js'
import { formatearPrecio } from '../utils/formato.js'

function contarArticulos(productos) {
  return productos.reduce((total, producto) => total + (producto.cantidad || 0), 0)
}

function calcularTotalesPorMoneda(productos) {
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

export default function Carrito() {
  // Compartimos la canasta entre todas las páginas.
  const { productos, cambiarCantidad, eliminarProducto, vaciarCarrito } = useCarritoStore()

  return (
    <section className="carrito">
      <Link className="volver" to="/catalogo">← Seguir explorando</Link>
      <h1>Tu carrito</h1>
      <p>Revisa los productos que has seleccionado.</p>
      {productos.length === 0 ? (
        <div className="vacio">
          <h2>Tu carrito está vacío</h2>
          <p>Agrega productos desde el catálogo para verlos aquí.</p>
          <Link className="boton boton--principal" to="/catalogo">Ir al catálogo</Link>
        </div>
      ) : (
        <div className="carrito-distribucion">
          <div className="lista-carrito">
            {productos.map((producto) => (
              <article className="item-carrito" key={producto.id}>
                <div>
                  <span className="categoria">{producto.categoria}</span>
                  {/* Conservamos los nombres de productos guardados anteriormente. */}
                  <h2>{producto.nombre || producto.titulo}</h2>
                  <p>{formatearPrecio(producto.precio, producto.moneda || 'COP')} por unidad</p>
                </div>
                <div className="item-acciones">
                  <div className="cantidad" aria-label={`Cantidad de ${producto.nombre || producto.titulo}`}>
                    {/* Evitamos cantidades menores que uno. */}
                    <button type="button" aria-label={`Disminuir cantidad de ${producto.nombre || producto.titulo}`} disabled={producto.cantidad === 1} onClick={() => cambiarCantidad(producto.id, producto.cantidad - 1)}>−</button>
                    <span>{producto.cantidad}</span>
                    <button type="button" aria-label={`Aumentar cantidad de ${producto.nombre || producto.titulo}`} onClick={() => cambiarCantidad(producto.id, producto.cantidad + 1)}>+</button>
                  </div>
                  <strong>{formatearPrecio(producto.precio * producto.cantidad, producto.moneda || 'COP')}</strong>
                  <button className="enlace-boton" type="button" onClick={() => eliminarProducto(producto.id)}>Eliminar</button>
                </div>
              </article>
            ))}
            <Boton variante="secundario" onClick={vaciarCarrito}>Vaciar carrito</Boton>
            <Link className="boton boton--principal" to="/pedido">Continuar con el pedido</Link>
          </div>
          <ResumenCarrito cantidad={contarArticulos(productos)} totales={calcularTotalesPorMoneda(productos)} />
        </div>
      )}
    </section>
  )
}

// Mantenemos el pedido en este archivo para compartir la canasta.
export function Pedido() {
  const productos = useCarritoStore((state) => state.productos)
  const vaciarCarrito = useCarritoStore((state) => state.vaciarCarrito)
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [direccion, setDireccion] = useState('')
  const [pedido, setPedido] = useState(null)
  const [error, setError] = useState('')

  function confirmarPedido(event) {
    event.preventDefault()
    // Evitamos aceptar campos que solo contienen espacios.
    if (!nombre.trim() || !correo.trim() || !direccion.trim()) {
      setError('Completa todos los campos para continuar.')
      return
    }

    // La referencia solo identifica esta demostración local.
    setPedido({
      referencia: `FV-${Date.now().toString(36).toUpperCase()}`,
      nombre: nombre.trim(),
    })
    setError('')
    vaciarCarrito()
  }

  // Mostramos la confirmación aunque la canasta ya se haya vaciado.
  if (pedido) {
    return (
      <section className="pedido">
        <div className="confirmacion">
          <span className="etiqueta">Pedido de demostración</span>
          <h1>¡Gracias, {pedido.nombre}!</h1>
          <p>Tu solicitud quedó registrada en esta sesión.</p>
          <p><strong>Referencia:</strong> {pedido.referencia}</p>
          <p className="aviso">Esta tienda es una demostración: no se procesó ningún pago ni se coordinó un envío.</p>
          <Link className="boton boton--principal" to="/catalogo">Seguir comprando</Link>
        </div>
      </section>
    )
  }

  if (productos.length === 0) {
    return (
      <section className="pedido vacio">
        <h1>No tienes productos para pedir</h1>
        <p>Agrega al menos un producto al carrito para continuar.</p>
        <Link className="boton boton--principal" to="/catalogo">Ir al catálogo</Link>
      </section>
    )
  }

  return (
    <section className="pedido">
      <Link className="volver" to="/compras">← Volver al carrito</Link>
      <h1>Completa tu pedido</h1>
      <p className="aviso">Demostración sin pagos: al confirmar solo se vaciará tu carrito local.</p>
      <div className="pedido-distribucion">
        <form className="formulario-pedido" onSubmit={confirmarPedido}>
          <label>
            Nombre completo
            <input autoComplete="name" required value={nombre} onChange={(event) => setNombre(event.target.value)} />
          </label>
          <label>
            Correo electrónico
            <input type="email" autoComplete="email" required value={correo} onChange={(event) => setCorreo(event.target.value)} />
          </label>
          <label>
            Dirección de entrega
            <textarea autoComplete="street-address" required rows="3" value={direccion} onChange={(event) => setDireccion(event.target.value)} />
          </label>
          {error && <p className="estado estado--error" role="alert">{error}</p>}
          <button className="boton boton--principal" type="submit">Confirmar pedido de demostración</button>
        </form>
        <ResumenCarrito cantidad={contarArticulos(productos)} totales={calcularTotalesPorMoneda(productos)} />
      </div>
    </section>
  )
}
