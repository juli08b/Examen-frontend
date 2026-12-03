import { useState } from 'react'
import { Link } from 'react-router-dom'
import ResumenCarrito from '../components/ResumenCarrito.jsx'
import useCarritoStore from '../store/useCarritoStore.js'

export default function Pedido() {
  const productos = useCarritoStore((state) => state.productos)
  const vaciarCarrito = useCarritoStore((state) => state.vaciarCarrito)
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [direccion, setDireccion] = useState('')
  const [pedido, setPedido] = useState(null)
  const [error, setError] = useState('')

  function confirmarPedido(event) {
    event.preventDefault()
    if (!nombre.trim() || !correo.trim() || !direccion.trim()) {
      setError('Completa todos los campos para continuar.')
      return
    }

    setPedido({
      referencia: `FV-${Date.now().toString(36).toUpperCase()}`,
      nombre: nombre.trim(),
    })
    setError('')
    vaciarCarrito()
  }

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
        <ResumenCarrito productos={productos} />
      </div>
    </section>
  )
}
