import { RefreshCw } from 'lucide-react'
import type { ModalReasignarState } from '../types'
import { REPARTIDORES } from '../constants'
import Modal from './Modal'

interface ModalReasignarProps {
  estado: ModalReasignarState
  onChange: (s: ModalReasignarState) => void
  onClose: () => void
  onConfirm: () => void
}

export default function ModalReasignar({
  estado,
  onChange,
  onClose,
  onConfirm
}: ModalReasignarProps) {
  return (
    <Modal onClose={onClose}>
      <div className="p-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 grid place-items-center text-red-600 dark:text-red-400">
            <RefreshCw className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              Reasignar pedido {estado.pedido.id}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Cliente:{' '}
              <span className="font-medium text-slate-700 dark:text-slate-200">
                {estado.pedido.cliente}
              </span>
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Repartidor actual:{' '}
              <span className="font-medium text-slate-700 dark:text-slate-200">
                {estado.pedido.repartidor}
              </span>
            </p>
          </div>
        </div>

        <label className="block mt-5 text-sm font-medium text-slate-700 dark:text-slate-200">
          Nuevo repartidor
        </label>
        <select
          value={estado.nuevoRepartidor}
          onChange={(e) =>
            onChange({ ...estado, nuevoRepartidor: e.target.value })
          }
          className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
        >
          {REPARTIDORES.filter((r) => r !== estado.pedido.repartidor).map(
            (r) => (
              <option key={r} value={r}>
                {r}
              </option>
            )
          )}
        </select>

        <div className="mt-6 flex items-center justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-600 text-white hover:bg-red-700 shadow-sm"
          >
            Confirmar reasignación
          </button>
        </div>
      </div>
    </Modal>
  )
}
