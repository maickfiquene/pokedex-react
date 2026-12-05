import { Outlet } from 'react-router-dom'
import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <Header />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <Footer texto="Dados fornecidos pela PokeAPI" />
    </div>
  )
}

export default Layout
