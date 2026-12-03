import { useEffect, useState } from 'react'
import TarjetaProducto from '../components/TarjetaProducto.jsx'
import { productos } from '../data/tienda.js'
import { obtenerCatalogo } from '../services/catalogo.js'

export default function Vitrina() {
  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  // Fuente fija: se usa una sola API de forma transparente, sin opción de cambio
  const fuente = 'fake'
  const [intento, setIntento] = useState(0)
  const [respuesta, setRespuesta] = useState({ estado: 'cargando' })
  const categoriaApi = categoria
  const clave = JSON.stringify([fuente, categoriaApi, intento])

  useEffect(() => {
    // Cancela la petición si cambias de página o categoría.
    const controlador = new AbortController()
    obtenerCatalogo(fuente, categoriaApi, controlador.signal)
      .then((catalogo) => setRespuesta({ clave, fuente, estado: 'listo', catalogo }))
      .catch((error) => {
        if (!controlador.signal.aborted) setRespuesta({ clave, fuente, estado: 'error', error: error.message })
      })
    return () => controlador.abort()
  }, [fuente, categoriaApi, clave])

  const local = {
    productos,
    categorias: [...new Set(productos.map((producto) => producto.categoria))]
      .map((nombre) => ({ valor: nombre, nombre })),
  }
  const cargando = respuesta.clave !== clave || respuesta.estado === 'cargando'
  const error = !cargando && respuesta.estado === 'error' ? respuesta.error : null
  const catalogo = respuesta?.clave === clave ? respuesta.catalogo : null
  const categorias = catalogo?.categorias ?? (respuesta?.fuente === fuente ? respuesta.catalogo?.categorias : []) ?? []
  const filtrados = (catalogo?.productos ?? []).filter((producto) =>
    producto.nombre.toLocaleLowerCase().includes(busqueda.trim().toLocaleLowerCase()) &&
    (categoria === 'Todas' || producto.categoria === categoria),
  )

  return (
    <section id="catalogo" className="catalogo">
        <div className="seccion-cabecera">
          <div>
            {/* Puedes cambiar aquí los textos del catálogo. */}
            <span className="etiqueta">DESCUBRE MÁS</span>
            <h1>Nuestro catálogo</h1>
            <p>Elige tus favoritos y agrégalos al carrito.</p>
          </div>
          {!cargando && !error && <span className="resultados">{filtrados.length} resultados</span>}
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
              {categorias.map(({ valor, nombre }) => <option key={valor} value={valor}>{nombre}</option>)}
            </select>
          </label>
        </div>
        {/* Los productos se cargan de forma automática. La apariencia de cada producto está en TarjetaProducto.jsx. */}
        {cargando ? <p role="status">Cargando productos...</p>
          : error ? <div role="alert"><p>No se pudo cargar el catálogo: {error}</p><button type="button" className="boton boton--secundario" onClick={() => setIntento((actual) => actual + 1)}>Reintentar</button></div>
            : filtrados.length > 0
              ? <div className="productos">{filtrados.map((producto) => <TarjetaProducto key={producto.id} producto={producto} />)}</div>
              : <p className="vacio">No encontramos productos con esos filtros.</p>}
    </section>
  )
}
