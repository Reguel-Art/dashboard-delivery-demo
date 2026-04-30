import { Moon, Sun } from 'lucide-react'
import type { Tema } from '../utils/tema'

interface ThemeToggleProps {
  tema: Tema
  onToggle: () => void
}

export default function ThemeToggle({ tema, onToggle }: ThemeToggleProps) {
  const esDark = tema === 'dark'
  return (
    <button
      onClick={onToggle}
      className="w-9 h-9 grid place-items-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
      aria-label={esDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={esDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
    >
      {esDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  )
}
