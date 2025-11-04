<script setup lang="ts">
import {computed, ref} from 'vue'
import {useCalendarStore} from '@/stores/calendar.ts'
import type {iCalendarDate} from '@/components/calendar/vCalendar.types.ts'

const calendarStore = useCalendarStore()

const props = defineProps<{
  day: number,
  month: number,
  year: number,
  type: string
}>()

const emits = defineEmits<{
  (e: 'onPick', payload: string): void
}>()

const today = ref<iCalendarDate>({
  day: new Date().getDate(),
  month: new Date().getMonth(),
  year: new Date().getFullYear()
})

const compareCalendarDates = (date1: iCalendarDate, date2: iCalendarDate) => {
  const  { day: day1, month: month1, year: year1 } = date1
  const  { day: day2, month: month2, year: year2 } = date2
  
  return day1 === day2 && month1 === month2 && year1 === year2
}

const isToday = computed(() => {
  const { day, month, year } = props
  
  return compareCalendarDates({ day, month, year } as iCalendarDate, today.value)
})

const isActive = computed(() => {
  const { day, month, year } = props
  
  return calendarStore.approximation === 'day'
    && compareCalendarDates({ day, month, year } as iCalendarDate, calendarStore.displayedDate)
})

const className = computed(() => {
  return {
    'calendar__deposit': true,
    [`calendar__deposit_day`]: true,
    [`calendar__deposit_${props.type}`]: true,
    [`calendar__deposit_today`]: isToday.value,
    [`calendar__deposit_active`]: isActive.value
  }
})

const onClick = () => {
  const { day, month, year } = props
  calendarStore.shiftCalendar({ day, month, year }, 'day')
  
  emits('onPick', `${year}/${month + 1}/${day}`)
}
</script>

<template>
  <div :class="className" @click="onClick">{{props.day}}</div>
</template>

<style lang="scss">
.calendar {
  &__deposit {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 36px;
    transition: 100ms;
    
    &_week {
    }
    &_day {
      border: 2px lightgray solid;
      cursor: pointer;
      
      &:hover {
        border-color: white;
      }
    }
    &_prev, &_next {
      opacity: 0.6;
    }
    &_curr {}
    &_today {
      border-color: #535bf2;
      background-color: #747bff;
      
      &:hover {
        border-color: #A1A9F3;
      }
    }
    &_active {
      background-color: #7F7F7F;
    }
  }
}
</style>
