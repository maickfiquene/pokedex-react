import { useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext.js'

// O localStorage pode estar bloqueado pelo navegador
function lerTema() {
  try {
    return localStorage.getItem('tema') === 'escuro' ? 'escuro' : 'claro'
  } catch {
    return 'claro'
  }
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(lerTema)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'escuro')
    try {
      localStorage.setItem('tema', tema)
    } catch {
      // Sem armazenamento, o tema vale apenas até recarregar a página
    }
  }, [tema])

  const alternarTema = () => setTema((atual) => (atual === 'claro' ? 'escuro' : 'claro'))

  return <ThemeContext.Provider value={{ tema, alternarTema }}>{children}</ThemeContext.Provider>
}
