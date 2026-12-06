export const MONTHS_NOMINATIVE = [
  'январь',
  'февраль',
  'март',
  'апрель',
  'май',
  'июнь',
  'июль',
  'август',
  'сентябрь',
  'октябрь',
  'ноябрь',
  'декабрь',
]

export const MONTHS_GENITIVE = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
]

export const WEEKDAYS_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

const moneyFormatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 })

export function formatMoney(value) {
  return `${moneyFormatter.format(Number(value) || 0)} ₽`
}

export function formatNumber(value, maximumFractionDigits = 1) {
  return new Intl.NumberFormat('ru-RU', { maximumFractionDigits }).format(Number(value) || 0)
}

export function parseIsoDate(value) {
  if (!value) return null
  const [year, month, day] = String(value).split('-').map(Number)
  if (!year || !month || !day) return null
  return new Date(year, month - 1, day)
}

export function toIsoDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatDate(value, options = {}) {
  const date = parseIsoDate(value)
  if (!date) return ''
  const withYear = options.withYear !== false
  return `${date.getDate()} ${MONTHS_GENITIVE[date.getMonth()]}${withYear ? ` ${date.getFullYear()}` : ''}`
}

export function formatDateRange(start, end, options = {}) {
  const withYear = options.withYear !== false
  const yearSuffix = withYear ? ` ${parseIsoDate(start)?.getFullYear()}` : ''
  const from = parseIsoDate(start)
  const to = parseIsoDate(end)
  if (!from) return ''
  if (!to || start === end) return formatDate(start, options)
  if (from.getFullYear() === to.getFullYear() && from.getMonth() === to.getMonth()) {
    return `${from.getDate()}–${to.getDate()} ${MONTHS_GENITIVE[from.getMonth()]}${yearSuffix}`
  }
  if (from.getFullYear() === to.getFullYear()) {
    const first = `${from.getDate()} ${MONTHS_GENITIVE[from.getMonth()]}`
    const second = `${to.getDate()} ${MONTHS_GENITIVE[to.getMonth()]}`
    return `${first} — ${second}${yearSuffix}`
  }
  return `${formatDate(start, options)} — ${formatDate(end, options)}`
}

export function formatShortDate(value, withYear = false) {
  const date = parseIsoDate(value)
  if (!date) return ''
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return withYear ? `${day}.${month}.${date.getFullYear()}` : `${day}.${month}`
}

export function formatMonthTitle(year, month) {
  const monthName = MONTHS_NOMINATIVE[month]
  return `${monthName.charAt(0).toUpperCase()}${monthName.slice(1)} ${year}`
}

export function countTripDays(start, end) {
  const from = parseIsoDate(start)
  const to = parseIsoDate(end)
  if (!from || !to) return 1
  return Math.max(1, Math.round((to - from) / 86400000) + 1)
}

export function pluralize(count, forms) {
  const value = Math.abs(Number(count)) % 100
  const tail = value % 10
  if (value > 10 && value < 20) return forms[2]
  if (tail > 1 && tail < 5) return forms[1]
  if (tail === 1) return forms[0]
  return forms[2]
}

export function dayPlural(count) {
  return pluralize(count, ['день', 'дня', 'дней'])
}

export function memberPlural(count) {
  return pluralize(count, ['участник', 'участника', 'участников'])
}

export function placePlural(count) {
  return pluralize(count, ['место', 'места', 'мест'])
}

export function getInitials(name) {
  return String(name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

export function currentTime() {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
}

export function isEmailValid(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim())
}
