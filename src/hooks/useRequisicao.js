import { useEffect, useState } from 'react'

// "buscar" deve ser uma função estável (definida fora do componente ou com useCallback)
export function useRequisicao(buscar) {
  const [resultado, setResultado] = useState({})

  useEffect(() => {
    const controle = new AbortController()

    buscar(controle.signal)
      .then((dados) => setResultado({ origem: buscar, dados }))
      .catch((erro) => {
        if (erro.name !== 'AbortError') setResultado({ origem: buscar, erro })
      })

    return () => controle.abort()
  }, [buscar])

  // Enquanto o resultado guardado for de outra busca, ainda está carregando
  const carregando = resultado.origem !== buscar

  return carregando ? { carregando } : { carregando, dados: resultado.dados, erro: resultado.erro }
}
