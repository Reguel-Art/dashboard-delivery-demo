import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AnimatePresence } from 'framer-motion'
import Modal from './Modal'

function renderModal(onClose: () => void) {
  return render(
    <AnimatePresence>
      <Modal onClose={onClose}>
        <p>contenido del modal</p>
      </Modal>
    </AnimatePresence>
  )
}

describe('<Modal />', () => {
  it('renderiza el contenido', () => {
    renderModal(() => {})
    expect(screen.getByText('contenido del modal')).toBeInTheDocument()
  })

  it('cierra al presionar Escape', () => {
    const onClose = vi.fn()
    renderModal(onClose)
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('cierra al click en el backdrop', async () => {
    const onClose = vi.fn()
    const user = userEvent.setup()
    const { container } = renderModal(onClose)
    const backdrop = container.querySelector('.fixed.inset-0 > .absolute')
    expect(backdrop).not.toBeNull()
    await user.click(backdrop as HTMLElement)
    expect(onClose).toHaveBeenCalled()
  })
})
