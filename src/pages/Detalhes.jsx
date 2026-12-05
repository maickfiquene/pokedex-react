import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import Card from '../components/Card/Card.jsx'
import { useRequisicao } from '../hooks/useRequisicao.js'
import { buscarPokemon } from '../services/api.js'

function Detalhes() {
  const { nome } = useParams()
  const buscar = useCallback((signal) => buscarPokemon(nome, signal), [nome])
  const { carregando, dados, erro } = useRequisicao(buscar)

  return (
    <section className="space-y-4 text-center">
      {carregando && <p role="status">Carregando...</p>}
      {erro && <p role="alert">{erro.message}</p>}
      {dados && (
        <Card>
          <img src={dados.sprites.front_default} alt={dados.name} className="mx-auto h-40 w-40" />
          <h1 className="text-2xl font-bold capitalize">
            {dados.name} #{dados.id}
          </h1>
          <p className="capitalize">Tipo: {dados.types.map(({ type }) => type.name).join(', ')}</p>
        </Card>
      )}
      <Link to="/pokedex" className="inline-block underline">
        Voltar para a Pokédex
      </Link>
    </section>
  )
}

export default Detalhes
