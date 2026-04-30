import type { Pedido } from '../types'
import { ESTADOS } from '../constants'
import { minutosAtras } from '../utils/tiempo'

export const PEDIDOS_INICIALES: Pedido[] = [
  {
    id: 'PED-1042',
    cliente: 'Ana Quispe',
    telefonoCliente: '+51 987 654 321',
    repartidor: 'Carlos Méndez',
    estado: ESTADOS.EN_CAMINO,
    creadoEn: minutosAtras(18),
    restaurante: 'La Brasa Roja',
    direccion: 'Av. Arequipa 2450, Lince — Dpto. 502',
    items: [
      { qty: 2, nombre: 'Hamburguesa Clásica', precio: 24.9 },
      { qty: 1, nombre: 'Papas medianas', precio: 9.9 },
      { qty: 2, nombre: 'Chicha morada 500ml', precio: 6.5 }
    ],
    chat: [
      { de: 'cliente', texto: 'Hola, ¿ya saliste con mi pedido?', t: minutosAtras(15) },
      { de: 'repartidor', texto: 'Hola Ana, sí, voy en camino. Llego en 10 min.', t: minutosAtras(14) },
      { de: 'cliente', texto: 'Genial, gracias. El edificio es el azul.', t: minutosAtras(13) },
      { de: 'repartidor', texto: 'Anotado, ¡nos vemos!', t: minutosAtras(12) }
    ]
  },
  {
    id: 'PED-1043',
    cliente: 'Jorge Huamán',
    telefonoCliente: '+51 999 112 233',
    repartidor: 'Lucía Ramírez',
    estado: ESTADOS.PREPARANDO,
    creadoEn: minutosAtras(8),
    restaurante: 'Sushi Express',
    direccion: 'Calle Los Pinos 145, San Isidro',
    items: [
      { qty: 1, nombre: 'Roll Acevichado x10', precio: 32.0 },
      { qty: 1, nombre: 'Roll Furai x10', precio: 30.0 },
      { qty: 2, nombre: 'Té verde frío', precio: 8.0 }
    ],
    chat: [
      { de: 'cliente', texto: 'Por favor que sea sin palta.', t: minutosAtras(7) },
      { de: 'repartidor', texto: 'Le aviso al restaurante.', t: minutosAtras(6) }
    ]
  },
  {
    id: 'PED-1044',
    cliente: 'Valeria Rojas',
    telefonoCliente: '+51 955 778 990',
    repartidor: 'Andrés Torres',
    estado: ESTADOS.RETRASADO,
    creadoEn: minutosAtras(46),
    restaurante: 'Pollería Don Tito',
    direccion: 'Jr. Cusco 880, Cercado de Lima',
    items: [
      { qty: 1, nombre: 'Pollo entero a la brasa', precio: 59.9 },
      { qty: 1, nombre: 'Ensalada mixta familiar', precio: 14.9 },
      { qty: 1, nombre: 'Inca Kola 1.5L', precio: 9.5 }
    ],
    chat: [
      { de: 'cliente', texto: 'Hola, ¿cuánto falta?', t: minutosAtras(20) },
      { de: 'repartidor', texto: 'Hay tráfico fuerte por la av. Wilson.', t: minutosAtras(19) },
      { de: 'cliente', texto: 'Llevo 45 min esperando 😡', t: minutosAtras(5) },
      { de: 'cliente', texto: '¿Hola?', t: minutosAtras(2) }
    ]
  },
  {
    id: 'PED-1045',
    cliente: 'Mateo Flores',
    telefonoCliente: '+51 944 556 778',
    repartidor: 'María Fernández',
    estado: ESTADOS.EN_CAMINO,
    creadoEn: minutosAtras(25),
    restaurante: 'Pizza Forno',
    direccion: 'Av. Benavides 1820, Miraflores',
    items: [
      { qty: 1, nombre: 'Pizza Familiar Pepperoni', precio: 49.9 },
      { qty: 1, nombre: 'Pan al ajo', precio: 12.0 }
    ],
    chat: [
      { de: 'repartidor', texto: 'Salí del restaurante hace 5 min.', t: minutosAtras(20) },
      { de: 'cliente', texto: 'Ok, te espero abajo.', t: minutosAtras(19) }
    ]
  },
  {
    id: 'PED-1046',
    cliente: 'Camila Vargas',
    telefonoCliente: '+51 933 221 100',
    repartidor: 'Diego Salazar',
    estado: ESTADOS.RETRASADO,
    creadoEn: minutosAtras(52),
    restaurante: 'Veggie Bowl',
    direccion: 'Av. Pardo 540, Miraflores — Of. 301',
    items: [
      { qty: 2, nombre: 'Bowl Mediterráneo', precio: 29.9 },
      { qty: 1, nombre: 'Limonada de hierbabuena', precio: 9.0 }
    ],
    chat: [
      { de: 'cliente', texto: 'Buenas, ¿qué pasó con mi pedido?', t: minutosAtras(15) },
      { de: 'repartidor', texto: 'Disculpe, tuve un problema con la moto.', t: minutosAtras(10) },
      { de: 'cliente', texto: 'Necesito que me actualicen, llevo 50 min.', t: minutosAtras(3) }
    ]
  },
  {
    id: 'PED-1047',
    cliente: 'Luis Paredes',
    telefonoCliente: '+51 922 334 455',
    repartidor: 'Sofía Castillo',
    estado: ESTADOS.PREPARANDO,
    creadoEn: minutosAtras(4),
    restaurante: 'Burger Lab',
    direccion: 'Calle Berlín 380, Miraflores',
    items: [
      { qty: 1, nombre: 'Smash Burger doble', precio: 28.9 },
      { qty: 1, nombre: 'Aros de cebolla', precio: 11.0 }
    ],
    chat: []
  },
  {
    id: 'PED-1048',
    cliente: 'Daniela Soto',
    telefonoCliente: '+51 911 223 344',
    repartidor: 'Carlos Méndez',
    estado: ESTADOS.ENTREGADO,
    creadoEn: minutosAtras(31),
    restaurante: 'La Brasa Roja',
    direccion: 'Av. Javier Prado Este 1450, San Borja',
    items: [
      { qty: 1, nombre: 'Combo Familiar', precio: 79.9 },
      { qty: 2, nombre: 'Postre del día', precio: 8.5 }
    ],
    chat: [
      { de: 'repartidor', texto: 'Llegué a la puerta.', t: minutosAtras(2) },
      { de: 'cliente', texto: 'Bajo en un minuto, ¡gracias!', t: minutosAtras(1) }
    ]
  }
]
