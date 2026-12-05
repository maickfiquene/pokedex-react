const URL_BASE = 'https://pokeapi.co/api/v2'

async function requisitar(caminho, signal) {
  const resposta = await fetch(`${URL_BASE}${caminho}`, { signal })
  // fetch não lança erro em respostas 4xx ou 5xx
  if (!resposta.ok) throw new Error(resposta.status === 404 ? 'Não encontrado.' : 'Falha ao buscar os dados.')
  return resposta.json()
}

export const listarPokemons = (signal) => requisitar('/pokemon?limit=151', signal)

export const buscarPokemon = (nome, signal) => requisitar(`/pokemon/${encodeURIComponent(nome)}`, signal)
