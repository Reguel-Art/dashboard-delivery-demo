import { useEffect, useState } from 'react'
import { aplicarTema, obtenerTemaInicial, type Tema } from '../utils/tema'

export function useTema() {
  const [tema, setTema] = useState<Tema>(obtenerTemaInicial)

  useEffect(() => {
    aplicarTema(tema)
  }, [tema])

  const alternar = () => setTema((t) => (t === 'dark' ? 'light' : 'dark'))

  return { tema, setTema, alternar }
}
