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
      <button type="button" aria-current={pathname === '/vitrina' ? 'page' : undefined} onClick={() => navigate('/vitrina')}>Vitrina</button>
      <button type="button" aria-current={pathname === '/carrito' ? 'page' : undefined} onClick={() => navigate('/carrito')}>Mi canasta <span className="contador">{cantidad}</span></button>
      <button type="button" aria-current={pathname === '/pedido' ? 'page' : undefined} onClick={() => navigate('/pedido')}>Mi pedido</button>
    </nav>
  )
}