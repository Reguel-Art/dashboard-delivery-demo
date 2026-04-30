import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import type { Pedido } from '../types'
import { minutosTranscurridos } from './tiempo'

function nombreFecha(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(
    d.getHours()
  )}${pad(d.getMinutes())}`
}

function totalPedido(p: Pedido): number {
  return p.items.reduce((acc, it) => acc + it.qty * it.precio, 0)
}

function escapeCSV(valor: string | number): string {
  const s = String(valor)
  if (s.includes(',') || s.includes('"') || s.includes('\n') || s.includes(';')) {
    return `"${s.replace(/"/g, '""')}"`
  }
  return s
}

function descargarBlob(blob: Blob, nombreArchivo: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nombreArchivo
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function exportarCSV(pedidos: Pedido[]): void {
  const encabezados = [
    'ID',
    'Cliente',
    'Teléfono',
    'Repartidor',
    'Estado',
    'Restaurante',
    'Dirección',
    'Total (S/)',
    'Tiempo (min)'
  ]
  const filas = pedidos.map((p) => [
    p.id,
    p.cliente,
    p.telefonoCliente,
    p.repartidor,
    p.estado,
    p.restaurante,
    p.direccion,
    totalPedido(p).toFixed(2),
    minutosTranscurridos(p.creadoEn)
  ])

  const csv = [encabezados, ...filas]
    .map((fila) => fila.map(escapeCSV).join(','))
    .join('\r\n')

  // BOM UTF-8 para que Excel respete los acentos
  const blob = new Blob(['﻿' + csv], {
    type: 'text/csv;charset=utf-8;'
  })
  descargarBlob(blob, `pedidos_${nombreFecha()}.csv`)
}

export function exportarPDF(pedidos: Pedido[]): void {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })

  doc.setFontSize(16)
  doc.setTextColor(15, 23, 42)
  doc.text('FastDelivery — Reporte de Pedidos', 14, 18)

  doc.setFontSize(10)
  doc.setTextColor(100, 116, 139)
  doc.text(`Generado: ${new Date().toLocaleString('es-PE')}`, 14, 25)
  doc.text(`Total de pedidos: ${pedidos.length}`, 14, 31)

  autoTable(doc, {
    startY: 38,
    head: [
      [
        'ID',
        'Cliente',
        'Repartidor',
        'Estado',
        'Restaurante',
        'Total (S/)',
        'Tiempo'
      ]
    ],
    body: pedidos.map((p) => [
      p.id,
      p.cliente,
      p.repartidor,
      p.estado,
      p.restaurante,
      totalPedido(p).toFixed(2),
      `${minutosTranscurridos(p.creadoEn)} min`
    ]),
    headStyles: {
      fillColor: [249, 115, 22],
      textColor: 255,
      fontStyle: 'bold'
    },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    styles: { fontSize: 9, cellPadding: 3 },
    margin: { left: 14, right: 14 }
  })

  doc.save(`pedidos_${nombreFecha()}.pdf`)
}
