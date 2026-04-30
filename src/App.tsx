import { useEffect, useMemo, useState } from 'react'
import { useMatch, useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import {
  Package,
  Clock,
  AlertTriangle,
  Target,
  Wallet,
  Trophy
} from 'lucide-react'
import Login from './Login'
import Charts from './Charts'
import Header from './components/Header'
import KpiCard from './components/KpiCard'
import PedidosTable from './components/PedidosTable'
import ModalReasignar from './components/ModalReasignar'
import ModalDetalle from './components/ModalDetalle'
import ModalChat from './components/ModalChat'
import Toast from './components/Toast'
import {
  ChartSkeleton,
  KpiSkeleton,
  TableSkeleton
} from './components/Skeleton'
import type {
  FiltroEstado,
  OrdenState
} from './components/PedidosTable'
import type {
  ModalReasignarState,
  Pedido,
  ToastMensaje,
  Usuario
} from './types'
import type { Tema } from './utils/tema'
import { ESTADOS, REPARTIDORES, SLA_MINUTOS, STORAGE_KEY } from './constants'
import {
  formatearTiempo,
  minutosAtras,
  minutosTranscurridos
} from './utils/tiempo'
import { PEDIDOS_INICIALES } from './data/pedidos'
import { useTema } from './hooks/useTema'
import { useNotificaciones } from './hooks/useNotificaciones'
import { mostrarNotificacion } from './utils/notificaciones'

export default function App() {
  const { tema, alternar } = useTema()
  const notificaciones = useNotificaciones()
  const [usuario, setUsuario] = useState<Usuario | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as Usuario) : null
    } catch {
      return null
    }
  })

  const handleLogin = (u: Usuario) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u))
    setUsuario(u)
  }

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setUsuario(null)
  }

  if (!usuario) return <Login onLogin={handleLogin} />
  return (
    <Dashboard
      usuario={usuario}
      onLogout={handleLogout}
      tema={tema}
      onToggleTema={alternar}
      notificaciones={notificaciones}
    />
  )
}

interface DashboardProps {
  usuario: Usuario
  onLogout: () => void
  tema: Tema
  onToggleTema: () => void
  notificaciones: ReturnType<typeof useNotificaciones>
}

function Dashboard({
  usuario,
  onLogout,
  tema,
  onToggleTema,
  notificaciones
}: DashboardProps) {
  const esAdmin = usuario.rol === 'admin'
  const navigate = useNavigate()
  const matchDetalle = useMatch('/pedidos/:id')

  const [pedidos, setPedidos] = useState<Pedido[]>(PEDIDOS_INICIALES)
  const [cargando, setCargando] = useState(true)
  const [tick, setTick] = useState(0)
  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState<FiltroEstado>('todos')
  const [filtroRepartidor, setFiltroRepartidor] = useState<string>('todos')
  const [orden, setOrden] = useState<OrdenState | null>(null)
  const [modalReasignar, setModalReasignar] =
    useState<ModalReasignarState | null>(null)
  const [modalChat, setModalChat] = useState<Pedido | null>(null)
  const [toast, setToast] = useState<ToastMensaje | null>(null)

  const pedidoDetalle = matchDetalle
    ? pedidos.find((p) => p.id === matchDetalle.params.id) ?? null
    : null

  const abrirDetalle = (p: Pedido) => navigate(`/pedidos/${p.id}`)
  const cerrarDetalle = () => navigate('/')

  useEffect(() => {
    const id = setTimeout(() => setCargando(false), 600)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => t + 1)
      setPedidos((prev) => {
        const nuevosRetrasos: Pedido[] = []
        const siguiente = prev.map((p) => {
          if (p.estado === ESTADOS.ENTREGADO) return p
          const transcurrido = minutosTranscurridos(p.creadoEn)
          if (transcurrido > SLA_MINUTOS && p.estado !== ESTADOS.RETRASADO) {
            const actualizado = { ...p, estado: ESTADOS.RETRASADO }
            nuevosRetrasos.push(actualizado)
            return actualizado
          }
          return p
        })
        if (notificaciones.activas) {
          nuevosRetrasos.forEach((p) => {
            mostrarNotificacion({
              titulo: `⚠ Pedido ${p.id} retrasado`,
              cuerpo: `${p.cliente} — ${p.repartidor} (${p.restaurante})`,
              tag: `retraso-${p.id}`
            })
          })
        }
        return siguiente
      })
    }, 30_000)
    return () => clearInterval(id)
  }, [notificaciones.activas])

  const pedidosFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    let resultado = pedidos.filter((p) => {
      if (q && !p.id.toLowerCase().includes(q) && !p.cliente.toLowerCase().includes(q))
        return false
      if (filtroEstado !== 'todos' && p.estado !== filtroEstado) return false
      if (filtroRepartidor !== 'todos' && p.repartidor !== filtroRepartidor)
        return false
      return true
    })

    if (orden) {
      const dir = orden.dir === 'asc' ? 1 : -1
      resultado = [...resultado].sort((a, b) => {
        switch (orden.columna) {
          case 'id':
            return a.id.localeCompare(b.id) * dir
          case 'cliente':
            return a.cliente.localeCompare(b.cliente) * dir
          case 'repartidor':
            return a.repartidor.localeCompare(b.repartidor) * dir
          case 'estado':
            return a.estado.localeCompare(b.estado) * dir
          case 'tiempo':
            return (
              (minutosTranscurridos(a.creadoEn) -
                minutosTranscurridos(b.creadoEn)) *
              dir
            )
          default:
            return 0
        }
      })
    }

    return resultado
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pedidos, busqueda, filtroEstado, filtroRepartidor, orden, tick])

  const kpis = useMemo(() => {
    const activos = pedidos.filter((p) => p.estado !== ESTADOS.ENTREGADO)
    const retrasados = pedidos.filter((p) => p.estado === ESTADOS.RETRASADO)
    const entregados = pedidos.filter((p) => p.estado === ESTADOS.ENTREGADO)
    const tiempos = entregados.map((p) => minutosTranscurridos(p.creadoEn))
    const promedio = tiempos.length
      ? Math.round(tiempos.reduce((a, b) => a + b, 0) / tiempos.length)
      : Math.round(
          activos.reduce((a, p) => a + minutosTranscurridos(p.creadoEn), 0) /
            Math.max(activos.length, 1)
        )

    const aTiempo = entregados.filter(
      (p) => minutosTranscurridos(p.creadoEn) <= SLA_MINUTOS
    ).length
    const tasaSla = entregados.length
      ? Math.round((aTiempo / entregados.length) * 100)
      : null

    const totalPorPedido = pedidos.map((p) =>
      p.items.reduce((acc, it) => acc + it.qty * it.precio, 0)
    )
    const ticketPromedio = totalPorPedido.length
      ? totalPorPedido.reduce((a, b) => a + b, 0) / totalPorPedido.length
      : 0

    const conteoRepartidor = pedidos.reduce<Record<string, number>>(
      (acc, p) => {
        acc[p.repartidor] = (acc[p.repartidor] ?? 0) + 1
        return acc
      },
      {}
    )
    const topRepartidor = Object.entries(conteoRepartidor).sort(
      (a, b) => b[1] - a[1]
    )[0]

    return {
      activos: activos.length,
      promedio,
      retrasados: retrasados.length,
      tasaSla,
      ticketPromedio,
      topRepartidor: topRepartidor
        ? { nombre: topRepartidor[0], pedidos: topRepartidor[1] }
        : null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pedidos, tick])

  const abrirReasignacion = (pedido: Pedido) => {
    setModalReasignar({
      pedido,
      nuevoRepartidor:
        REPARTIDORES.find((r) => r !== pedido.repartidor) ?? REPARTIDORES[0]
    })
  }

  const confirmarReasignacion = () => {
    if (!modalReasignar) return
    const { pedido, nuevoRepartidor } = modalReasignar
    setPedidos((prev) =>
      prev.map((p) =>
        p.id === pedido.id
          ? {
              ...p,
              repartidor: nuevoRepartidor,
              estado: ESTADOS.EN_CAMINO,
              creadoEn: minutosAtras(2)
            }
          : p
      )
    )
    setToast({
      tipo: 'ok',
      mensaje: `Pedido ${pedido.id} reasignado a ${nuevoRepartidor}.`
    })
    setModalReasignar(null)
    setTimeout(() => setToast(null), 3500)
  }

  return (
    <div className="min-h-full bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200">
      <Header
        usuario={usuario}
        onLogout={onLogout}
        tema={tema}
        onToggleTema={onToggleTema}
        notificaciones={notificaciones}
      />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {cargando ? (
          <>
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <KpiSkeleton />
              <KpiSkeleton />
              <KpiSkeleton />
            </section>
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <KpiSkeleton />
              <KpiSkeleton />
              <KpiSkeleton />
            </section>
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
              <div className="lg:col-span-2">
                <ChartSkeleton />
              </div>
              <ChartSkeleton />
              <div className="lg:col-span-3">
                <ChartSkeleton height={260} />
              </div>
            </section>
            <TableSkeleton />
          </>
        ) : (
          <>
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <KpiCard
                titulo="Pedidos activos"
                valor={kpis.activos}
                descripcion="En preparación o en camino"
                color="from-blue-500 to-indigo-500"
                icono={<Package className="w-5 h-5" />}
                delay={0}
              />
              <KpiCard
                titulo="Tiempo promedio"
                valor={formatearTiempo(kpis.promedio)}
                descripcion="Desde la creación del pedido"
                color="from-emerald-500 to-teal-500"
                icono={<Clock className="w-5 h-5" />}
                delay={0.05}
              />
              <KpiCard
                titulo="Pedidos retrasados"
                valor={kpis.retrasados}
                descripcion={
                  kpis.retrasados > 0
                    ? '¡Requieren atención inmediata!'
                    : 'Todo bajo control'
                }
                color={
                  kpis.retrasados > 0
                    ? 'from-red-500 to-rose-500'
                    : 'from-slate-400 to-slate-500'
                }
                icono={<AlertTriangle className="w-5 h-5" />}
                alerta={kpis.retrasados > 0}
                delay={0.1}
              />
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <KpiCard
                titulo="Cumplimiento SLA"
                valor={kpis.tasaSla === null ? '—' : `${kpis.tasaSla}%`}
                descripcion={
                  kpis.tasaSla === null
                    ? 'Sin entregas registradas aún'
                    : kpis.tasaSla >= 90
                    ? 'Excelente desempeño'
                    : kpis.tasaSla >= 70
                    ? 'Aceptable, mejorable'
                    : 'Por debajo del objetivo'
                }
                color={
                  kpis.tasaSla === null
                    ? 'from-slate-400 to-slate-500'
                    : kpis.tasaSla >= 90
                    ? 'from-emerald-500 to-teal-500'
                    : kpis.tasaSla >= 70
                    ? 'from-amber-500 to-orange-500'
                    : 'from-red-500 to-rose-500'
                }
                icono={<Target className="w-5 h-5" />}
                delay={0.15}
              />
              <KpiCard
                titulo="Ticket promedio"
                valor={`S/ ${kpis.ticketPromedio.toFixed(2)}`}
                descripcion="Sobre todos los pedidos del día"
                color="from-violet-500 to-purple-500"
                icono={<Wallet className="w-5 h-5" />}
                delay={0.2}
              />
              <KpiCard
                titulo="Top repartidor"
                valor={kpis.topRepartidor?.nombre ?? '—'}
                descripcion={
                  kpis.topRepartidor
                    ? `${kpis.topRepartidor.pedidos} pedido${
                        kpis.topRepartidor.pedidos === 1 ? '' : 's'
                      } asignado${kpis.topRepartidor.pedidos === 1 ? '' : 's'}`
                    : 'Sin pedidos registrados'
                }
                color="from-cyan-500 to-sky-500"
                icono={<Trophy className="w-5 h-5" />}
                delay={0.25}
              />
            </section>

            <Charts pedidos={pedidos} tema={tema} />

            <PedidosTable
              pedidos={pedidos}
              pedidosFiltrados={pedidosFiltrados}
              busqueda={busqueda}
              onBusquedaChange={setBusqueda}
              filtroEstado={filtroEstado}
              onFiltroEstadoChange={setFiltroEstado}
              filtroRepartidor={filtroRepartidor}
              onFiltroRepartidorChange={setFiltroRepartidor}
              orden={orden}
              onOrdenChange={setOrden}
              tick={tick}
              esAdmin={esAdmin}
              onAbrirDetalle={abrirDetalle}
              onAbrirChat={setModalChat}
              onAbrirReasignacion={abrirReasignacion}
            />
          </>
        )}

        <p className="text-xs text-slate-400 dark:text-slate-500 mt-6 text-center">
          Demo funcional — Datos simulados. Los pedidos cambian a "Retrasado"
          automáticamente al superar {SLA_MINUTOS} min.
        </p>
      </main>

      <AnimatePresence>
        {modalReasignar && (
          <ModalReasignar
            key="modal-reasignar"
            estado={modalReasignar}
            onChange={setModalReasignar}
            onClose={() => setModalReasignar(null)}
            onConfirm={confirmarReasignacion}
          />
        )}

        {pedidoDetalle && (
          <ModalDetalle
            key={`modal-detalle-${pedidoDetalle.id}`}
            pedido={pedidoDetalle}
            onClose={cerrarDetalle}
          />
        )}

        {modalChat && (
          <ModalChat
            key="modal-chat"
            pedido={modalChat}
            onClose={() => setModalChat(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && <Toast key="toast" toast={toast} />}
      </AnimatePresence>
    </div>
  )
}
