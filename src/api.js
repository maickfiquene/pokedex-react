export async function buscarPokemon(nome, signal) {
  const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nome)}`, { signal })

  if (resposta.status === 404) return null
  // fetch não lança erro em respostas 4xx ou 5xx
  if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`)

  return resposta.json()
}
