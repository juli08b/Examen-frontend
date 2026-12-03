import { Outlet } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

export default function Layout() {
  return (
    <div className="app">
      <Header />
      <main className="contenedor contenido">
        {/* Aquí se muestra la página correspondiente a la ruta. */}
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}