import { defineStore } from 'pinia'
import {computed, reactive, ref} from 'vue'
import {getMonthNames, getWeekdayNames, isValidDate} from '@/utils/dateUtils.ts'
import type {iCalendarDate, tApproximation} from '@/components/calendar/vCalendar.types.ts'

const getMonthData = (year: number, month: number) => {
  const date = new Date(year, month, 1)
  const length = new Date(year, month + 1, 0).getDate()

  return {
    length,

    firstDay: (date.getDay() + 6) % 7,
    date: date.getDate(),
    month: date.getMonth(),
    year: date.getFullYear()
  }
}

export const useCalendarStore = defineStore('calender', () => {
  const locale = ref('en-GB')

  const weekdayNames = computed(() => ({
    long: getWeekdayNames(locale.value, 'long'),
    short: getWeekdayNames(locale.value, 'short')
  }))
  const monthNames = computed(() => ({
    long: getMonthNames(locale.value, 'long'),
    short: getMonthNames(locale.value, 'short')
  }))

  const displayedDate = reactive<iCalendarDate>({
    day: new Date().getDate(),
    month: new Date().getMonth(),
    year: new Date().getFullYear()
  })
  const approximation = ref('month')

  const monthData = computed(() => ({
    prev: getMonthData(displayedDate.year, displayedDate.month - 1),
    curr: getMonthData(displayedDate.year, displayedDate.month),
    next: getMonthData(displayedDate.year, displayedDate.month + 1)
  }))

  const shiftCalendar = (inputDate: any, approx?: tApproximation) => {
    const date = new Date(inputDate), isValid = isValidDate(date)

    const day = isValid ? date.getDate() : inputDate?.day ?? displayedDate.day
    const month =  isValid ? date.getMonth() : inputDate?.month ?? displayedDate.month
    const year =  isValid ? date.getFullYear() : inputDate?.year ?? displayedDate.year

    approximation.value = approx ?? approximation.value

    Object.assign(displayedDate, {day, month, year})
  }

  return {locale, weekdayNames, monthNames, displayedDate, approximation, monthData, shiftCalendar}
})
