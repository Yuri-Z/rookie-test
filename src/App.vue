<script setup lang="ts">
import VCalendar from './components/calendar/vCalendar.vue'
import {ref} from 'vue'

const inputDate = ref('')
const confirmedDate = ref('')

const onSubmit = () => {
  confirmedDate.value = inputDate.value
}
const onCancel = () => {
  if (inputDate.value && inputDate.value === confirmedDate.value) {
    confirmedDate.value = ''
  }
  inputDate.value = ''
}
const onPick = (date: string) => {
  inputDate.value = date
}

</script>

<template>
  <div>
    <v-calendar :initial-date="confirmedDate" @on-pick="onPick"/>
    <div>
      <input v-model="inputDate" placeholder="2000/01/01">
      <button @click="onSubmit">Set date</button>
      <button @click="onCancel">Clear</button>
    </div>
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
