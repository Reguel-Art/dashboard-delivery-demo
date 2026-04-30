import type { MensajeChat } from '../types'
import { horaCorta } from '../utils/tiempo'

interface BurbujaProps {
  mensaje: MensajeChat
  cliente: string
  repartidor: string
}

export default function Burbuja({ mensaje, cliente, repartidor }: BurbujaProps) {
  const esCliente = mensaje.de === 'cliente'
  return (
    <div className={`flex ${esCliente ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[80%] ${esCliente ? '' : 'text-right'}`}>
        <div
          className={`inline-block px-3 py-2 rounded-2xl text-sm shadow-sm ${
            esCliente
              ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 rounded-bl-sm border border-slate-200 dark:border-slate-600'
              : 'bg-orange-500 text-white rounded-br-sm'
          }`}
        >
          {mensaje.texto}
        </div>
        <div
          className={`text-[10px] text-slate-400 dark:text-slate-500 mt-1 ${
            esCliente ? '' : 'text-right'
          }`}
        >
          {esCliente ? cliente : repartidor} · {horaCorta(mensaje.t)}
        </div>
      </div>
    </div>
  )
}
