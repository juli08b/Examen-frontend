import { useState } from 'react'
import { productos } from '../data/tienda.js'
import TarjetaProducto from '../components/TarjetaProducto.jsx'
import imagen1 from '../assets/imagen1.jpg'
import imagen2 from '../assets/imagen2.jpg'
import imagen3 from '../assets/imagen3.webp'
import imagenesFrutas from '../assets/images.jpeg'

const imagenes = [
  { src: imagen1, descripcion: 'Selección de frutas, verduras y alimentos frescos' },
  { src: imagen2, descripcion: 'Ensalada con verduras variadas' },
  { src: imagen3, descripcion: 'Canasta con frutas variadas' },
  { src: imagenesFrutas, descripcion: 'Selección de frutas sobre fondo blanco' },
]

export default function CatalogoLocal() {
  const [busqueda, setBusqueda] = useState('')
  const productosFiltrados = productos.filter((producto) =>
    `${producto.nombre} ${producto.descripcion} ${producto.categoria}`
      .toLocaleLowerCase()
      .includes(busqueda.trim().toLocaleLowerCase()),
  )

  return (
    <div>
      <div className="catalogo__barra">
        <label className="buscador-etiqueta" htmlFor="buscar-producto">
          Buscar productos
        </label>
        <input
          id="buscar-producto"
          type="search"
          className="buscador"
          placeholder="Nombre, descripción o categoría..."
          value={busqueda}
          onChange={(event) => setBusqueda(event.target.value)}
        />
        <span className="resultados">{productosFiltrados.length} productos</span>
      </div>
      {productosFiltrados.length === 0 ? (
        <p className="estado">No encontramos productos para “{busqueda}”.</p>
      ) : (
        <div className="grilla">
          {productosFiltrados.map((producto) => (
            <TarjetaProducto key={producto.id} producto={{ ...producto, moneda: 'COP' }} />
          ))}
        </div>
      )}
      <section className="galeria-vitrina" aria-labelledby="titulo-galeria">
        <h2 id="titulo-galeria">Galería de FrutiValle</h2>
        <div className="galeria-vitrina-imagenes">
          {imagenes.map((imagen) => (
            <img key={imagen.src} src={imagen.src} alt={imagen.descripcion} loading="lazy" />
          ))}
        </div>
      </section>
    </div>
  )
}
