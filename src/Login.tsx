import { useState, type FormEvent } from 'react'
import { LogIn, ShieldCheck, Eye, EyeOff, AlertCircle } from 'lucide-react'
import type { Rol, Usuario } from './types'

interface UsuarioCatalogo {
  password: string
  nombre: string
  rol: Rol
  rolLabel: string
  avatar: string
}

export const USUARIOS: Record<string, UsuarioCatalogo> = {
  admin: {
    password: '1234',
    nombre: 'Reguel Rojas',
    rol: 'admin',
    rolLabel: 'Administrador',
    avatar: 'ML'
  },
  supervisor: {
    password: '1234',
    nombre: 'Franko Calderón',
    rol: 'supervisor',
    rolLabel: 'Supervisor',
    avatar: 'RV'
  }
}

interface LoginProps {
  onLogin: (u: Usuario) => void
}

export default function Login({ onLogin }: LoginProps) {
  const [usuario, setUsuario] = useState('admin')
  const [password, setPassword] = useState('1234')
  const [verPass, setVerPass] = useState(false)
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    const key = usuario.trim().toLowerCase()
    const u = USUARIOS[key]
    if (!u || u.password !== password) {
      setError('Usuario o contraseña incorrectos.')
      return
    }
    setCargando(true)
    setTimeout(() => {
      onLogin({
        usuario: key,
        nombre: u.nombre,
        rol: u.rol,
        rolLabel: u.rolLabel,
        avatar: u.avatar
      })
    }, 500)
  }

  const accesoRapido = (user: string) => {
    setUsuario(user)
    setPassword('1234')
    setError('')
  }

  return (
    <div className="min-h-full grid lg:grid-cols-2 bg-slate-50 dark:bg-slate-950">
      <div className="hidden lg:flex relative bg-gradient-to-br from-orange-500 via-rose-500 to-red-600 text-white p-12 flex-col justify-between overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-black/10 blur-3xl" />

        <div className="relative">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur grid place-items-center text-2xl font-bold">
            FD
          </div>
          <h1 className="mt-8 text-4xl font-bold leading-tight tracking-tight">
            FastDelivery
            <br />
            <span className="text-white/80">Panel de Control</span>
          </h1>
          <p className="mt-4 text-white/80 max-w-md">
            Visualiza, audita y reacciona en tiempo real frente a demoras o
            incidencias en tus pedidos.
          </p>
        </div>

        <div className="relative space-y-3">
          <Beneficio texto="Control total de pedidos activos (RF08)" />
          <Beneficio texto="Reasignación manual ante incidencias (RF09)" />
          <Beneficio texto="Auditoría de chat cliente ↔ repartidor" />
          <Beneficio texto="Métricas y rendimiento del equipo" />
        </div>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 grid place-items-center text-white font-bold">
              FD
            </div>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              FastDelivery
            </span>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Bienvenido de vuelta
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Inicia sesión para acceder al panel de administración.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Usuario
              </label>
              <input
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="admin"
                autoFocus
                className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Contraseña
              </label>
              <div className="relative mt-1.5">
                <input
                  type={verPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
                <button
                  type="button"
                  onClick={() => setVerPass((v) => !v)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
                  aria-label={verPass ? 'Ocultar' : 'Mostrar'}
                >
                  {verPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/40 px-3 py-2 rounded-lg">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={cargando}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-orange-500 to-rose-500 text-white hover:from-orange-600 hover:to-rose-600 shadow-md disabled:opacity-60 disabled:cursor-not-allowed transition"
            >
              {cargando ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Ingresando...
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  Iniciar sesión
                </>
              )}
            </button>
          </form>

          <div className="mt-8 border-t border-slate-200 dark:border-slate-800 pt-6">
            <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold flex items-center gap-2 mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              Accesos de demo
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => accesoRapido('admin')}
                className="text-left p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-orange-400 dark:hover:border-orange-500 hover:bg-orange-50/50 dark:hover:bg-orange-900/20 transition"
              >
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  Administrador
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  admin / 1234
                </div>
                <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                  Acceso total
                </div>
              </button>
              <button
                type="button"
                onClick={() => accesoRapido('supervisor')}
                className="text-left p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition"
              >
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  Supervisor
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  supervisor / 1234
                </div>
                <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                  Solo lectura
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Beneficio({ texto }: { texto: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-6 h-6 rounded-full bg-white/20 grid place-items-center">
        <svg
          viewBox="0 0 24 24"
          className="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <span className="text-sm text-white/90">{texto}</span>
    </div>
  )
}
