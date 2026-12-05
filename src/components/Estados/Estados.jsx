export function Carregando() {
  return (
    <div role="status" className="flex flex-col items-center gap-2">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-blue-600" />
      <p>Carregando...</p>
    </div>
  )
}

export function Erro() {
  return (
    <p role="alert" className="rounded-md bg-red-100 px-4 py-3 text-red-800">
      Não foi possível buscar os dados. Verifique sua conexão e tente novamente.
    </p>
  )
}

export function NaoEncontrado({ onLimpar }) {
  return (
    <div className="space-y-3 rounded-lg bg-yellow-100 p-5 text-center text-yellow-800">
      <h2 className="text-xl font-bold">Pokémon não encontrado</h2>
      <p>Confira o nome ou o número digitado.</p>
      <button type="button" onClick={onLimpar} className="rounded-md bg-yellow-600 px-4 py-2 font-medium text-white">
        Limpar
      </button>
    </div>
  )
}
