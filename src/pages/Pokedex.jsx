import { Link } from 'react-router-dom'
import Card from '../components/Card/Card.jsx'
import { useRequisicao } from '../hooks/useRequisicao.js'
import { listarPokemons } from '../services/api.js'

function Pokedex() {
  const { carregando, dados, erro } = useRequisicao(listarPokemons)

  if (carregando) return <p role="status">Carregando...</p>
  if (erro) return <p role="alert">Não foi possível carregar a lista.</p>

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Pokédex</h1>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {dados.results.map((pokemon) => (
          <li key={pokemon.name}>
            <Link to={`/pokemon/${pokemon.name}`}>
              <Card>
                <h2 className="text-center font-bold capitalize">{pokemon.name}</h2>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Pokedex
