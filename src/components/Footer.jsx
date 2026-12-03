import { tienda } from '../data/tienda.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="contenedor">
        <strong>{tienda.nombre}</strong>
        <p>{tienda.descripcion}</p>
        <small>Plantilla de práctica · {new Date().getFullYear()}</small>
      </div>
    </footer>
  )
}
