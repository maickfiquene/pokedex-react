import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="space-y-4 text-center">
      <h1 className="text-3xl font-bold">Bem-vindo ao Catálogo</h1>
      <p className="text-slate-600">Navegue pelos itens sem recarregar a página.</p>
      <Link to="/itens" className="inline-block rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
        Ver itens
      </Link>
    </section>
  )
}

export default Home
