import { Bell, BellOff } from 'lucide-react'
import type { UsoNotificaciones } from '../hooks/useNotificaciones'

interface NotificacionesToggleProps {
  estado: UsoNotificaciones
}

export default function NotificacionesToggle({
  estado
}: NotificacionesToggleProps) {
  const { soportado, permiso, activas, alternar } = estado

  if (!soportado) return null

  const denegado = permiso === 'denied'
  const titulo = denegado
    ? 'Notificaciones bloqueadas en el navegador. Habilítalas desde la configuración del sitio.'
    : activas
    ? 'Desactivar notificaciones de retraso'
    : 'Activar notificaciones de retraso'

  return (
    <button
      onClick={alternar}
      disabled={denegado}
      title={titulo}
      aria-label={titulo}
      className={`relative w-9 h-9 grid place-items-center rounded-lg border transition ${
        denegado
          ? 'border-slate-200 dark:border-slate-700 text-slate-300 dark:text-slate-600 cursor-not-allowed'
          : activas
          ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-orange-900/30'
          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
      }`}
    >
      {activas ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
      {activas && (
        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />
      )}
    </button>
  )
}
