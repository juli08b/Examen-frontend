import { NavLink } from 'react-router-dom'
import useCarritoStore from '../store/useCarritoStore.js'
import { contarArticulos } from '../utils/carrito.js'

export default function Navbar() {
  const productos = useCarritoStore((state) => state.productos)
  const cantidad = contarArticulos(productos)

  return (
    <nav className="navegacion" aria-label="Menú principal">
      <NavLink to="/" end>Inicio</NavLink>
      <NavLink to="/carrito">Carrito <span className="contador">{cantidad}</span></NavLink>
    </nav>
  )
}