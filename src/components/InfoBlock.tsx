import type { ReactNode } from 'react'

interface InfoBlockProps {
  icono: ReactNode
  titulo: string
  valor: string
}

export default function InfoBlock({ icono, titulo, valor }: InfoBlockProps) {
  return (
    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl px-4 py-3 border border-slate-100 dark:border-slate-700">
      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs">
        {icono}
        {titulo}
      </div>
      <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
        {valor}
      </p>
    </div>
  )
}
