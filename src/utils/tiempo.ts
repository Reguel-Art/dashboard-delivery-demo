export function minutosAtras(min: number): string {
  return new Date(Date.now() - min * 60_000).toISOString()
}

export function minutosTranscurridos(iso: string): number {
  return Math.floor((Date.now() - new Date(iso).getTime()) / 60_000)
}

export function formatearTiempo(min: number): string {
  if (min < 60) return `${min} min`
  const h = Math.floor(min / 60)
  const m = min % 60
  return `${h}h ${m}m`
}

export function horaCorta(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleTimeString('es-PE', {
    hour: '2-digit',
    minute: '2-digit'
  })
}
