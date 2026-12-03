import { Routes, Route } from 'react-router-dom';
import Layout from './Layouts/layout.jsx';
import Home from './pages/Home.jsx';
import CatalogoLocal from './pages/CatalogoLocal.jsx';
import ProductosFetch from './pages/ProductosFetch.jsx';
import ProductosAxios from './pages/ProductosAxios.jsx';
import Carrito from './pages/Carrito.jsx';
import Pedido from './pages/Pedido.jsx';
import NoEncontrado from './pages/NoEncontrado.jsx';
import SectionCtalogo from './Sections/SectionCtalogo.jsx';
import SectionCompras from './Sections/SectionCompras.jsx';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalogo" element={<SectionCtalogo />}>
          <Route index element={<CatalogoLocal />} />
          <Route path="fetch" element={<ProductosFetch />} />
          <Route path="axios" element={<ProductosAxios />} />
        </Route>

        <Route path="compras" element={<SectionCompras />}>
          <Route index element={<Carrito />} />
        </Route>
        <Route path="pedido" element={<Pedido />} />

        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}

export default App;
