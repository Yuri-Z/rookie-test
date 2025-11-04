<script setup lang="ts">
import VCalendarApproxClose from '@/components/calendar/vCalendarApproxClose.vue'
import {useCalendarStore} from '@/stores/calendar.ts'
import {computed, ref, watch} from 'vue'

const calendarStore = useCalendarStore()

const props = defineProps<{
  initialDate?: string
}>()
const emits = defineEmits<{
  (e: 'onPick', payload: string): void
}>()

const shiftMonth = (direction: 'prev'|'curr'|'next') => {
  calendarStore.shiftCalendar({
    month: calendarStore.monthData[direction].month,
    year: calendarStore.monthData[direction].year
  }, 'month')
}

const currentMonth = computed(() => `${calendarStore.monthNames.long[calendarStore.monthData.curr.month]} ${calendarStore.monthData.curr.year}`)

watch(() => props.initialDate, (newDate) => {
  calendarStore.shiftCalendar(newDate, 'day')
})

const inputLocale = ref('en-GB')

const localeOnSubmit = () => {
  calendarStore.locale = inputLocale.value
}
const localeOnReset = () => {
  inputLocale.value = 'en-GB'
  calendarStore.locale = 'en-GB'
}
</script>

<template>
  <div class="calendar">
    <div class="calendar__month">
      <button @click="shiftMonth('prev')"><</button>
      <button @click="shiftMonth('curr')">{{ currentMonth }}</button>
      <button @click="shiftMonth('next')">></button>
    </div>
    <v-calendar-approx-close @on-pick="emits('onPick', $event)"/>
    <div class="calendar__locale">
      <input v-model="inputLocale">
      <button @click="localeOnSubmit">Set locale</button>
      <button @click="localeOnReset">Reset</button>
    </div>
    
  </div>
</template>

<style lang="scss">
.calendar {
  display: flex;
  flex-flow: column;
  align-items: center;
  margin-bottom: 20px;
  
  &__locale {
    margin-top: 20px;
  }
}
</style>
