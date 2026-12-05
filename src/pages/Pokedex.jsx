import { Link, useSearchParams } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import Card from '../components/Card/Card.jsx'
import { useRequisicao } from '../hooks/useRequisicao.js'
import { listarPokemons } from '../services/api.js'

const POR_PAGINA = 24

function Pokedex() {
  const { carregando, dados, erro } = useRequisicao(listarPokemons)
  // Busca e página ficam na URL, e se mantêm ao voltar dos detalhes
  const [parametros, setParametros] = useSearchParams()
  const busca = parametros.get('busca') ?? ''

  if (carregando) return <p role="status">Carregando...</p>
  if (erro) return <p role="alert">Não foi possível carregar a lista.</p>

  const filtrados = dados.results.filter((pokemon) => pokemon.name.includes(busca.trim().toLowerCase()))
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA))
  const pagina = Math.min(Math.max(1, Math.floor(Number(parametros.get('pagina'))) || 1), totalPaginas)
  const visiveis = filtrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA)

  const irPara = (numero) => setParametros({ ...(busca && { busca }), pagina: String(numero) })

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Pokédex</h1>
      <input
        type="search"
        aria-label="Buscar Pokémon pelo nome"
        placeholder="Buscar pelo nome"
        value={busca}
        onChange={(evento) =>
          setParametros(evento.target.value ? { busca: evento.target.value } : {}, { replace: true })
        }
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800"
      />

      {filtrados.length === 0 ? (
        <div className="space-y-3 text-center">
          <p>Nenhum Pokémon encontrado.</p>
          <Button onClick={() => setParametros({})}>Limpar</Button>
        </div>
      ) : (
        <>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {visiveis.map((pokemon) => (
              <li key={pokemon.name}>
                <Link to={`/pokemon/${pokemon.name}`}>
                  <Card>
                    <h2 className="text-center font-bold capitalize">{pokemon.name}</h2>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-center gap-3">
            <Button disabled={pagina === 1} onClick={() => irPara(pagina - 1)}>
              Anterior
            </Button>
            <span>
              {pagina} de {totalPaginas}
            </span>
            <Button disabled={pagina === totalPaginas} onClick={() => irPara(pagina + 1)}>
              Próxima
            </Button>
          </div>
        </>
      )}
    </section>
  )
}

export default Pokedex
