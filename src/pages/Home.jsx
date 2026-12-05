import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="space-y-4 text-center">
      <h1 className="text-3xl font-bold">Bem-vindo à Pokédex</h1>
      <p>Conheça os Pokémon e veja os detalhes de cada um.</p>
      <Link to="/pokedex" className="inline-block rounded-md bg-blue-600 px-4 py-2 font-medium text-white">
        Abrir Pokédex
      </Link>
    </section>
  )
}

export default Home
