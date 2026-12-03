import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Vitrina from './pages/Vitrina.jsx'
import Carrito from './pages/Carrito.jsx'
import Pedido from './pages/Pedido.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'
import './App.css'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/vitrina" element={<Vitrina />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/pedido" element={<Pedido />} />
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}
