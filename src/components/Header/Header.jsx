import { NavLink } from 'react-router-dom'
import Button from '../Button/Button.jsx'
import { useTheme } from '../../hooks/useTheme.js'

const links = [
  { para: '/', texto: 'Home' },
  { para: '/pokedex', texto: 'Pokédex' },
  { para: '/sobre', texto: 'Sobre' },
]

const classes = ({ isActive }) =>
  `rounded-md px-3 py-2 font-medium ${isActive ? 'bg-slate-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`

function Header() {
  const { tema, alternarTema } = useTheme()

  return (
    <header className="bg-slate-800 dark:bg-slate-950">
      <nav className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2 px-4 py-3 sm:justify-between">
        <span className="text-lg font-bold text-white">Pokédex React</span>
        <div className="flex gap-1">
          {links.map((link) => (
            <NavLink key={link.para} to={link.para} end={link.para === '/'} className={classes}>
              {link.texto}
            </NavLink>
          ))}
        </div>
        <Button onClick={alternarTema}>{tema === 'claro' ? 'Tema escuro' : 'Tema claro'}</Button>
      </nav>
    </header>
  )
}

export default Header
