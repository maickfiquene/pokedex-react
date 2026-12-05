function PokemonCard({ pokemon }) {
  return (
    <article className="rounded-lg bg-white p-5 text-center shadow">
      <img src={pokemon.sprites.front_default} alt={pokemon.name} className="mx-auto h-40 w-40" />
      <h2 className="text-2xl font-bold capitalize">
        {pokemon.name} <span className="text-slate-400">#{pokemon.id}</span>
      </h2>
      <ul className="my-3 flex justify-center gap-2">
        {pokemon.types.map(({ type }) => (
          <li key={type.name} className="rounded-full bg-blue-100 px-3 py-1 text-sm capitalize text-blue-800">
            {type.name}
          </li>
        ))}
      </ul>
      {/* A API informa altura em decímetros e peso em hectogramas */}
      <p>Altura: {(pokemon.height / 10).toLocaleString('pt-BR')} m</p>
      <p>Peso: {(pokemon.weight / 10).toLocaleString('pt-BR')} kg</p>
    </article>
  )
}

export default PokemonCard
