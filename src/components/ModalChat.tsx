import { MessageCircle, Phone, Send, X } from 'lucide-react'
import type { Pedido } from '../types'
import Modal from './Modal'
import Burbuja from './Burbuja'

interface ModalChatProps {
  pedido: Pedido
  onClose: () => void
}

export default function ModalChat({ pedido, onClose }: ModalChatProps) {
  return (
    <Modal onClose={onClose} ancho="max-w-md">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 grid place-items-center text-orange-600 dark:text-orange-400">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              Historial de chat — {pedido.id}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {pedido.cliente} ↔ {pedido.repartidor}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400"
          aria-label="Cerrar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-6 py-3 border-b border-slate-100 dark:border-slate-800 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2">
        <Phone className="w-3.5 h-3.5" />
        Vista solo lectura — auditoría del administrador
      </div>

      <div className="p-4 space-y-2 max-h-[55vh] overflow-y-auto bg-slate-50 dark:bg-slate-800/40">
        {pedido.chat.length === 0 ? (
          <div className="text-center text-sm text-slate-400 dark:text-slate-500 py-10">
            Aún no hay mensajes en este pedido.
          </div>
        ) : (
          pedido.chat.map((m, i) => (
            <Burbuja
              key={i}
              mensaje={m}
              cliente={pedido.cliente}
              repartidor={pedido.repartidor}
            />
          ))
        )}
      </div>

      <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-b-2xl">
        <div className="flex items-center gap-2 opacity-60 cursor-not-allowed">
          <input
            type="text"
            disabled
            placeholder="El admin no puede escribir en este chat"
            className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500"
          />
          <button
            disabled
            className="w-9 h-9 grid place-items-center rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Modal>
  )
}
