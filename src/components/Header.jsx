import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar.jsx'
import useCarritoStore from '../store/useCarritoStore.js'
import logo from '../assets/logo.avif'

export default function Header() {
  const productos = useCarritoStore((state) => state.productos)
  const cantidad = productos.reduce((total, producto) => total + (producto.cantidad || 0), 0)

// utilizamos useEffect para actualizar el título del navegador

  useEffect(() => {
    if (cantidad > 0) {
      document.title = `(${cantidad}) Evidencia final`
    } else {
      document.title = 'Evidencia final'
    }
  }, [cantidad])

  return (
    <header className="header">
      <div className="contenedor barra">
        <Link className="logo" to="/">
          <img src={logo} alt="" className="logo-imagen" />
          <span className="logo-nombre">frutiValle</span>
        </Link>
        <Navbar cantidad={cantidad} />
      </div>
    </header>
  )
}
