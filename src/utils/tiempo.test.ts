import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  formatearTiempo,
  horaCorta,
  minutosAtras,
  minutosTranscurridos
} from './tiempo'

describe('formatearTiempo', () => {
  it('muestra solo minutos cuando es menor a 60', () => {
    expect(formatearTiempo(0)).toBe('0 min')
    expect(formatearTiempo(45)).toBe('45 min')
    expect(formatearTiempo(59)).toBe('59 min')
  })

  it('formatea como "Xh Ym" cuando es 60 o más', () => {
    expect(formatearTiempo(60)).toBe('1h 0m')
    expect(formatearTiempo(65)).toBe('1h 5m')
    expect(formatearTiempo(125)).toBe('2h 5m')
  })
})

describe('minutosAtras / minutosTranscurridos', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-04-30T12:00:00Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('minutosAtras devuelve un ISO en el pasado', () => {
    const iso = minutosAtras(10)
    expect(new Date(iso).toISOString()).toBe('2026-04-30T11:50:00.000Z')
  })

  it('minutosTranscurridos calcula el delta correctamente', () => {
    const iso = minutosAtras(15)
    expect(minutosTranscurridos(iso)).toBe(15)
  })

  it('round-trip: minutosTranscurridos(minutosAtras(N)) === N', () => {
    expect(minutosTranscurridos(minutosAtras(0))).toBe(0)
    expect(minutosTranscurridos(minutosAtras(35))).toBe(35)
    expect(minutosTranscurridos(minutosAtras(120))).toBe(120)
  })
})

describe('horaCorta', () => {
  it('contiene HH:mm con dos dígitos', () => {
    const iso = '2026-04-30T14:35:00Z'
    const resultado = horaCorta(iso)
    // Locale es-PE puede devolver "14:35" o "09:35 a. m." según ICU.
    // Solo validamos que aparezca un par dígitos:dígitos en alguna parte.
    expect(resultado).toMatch(/\d{2}:\d{2}/)
  })
})
