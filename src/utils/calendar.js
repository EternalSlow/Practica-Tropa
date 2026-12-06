import { MONTHS_NOMINATIVE, toIsoDate } from '@/utils/format'

export function buildMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1)
  const offset = (firstDay.getDay() + 6) % 7
  const cells = []

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(year, month, index - offset + 1)
    cells.push({
      date,
      iso: toIsoDate(date),
      day: date.getDate(),
      inMonth: date.getMonth() === month,
      isWeekend: date.getDay() === 0 || date.getDay() === 6,
    })
  }

  return cells
}

export function monthTitle(year, month) {
  const name = MONTHS_NOMINATIVE[month] || ''
  return `${name.charAt(0).toUpperCase()}${name.slice(1)} ${year}`
}

export function siblingMonth(year, month, shift) {
  const date = new Date(year, month + shift, 1)
  return { year: date.getFullYear(), month: date.getMonth() }
}

export function tripCoversDate(trip, iso) {
  return Boolean(trip.startDate && trip.endDate && iso >= trip.startDate && iso <= trip.endDate)
}

export function tripDaysInMonth(trip, year, month) {
  const monthStart = toIsoDate(new Date(year, month, 1))
  const monthEnd = toIsoDate(new Date(year, month + 1, 0))
  const start = trip.startDate > monthStart ? trip.startDate : monthStart
  const end = trip.endDate < monthEnd ? trip.endDate : monthEnd
  if (start > end) return 0
  return Math.round((new Date(end) - new Date(start)) / 86400000) + 1
}
