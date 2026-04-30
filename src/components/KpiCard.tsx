import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface KpiCardProps {
  titulo: string
  valor: string | number
  descripcion: string
  color: string
  icono: ReactNode
  alerta?: boolean
  delay?: number
  valorPequeno?: boolean
}

export default function KpiCard({
  titulo,
  valor,
  descripcion,
  color,
  icono,
  alerta = false,
  delay = 0,
  valorPequeno = false
}: KpiCardProps) {
  const tamanoValor = valorPequeno
    ? 'text-xl'
    : typeof valor === 'string' && valor.length > 12
    ? 'text-xl'
    : 'text-3xl'
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative bg-white dark:bg-slate-900 rounded-2xl border p-5 shadow-sm overflow-hidden ${
        alerta
          ? 'border-red-300 dark:border-red-900 ring-1 ring-red-200 dark:ring-red-900/40'
          : 'border-slate-200 dark:border-slate-800'
      }`}
    >
      <div
        className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${color} opacity-10 dark:opacity-20`}
      />
      <div className="flex items-start justify-between relative gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {titulo}
          </p>
          <p
            className={`mt-2 ${tamanoValor} font-bold tracking-tight text-slate-900 dark:text-slate-100 truncate`}
            title={String(valor)}
          >
            {valor}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {descripcion}
          </p>
        </div>
        <div
          className={`w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br ${color} text-white grid place-items-center shadow`}
        >
          {icono}
        </div>
      </div>
    </motion.div>
  )
}
