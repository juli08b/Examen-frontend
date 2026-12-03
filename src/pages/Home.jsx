import { useState } from 'react'
import TarjetaProducto from '../components/TarjetaProducto.jsx'
import { productos, tienda } from '../data/tienda.js'
// Para una imagen propia del Home, puedes importarla así:
// import imagenHome from '../assets/hero.png'

export default function Home() {
  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const categorias = [...new Set(productos.map((producto) => producto.categoria))]
  const filtrados = productos.filter((producto) =>
    producto.nombre.toLocaleLowerCase().includes(busqueda.trim().toLocaleLowerCase()) &&
    (categoria === 'Todas' || producto.categoria === categoria),
  )

  return (
    <>
      <section className="hero">
        {/* Cambia estos textos en src/data/tienda.js, dentro de "tienda". */}
        <span className="etiqueta">{tienda.etiqueta}</span>
        <h1>{tienda.titulo}</h1>
        <p>{tienda.descripcion}</p>
        {/* Para mostrar la imagen importada, descomenta la importación y agrega:
            <img src={imagenHome} alt="Descripción de la imagen" /> */}
        <a className="boton boton--principal" href="#catalogo">Ver catálogo</a>
      </section>
      <section id="catalogo" className="catalogo">
        <div className="seccion-cabecera">
          <div>
            {/* Puedes cambiar aquí los textos del catálogo. */}
            <span className="etiqueta">DESCUBRE MÁS</span>
            <h2>Nuestro catálogo</h2>
            <p>Elige tus favoritos y agrégalos al carrito.</p>
          </div>
          <span className="resultados">{filtrados.length} resultados</span>
        </div>
        <div className="filtros">
          <label>
            Buscar productos
            <input type="search" placeholder="Buscar por nombre..." value={busqueda} onChange={(event) => setBusqueda(event.target.value)} />
          </label>
          <label>
            Categoría
            <select value={categoria} onChange={(event) => setCategoria(event.target.value)}>
              <option value="Todas">Todas</option>
              {categorias.map((nombre) => <option key={nombre} value={nombre}>{nombre}</option>)}
            </select>
          </label>
        </div>
        {/* Los productos y sus imágenes se editan en src/data/tienda.js.
            La apariencia de cada producto está en TarjetaProducto.jsx. */}
        {filtrados.length > 0
          ? <div className="productos">{filtrados.map((producto) => <TarjetaProducto key={producto.id} producto={producto} />)}</div>
          : <p className="vacio">No encontramos productos con esos filtros.</p>}
      </section>
    </>
  )
}
