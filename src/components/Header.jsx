import { Link } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import { tienda } from '../data/tienda.js'

export default function Header() {
  return (
    <header className="header">
      <div className="contenedor barra">
        <Link className="logo" to="/">{tienda.nombre}</Link>
        <Navbar />
      </div>
    </header>
  )
}
