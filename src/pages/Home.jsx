import { Link } from 'react-router-dom'
import imagen1 from '../assets/imagen1.jpg'
import imagen3 from '../assets/imagen3.webp'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-contenido">
          <span className="etiqueta">BIENVENIDO A NUESTRA TIENDA</span>
          <h1>Encuentra lo que necesitas</h1>
          <p>Explora nuestro catálogo y descubre productos para cada día.</p>
          <Link className="boton boton--principal" to="/catalogo">Ver catálogo</Link>
        </div>
        <img src={imagen1} alt="Una selección de frutas, verduras y alimentos frescos" className="imagen1" />
      </section>
      <section className="hero hero--canasta">
        <div className="hero-contenido">
          <span className="etiqueta">Tu selección</span>
          <h2>Mi canasta</h2>
          <p>Revisa los productos que agregaste y continúa con tu pedido.</p>
          <Link className="boton boton--principal" to="/compras">Ver mi canasta</Link>
        </div>
        <img src={imagen3} alt="Canasta con frutas variadas" className="imagen1" />
      </section>
    </>
  )
}
