export type EstadoPedido =
  | 'Preparando'
  | 'En camino'
  | 'Retrasado'
  | 'Entregado'

export type Rol = 'admin' | 'supervisor'

export interface ItemPedido {
  qty: number
  nombre: string
  precio: number
}

export interface MensajeChat {
  de: 'cliente' | 'repartidor'
  texto: string
  t: string
}

export interface Pedido {
  id: string
  cliente: string
  telefonoCliente: string
  repartidor: string
  estado: EstadoPedido
  creadoEn: string
  restaurante: string
  direccion: string
  items: ItemPedido[]
  chat: MensajeChat[]
}

export interface Usuario {
  usuario: string
  nombre: string
  rol: Rol
  rolLabel: string
  avatar: string
}

export interface ToastMensaje {
  tipo: 'ok' | 'error'
  mensaje: string
}

export interface ModalReasignarState {
  pedido: Pedido
  nuevoRepartidor: string
}
