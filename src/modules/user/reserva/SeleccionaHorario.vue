<template>
  <!-- Updated to new color palette -->
  <div class="min-h-screen bg-[#FAFAFA] text-[#2E2E2E]">
    <!-- Header -->
    <HeaderReserva :pasos="segundoPaso" :selecciona="seleccionaHoraFecha" />

    
    <!-- Progress Bar -->
    <div class="max-w-5xl mx-auto px-4 py-4">
      <div class="flex gap-2">
        <div class="flex-1 h-1 rounded-full bg-[#C6A15B]"></div>
        <div class="flex-1 h-1 rounded-full bg-[#C6A15B]"></div>
        <div class="flex-1 h-1 rounded-full bg-[#D4A5A5]/30"></div>
        <div class="flex-1 h-1 rounded-full bg-[#D4A5A5]/30"></div>
      </div>
    </div>

    <main class="max-w-5xl mx-auto px-4 pb-32">
      <!-- Calendar Section -->
      <div class="mb-8">
        <h2 class="text-lg font-medium mb-4 text-[#2E2E2E]">Selecciona una Fecha</h2>
        
        <!-- Month Navigation -->
        <div class="flex items-center justify-between mb-6">
          <button @click="prevMonth" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
            <ChevronLeft class="w-5 h-5 text-[#2E2E2E]" />
          </button>
          <span class="font-medium text-[#2E2E2E]">{{ currentMonthName }} {{ currentYear }}</span>
          <button @click="nextMonth" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
            <ChevronRight class="w-5 h-5 text-[#2E2E2E]" />
          </button>
        </div>

        <!-- Days of Week -->
        <div class="grid grid-cols-7 gap-1 mb-2">
          <div v-for="day in ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']" :key="day" 
               class="text-center text-xs text-[#2E2E2E]/50 py-2">
            {{ day }}
          </div>
        </div>

        <!-- Calendar Grid -->
        <div class="grid grid-cols-7 gap-1">
          <button 
            v-for="(day, index) in calendarDays" 
            :key="index"
            @click="day.date && !day.disabled && selectDate(day.date)"
            :disabled="day.disabled || !day.date"
            :class="[
              'aspect-square rounded-xl flex items-center justify-center text-sm transition',
              !day.date ? 'invisible' : '',
              day.disabled ? 'text-[#2E2E2E]/20 cursor-not-allowed' : '',
              day.isToday ? 'border border-[#C6A15B]/50' : '',
              selectedDate === day.date 
                ? 'bg-[#C6A15B] text-white' 
                : day.disabled ? '' : 'hover:bg-[#D4A5A5]/10 text-[#2E2E2E]'
            ]"
          >
            {{ day.day }}
          </button>
        </div>
      </div>

      <!-- Time Slots Section -->
      <div>
        <h2 class="text-lg font-medium mb-4 text-[#2E2E2E]">Selecciona un Horario</h2>
        
        <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          <button 
            v-for="slot in timeSlots" 
            :key="slot.time"
            @click="slot.available && selectTime(slot.time)"
            :disabled="!slot.available"
            :class="[
              'py-3 px-4 rounded-xl text-sm font-medium transition',
              !slot.available ? 'bg-[#D4A5A5]/10 text-[#2E2E2E]/30 cursor-not-allowed' : '',
              selectedTime === slot.time 
                ? 'bg-[#C6A15B] text-white' 
                : slot.available ? 'bg-white border border-[#D4A5A5]/30 text-[#2E2E2E] hover:border-[#C6A15B]' : ''
            ]"
          >
            {{ slot.time }}
          </button>
        </div>
      </div>

      <!-- Selected Professional -->
      <div class="mt-8">
        <h2 class="text-lg font-medium mb-4 text-[#2E2E2E]">Profesional Disponible</h2>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div 
            v-for="pro in professionals" 
            :key="pro.id"
            @click="selectedProfessional = pro.id"
            :class="[
              'flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition shadow-sm',
              selectedProfessional === pro.id 
                ? 'bg-[#C6A15B]/10 border-[#C6A15B]' 
                : 'bg-white border-[#D4A5A5]/20 hover:border-[#C6A15B]/50'
            ]"
          >
            <img :src="pro.image" :alt="pro.name" class="w-14 h-14 rounded-full object-cover" />
            <div class="flex-1">
              <h3 class="font-medium text-[#2E2E2E]">{{ pro.name }}</h3>
              <p class="text-sm text-[#2E2E2E]/50">{{ pro.role }}</p>
              <div class="flex items-center gap-1 mt-1">
                <Star class="w-4 h-4 text-[#C6A15B] fill-[#C6A15B]" />
                <span class="text-sm text-[#2E2E2E]">{{ pro.rating }}</span>
              </div>
            </div>
            <div :class="[
              'w-5 h-5 rounded-full border-2 flex items-center justify-center',
              selectedProfessional === pro.id ? 'border-[#C6A15B] bg-[#C6A15B]' : 'border-[#D4A5A5]/50'
            ]">
              <Check v-if="selectedProfessional === pro.id" class="w-3 h-3 text-white" />
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Bottom Bar -->
    <div class="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-[#D4A5A5]/20 p-4">
      <div class="max-w-5xl mx-auto flex items-center justify-between gap-4">
        <div v-if="selectedDate && selectedTime">
          <p class="text-sm text-[#2E2E2E]/50">Cita programada</p>
          <p class="font-medium text-[#2E2E2E]">{{ formatSelectedDate }} a las {{ selectedTime }}</p>
        </div>
        <div v-else class="text-[#2E2E2E]/50">Selecciona fecha y hora</div>
        <button 
          :disabled="!selectedDate || !selectedTime || !selectedProfessional"
          :class="[
            'px-8 py-3.5 rounded-full font-medium transition',
            selectedDate && selectedTime && selectedProfessional
              ? 'bg-[#C6A15B] hover:bg-[#b8944f] text-white shadow-md' 
              : 'bg-[#D4A5A5]/20 text-[#2E2E2E]/30 cursor-not-allowed'
          ]"
        >
          Continuar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ArrowLeft, ChevronLeft, ChevronRight, Star, Check } from 'lucide-vue-next'
import HeaderReserva from '@/modules/shared/HeaderReserva.vue'

const currentDate = new Date()
const currentMonth = ref(currentDate.getMonth())
const currentYear = ref(currentDate.getFullYear())
const selectedDate = ref(null)
const selectedTime = ref(null)
const selectedProfessional = ref(null)

const segundoPaso = "Paso 2 de 4";
const seleccionaHoraFecha = "Elige Fecha y Hora";

const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

const currentMonthName = computed(() => months[currentMonth.value])

const calendarDays = computed(() => {
  const firstDay = new Date(currentYear.value, currentMonth.value, 1).getDay()
  const daysInMonth = new Date(currentYear.value, currentMonth.value + 1, 0).getDate()
  const today = new Date()
  
  const days = []
  
  for (let i = 0; i < firstDay; i++) {
    days.push({ date: null, day: null })
  }
  
  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(currentYear.value, currentMonth.value, i)
    const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate())
    days.push({
      date: date.toISOString().split('T')[0],
      day: i,
      disabled: isPast,
      isToday: date.toDateString() === today.toDateString()
    })
  }
  
  return days
})

const timeSlots = ref([
  { time: '09:00', available: true },
  { time: '09:30', available: true },
  { time: '10:00', available: false },
  { time: '10:30', available: true },
  { time: '11:00', available: true },
  { time: '11:30', available: false },
  { time: '12:00', available: true },
  { time: '12:30', available: true },
  { time: '14:00', available: true },
  { time: '14:30', available: false },
  { time: '15:00', available: true },
  { time: '15:30', available: true },
  { time: '16:00', available: true },
  { time: '16:30', available: true },
  { time: '17:00', available: false },
  { time: '17:30', available: true },
  { time: '18:00', available: true },
  { time: '18:30', available: true },
])

const professionals = ref([
  { id: 1, name: 'Ana Martínez', role: 'Estilista Senior', rating: 4.9, image: '/placeholder.svg?height=112&width=112' },
  { id: 2, name: 'Carlos Rodríguez', role: 'Colorista', rating: 4.8, image: '/placeholder.svg?height=112&width=112' },
])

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
  selectedDate.value = date
}

const selectTime = (time) => {
  selectedTime.value = time
}

const formatSelectedDate = computed(() => {
  if (!selectedDate.value) return ''
  const date = new Date(selectedDate.value)
  return date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
})
</script>
