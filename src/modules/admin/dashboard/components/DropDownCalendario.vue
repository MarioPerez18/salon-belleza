<script setup>
    import { ChevronLeft, ChevronRight, } from 'lucide-vue-next'
    import { computed, ref } from 'vue';


    const openCalendar = defineModel('openCalendar');
    const currentMonth = ref(new Date().getMonth());
    const currentYear = ref(new Date().getFullYear());
    const selectedDate = defineModel('selectedDate');

    const calendarDays = computed(() => {
    const days = []
    const firstDay = new Date(currentYear.value, currentMonth.value, 1)
    const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0)
    const startDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1
  
    // Días del mes anterior
    const prevMonthLastDay = new Date(currentYear.value, currentMonth.value, 0).getDate()
    for (let i = startDay - 1; i >= 0; i--) {
        days.push({ day: prevMonthLastDay - i, isCurrentMonth: false, isToday: false, isSelected: false })
    }
    
    // Días del mes actual
    const today = new Date()
    for (let i = 1; i <= lastDay.getDate(); i++) {
        const isToday = today.getDate() === i && today.getMonth() === currentMonth.value && today.getFullYear() === currentYear.value
        const isSelected = selectedDate.value.getDate() === i && selectedDate.value.getMonth() === currentMonth.value && selectedDate.value.getFullYear() === currentYear.value
        days.push({ day: i, isCurrentMonth: true, isToday, isSelected })
    }
    
    // Días del siguiente mes
    const remaining = 42 - days.length
    for (let i = 1; i <= remaining; i++) {
        days.push({ day: i, isCurrentMonth: false, isToday: false, isSelected: false })
    }
    
    return days
})

const currentMonthYear = computed(() => {
  const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
  return `${months[currentMonth.value]} ${currentYear.value}`
})


const prevMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
}

const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
}

const selectDate = (date) => {
  if (date.isCurrentMonth) {
    selectedDate.value = new Date(currentYear.value, currentMonth.value, date.day)
  }
}

const setToday = () => {
  selectedDate.value = new Date()
  currentMonth.value = selectedDate.value.getMonth()
  currentYear.value = selectedDate.value.getFullYear()
}

    

</script>
<template>
    <div v-if="openCalendar" class="fixed top-20 right-20 lg:right-32 z-50 bg-white border border-[#D4A5A5]/20 rounded-2xl shadow-xl p-4">
      <div class="flex items-center justify-between mb-4">
        <button @click="prevMonth" class="p-1 hover:bg-[#D4A5A5]/10 rounded-lg">
          <ChevronLeft class="w-5 h-5 text-[#2E2E2E]" />
        </button>
        <span class="font-medium text-[#2E2E2E]">{{ currentMonthYear }}</span>
        <button @click="nextMonth" class="p-1 hover:bg-[#D4A5A5]/10 rounded-lg">
          <ChevronRight class="w-5 h-5 text-[#2E2E2E]" />
        </button>
      </div>
      <div class="grid grid-cols-7 gap-1 text-center">
        <span v-for="day in ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do']" :key="day" class="text-xs text-[#2E2E2E]/50 py-2">{{ day }}</span>
        <button v-for="date in calendarDays" :key="date.day" 
                @click="selectDate(date)"
                :class="[
                  'w-8 h-8 rounded-lg text-sm transition',
                  date.isToday ? 'bg-[#C6A15B] text-white' : 
                  date.isSelected ? 'bg-[#D4A5A5]/20 text-[#2E2E2E]' :
                  date.isCurrentMonth ? 'hover:bg-[#D4A5A5]/10 text-[#2E2E2E]' : 'text-[#2E2E2E]/30'
                ]">
          {{ date.day }}
        </button>
      </div>
      <div class="mt-4 flex gap-2">
        <button @click="setToday" class="flex-1 py-3 border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
          Hoy
        </button>
        <button @click="openCalendar = false" class="flex-1 py-3 bg-[#C6A15B] text-white rounded-xl hover:bg-[#b8944f] transition">
          Aplicar
        </button>
      </div>
    </div>
</template>