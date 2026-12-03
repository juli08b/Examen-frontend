import { Link } from 'react-router-dom'

export default function NoEncontrado() {
  return (
    // esto sirve para mostrar un mensaje cuando la página no se encuentra
    <section className="vacio">
      <h1>Página no encontrada</h1>
      <p>La página que buscas no existe.</p>
      <Link className="boton boton--principal" to="/">Volver al inicio</Link>
    </section>
  )
}
