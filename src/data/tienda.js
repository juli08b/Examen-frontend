// Información de la tienda y estudiante
export const tienda = {
  nombre: 'frutiValle',
  titulo: 'Encuentra lo que necesitas',
  descripcion: 'Explora nuestro catálogo y descubre productos para cada día.',
  etiqueta: 'BIENVENIDO A NUESTRA TIENDA',
  
  // Información del estudiante
  estudiante: 'Eilyn Juliana Bolaños Piamba',
  ficha: '3223899',
  año: 2026,
  
  // APIs utilizadas
  apis: [
    { nombre: 'Fake Store API', url: 'https://fakestoreapi.com/products' },
    { nombre: 'DummyJSON', url: 'https://dummyjson.com/products' },
  ],
}
export const productos = [
  { id: 'local-comida', nombre: 'Comida saludable', descripcion: 'Una selección de alimentos frescos y variados.', categoria: 'Comidas', precio: 12000, imagen: comidaSaludable },
  { id: 'local-ensalada', nombre: 'Ensalada de verduras', descripcion: 'Una combinación colorida de verduras.', categoria: 'Ensaladas', precio: 8500, imagen: ensalada },
  { id: 'local-canasta', nombre: 'Canasta de frutas', descripcion: 'Una canasta con frutas variadas.', categoria: 'Frutas', precio: 25000, imagen: canastaFrutas },
  { id: 'local-frutas', nombre: 'Selección de frutas', descripcion: 'Una selección de frutas para compartir.', categoria: 'Frutas', precio: 65000, imagen: frutasVariadas },
]
import comidaSaludable from '../assets/imagen1.jpg'
import ensalada from '../assets/imagen2.jpg'
import canastaFrutas from '../assets/imagen3.webp'
import frutasVariadas from '../assets/images.jpeg'

