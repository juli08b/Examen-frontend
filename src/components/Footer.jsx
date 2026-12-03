// creamos un footer con un contenedor y dos secciones de footer, una para la información personal y otra para las apis utilizadas, en la sección de apis

export default function Footer() {
  return (
    <footer className="footer">
      <div className="contenedor">
        <div className="footer-seccion">
          <h3>Eilyn Juliana Bolaños Piamba</h3>
          <p><strong>Ficha:</strong> 3223899</p>
          <p><strong>Año:</strong> 2026</p>
        </div>
        
        <div className="footer-seccion">
          <h3>APIs Utilizadas</h3>
          <ul>
            <li><a href="https://fakestoreapi.com/products" target="_blank" rel="noopener noreferrer">Fake Store API</a></li>
            <li><a href="https://dummyjson.com/products" target="_blank" rel="noopener noreferrer">DummyJSON</a></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <small>frutiValle © 2026</small>
      </div>
    </footer>
  )
}
