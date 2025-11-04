<script setup lang="ts">
import VCalendarDeposit from '@/components/calendar/vCalendarDeposit.vue'

import {computed} from 'vue'
import {useCalendarStore} from '@/stores/calendar.ts'

const calendarStore = useCalendarStore()

const emits = defineEmits<{
  (e: 'onPick', payload: string): void
}>()

const daysByMonths = computed(() => {
  const prev = [], next = []
  for(let i = (calendarStore.monthData.curr.firstDay || 7) - 1; i >= 0; i--) {
    prev.push(calendarStore.monthData.prev.length - i)
  }
  
  for(let i = (calendarStore.monthData.next.firstDay); i < 7; i++) {
    next.push(next.length + 1)
  }
  
  const curr = Array.from({length: calendarStore.monthData.curr.length}, (_, i) => i + 1)
  
  return { prev, curr, next }
})

</script>

<template>
  <div class="calendar__body">
    <div class="calendar__deposit calendar__deposit_week" v-for="dayName in calendarStore.weekdayNames.short">{{dayName}}</div>
    <v-calendar-deposit
      v-for="day in daysByMonths.prev"
      :key="`${day}-${calendarStore.monthData.prev.month}`"
      :day="day"
      :month="calendarStore.monthData.prev.month"
      :year="calendarStore.monthData.prev.year"
      type="prev"
      @on-pick="emits('onPick', $event)"
    />
    <v-calendar-deposit
      v-for="day in daysByMonths.curr"
      :key="`${day}-${calendarStore.monthData.curr.month}`"
      :day="day"
      :month="calendarStore.monthData.curr.month"
      :year="calendarStore.monthData.curr.year"
      type="curr"
      @on-pick="emits('onPick', $event)"
    />
    <v-calendar-deposit
      v-for="day in daysByMonths.next"
      :key="`${day}-${calendarStore.monthData.next.month}`"
      :day="day"
      :month="calendarStore.monthData.next.month"
      :year="calendarStore.monthData.next.year"
      type="next"
      @on-pick="emits('onPick', $event)"
    />
  </div>
</template>

<style lang="scss">
.calendar {
  &__body {
    display: grid;
    grid-template-columns: repeat(7, 48px);
    grid-template-rows: repeat(6, 36px);
    gap: 8px;
    height: 300px;
  }
}
</style>
