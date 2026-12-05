import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Pokedex from './pages/Pokedex.jsx'
import Detalhes from './pages/Detalhes.jsx'
import Sobre from './pages/Sobre.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="pokedex" element={<Pokedex />} />
        <Route path="pokemon/:nome" element={<Detalhes />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
