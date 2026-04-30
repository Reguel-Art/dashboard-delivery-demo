import type { ReactNode } from 'react'

interface CellProps {
  children: ReactNode
  className?: string
}

export function Th({ children, className = '' }: CellProps) {
  return (
    <th
      className={`text-left font-semibold uppercase tracking-wider text-xs px-6 py-3 ${className}`}
    >
      {children}
    </th>
  )
}

export function Td({ children, className = '' }: CellProps) {
  return <td className={`px-6 py-4 align-middle ${className}`}>{children}</td>
}
