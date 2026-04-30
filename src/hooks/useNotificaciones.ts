import { useEffect, useState } from 'react'
import {
  EstadoPermiso,
  guardarPreferencia,
  leerPreferencia,
  notificacionesSoportadas,
  obtenerEstadoPermiso,
  solicitarPermiso
} from '../utils/notificaciones'

export interface UsoNotificaciones {
  soportado: boolean
  permiso: EstadoPermiso
  activas: boolean
  alternar: () => Promise<void>
}

export function useNotificaciones(): UsoNotificaciones {
  const soportado = notificacionesSoportadas()
  const [permiso, setPermiso] = useState<EstadoPermiso>(() =>
    obtenerEstadoPermiso()
  )
  const [activas, setActivas] = useState<boolean>(() => leerPreferencia())

  useEffect(() => {
    guardarPreferencia(activas)
  }, [activas])

  const alternar = async () => {
    if (!soportado) return
    if (activas) {
      setActivas(false)
      return
    }
    if (permiso === 'denied') return
    if (permiso !== 'granted') {
      const nuevo = await solicitarPermiso()
      setPermiso(nuevo)
      if (nuevo !== 'granted') return
    }
    setActivas(true)
  }

  // Si el permiso fue revocado externamente, desactivar
  useEffect(() => {
    if (activas && permiso !== 'granted') setActivas(false)
  }, [activas, permiso])

  return { soportado, permiso, activas, alternar }
}
