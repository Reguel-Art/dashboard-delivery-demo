import type { Usuario } from '../types'
import type { Tema } from '../utils/tema'
import type { UsoNotificaciones } from '../hooks/useNotificaciones'
import UsuarioMenu from './UsuarioMenu'
import ThemeToggle from './ThemeToggle'
import NotificacionesToggle from './NotificacionesToggle'

interface HeaderProps {
  usuario: Usuario
  onLogout: () => void
  tema: Tema
  onToggleTema: () => void
  notificaciones: UsoNotificaciones
}

export default function Header({
  usuario,
  onLogout,
  tema,
  onToggleTema,
  notificaciones
}: HeaderProps) {
  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 grid place-items-center text-white font-bold shadow">
            FD
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              FastDelivery — Panel Administrador
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Control de pedidos en tiempo real
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-sm text-slate-600 dark:text-slate-300">
              En vivo
            </span>
          </div>
          <NotificacionesToggle estado={notificaciones} />
          <ThemeToggle tema={tema} onToggle={onToggleTema} />
          <UsuarioMenu usuario={usuario} onLogout={onLogout} />
        </div>
      </div>
    </header>
  )
}
