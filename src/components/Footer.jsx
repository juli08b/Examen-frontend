import { tienda } from '../data/tienda.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="contenedor">
        <div className="footer-seccion">
          <h3>{tienda.estudiante}</h3>
          <p><strong>Ficha:</strong> {tienda.ficha}</p>
          <p><strong>Año:</strong> {tienda.año}</p>
        </div>
        
        <div className="footer-seccion">
          <h3>APIs Utilizadas</h3>
          <ul>
            {tienda.apis.map((api) => (
              <li key={api.url}>
                <a href={api.url} target="_blank" rel="noopener noreferrer">
                  {api.nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <small>{tienda.nombre} © {tienda.año}</small>
      </div>
    </footer>
  )
}
