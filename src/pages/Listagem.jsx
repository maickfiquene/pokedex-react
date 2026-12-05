import { Link } from 'react-router-dom'
import { itens } from '../itens.js'

function Listagem() {
  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Listagem</h1>
      <ul className="grid gap-4 sm:grid-cols-2">
        {itens.map((item) => (
          <li key={item.id}>
            <Link to={`/item/${item.id}`} className="block rounded-lg bg-white p-5 shadow hover:shadow-md">
              <h2 className="text-lg font-bold">{item.nome}</h2>
              <p className="text-blue-600">Ver detalhes</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Listagem
