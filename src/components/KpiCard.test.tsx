import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Package } from 'lucide-react'
import KpiCard from './KpiCard'

describe('<KpiCard />', () => {
  it('renderiza título, valor y descripción', () => {
    render(
      <KpiCard
        titulo="Pedidos activos"
        valor={5}
        descripcion="En preparación o en camino"
        color="from-blue-500 to-indigo-500"
        icono={<Package data-testid="icono" />}
      />
    )
    expect(screen.getByText('Pedidos activos')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('En preparación o en camino')).toBeInTheDocument()
    expect(screen.getByTestId('icono')).toBeInTheDocument()
  })

  it('aplica borde rojo cuando alerta=true', () => {
    const { container } = render(
      <KpiCard
        titulo="Retrasados"
        valor={2}
        descripcion="¡Atención!"
        color="from-red-500 to-rose-500"
        icono={<Package />}
        alerta
      />
    )
    const card = container.firstChild as HTMLElement
    expect(card.className).toContain('border-red-300')
  })

  it('reduce el tamaño del valor cuando es un string largo', () => {
    render(
      <KpiCard
        titulo="Top repartidor"
        valor="María Fernández"
        descripcion="3 pedidos"
        color="from-cyan-500 to-sky-500"
        icono={<Package />}
      />
    )
    const valor = screen.getByText('María Fernández')
    expect(valor.className).toContain('text-xl')
    expect(valor.className).not.toContain('text-3xl')
  })
})
