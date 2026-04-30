const KEY_PREF = 'fd_notif'

export type EstadoPermiso = 'default' | 'granted' | 'denied' | 'unsupported'

export function notificacionesSoportadas(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window
}

export function obtenerEstadoPermiso(): EstadoPermiso {
  if (!notificacionesSoportadas()) return 'unsupported'
  return Notification.permission as EstadoPermiso
}

export async function solicitarPermiso(): Promise<EstadoPermiso> {
  if (!notificacionesSoportadas()) return 'unsupported'
  if (Notification.permission === 'granted') return 'granted'
  if (Notification.permission === 'denied') return 'denied'
  const resultado = await Notification.requestPermission()
  return resultado as EstadoPermiso
}

export function leerPreferencia(): boolean {
  if (typeof window === 'undefined') return false
  return localStorage.getItem(KEY_PREF) === 'true'
}

export function guardarPreferencia(activo: boolean): void {
  localStorage.setItem(KEY_PREF, String(activo))
}

interface OpcionesMostrar {
  titulo: string
  cuerpo: string
  tag?: string
}

export function mostrarNotificacion({ titulo, cuerpo, tag }: OpcionesMostrar): void {
  if (!notificacionesSoportadas()) return
  if (Notification.permission !== 'granted') return
  try {
    new Notification(titulo, {
      body: cuerpo,
      icon: '/favicon.svg',
      badge: '/favicon.svg',
      tag,
      requireInteraction: false
    })
  } catch {
    // Algunos navegadores rechazan crear Notification fuera de un evento de usuario
  }
}
