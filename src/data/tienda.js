// Cambia estos datos para adaptar la plantilla a tu examen.
export const tienda = {
  nombre: 'Mi tienda',
  titulo: 'Encuentra lo que necesitas',
  descripcion: 'Explora nuestro catálogo y descubre productos para cada día.',
  etiqueta: 'BIENVENIDO A NUESTRA TIENDA',
}

// Para importar una imagen desde src/assets, por ejemplo:
// import imagenCuaderno from '../assets/hero.png'

// Cada producto necesita un id único, nombre, descripción, categoría y precio.
// Para agregar una imagen, añade al producto: imagen: imagenCuaderno
// También puedes guardar la imagen en public/imagenes/ y usar:
// imagen: '/imagenes/cuaderno.jpg' (sin escribir "public" en la ruta).
// Si no agregas imagen, se muestra un símbolo en su lugar.
export const productos = [
  { id: 1, nombre: 'Cuaderno clásico', descripcion: 'Ideal para apuntes y nuevas ideas.', categoria: 'Papelería', precio: 12000 },
  { id: 2, nombre: 'Set de lápices', descripcion: 'Un conjunto práctico para escribir y dibujar.', categoria: 'Papelería', precio: 8500 },
  { id: 3, nombre: 'Botella reutilizable', descripcion: 'Acompáñate de agua durante todo el día.', categoria: 'Accesorios', precio: 25000 },
  { id: 4, nombre: 'Mochila diaria', descripcion: 'Cómoda para llevar tus cosas a todas partes.', categoria: 'Accesorios', precio: 65000 },
]
