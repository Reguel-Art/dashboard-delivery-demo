import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

function renderApp(rutaInicial = '/') {
  return render(
    <MemoryRouter initialEntries={[rutaInicial]}>
      <App />
    </MemoryRouter>
  )
}

function loginComoAdmin() {
  localStorage.setItem(
    'fd_sesion',
    JSON.stringify({
      usuario: 'admin',
      nombre: 'Reguel Rojas',
      rol: 'admin',
      rolLabel: 'Administrador',
      avatar: 'ML'
    })
  )
}

async function esperarDashboard() {
  // Esperar a que terminen los skeletons (600 ms)
  await vi.advanceTimersByTimeAsync(700)
  // El buscador solo existe después del loading
  expect(
    await screen.findByPlaceholderText(/Buscar por cliente o ID/i)
  ).toBeInTheDocument()
}

describe('<App /> integración', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('muestra Login si no hay sesión', () => {
    renderApp()
    expect(
      screen.getByText(/Bienvenido de vuelta/i)
    ).toBeInTheDocument()
  })

  it('renderiza el Dashboard con sesión admin', async () => {
    loginComoAdmin()
    renderApp()
    await esperarDashboard()

    expect(
      screen.getByText('FastDelivery — Panel Administrador')
    ).toBeInTheDocument()
    expect(screen.getAllByText(/^PED-\d+/).length).toBeGreaterThan(0)
  })

  it('filtra por estado al hacer click en un chip', async () => {
    loginComoAdmin()
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    renderApp()
    await esperarDashboard()

    const filaAntes = screen.getAllByRole('row').length
    const chipRetrasado = screen.getByRole('button', { name: /^Retrasado/i })
    await user.click(chipRetrasado)

    const filasDespues = screen.getAllByRole('row')
    // Hay menos filas (header + retrasados < total)
    expect(filasDespues.length).toBeLessThan(filaAntes)
    // Todas las filas restantes muestran "Retrasado" en su badge
    const cuerpo = filasDespues.slice(1)
    for (const fila of cuerpo) {
      expect(within(fila).getByText('Retrasado')).toBeInTheDocument()
    }
  })

  it('busca por ID del pedido', async () => {
    loginComoAdmin()
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    renderApp()
    await esperarDashboard()

    const input = screen.getByPlaceholderText(/Buscar por cliente o ID/i)
    await user.type(input, 'PED-1042')

    const filas = screen.getAllByRole('row').slice(1)
    expect(filas).toHaveLength(1)
    expect(within(filas[0]).getByText('PED-1042')).toBeInTheDocument()
  })

  it('admin reasigna un pedido retrasado y aparece toast', async () => {
    loginComoAdmin()
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    renderApp()
    await esperarDashboard()

    // Hay al menos un botón "Reasignar" porque el mock incluye 2 retrasados
    const botones = screen.getAllByRole('button', { name: /Reasignar/i })
    await user.click(botones[0])

    expect(
      await screen.findByText(/Reasignar pedido PED-/i)
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Confirmar reasignación/i }))

    expect(
      await screen.findByText(/reasignado a/i)
    ).toBeInTheDocument()
  })
})
