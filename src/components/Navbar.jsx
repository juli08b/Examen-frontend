import { useLocation, useNavigate } from 'react-router-dom'

export default function Navbar({ cantidad }) {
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