import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'
import { TrendingUp, Trophy, PieChart as PieIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Pedido, EstadoPedido } from './types'
import type { Tema } from './utils/tema'
import { COLORES_DONUT } from './constants'

interface ChartsProps {
  pedidos: Pedido[]
  tema: Tema
}

const PEDIDOS_POR_HORA = [
  { hora: '10h', pedidos: 4 },
  { hora: '11h', pedidos: 7 },
  { hora: '12h', pedidos: 18 },
  { hora: '13h', pedidos: 24 },
  { hora: '14h', pedidos: 16 },
  { hora: '15h', pedidos: 9 },
  { hora: '16h', pedidos: 6 },
  { hora: '17h', pedidos: 8 },
  { hora: '18h', pedidos: 14 },
  { hora: '19h', pedidos: 22 },
  { hora: '20h', pedidos: 27 },
  { hora: '21h', pedidos: 19 }
]

const RANKING_REPARTIDORES = [
  { nombre: 'Carlos M.', entregas: 12, retrasos: 1 },
  { nombre: 'Lucía R.', entregas: 10, retrasos: 0 },
  { nombre: 'María F.', entregas: 9, retrasos: 1 },
  { nombre: 'Sofía C.', entregas: 8, retrasos: 0 },
  { nombre: 'Diego S.', entregas: 6, retrasos: 2 },
  { nombre: 'Andrés T.', entregas: 5, retrasos: 2 }
]

const ESTADOS_DONUT: EstadoPedido[] = [
  'Preparando',
  'En camino',
  'Retrasado',
  'Entregado'
]

export default function Charts({ pedidos, tema }: ChartsProps) {
  const distribucion = ESTADOS_DONUT.map((estado) => ({
    estado,
    cantidad: pedidos.filter((p) => p.estado === estado).length
  })).filter((d) => d.cantidad > 0)

  const esDark = tema === 'dark'
  const colorTick = esDark ? '#94a3b8' : '#64748b'
  const colorGrid = esDark ? '#1e293b' : '#f1f5f9'
  const colorAxis = esDark ? '#334155' : '#e2e8f0'
  const cursorBarra = {
    fill: esDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.04)'
  }
  const cursorLinea = {
    stroke: esDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
    strokeWidth: 1,
    strokeDasharray: '3 3'
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
      <Card
        titulo="Pedidos por hora"
        subtitulo="Volumen del día actual"
        icono={<TrendingUp className="w-4 h-4" />}
        className="lg:col-span-2"
      >
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart
            data={PEDIDOS_POR_HORA}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={colorGrid} vertical={false} />
            <XAxis
              dataKey="hora"
              tick={{ fontSize: 11, fill: colorTick }}
              axisLine={{ stroke: colorAxis }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: colorTick }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={cursorLinea}
              content={<TooltipPersonalizado etiqueta="pedidos" tema={tema} />}
            />
            <Area
              type="monotone"
              dataKey="pedidos"
              stroke="#f97316"
              strokeWidth={2.5}
              fill="url(#grad)"
              activeDot={{
                r: 5,
                strokeWidth: 2,
                stroke: esDark ? '#0f172a' : '#fff'
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card
        titulo="Estados actuales"
        subtitulo="Distribución de pedidos"
        icono={<PieIcon className="w-4 h-4" />}
      >
        {distribucion.length === 0 ? (
          <div className="h-[240px] grid place-items-center text-sm text-slate-400 dark:text-slate-500">
            Sin datos
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={distribucion}
                dataKey="cantidad"
                nameKey="estado"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={3}
                stroke="none"
              >
                {distribucion.map((d) => (
                  <Cell key={d.estado} fill={COLORES_DONUT[d.estado]} />
                ))}
              </Pie>
              <Tooltip content={<TooltipPersonalizado etiqueta="pedidos" tema={tema} />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                wrapperStyle={{ fontSize: 11, color: colorTick }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </Card>

      <Card
        titulo="Ranking de repartidores"
        subtitulo="Entregas completadas hoy"
        icono={<Trophy className="w-4 h-4" />}
        className="lg:col-span-3"
      >
        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={RANKING_REPARTIDORES}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            barCategoryGap="25%"
          >
            <CartesianGrid strokeDasharray="3 3" stroke={colorGrid} vertical={false} />
            <XAxis
              dataKey="nombre"
              tick={{ fontSize: 11, fill: colorTick }}
              axisLine={{ stroke: colorAxis }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: colorTick }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={cursorBarra}
              content={<TooltipPersonalizado tema={tema} />}
            />
            <Legend
              iconType="circle"
              wrapperStyle={{ fontSize: 12, color: colorTick }}
            />
            <Bar dataKey="entregas" name="Entregas" fill="#10b981" radius={[6, 6, 0, 0]} />
            <Bar dataKey="retrasos" name="Retrasos" fill="#ef4444" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </section>
  )
}

interface CardProps {
  titulo: string
  subtitulo: string
  icono: ReactNode
  children: ReactNode
  className?: string
}

function Card({ titulo, subtitulo, icono, children, className = '' }: CardProps) {
  return (
    <div
      className={`bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 ${className}`}
    >
      <div className="flex items-start gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 grid place-items-center">
          {icono}
        </div>
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-slate-100 leading-tight">
            {titulo}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">{subtitulo}</p>
        </div>
      </div>
      {children}
    </div>
  )
}

interface TooltipPayload {
  name?: string
  value?: number | string
  color?: string
  payload?: { fill?: string }
}

interface TooltipPersonalizadoProps {
  active?: boolean
  payload?: TooltipPayload[]
  label?: string
  etiqueta?: string
  tema?: Tema
}

function TooltipPersonalizado({
  active,
  payload,
  label,
  etiqueta,
  tema
}: TooltipPersonalizadoProps) {
  if (!active || !payload?.length) return null
  const esDark = tema === 'dark'
  return (
    <div
      className={`rounded-lg shadow-lg px-3 py-2 text-xs border ${
        esDark
          ? 'bg-slate-900 border-slate-700'
          : 'bg-white border-slate-200'
      }`}
    >
      {label && (
        <div
          className={`font-semibold mb-1 ${
            esDark ? 'text-slate-100' : 'text-slate-800'
          }`}
        >
          {label}
        </div>
      )}
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: p.color || p.payload?.fill }}
          />
          <span className={esDark ? 'text-slate-300' : 'text-slate-600'}>
            {p.name || etiqueta}:{' '}
            <span
              className={`font-semibold ${
                esDark ? 'text-slate-100' : 'text-slate-900'
              }`}
            >
              {p.value}
            </span>
          </span>
        </div>
      ))}
    </div>
  )
}
