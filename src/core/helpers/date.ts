/** Dates are plain yyyy-mm-dd strings in the visitor's time zone, so they compare and sort as text. */
export const toIsoDate = (date: Date): string =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(part => String(part).padStart(2, '0')).join('-')

const parseIsoDate = (date: string): Date => {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(year, month - 1, day)
}

/** `month` counts from 0. */
export const getDateParts = (date: string): { year: number, month: number, day: number } => {
  const parsed = parseIsoDate(date)
  return { year: parsed.getFullYear(), month: parsed.getMonth(), day: parsed.getDate() }
}

export const addDays = (date: string, days: number): string => {
  const { year, month, day } = getDateParts(date)
  return toIsoDate(new Date(year, month, day + days))
}

/** The same day in another month, or that month's last day when it is shorter. */
export const addMonths = (date: string, months: number): string => {
  const { year, month, day } = getDateParts(date)
  const lastDay = new Date(year, month + months + 1, 0).getDate()
  return toIsoDate(new Date(year, month + months, Math.min(day, lastDay)))
}

/** 0 for Monday to 6 for Sunday. */
export const getWeekday = (date: string): number => (parseIsoDate(date).getDay() + 6) % 7

/** Every day of the month that contains `date`. */
export const getMonthDays = (date: string): Array<string> => {
  const { year, month } = getDateParts(date)
  const count = new Date(year, month + 1, 0).getDate()
  return Array.from({ length: count }, (_, index) => toIsoDate(new Date(year, month, index + 1)))
}

/** 2026-12-21 -> 21.12.2026. */
export const formatDate = (date: string): string => date.split('-').reverse().join('.')
