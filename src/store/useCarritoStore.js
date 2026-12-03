import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useCarritoStore = create(
  persist(
    (set) => ({
      productos: [],
      agregarProducto: (producto) => set((state) => {
        const existe = state.productos.some((item) => item.id === producto.id)
        return {
          productos: existe
            ? state.productos.map((item) =>
              item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item,
            )
            : [...state.productos, { ...producto, cantidad: 1 }],
        }
      }),
      cambiarCantidad: (id, cantidad) => {
        if (!Number.isInteger(cantidad) || cantidad < 1) {
          throw new RangeError('La cantidad debe ser un número entero mayor que cero')
        }
        set((state) => ({
          productos: state.productos.map((item) =>
            item.id === id ? { ...item, cantidad } : item,
          ),
        }))
      },
      eliminarProducto: (id) => set((state) => ({
        productos: state.productos.filter((item) => item.id !== id),
      })),
      vaciarCarrito: () => set({ productos: [] }),
    }),
    { name: 'examen-carrito' },
  ),
)

export default useCarritoStore