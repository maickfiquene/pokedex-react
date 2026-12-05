import { NavLink } from 'react-router-dom'

const classes = ({ isActive }) =>
  `rounded-md px-3 py-2 font-medium ${isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`

function NavBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 bg-slate-800">
      <nav className="mx-auto flex max-w-4xl flex-col items-center gap-2 px-4 py-3 sm:flex-row sm:justify-between">
        <span className="text-lg font-bold text-white">Catálogo</span>
        <div className="flex gap-2">
          <NavLink to="/" end className={classes}>
            Home
          </NavLink>
          <NavLink to="/itens" className={classes}>
            Listagem
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default NavBar
