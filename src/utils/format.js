import { COLOR_HEX } from '../data/constants.js'

export function uid(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}

export function todayKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function formatDate(iso) {
  if (!iso) return '还没有穿过'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '日期未知'
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}.${m}.${d}`
}

export function isoToDateInput(iso) {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function dateInputToIso(value) {
  if (!value) return null
  const [y, m, d] = value.split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d, 12, 0, 0, 0).toISOString()
}

export function colorHex(name) {
  if (COLOR_HEX[name]) return COLOR_HEX[name]
  if (!name) return '#d9d0c5'
  const seed = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0)
  const palette = Object.values(COLOR_HEX)
  return palette[seed % palette.length]
}

export function formatPrice(price) {
  return `¥${Math.round(Number(price) || 0)}`
}

export function daysSince(iso, now = Date.now()) {
  if (!iso) return null
  const time = new Date(iso).getTime()
  if (Number.isNaN(time)) return null
  return Math.floor((now - time) / 86400000)
}
