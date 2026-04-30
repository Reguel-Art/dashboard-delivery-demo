export type Tema = 'light' | 'dark'

const KEY = 'fd_tema'

export function obtenerTemaInicial(): Tema {
  if (typeof window === 'undefined') return 'light'
  const guardado = localStorage.getItem(KEY) as Tema | null
  if (guardado === 'light' || guardado === 'dark') return guardado
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function aplicarTema(tema: Tema): void {
  const html = document.documentElement
  if (tema === 'dark') html.classList.add('dark')
  else html.classList.remove('dark')
  localStorage.setItem(KEY, tema)
}
