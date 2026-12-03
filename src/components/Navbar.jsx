import { useLocation, useNavigate } from 'react-router-dom'

// utilizamos useLocation y useNavigate para manejar la navegación y resaltar el botón activo

export default function Navbar({ cantidad }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
// se realizan comprobaciones para resaltar el botón activo según la ruta actual
  return (
    <nav className="navegacion" aria-label="Menú principal">
      <button type="button" aria-current={pathname === '/' ? 'page' : undefined} onClick={() => navigate('/')}>Inicio</button>
      <button type="button" aria-current={pathname.startsWith('/catalogo') ? 'page' : undefined} onClick={() => navigate('/catalogo')}>Vitrina</button>
      <button type="button" aria-current={pathname === '/compras' ? 'page' : undefined} onClick={() => navigate('/compras')}>Mi canasta <span className="contador">{cantidad}</span></button>
      <button type="button" aria-current={pathname === '/pedido' ? 'page' : undefined} onClick={() => navigate('/pedido')}>Mi pedido</button>
    </nav>
  )
}