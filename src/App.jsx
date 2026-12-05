import { useCallback, useEffect, useRef, useState } from 'react'
import Busca from './components/Busca/Busca.jsx'
import PokemonCard from './components/PokemonCard/PokemonCard.jsx'
import { Carregando, Erro, NaoEncontrado } from './components/Estados/Estados.jsx'
import Footer from './components/Footer/Footer.jsx'
import { buscarPokemon } from './api.js'

const inicial = { status: 'loading', pokemon: null }

function App() {
  const [termo, setTermo] = useState('')
  const [resultado, setResultado] = useState(inicial)
  const requisicao = useRef(null)

  const carregar = useCallback(async (nome) => {
    // Cancela a busca anterior para uma resposta antiga não substituir a nova
    requisicao.current?.abort()
    const controle = new AbortController()
    requisicao.current = controle
    setResultado({ status: 'loading', pokemon: null })

    try {
      const pokemon = await buscarPokemon(nome, controle.signal)
      setResultado({ status: pokemon ? 'success' : 'notFound', pokemon })
    } catch (erro) {
      if (erro.name !== 'AbortError') setResultado({ status: 'error', pokemon: null })
    }
  }, [])

  // Carga inicial: mostra um exemplo quando a página abre
  useEffect(() => {
    carregar('pikachu')
    return () => requisicao.current?.abort()
  }, [carregar])

  // Busca do usuário: disparada pelo evento de submit
  function pesquisar(evento) {
    evento.preventDefault()
    const nome = termo.trim().toLowerCase()
    if (nome) carregar(nome)
  }

  function limpar() {
    requisicao.current?.abort()
    setTermo('')
    setResultado({ status: 'idle', pokemon: null })
  }

  const { status, pokemon } = resultado

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-800">
      <header className="bg-slate-800 px-4 py-6 text-center text-white">
        <h1 className="text-3xl font-bold">Buscador de Pokémon</h1>
      </header>

      <main className="mx-auto w-full max-w-md flex-1 space-y-6 px-4 py-8">
        <Busca termo={termo} onMudar={setTermo} onPesquisar={pesquisar} />

        {status === 'idle' && <p className="text-center text-slate-500">Digite o nome ou o número de um Pokémon.</p>}
        {status === 'loading' && <Carregando />}
        {status === 'error' && <Erro />}
        {status === 'notFound' && <NaoEncontrado onLimpar={limpar} />}
        {status === 'success' && <PokemonCard pokemon={pokemon} />}
      </main>

      <Footer texto="Dados fornecidos pela PokeAPI" />
    </div>
  )
}

export default App
