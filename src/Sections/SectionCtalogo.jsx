import { NavLink, Outlet } from 'react-router-dom'
import portada from '../assets/images.jpeg'

// utilizamos Outlet para mostrar la página correspondiente a la ruta
export default function SectionCtalogo() {
  return (
    <section className="catalogo">
      <header className="seccion-cabecera">
        <div>
          <span className="etiqueta">Nuestra tienda</span>
          <h1>Catálogo</h1>
          <p>Explora productos y agrégalos a tu carrito.</p>
        </div>
        <img className="catalogo-portada" src={portada} alt="Frutas variadas" />
      </header>
      <nav className="fuentes-catalogo" aria-label="Fuente de productos">
        <NavLink to="/catalogo/fetch">FakeStore (Fetch)</NavLink>
        <NavLink to="/catalogo/axios">DummyJSON (Axios)</NavLink>
      </nav>
      <Outlet />
    </section>
  )
}