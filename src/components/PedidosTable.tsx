import {
  Search,
  X,
  MessageCircle,
  RefreshCw,
  Lock,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
  Download,
  FileText,
  FileSpreadsheet
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { EstadoPedido, Pedido } from '../types'
import { COLORES_ESTADO, ESTADOS, REPARTIDORES, SLA_MINUTOS } from '../constants'
import { formatearTiempo, minutosTranscurridos } from '../utils/tiempo'
import { exportarCSV, exportarPDF } from '../utils/exportar'
import { Td } from './Tabla'

export type ColumnaOrden =
  | 'id'
  | 'cliente'
  | 'repartidor'
  | 'estado'
  | 'tiempo'

export interface OrdenState {
  columna: ColumnaOrden
  dir: 'asc' | 'desc'
}

export type FiltroEstado = EstadoPedido | 'todos'

interface PedidosTableProps {
  pedidos: Pedido[]
  pedidosFiltrados: Pedido[]
  busqueda: string
  onBusquedaChange: (q: string) => void
  filtroEstado: FiltroEstado
  onFiltroEstadoChange: (f: FiltroEstado) => void
  filtroRepartidor: string
  onFiltroRepartidorChange: (r: string) => void
  orden: OrdenState | null
  onOrdenChange: (o: OrdenState | null) => void
  tick: number
  esAdmin: boolean
  onAbrirDetalle: (p: Pedido) => void
  onAbrirChat: (p: Pedido) => void
  onAbrirReasignacion: (p: Pedido) => void
}

const ESTADOS_FILTRO: { id: FiltroEstado; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: ESTADOS.PREPARANDO, label: ESTADOS.PREPARANDO },
  { id: ESTADOS.EN_CAMINO, label: ESTADOS.EN_CAMINO },
  { id: ESTADOS.RETRASADO, label: ESTADOS.RETRASADO },
  { id: ESTADOS.ENTREGADO, label: ESTADOS.ENTREGADO }
]

const COLOR_CHIP_ACTIVO: Record<FiltroEstado, string> = {
  todos: 'bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900',
  Preparando: 'bg-blue-600 text-white',
  'En camino': 'bg-amber-500 text-white',
  Retrasado: 'bg-red-600 text-white',
  Entregado: 'bg-emerald-600 text-white'
}

export default function PedidosTable({
  pedidos,
  pedidosFiltrados,
  busqueda,
  onBusquedaChange,
  filtroEstado,
  onFiltroEstadoChange,
  filtroRepartidor,
  onFiltroRepartidorChange,
  orden,
  onOrdenChange,
  tick,
  esAdmin,
  onAbrirDetalle,
  onAbrirChat,
  onAbrirReasignacion
}: PedidosTableProps) {
  const conteoPorEstado = pedidos.reduce<Record<string, number>>(
    (acc, p) => {
      acc[p.estado] = (acc[p.estado] ?? 0) + 1
      acc.todos = (acc.todos ?? 0) + 1
      return acc
    },
    {}
  )

  const toggleOrden = (columna: ColumnaOrden) => {
    if (orden?.columna !== columna) {
      onOrdenChange({ columna, dir: 'asc' })
    } else if (orden.dir === 'asc') {
      onOrdenChange({ columna, dir: 'desc' })
    } else {
      onOrdenChange(null)
    }
  }

  const limpiarFiltros = () => {
    onBusquedaChange('')
    onFiltroEstadoChange('todos')
    onFiltroRepartidorChange('todos')
    onOrdenChange(null)
  }

  const hayFiltros =
    busqueda !== '' ||
    filtroEstado !== 'todos' ||
    filtroRepartidor !== 'todos' ||
    orden !== null

  return (
    <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-slate-100">
              Pedidos activos
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Visualización en tiempo real — RF08 / RF09
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => onBusquedaChange(e.target.value)}
                placeholder="Buscar por cliente o ID..."
                className="pl-9 pr-9 py-2 text-sm w-72 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
              {busqueda && (
                <button
                  onClick={() => onBusquedaChange('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
                  aria-label="Limpiar búsqueda"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <BotonExportar pedidos={pedidosFiltrados} />
            <div className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
              Hace {tick === 0 ? '0' : tick * 30}s
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            {ESTADOS_FILTRO.map((e) => {
              const activo = filtroEstado === e.id
              const conteo = conteoPorEstado[e.id] ?? 0
              return (
                <button
                  key={e.id}
                  onClick={() => onFiltroEstadoChange(e.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition ${
                    activo
                      ? COLOR_CHIP_ACTIVO[e.id]
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {e.label}
                  <span
                    className={`tabular-nums ${
                      activo ? 'opacity-90' : 'opacity-60'
                    }`}
                  >
                    {conteo}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2 lg:ml-auto">
            <label className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
              Repartidor:
            </label>
            <select
              value={filtroRepartidor}
              onChange={(e) => onFiltroRepartidorChange(e.target.value)}
              className="text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="todos">Todos</option>
              {REPARTIDORES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            {hayFiltros && (
              <button
                onClick={limpiarFiltros}
                className="text-xs text-orange-600 dark:text-orange-400 hover:underline whitespace-nowrap"
              >
                Limpiar filtros
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
            <tr>
              <ThSortable
                columna="id"
                orden={orden}
                onClick={() => toggleOrden('id')}
              >
                ID Pedido
              </ThSortable>
              <ThSortable
                columna="cliente"
                orden={orden}
                onClick={() => toggleOrden('cliente')}
              >
                Cliente
              </ThSortable>
              <ThSortable
                columna="repartidor"
                orden={orden}
                onClick={() => toggleOrden('repartidor')}
              >
                Repartidor
              </ThSortable>
              <ThEstatica>Comunicación</ThEstatica>
              <ThSortable
                columna="estado"
                orden={orden}
                onClick={() => toggleOrden('estado')}
              >
                Estado
              </ThSortable>
              <ThSortable
                columna="tiempo"
                orden={orden}
                onClick={() => toggleOrden('tiempo')}
              >
                Tiempo transcurrido
              </ThSortable>
              <ThEstatica className="text-right">Acción</ThEstatica>
            </tr>
          </thead>
          <tbody>
            {pedidosFiltrados.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-12 text-center text-slate-400 dark:text-slate-500 text-sm"
                >
                  {busqueda ? (
                    <>
                      No se encontraron pedidos para "
                      <span className="font-medium text-slate-600 dark:text-slate-300">
                        {busqueda}
                      </span>
                      ".
                    </>
                  ) : (
                    'No hay pedidos que coincidan con los filtros.'
                  )}
                </td>
              </tr>
            ) : (
              pedidosFiltrados.map((p) => {
                const min = minutosTranscurridos(p.creadoEn)
                const enRiesgo =
                  min > SLA_MINUTOS - 10 && min <= SLA_MINUTOS
                return (
                  <tr
                    key={p.id}
                    className="border-t border-slate-100 dark:border-slate-800 hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition"
                  >
                    <Td>
                      <button
                        onClick={() => onAbrirDetalle(p)}
                        className="font-mono text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 hover:underline focus:outline-none focus:ring-2 focus:ring-orange-300 dark:focus:ring-orange-500 rounded"
                        title="Ver detalle del pedido"
                      >
                        {p.id}
                      </button>
                    </Td>
                    <Td className="text-slate-700 dark:text-slate-200">
                      {p.cliente}
                    </Td>
                    <Td className="text-slate-700 dark:text-slate-200">
                      {p.repartidor}
                    </Td>
                    <Td>
                      <button
                        onClick={() => onAbrirChat(p)}
                        className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-orange-100 dark:hover:bg-orange-900/30 hover:text-orange-600 dark:hover:text-orange-400 transition"
                        title="Ver historial de chat"
                      >
                        <MessageCircle className="w-4 h-4" />
                        {p.chat.length > 0 && (
                          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-orange-500 text-white text-[10px] font-bold grid place-items-center">
                            {p.chat.length}
                          </span>
                        )}
                      </button>
                    </Td>
                    <Td>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset ${
                          COLORES_ESTADO[p.estado]
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {p.estado}
                      </span>
                    </Td>
                    <Td>
                      <span
                        className={
                          p.estado === ESTADOS.RETRASADO
                            ? 'text-red-600 dark:text-red-400 font-semibold'
                            : enRiesgo
                            ? 'text-amber-600 dark:text-amber-400 font-medium'
                            : 'text-slate-700 dark:text-slate-200'
                        }
                      >
                        {formatearTiempo(min)}
                      </span>
                    </Td>
                    <Td className="text-right">
                      {p.estado === ESTADOS.RETRASADO ? (
                        esAdmin ? (
                          <button
                            onClick={() => onAbrirReasignacion(p)}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700 active:bg-red-800 transition shadow-sm"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            Reasignar
                          </button>
                        ) : (
                          <button
                            disabled
                            title="Solo el rol Administrador puede reasignar pedidos"
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed"
                          >
                            <Lock className="w-3.5 h-3.5" />
                            Reasignar
                          </button>
                        )
                      ) : (
                        <span className="text-slate-300 dark:text-slate-600 text-xs">
                          —
                        </span>
                      )}
                    </Td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
      {hayFiltros && pedidosFiltrados.length > 0 && (
        <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-800/30">
          Mostrando {pedidosFiltrados.length} de {pedidos.length} pedidos
        </div>
      )}
    </section>
  )
}

interface ThSortableProps {
  columna: ColumnaOrden
  orden: OrdenState | null
  onClick: () => void
  children: ReactNode
}

function ThSortable({ columna, orden, onClick, children }: ThSortableProps) {
  const activa = orden?.columna === columna
  const Icono = !activa
    ? ArrowUpDown
    : orden.dir === 'asc'
    ? ArrowUp
    : ArrowDown
  return (
    <th className="text-left font-semibold uppercase tracking-wider text-xs px-6 py-3">
      <button
        onClick={onClick}
        className={`inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition ${
          activa ? 'text-slate-900 dark:text-slate-100' : ''
        }`}
      >
        {children}
        <Icono
          className={`w-3 h-3 ${
            activa ? 'opacity-100' : 'opacity-40'
          }`}
        />
      </button>
    </th>
  )
}

function ThEstatica({
  children,
  className = ''
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <th
      className={`text-left font-semibold uppercase tracking-wider text-xs px-6 py-3 ${className}`}
    >
      {children}
    </th>
  )
}

function BotonExportar({ pedidos }: { pedidos: Pedido[] }) {
  const [abierto, setAbierto] = useState(false)
  const desactivado = pedidos.length === 0

  const exportar = (formato: 'csv' | 'pdf') => {
    if (formato === 'csv') exportarCSV(pedidos)
    else exportarPDF(pedidos)
    setAbierto(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setAbierto((v) => !v)}
        disabled={desactivado}
        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        aria-haspopup="menu"
        aria-expanded={abierto}
      >
        <Download className="w-3.5 h-3.5" />
        Exportar
        <span className="text-slate-400 dark:text-slate-500">({pedidos.length})</span>
      </button>

      {abierto && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setAbierto(false)}
          />
          <div
            role="menu"
            className="absolute right-0 mt-2 w-44 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-lg z-50 overflow-hidden"
          >
            <button
              onClick={() => exportar('csv')}
              className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Exportar a CSV
            </button>
            <button
              onClick={() => exportar('pdf')}
              className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition border-t border-slate-100 dark:border-slate-800"
            >
              <FileText className="w-4 h-4 text-red-600 dark:text-red-400" />
              Exportar a PDF
            </button>
          </div>
        </>
      )}
    </div>
  )
}
