// Endpoints públicos sin autenticación requerida
const DUMMY = 'https://dummyjson.com/products'
const FAKE_STORE = 'https://fakestoreapi.com/products'

async function consultar(url, signal) {
  const respuesta = await fetch(url, { signal })
  if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status} al consultar ${url}`)
  return respuesta.json()
}

function adaptarProducto(producto, fuente) {
  return {
    id: `${fuente}-${producto.id}`,
    nombre: producto.title,
    descripcion: producto.description,
    categoria: producto.category,
    precio: producto.price,
    imagen: fuente === 'dummy' ? producto.thumbnail : producto.image,
    moneda: 'USD',
  }
}

export async function obtenerCatalogo(fuente, categoria = 'Todas', signal) {
  if (fuente === 'dummy') {
    const url = categoria === 'Todas'
      ? `${DUMMY}?limit=0`
      : `${DUMMY}/category/${encodeURIComponent(categoria)}?limit=0`
    const [resultado, categorias] = await Promise.all([
      consultar(url, signal),
      consultar(`${DUMMY}/categories`, signal),
    ])
    return {
      productos: resultado.products.map((producto) => adaptarProducto(producto, fuente)),
      categorias: categorias.map((item) => ({ valor: item.slug, nombre: item.name })),
    }
  }

  if (fuente === 'fake') {
    const resultado = await consultar(FAKE_STORE, signal)
    const productos = resultado.map((producto) => adaptarProducto(producto, fuente))
    return {
      productos,
      categorias: [...new Set(productos.map((producto) => producto.categoria))]
        .map((nombre) => ({ valor: nombre, nombre })),
    }
  }

  throw new Error(`Fuente de catálogo desconocida: ${fuente}`)
}