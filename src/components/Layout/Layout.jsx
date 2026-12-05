import { Outlet } from 'react-router-dom'
import NavBar from '../NavBar/NavBar.jsx'
import Footer from '../Footer/Footer.jsx'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-800">
      <NavBar />
      {/* O padding superior compensa a NavBar fixa */}
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pb-8 pt-32 sm:pt-24">
        <Outlet />
      </main>
      <Footer texto="Atividade de React Router" />
    </div>
  )
}

export default Layout
