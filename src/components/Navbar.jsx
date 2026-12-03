import { useLocation, useNavigate } from 'react-router-dom'
import useCarritoStore from '../store/useCarritoStore.js'
import { contarArticulos } from '../utils/carrito.js'

export default function Navbar() {
  const productos = useCarritoStore((state) => state.productos)
  const cantidad = contarArticulos(productos)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <nav className="navegacion" aria-label="Menú principal">
      <button type="button" aria-current={pathname === '/' ? 'page' : undefined} onClick={() => navigate('/')}>Inicio</button>
      <button type="button" aria-current={pathname.startsWith('/catalogo') ? 'page' : undefined} onClick={() => navigate('/catalogo')}>Vitrina</button>
      <button type="button" aria-current={pathname === '/compras' ? 'page' : undefined} onClick={() => navigate('/compras')}>Mi canasta <span className="contador">{cantidad}</span></button>
      <button type="button" aria-current={pathname === '/pedido' ? 'page' : undefined} onClick={() => navigate('/pedido')}>Mi pedido</button>
    </nav>
  )
}