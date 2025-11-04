export interface iDay {
  date: number,
  month: 'prev'|'curr'|'next'
}

export type tApproximation = 'day' | 'month' | 'year' | 'decade'

export interface iCalendarDate {
  day: number,
  month: number,
  year: number
}
