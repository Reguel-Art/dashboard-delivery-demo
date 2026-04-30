import { CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ToastMensaje } from '../types'

interface ToastProps {
  toast: ToastMensaje
}

export default function Toast({ toast }: ToastProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-700 rounded-xl shadow-lg px-4 py-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/40 grid place-items-center text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <span className="text-sm text-slate-700 dark:text-slate-200">
          {toast.mensaje}
        </span>
      </div>
    </motion.div>
  )
}
