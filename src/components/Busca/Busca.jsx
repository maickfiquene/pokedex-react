function Busca({ termo, onMudar, onPesquisar }) {
  return (
    <form onSubmit={onPesquisar} className="flex flex-col gap-2 sm:flex-row">
      <input
        aria-label="Nome ou número do Pokémon"
        placeholder="Ex.: pikachu ou 25"
        value={termo}
        onChange={(evento) => onMudar(evento.target.value)}
        className="flex-1 rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
        Buscar
      </button>
    </form>
  )
}

export default Busca
