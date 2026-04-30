import type { EstadoPedido } from './types'

export const STORAGE_KEY = 'fd_sesion'

export const SLA_MINUTOS = 35

export const REPARTIDORES: string[] = [
  'Carlos Méndez',
  'Lucía Ramírez',
  'Andrés Torres',
  'María Fernández',
  'Diego Salazar',
  'Sofía Castillo'
]

export const ESTADOS: Record<
  'PREPARANDO' | 'EN_CAMINO' | 'RETRASADO' | 'ENTREGADO',
  EstadoPedido
> = {
  PREPARANDO: 'Preparando',
  EN_CAMINO: 'En camino',
  RETRASADO: 'Retrasado',
  ENTREGADO: 'Entregado'
}

export const COLORES_ESTADO: Record<EstadoPedido, string> = {
  Preparando: 'bg-blue-100 text-blue-700 ring-blue-200',
  'En camino': 'bg-amber-100 text-amber-700 ring-amber-200',
  Retrasado: 'bg-red-100 text-red-700 ring-red-200',
  Entregado: 'bg-emerald-100 text-emerald-700 ring-emerald-200'
}

export const COLORES_DONUT: Record<EstadoPedido, string> = {
  Preparando: '#3b82f6',
  'En camino': '#f59e0b',
  Retrasado: '#ef4444',
  Entregado: '#10b981'
}
