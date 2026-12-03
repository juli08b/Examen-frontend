import test from 'node:test'
import assert from 'node:assert/strict'
import { calcularTotal, contarArticulos } from '../src/utils/carrito.js'
import { formatearPrecio } from '../src/utils/formato.js'

const datos = new Map()
globalThis.window = { localStorage: {
  getItem: (clave) => datos.get(clave) ?? null,
  setItem: (clave, valor) => datos.set(clave, valor),
  removeItem: (clave) => datos.delete(clave),
} }

const { default: carrito } = await import('../src/store/useCarritoStore.js')
const cuaderno = { id: 1, nombre: 'Cuaderno', precio: 12000 }
const lapiz = { id: 2, nombre: 'Lápiz', precio: 2000 }

test('agrega productos, suma cantidades y calcula el total', () => {
  carrito.getState().vaciarCarrito()
  carrito.getState().agregarProducto(cuaderno)
  carrito.getState().agregarProducto(cuaderno)
  carrito.getState().agregarProducto(lapiz)
  assert.equal(contarArticulos(carrito.getState().productos), 3)
  assert.equal(calcularTotal(carrito.getState().productos), 26000)
  assert.match(formatearPrecio(26000), /26\.000/)
})

test('cambia cantidades, elimina y vacía el carrito', () => {
  carrito.getState().cambiarCantidad(1, 3)
  assert.equal(calcularTotal(carrito.getState().productos), 38000)
  assert.throws(() => carrito.getState().cambiarCantidad(1, 0), RangeError)
  carrito.getState().eliminarProducto(2)
  assert.equal(contarArticulos(carrito.getState().productos), 3)
  carrito.getState().vaciarCarrito()
  assert.equal(calcularTotal(carrito.getState().productos), 0)
})

test('recupera el carrito guardado', async () => {
  carrito.getState().agregarProducto(cuaderno)
  carrito.getState().agregarProducto(cuaderno)
  const guardado = datos.get('examen-carrito')
  carrito.setState({ productos: [] })
  datos.set('examen-carrito', guardado)
  await carrito.persist.rehydrate()
  assert.equal(contarArticulos(carrito.getState().productos), 2)
  carrito.getState().vaciarCarrito()
})
