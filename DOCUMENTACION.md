# Documentación — FastDelivery Dashboard

Demo funcional del **Panel de Administrador** para una aplicación de delivery de comida. Cubre los requerimientos **RF08** (control de pedidos activos) y **RF09** (reasignación manual de repartidores), más funcionalidades adicionales (búsqueda, detalle de pedido, auditoría de chat, métricas y autenticación con roles).

> **Estado del proyecto:** Fase 5 completada — TypeScript, modo oscuro, filtros + ordenamiento, animaciones, skeletons, KPIs ampliados, exportación CSV/PDF, ruteo con URLs compartibles, notificaciones del navegador y suite de tests (Vitest + Testing Library).

---

## 1. Stack tecnológico

| Capa | Tecnología | Versión | Propósito |
|---|---|---|---|
| Lenguaje | TypeScript | 6.x | Tipado estático |
| Build | Vite | 5.4 | Bundler y dev server |
| UI | React | 18.3 | Framework de componentes |
| Estilos | Tailwind CSS | 3.4 | Utility-first CSS (con `darkMode: 'class'`) |
| Animaciones | framer-motion | 12.x | Transiciones de modales, toasts y KPIs |
| Routing | react-router-dom | 7.x | Rutas y URLs compartibles (`/pedidos/:id`) |
| Iconos | lucide-react | 1.14 | Set de iconos SVG |
| Gráficos | recharts | 3.x | Charts (área, barras, donut) |
| Exportación | jspdf + jspdf-autotable | 3.x / 5.x | Reportes en PDF |
| Tests | vitest + Testing Library + jsdom | 3.x / 16.x / 27.x | Tests unitarios y de integración |

---

## 2. Estructura del proyecto

```
E:\Proyectos demo\
├── DOCUMENTACION.md           ← este archivo
├── package.json
├── tsconfig.json              ← config TS para src/
├── tsconfig.node.json         ← config TS para vite.config.ts
├── vite.config.ts             ← config de Vite (puerto 5173, abre browser)
├── tailwind.config.js         ← scan de ./src/**/*.{js,jsx,ts,tsx}
├── postcss.config.js          ← tailwindcss + autoprefixer
├── index.html                 ← entry HTML, favicon SVG, meta tags
├── public/
│   └── favicon.svg            ← logo "FD" con gradiente naranja-rosa
├── .claude/
│   └── settings.json          ← idioma del chat (spanish)
└── src/
    ├── main.tsx               ← punto de entrada React
    ├── index.css              ← directivas Tailwind base
    ├── vite-env.d.ts          ← tipos de entorno Vite + CSS
    ├── App.tsx                ← componente raíz + Dashboard
    ├── Login.tsx              ← pantalla de autenticación
    ├── Charts.tsx             ← sección de gráficos
    ├── types.ts               ← tipos compartidos (Pedido, Usuario, etc.)
    ├── constants.ts           ← ESTADOS, REPARTIDORES, COLORES, SLA, STORAGE_KEY
    ├── data/
    │   └── pedidos.ts         ← mock de PEDIDOS_INICIALES
    ├── utils/
    │   ├── tiempo.ts          ← helpers minutosAtras / minutosTranscurridos / formatearTiempo / horaCorta
    │   ├── tema.ts            ← lectura/persistencia del tema en localStorage
    │   ├── exportar.ts        ← exportarCSV() y exportarPDF()
    │   └── notificaciones.ts  ← API Notification + persistencia de preferencia
    ├── hooks/
    │   ├── useTema.ts         ← hook para leer/alternar tema y aplicar clase 'dark' al &lt;html&gt;
    │   └── useNotificaciones.ts ← estado del permiso y toggle de notificaciones
    └── components/
        ├── Header.tsx         ← barra superior con marca, toggles (notificaciones, tema) y menú de usuario
        ├── ThemeToggle.tsx    ← botón sol/luna que alterna el tema
        ├── NotificacionesToggle.tsx ← campana on/off; pide permiso al activar
        ├── KpiCard.tsx        ← tarjetas de KPI con gradiente y entrada animada
        ├── PedidosTable.tsx   ← tabla con buscador, chips de estado, select de repartidor y columnas sortables
        ├── Modal.tsx          ← wrapper genérico animado (Esc, click-outside, blur)
        ├── ModalDetalle.tsx   ← detalle del pedido
        ├── ModalChat.tsx      ← auditoría de chat
        ├── ModalReasignar.tsx ← formulario de reasignación
        ├── Burbuja.tsx        ← burbuja individual de chat
        ├── InfoBlock.tsx      ← bloque restaurante / dirección
        ├── Tabla.tsx          ← celdas Th y Td reutilizables
        ├── Toast.tsx          ← notificación inferior derecha animada
        ├── UsuarioMenu.tsx    ← avatar + dropdown del header
        └── Skeleton.tsx       ← Skeleton, KpiSkeleton, ChartSkeleton, TableSkeleton
```

---

## 3. Comandos

```bash
npm install        # instalar dependencias
npm run dev        # iniciar dev server en http://localhost:5173/
npm run build      # tsc -b && vite build → ./dist
npm run preview    # servir el build localmente
npm run typecheck  # tsc --noEmit (validación de tipos sin compilar)
npm test           # ejecuta toda la suite (vitest run)
npm run test:watch # vitest en modo watch
```

---

## 4. Modelo de tipos (`src/types.ts`)

Tipos compartidos en todo el proyecto.

```ts
type EstadoPedido = 'Preparando' | 'En camino' | 'Retrasado' | 'Entregado'
type Rol = 'admin' | 'supervisor'

interface ItemPedido     { qty: number; nombre: string; precio: number }
interface MensajeChat    { de: 'cliente' | 'repartidor'; texto: string; t: string }

interface Pedido {
  id: string                    // p.ej. 'PED-1042'
  cliente: string
  telefonoCliente: string
  repartidor: string            // nombre, debe existir en REPARTIDORES
  estado: EstadoPedido
  creadoEn: string              // ISO 8601
  restaurante: string
  direccion: string
  items: ItemPedido[]
  chat: MensajeChat[]
}

interface Usuario {
  usuario: string               // 'admin' | 'supervisor'
  nombre: string
  rol: Rol
  rolLabel: string              // 'Administrador' | 'Supervisor'
  avatar: string                // iniciales (2 caracteres)
}

interface ToastMensaje       { tipo: 'ok' | 'error'; mensaje: string }
interface ModalReasignarState { pedido: Pedido; nuevoRepartidor: string }
```

---

## 5. Constantes (`src/constants.ts`)

| Constante | Tipo | Descripción |
|---|---|---|
| `STORAGE_KEY` | `'fd_sesion'` | Clave de `localStorage` donde se persiste la sesión |
| `SLA_MINUTOS` | `35` | Umbral de minutos para promover automáticamente un pedido a "Retrasado" |
| `REPARTIDORES` | `string[]` | Listado de 6 repartidores disponibles para reasignación |
| `ESTADOS` | `Record<...>` | Enum (`PREPARANDO`, `EN_CAMINO`, `RETRASADO`, `ENTREGADO`) → label visible |
| `COLORES_ESTADO` | `Record<EstadoPedido, string>` | Mapeo de cada estado a clases Tailwind (badges) |
| `COLORES_DONUT` | `Record<EstadoPedido, string>` | Mapeo de cada estado a color hex (charts) |

---

## 6. Utilidades (`src/utils/`)

### 6.1 `tiempo.ts`

| Función | Firma | Descripción |
|---|---|---|
| `minutosAtras(min)` | `(number) → string` | ISO de hace `min` minutos. Útil para fechas relativas en el mock |
| `minutosTranscurridos(iso)` | `(string) → number` | Minutos transcurridos desde `iso` hasta `Date.now()` |
| `formatearTiempo(min)` | `(number) → string` | Formatea minutos como `"45 min"` o `"1h 5m"` |
| `horaCorta(iso)` | `(string) → string` | Formatea ISO a `HH:mm` en locale `es-PE`. Usado en burbujas de chat |

### 6.2 `tema.ts`

| Función | Firma | Descripción |
|---|---|---|
| `obtenerTemaInicial()` | `() → 'light' \| 'dark'` | Lee `localStorage['fd_tema']` o cae a `prefers-color-scheme` |
| `aplicarTema(tema)` | `(Tema) → void` | Agrega/quita la clase `dark` al `<html>` y persiste en `localStorage` |

### 6.3 `exportar.ts`

| Función | Firma | Descripción |
|---|---|---|
| `exportarCSV(pedidos)` | `(Pedido[]) → void` | Genera y descarga `pedidos_YYYYMMDD_HHmm.csv` con BOM UTF-8 (Excel-friendly) |
| `exportarPDF(pedidos)` | `(Pedido[]) → void` | Genera y descarga `pedidos_YYYYMMDD_HHmm.pdf` apaisado A4 con header naranja, fecha de generación y tabla con filas alternas |

### 6.4 `notificaciones.ts`

| Función | Firma | Descripción |
|---|---|---|
| `notificacionesSoportadas()` | `() → boolean` | `true` si el navegador expone la API `Notification` |
| `obtenerEstadoPermiso()` | `() → 'default' \| 'granted' \| 'denied' \| 'unsupported'` | Estado actual del permiso |
| `solicitarPermiso()` | `() → Promise<EstadoPermiso>` | Llama a `Notification.requestPermission()` y devuelve el resultado |
| `leerPreferencia()` / `guardarPreferencia(b)` | varios | Persistencia de la preferencia del usuario en `localStorage['fd_notif']` |
| `mostrarNotificacion({titulo, cuerpo, tag?})` | `(opts) → void` | Crea una `Notification` con el favicon como ícono. Silencioso si el permiso no está concedido |

---

## 7. Datos mock (`src/data/pedidos.ts`)

Exporta `PEDIDOS_INICIALES: Pedido[]` con 7 pedidos en distintos estados, generados con `minutosAtras()` para que los tiempos sean siempre relativos al momento de carga.

---

## 8. Componentes

### 8.1 `App.tsx` — raíz
- **Estado:** `usuario: Usuario | null`.
- **Inicialización:** lee `localStorage[STORAGE_KEY]` con `try/catch` (lazy initial state).
- **Métodos:**
  - `handleLogin(u)` — guarda la sesión en `localStorage` y actualiza el estado.
  - `handleLogout()` — borra la sesión y vuelve al login.
- Si no hay usuario, muestra `<Login>`; si lo hay, muestra `<Dashboard>`.

### 8.2 `Dashboard` (interno en `App.tsx`)
Núcleo del panel administrador. Compone los componentes presentacionales y centraliza el estado.

**Estado interno:**
| Estado | Tipo | Propósito |
|---|---|---|
| `pedidos` | `Pedido[]` | Lista activa (mutable por reasignaciones) |
| `cargando` | `boolean` | `true` durante los primeros 600 ms — pinta skeletons |
| `tick` | `number` | Contador que se incrementa cada 30s para forzar recomputación de tiempos |
| `busqueda` | `string` | Texto del buscador |
| `filtroEstado` | `FiltroEstado` | `'todos'` o uno de los 4 estados |
| `filtroRepartidor` | `string` | `'todos'` o uno de los repartidores |
| `orden` | `OrdenState \| null` | Columna y dirección del sort activo |
| `modalReasignar` | `ModalReasignarState \| null` | Modal de reasignación |
| `modalDetalle` | `Pedido \| null` | Modal de detalle del pedido |
| `modalChat` | `Pedido \| null` | Modal de historial de chat |
| `toast` | `ToastMensaje \| null` | Notificación temporal en la esquina inferior |

**Hooks:**
- `useEffect` con `setTimeout(600 ms)` — desactiva `cargando` para mostrar el contenido real tras los skeletons.
- `useEffect` con `setInterval` cada **30 segundos**: incrementa `tick` y promueve a `RETRASADO` los pedidos no entregados que superen `SLA_MINUTOS`.
- `useMemo pedidosFiltrados` — aplica búsqueda + filtro de estado + filtro de repartidor, y luego ordena según `orden`.
- `useMemo kpis` — calcula los 6 KPIs (ver [Sección 8.6](#86-cálculo-de-kpis)).

El tema (`light` / `dark`) y su toggle se manejan en `App` con el hook `useTema` y se pasan a `Dashboard` como props.

**Métodos:**
- `abrirReasignacion(pedido)` — inicializa el modal con un repartidor distinto al actual.
- `confirmarReasignacion()` — actualiza `repartidor`, marca `EN_CAMINO`, resetea `creadoEn`, muestra toast 3.5 s.

### 8.3 Componentes presentacionales (`src/components/`)

| Componente | Props | Descripción |
|---|---|---|
| `Header` | `{ usuario, onLogout, tema, onToggleTema, notificaciones }` | Barra superior con marca FD, indicador "En vivo", `NotificacionesToggle`, `ThemeToggle` y `UsuarioMenu` |
| `ThemeToggle` | `{ tema, onToggle }` | Botón sol/luna que alterna el modo claro/oscuro |
| `NotificacionesToggle` | `{ estado }` | Campana que pide permiso al activarse. Muestra punto verde si están activas; deshabilitado si el permiso fue denegado |
| `KpiCard` | `{ titulo, valor, descripcion, color, icono, alerta?, delay? }` | Tarjeta con gradiente. Animación de entrada (`framer-motion`) con `delay` configurable para stagger |
| `PedidosTable` | `{ pedidos, pedidosFiltrados, busqueda, onBusquedaChange, filtroEstado, onFiltroEstadoChange, filtroRepartidor, onFiltroRepartidorChange, orden, onOrdenChange, tick, esAdmin, onAbrirDetalle, onAbrirChat, onAbrirReasignacion }` | Tabla con buscador, chips de estado con conteos, select de repartidor y headers sortables. Exporta `FiltroEstado`, `OrdenState` y `ColumnaOrden` |
| `Modal` | `{ children, onClose, ancho? }` | Wrapper animado (`framer-motion`) — Esc, click-outside, backdrop con blur |
| `ModalDetalle` | `{ pedido, onClose }` | Detalle: restaurante, dirección, items, total `S/`, repartidor |
| `ModalChat` | `{ pedido, onClose }` | Auditoría de chat con burbujas e input deshabilitado |
| `ModalReasignar` | `{ estado, onChange, onClose, onConfirm }` | Form de reasignación con `<select>` |
| `Burbuja` | `{ mensaje, cliente, repartidor }` | Burbuja individual estilo WhatsApp |
| `InfoBlock` | `{ icono, titulo, valor }` | Bloque pequeño dentro del modal de detalle |
| `Tabla` (export `Th`, `Td`) | `{ children, className? }` | Celdas con padding/tipografía consistentes |
| `Toast` | `{ toast }` | Notificación animada (slide+fade) inferior derecha |
| `UsuarioMenu` | `{ usuario, onLogout }` | Avatar + dropdown con datos, banner si no es admin, y "Cerrar sesión" |
| `Skeleton` (export `Skeleton`, `KpiSkeleton`, `ChartSkeleton`, `TableSkeleton`) | varias | Placeholders con `animate-pulse` para el loading inicial |

> Dentro de `PedidosTable.tsx` también se define el subcomponente local `BotonExportar` que renderiza el dropdown CSV/PDF.

### 8.4 `Login.tsx`

**Constante exportada `USUARIOS`:** diccionario de credenciales mock (`admin / 1234`, `supervisor / 1234`).

**Estado interno:** `usuario`, `password`, `verPass`, `error`, `cargando` (spinner durante login simulado de 500 ms).

**UI:** split-screen — panel izquierdo con branding (gradiente naranja-rosa-rojo) y panel derecho con formulario + accesos rápidos.

### 8.5 `Charts.tsx`

Sección de métricas con 3 gráficos de **recharts**. Recibe la prop `tema` para que las grillas, ejes y tooltips se adapten dinámicamente al modo claro u oscuro.

1. **Pedidos por hora** — `AreaChart` con gradiente naranja, `lg:col-span-2`.
2. **Estados actuales** — `PieChart` donut, dinámico según pedidos en pantalla. Usa `COLORES_DONUT` de `constants.ts`.
3. **Ranking de repartidores** — `BarChart` agrupado (entregas verde, retrasos rojo), `lg:col-span-3`.

Componentes auxiliares locales: `Card` (wrapper) y `TooltipPersonalizado` (tooltip custom tipado y theme-aware).

### 8.6 Cálculo de KPIs

Los 6 KPIs (3 operacionales + 3 de rendimiento) se calculan en un único `useMemo` dependiente de `pedidos` y `tick`:

| KPI | Fórmula |
|---|---|
| **Pedidos activos** | `pedidos.filter(p => p.estado !== 'Entregado').length` |
| **Tiempo promedio** | Promedio de `minutosTranscurridos(creadoEn)` entre los entregados; si no hay entregados, promedio de los activos |
| **Pedidos retrasados** | `pedidos.filter(p => p.estado === 'Retrasado').length` |
| **Cumplimiento SLA** | `entregados a tiempo / total entregados × 100`. `null` si no hay entregados. Color verde ≥90%, ámbar ≥70%, rojo <70% |
| **Ticket promedio** | Promedio de `Σ items.qty × items.precio` sobre **todos** los pedidos del día |
| **Top repartidor** | Repartidor con mayor cantidad de pedidos asignados. Muestra nombre + cantidad |

`KpiCard` ajusta automáticamente el tamaño del valor (`text-3xl` → `text-xl`) cuando es un string de más de 12 caracteres (caso típico: nombre del top repartidor).

---

## 9. Roles y permisos

| Acción | Admin | Supervisor |
|---|:---:|:---:|
| Ver KPIs y gráficos | ✅ | ✅ |
| Buscar / filtrar pedidos | ✅ | ✅ |
| Ver detalle de pedido (modal) | ✅ | ✅ |
| Ver historial de chat (auditoría) | ✅ | ✅ |
| **Reasignar repartidor (RF09)** | ✅ | ❌ (botón con candado) |

La restricción se aplica en `App.tsx` con la variable `esAdmin`. El supervisor ve un botón deshabilitado con icono `Lock` y tooltip explicativo.

---

## 10. Sesión (`localStorage` `fd_sesion`)

```ts
{
  usuario: 'admin' | 'supervisor'
  nombre: string
  rol: 'admin' | 'supervisor'
  rolLabel: 'Administrador' | 'Supervisor'
  avatar: string                    // iniciales (2 caracteres)
}
```

---

## 11. Flujos principales

### 11.1 Login
1. Usuario abre `/`. Si hay sesión en `localStorage` salta directo al dashboard.
2. Sino, ve la pantalla de login. Puede usar **accesos rápidos** o teclear credenciales.
3. Al enviar, se valida contra `USUARIOS` y se guarda la sesión.

### 11.2 Detección automática de retrasos (RF08)
- Cada **30 s** un `setInterval` compara `creadoEn` de cada pedido contra `SLA_MINUTOS = 35`.
- Si supera el umbral y no está entregado, su estado pasa a `RETRASADO`.
- El KPI "Pedidos retrasados" se vuelve rojo y aparecen los botones de reasignar.

### 11.3 Reasignación manual (RF09)
1. Admin hace clic en **Reasignar** en una fila retrasada.
2. Se abre `<ModalReasignar>` con un `<select>` precargado con un repartidor distinto al actual.
3. Al confirmar:
   - Se actualiza `repartidor`.
   - Estado vuelve a `EN_CAMINO`.
   - Se resetea `creadoEn` a hace 2 minutos (sale el cronómetro fresco).
   - Aparece toast verde de confirmación durante 3.5 s.

### 11.4 Búsqueda, filtros y ordenamiento
- **Buscador**: filtra por `id` o `cliente` (case-insensitive).
- **Chips de estado**: `Todos`, `Preparando`, `En camino`, `Retrasado`, `Entregado`. Cada chip muestra el conteo de pedidos en ese estado y, al seleccionarse, toma el color del estado.
- **Select de repartidor**: limita la tabla a un solo repartidor de la lista de `REPARTIDORES`.
- **Headers sortables**: click en `ID Pedido`, `Cliente`, `Repartidor`, `Estado` o `Tiempo transcurrido` cicla `asc → desc → sin orden`. El icono cambia entre `↕`, `↑` y `↓`.
- Si hay algún filtro u orden activo aparece un botón **Limpiar filtros**.
- Si no hay matches, muestra empty state con el query del usuario.
- Footer de la tabla muestra `Mostrando N de M` cuando hay filtros aplicados.

### 11.5 Modo oscuro
- Persistido en `localStorage['fd_tema']` (`'light'` | `'dark'`); si no hay valor, se respeta `prefers-color-scheme`.
- Un script inline en `index.html` aplica la clase `dark` al `<html>` antes de que React monte para evitar el "flash" de modo claro.
- El hook `useTema()` (en `src/hooks/`) expone `{ tema, setTema, alternar }` y aplica el cambio.
- Los charts reciben `tema` como prop y eligen colores de grilla, ejes y tooltips dinámicamente.

### 11.6 Detalle del pedido
- Click en el ID de pedido (en color naranja).
- `<ModalDetalle>` muestra restaurante, dirección, items con subtotales y total general en S/.

### 11.7 Auditoría de chat
- Click en el icono `MessageCircle` (con badge de cantidad de mensajes).
- `<ModalChat>` muestra burbujas estilo WhatsApp, con banner "solo lectura" y campo de envío deshabilitado.

### 11.8 Loading inicial
- Al montar el dashboard, `cargando = true` durante 600 ms.
- En ese intervalo se renderizan `KpiSkeleton`, `ChartSkeleton` y `TableSkeleton` con `animate-pulse`.
- Pasados los 600 ms, se intercambia por el contenido real con animaciones de entrada (KPIs en stagger).

### 11.9 Exportación de pedidos
- Botón **Exportar** junto al buscador, con dropdown CSV / PDF.
- El número entre paréntesis indica cuántos pedidos se exportarán (respeta los filtros activos).
- El botón se deshabilita si no hay pedidos en la vista actual.
- **CSV**: 9 columnas (ID, Cliente, Teléfono, Repartidor, Estado, Restaurante, Dirección, Total, Tiempo). Codificación UTF-8 con BOM para compatibilidad con Excel.
- **PDF**: A4 apaisado con encabezado, fecha de generación, conteo y tabla de 7 columnas con filas alternas y header naranja (#F97316).
- Nombre del archivo: `pedidos_YYYYMMDD_HHmm.{csv,pdf}`.

### 11.10 Detalle compartible vía URL
- Click en el ID de un pedido navega a **`/pedidos/PED-1042`** (en vez de abrir el modal con estado local).
- `Dashboard` usa `useMatch('/pedidos/:id')` para detectar la ruta y abrir `<ModalDetalle>` con el pedido correspondiente.
- Cerrar el modal navega a `/`. Esc, click-outside y botón ✕ disparan el mismo callback.
- Beneficios: la URL del detalle es compartible (link a `https://app/pedidos/PED-1044` abre directo en ese pedido) y los botones atrás/adelante del navegador funcionan.

### 11.11 Notificaciones del navegador (retrasos)
- Botón campana en el header. Estados:
  - **Sin soporte** (navegador antiguo) → no se renderiza.
  - **Permiso `default`** → click pide permiso al usuario.
  - **Permiso `granted` + activadas** → ícono naranja con punto verde.
  - **Permiso `denied`** → botón deshabilitado con tooltip explicando cómo desbloquear.
- La preferencia se persiste en `localStorage['fd_notif']`.
- Cuando el `setInterval` de detección automática de retrasos promueve un pedido a `RETRASADO`, se dispara una `Notification` con título "⚠ Pedido PED-XXXX retrasado" y cuerpo con cliente + repartidor + restaurante.
- El `tag` único por pedido (`retraso-PED-XXXX`) evita que se acumulen duplicados si el flujo se vuelve a ejecutar.

---

## 12. Decisiones de diseño relevantes

- **TypeScript estricto**: `strict: true`, `noUnusedLocals`, `noUnusedParameters`. Todos los componentes están tipados con sus props.
- **Separación por responsabilidad**: `App.tsx` orquesta el estado y los handlers; los componentes en `src/components/` son presentacionales y reciben callbacks. Esto facilita tests y reutilización.
- **`tick` como motor de re-render**: en lugar de mover `Date.now()` a un store, se incrementa un contador cada 30 s. `useMemo` depende de `tick` para recomputar tiempos y KPIs.
- **Persistencia mínima**: solo la sesión y el tema se guardan en `localStorage` (`fd_sesion`, `fd_tema`). Los pedidos viven en memoria — al recargar se reinicializan al estado inicial (intencional para la demo).
- **Botón de reasignar no oculto para supervisor**: se prefiere mostrarlo deshabilitado con tooltip para que el supervisor entienda *que existe la acción* pero no le es accesible (transparencia de permisos).
- **Modal genérico**: `<Modal>` encapsula backdrop, blur, click-outside, tecla Esc y animaciones de entrada/salida con `framer-motion`. Los modales específicos sólo proveen el contenido.
- **`AnimatePresence` en `App`**: envolver los modales y el toast permite que las animaciones de salida (`exit`) corran antes del unmount.
- **Charts theme-aware sin re-render extra**: en vez de leer `document.documentElement.classList`, `Charts` recibe `tema` como prop. Así Recharts se vuelve a renderizar correctamente al cambiar el modo.
- **Script anti-FOUC en `index.html`**: aplica la clase `dark` al `<html>` antes de que React monte para evitar el "flash" de modo claro al cargar.
- **Branding consistente**: favicon SVG con la marca FD y gradiente naranja-rosa, replicando el logo del header. Meta `theme-color` para integración con navegadores móviles.
- **Datos mock realistas**: precios en S/, direcciones de Lima reales, teléfonos peruanos, restaurantes plausibles. Permite que la demo se vea convincente sin un backend.
- **Exportación side-effect-free**: `exportar.ts` no toca el DOM más allá de un `<a>` temporal para disparar la descarga, ni depende de React. Esto facilitará migrarlo a un Web Worker más adelante si se necesita exportar miles de filas.
- **Bundle size**: jspdf + jspdf-autotable agregan ~370 KB al bundle principal (incluyendo `html2canvas` y `purify`). En una fase posterior se puede aplicar `import()` dinámico a `exportar.ts` para code-split y mantener el bundle inicial pequeño.
- **Routing sin remount**: en vez de envolver `Dashboard` en `<Routes>` y crear una ruta separada para `/pedidos/:id`, se usa `useMatch` dentro del componente. Esto evita remontar el dashboard al abrir/cerrar el detalle (preserva filtros, scroll y estado de modales hermanos).
- **Notificaciones opt-in**: nunca se piden permisos al cargar la app. El botón solo solicita el permiso cuando el usuario lo activa explícitamente, alineado con las guías UX de los navegadores modernos.

---

## 13. Tests

Suite con **Vitest** + **Testing Library** + **jsdom**. Configurada en `vite.config.ts` (`test: { environment: 'jsdom', setupFiles: ['./src/test/setup.ts'] }`).

### 13.1 Estructura de tests

```
src/
├── test/
│   └── setup.ts                ← jest-dom matchers + cleanup + matchMedia stub
├── utils/
│   └── tiempo.test.ts          ← formatearTiempo, minutosAtras/Transcurridos, horaCorta
├── components/
│   ├── KpiCard.test.tsx        ← render, alerta, auto-shrink de valor largo
│   └── Modal.test.tsx          ← render, Esc, click-outside
├── Login.test.tsx              ← credenciales válidas/inválidas, accesos rápidos
└── App.test.tsx                ← integración: login redirect, filtros, búsqueda, reasignación
```

### 13.2 Cobertura actual

**20 tests en 5 archivos** — todos en verde.

| Archivo | Casos |
|---|---|
| `tiempo.test.ts` | 6 — formato horas/minutos, ISO round-trip con `vi.useFakeTimers` |
| `KpiCard.test.tsx` | 3 — props básicos, estado de alerta, ajuste de tamaño |
| `Modal.test.tsx` | 3 — contenido, tecla Esc, click en backdrop |
| `Login.test.tsx` | 3 — login válido (con timers fake), error de credenciales, accesos rápidos |
| `App.test.tsx` | 5 — Login si no hay sesión, dashboard renderiza, filtro por chip, búsqueda por ID, flujo completo de reasignación |

### 13.3 Convenciones

- **Limpieza automática**: `setup.ts` corre `cleanup()` y `localStorage.clear()` después de cada test.
- **Sesión simulada**: helper `loginComoAdmin()` setea `localStorage['fd_sesion']` antes de renderizar.
- **Esperar skeletons**: helper `esperarDashboard()` avanza 700 ms con `vi.advanceTimersByTimeAsync` para que termine el loading inicial de 600 ms.
- **Router**: tests de integración envuelven `<App />` en `<MemoryRouter>` para evitar dependencia del DOM real.
- **Selectores accesibles**: se prefieren `getByRole`, `getByPlaceholderText` y `getByText` antes que `data-testid`.
