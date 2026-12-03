import { Link } from 'react-router-dom'
import { tienda } from '../data/tienda.js'
import heroBg from '../assets/hero.png'

export default function Home() {
  return (
    <section className="hero">
      <img src={heroBg} alt="Bienvenida a frutiValle" className="hero-imagen" />
      <span className="etiqueta">{tienda.etiqueta}</span>
      <h1>{tienda.titulo}</h1>
      <p>{tienda.descripcion}</p>
      <Link className="boton boton--principal" to="/vitrina">Ver catálogo</Link>
    </section>
  )
}
