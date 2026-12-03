import test from 'node:test'
import assert from 'node:assert/strict'
import { obtenerCatalogo } from '../src/services/apiDummy.js'
import { calcularTotalesPorMoneda } from '../src/utils/carrito.js'

const producto = {
  id: 1, title: 'Ejemplo', description: 'Descripción',
  category: 'smartphones', price: 9.99, image: 'fake.jpg', thumbnail: 'dummy.jpg',
}

test('adapta Fake Store y separa sus identificadores de los locales', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url) => {
    assert.equal(url, 'https://fakestoreapi.com/products')
    return { ok: true, json: async () => [producto] }
  })
  const resultado = await obtenerCatalogo('fake')
  assert.equal(resultado.productos[0].id, 'fake-1')
  assert.equal(resultado.productos[0].imagen, 'fake.jpg')
  assert.equal(resultado.productos[0].moneda, 'USD')
  assert.deepEqual(resultado.categorias, [{ valor: 'smartphones', nombre: 'smartphones' }])
})

test('consulta DummyJSON por categoría y carga sus categorías', async (t) => {
  const urls = []
  t.mock.method(globalThis, 'fetch', async (url) => {
    urls.push(url)
    return { ok: true, json: async () => url.endsWith('/categories')
      ? [{ slug: 'smartphones', name: 'Smartphones' }]
      : { products: [producto] } }
  })
  const resultado = await obtenerCatalogo('dummy', 'smartphones')
  assert.deepEqual(urls, [
    'https://dummyjson.com/products/category/smartphones?limit=0',
    'https://dummyjson.com/products/categories',
  ])
  assert.equal(resultado.productos[0].id, 'dummy-1')
  assert.equal(resultado.productos[0].imagen, 'dummy.jpg')
  assert.deepEqual(resultado.categorias, [{ valor: 'smartphones', nombre: 'Smartphones' }])
})

test('muestra errores HTTP en lugar de devolver un catálogo vacío', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => ({ ok: false, status: 503 }))
  await assert.rejects(obtenerCatalogo('fake'), /HTTP 503/)
})

test('mantiene separados los totales en pesos y dólares', () => {
  assert.deepEqual(calcularTotalesPorMoneda([
    { precio: 12000, cantidad: 2 },
    { precio: 9.99, cantidad: 2, moneda: 'USD' },
  ]), [{ moneda: 'COP', total: 24000 }, { moneda: 'USD', total: 19.98 }])
})
