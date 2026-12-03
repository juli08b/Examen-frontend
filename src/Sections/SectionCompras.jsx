import { Outlet } from 'react-router-dom'

// utilizamos Outlet para mostrar la página correspondiente a la ruta
export default function SectionCompras() {
  return (
    <section className="compras">
      <Outlet />
    </section>
  )
}