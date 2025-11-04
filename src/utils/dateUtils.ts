import capitalizeFirstLetter from '@/utils/capitalizeFirstLetter.ts'

export const getWeekdayNames = (locale = 'ru-RU', length: 'long' | 'short' = 'long'): string[] => {
  return Array.from({ length: 7 }, (_, i) => {
    const name = new Date(2001, 0, i + 1).toLocaleString(locale, { weekday: length })
    return capitalizeFirstLetter(name)
  })
}

export const getMonthNames = (locale = 'ru-RU', length: 'long' | 'short' = 'long'): string[] => {
  return Array.from({ length: 12 }, (_, i) => {
    const name = new Date(2000, i, 1).toLocaleString(locale, { month: length })
    return capitalizeFirstLetter(name);
  })
}

export const isValidDate = (date: any): boolean => {
  if (Object.prototype.toString.call(date) === "[object Date]") {
    return !isNaN(date.getTime())
  }
  return false
}
