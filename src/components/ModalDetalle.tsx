import { Receipt, Store, MapPin, UtensilsCrossed, X } from 'lucide-react'
import type { Pedido } from '../types'
import Modal from './Modal'
import InfoBlock from './InfoBlock'

interface ModalDetalleProps {
  pedido: Pedido
  onClose: () => void
}

export default function ModalDetalle({ pedido, onClose }: ModalDetalleProps) {
  const total = pedido.items.reduce((acc, it) => acc + it.qty * it.precio, 0)
  return (
    <Modal onClose={onClose} ancho="max-w-lg">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 grid place-items-center text-orange-600 dark:text-orange-400">
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              Detalle del pedido {pedido.id}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Cliente: {pedido.cliente} · {pedido.telefonoCliente}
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

      <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <InfoBlock
            icono={<Store className="w-4 h-4" />}
            titulo="Restaurante"
            valor={pedido.restaurante}
          />
          <InfoBlock
            icono={<MapPin className="w-4 h-4" />}
            titulo="Dirección de entrega"
            valor={pedido.direccion}
          />
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <UtensilsCrossed className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Platos pedidos
            </h4>
          </div>
          <ul className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            {pedido.items.map((it, i) => (
              <li
                key={i}
                className="flex items-center justify-between px-4 py-3 bg-white dark:bg-slate-900"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-bold">
                    {it.qty}×
                  </span>
                  <span className="text-sm text-slate-800 dark:text-slate-200">
                    {it.nombre}
                  </span>
                </div>
                <span className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                  S/ {(it.qty * it.precio).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between mt-3 px-1">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Total
            </span>
            <span className="text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              S/ {total.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 rounded-xl px-4 py-3 text-sm">
          <span className="text-slate-500 dark:text-slate-400">
            Repartidor asignado
          </span>
          <span className="font-medium text-slate-800 dark:text-slate-200">
            {pedido.repartidor}
          </span>
        </div>
      </div>
    </Modal>
  )
}
