import { useState } from 'react'
import { LogOut, Lock } from 'lucide-react'
import type { Usuario } from '../types'

interface UsuarioMenuProps {
  usuario: Usuario
  onLogout: () => void
}

export default function UsuarioMenu({ usuario, onLogout }: UsuarioMenuProps) {
  const [abierto, setAbierto] = useState(false)
  const colorRol =
    usuario.rol === 'admin'
      ? 'from-orange-500 to-rose-500'
      : 'from-blue-500 to-indigo-500'
  const badgeRol =
    usuario.rol === 'admin'
      ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300'
      : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'

  return (
    <div className="relative">
      <button
        onClick={() => setAbierto((v) => !v)}
        className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
      >
        <div
          className={`w-9 h-9 rounded-full bg-gradient-to-br ${colorRol} text-white grid place-items-center text-sm font-bold shadow`}
        >
          {usuario.avatar}
        </div>
        <div className="text-left hidden sm:block">
          <div className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-tight">
            {usuario.nombre}
          </div>
          <div
            className={`text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded inline-block mt-0.5 ${badgeRol}`}
          >
            {usuario.rolLabel}
          </div>
        </div>
      </button>

      {abierto && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setAbierto(false)}
          />
          <div className="absolute right-0 mt-2 w-60 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-lg z-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
              <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                {usuario.nombre}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                @{usuario.usuario}
              </div>
              <div
                className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded inline-block mt-2 ${badgeRol}`}
              >
                {usuario.rolLabel}
              </div>
            </div>
            {usuario.rol !== 'admin' && (
              <div className="px-4 py-2.5 bg-amber-50 dark:bg-amber-900/20 border-b border-amber-100 dark:border-amber-900/40 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2">
                <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                Modo solo lectura. Las acciones críticas están deshabilitadas.
              </div>
            )}
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              <LogOut className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              Cerrar sesión
            </button>
          </div>
        </>
      )}
    </div>
  )
}
