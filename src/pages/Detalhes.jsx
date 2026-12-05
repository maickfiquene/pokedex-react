import { Link, useParams } from 'react-router-dom'
import { itens } from '../itens.js'

function Detalhes() {
  // O parâmetro da URL sempre chega como texto
  const { id } = useParams()
  const item = itens.find((atual) => String(atual.id) === id)

  return (
    <section className="space-y-3 rounded-lg bg-white p-5 shadow">
      <p className="text-sm text-slate-500">ID na URL: {id}</p>
      <h1 className="text-2xl font-bold">{item ? item.nome : 'Item não encontrado'}</h1>
      {item && <p>{item.descricao}</p>}
      <Link to="/itens" className="inline-block text-blue-600 hover:underline">
        Voltar para a listagem
      </Link>
    </section>
  )
}

export default Detalhes
