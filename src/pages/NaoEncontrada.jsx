import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <section className="text-center">
      <h1 className="text-2xl font-bold">Página não encontrada</h1>
      <Link to="/" className="text-blue-600 hover:underline">
        Voltar para o início
      </Link>
    </section>
  )
}

export default NaoEncontrada
