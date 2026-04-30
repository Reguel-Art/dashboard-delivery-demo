import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Login from './Login'

describe('<Login />', () => {
  it('llama onLogin con credenciales válidas', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const onLogin = vi.fn()
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(<Login onLogin={onLogin} />)

    await user.click(screen.getByRole('button', { name: /iniciar sesión/i }))
    await vi.advanceTimersByTimeAsync(600)

    expect(onLogin).toHaveBeenCalledTimes(1)
    expect(onLogin.mock.calls[0][0]).toMatchObject({
      usuario: 'admin',
      rol: 'admin',
      rolLabel: 'Administrador'
    })
    vi.useRealTimers()
  })

  it('muestra error con credenciales inválidas y no llama onLogin', async () => {
    const onLogin = vi.fn()
    const user = userEvent.setup()
    render(<Login onLogin={onLogin} />)

    const inputs = screen.getAllByRole('textbox')
    await user.clear(inputs[0])
    await user.type(inputs[0], 'admin')

    const passwordInput = screen.getByPlaceholderText('••••')
    await user.clear(passwordInput)
    await user.type(passwordInput, 'incorrecta')

    await user.click(screen.getByRole('button', { name: /iniciar sesión/i }))

    expect(
      await screen.findByText(/usuario o contraseña incorrectos/i)
    ).toBeInTheDocument()
    expect(onLogin).not.toHaveBeenCalled()
  })

  it('los accesos rápidos rellenan usuario y contraseña', async () => {
    const onLogin = vi.fn()
    const user = userEvent.setup()
    render(<Login onLogin={onLogin} />)

    await user.click(screen.getByRole('button', { name: /supervisor/i }))

    const inputs = screen.getAllByRole('textbox')
    expect(inputs[0]).toHaveValue('supervisor')
    expect(screen.getByPlaceholderText('••••')).toHaveValue('1234')
  })
})
