<template>
  <div class="min-h-screen bg-[#FAFAFA]">
   

    <!-- Main Content -->
    <main class="lg:ml-auto p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-2xl sm:text-3xl font-serif text-[#2E2E2E]">Horarios</h1>
          <p class="text-[#2E2E2E]/50">Configura los horarios del personal</p>
        </div>
        <button @click="showScheduleModal = true" class="flex items-center gap-2 px-4 py-2.5 bg-[#C6A15B] hover:bg-[#C6A15B]/90 text-white rounded-xl transition">
          <Plus class="w-4 h-4" />
          Agregar Horario
        </button>
      </div>

      <!-- Week Navigation -->
      <div class="flex items-center justify-between mb-6 bg-white border border-[#D4A5A5]/10 rounded-xl p-4 shadow-sm">
        <button @click="prevWeek" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
          <ChevronLeft class="w-5 h-5 text-[#2E2E2E]" />
        </button>
        <h2 class="text-lg font-medium text-[#2E2E2E]">{{ currentWeekLabel }}</h2>
        <button @click="nextWeek" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
          <ChevronRight class="w-5 h-5 text-[#2E2E2E]" />
        </button>
      </div>

      <!-- Staff Schedule Grid -->
      <div class="bg-white border border-[#D4A5A5]/10 rounded-2xl overflow-hidden shadow-sm">
        <!-- Header Row -->
        <div class="grid grid-cols-8 border-b border-[#D4A5A5]/10 bg-[#FAFAFA]">
          <div class="p-4 text-sm font-medium text-[#2E2E2E]/50">Personal</div>
          <div v-for="day in weekDays" :key="day.short" class="p-4 text-center border-l border-[#D4A5A5]/10">
            <p class="text-xs text-[#2E2E2E]/50">{{ day.short }}</p>
            <p class="font-medium text-[#2E2E2E]">{{ day.date }}</p>
          </div>
        </div>

        <!-- Staff Rows -->
        <div v-for="staff in staffSchedule" :key="staff.id" class="grid grid-cols-8 border-b border-[#D4A5A5]/10 last:border-b-0 hover:bg-[#D4A5A5]/5 transition">
          <div class="p-4 flex items-center gap-3">
            <img :src="staff.image" :alt="staff.name" class="w-8 h-8 rounded-full object-cover" />
            <div class="hidden sm:block">
              <p class="font-medium text-sm text-[#2E2E2E]">{{ staff.name }}</p>
              <p class="text-xs text-[#2E2E2E]/50">{{ staff.role }}</p>
            </div>
          </div>
          <div v-for="(schedule, index) in staff.schedule" :key="index" 
               class="p-2 border-l border-[#D4A5A5]/10 flex items-center justify-center">
            <button 
              v-if="schedule" 
              @click="editScheduleSlot(staff, index, schedule)"
              :class="['px-2 py-1 rounded text-xs font-medium text-center cursor-pointer hover:opacity-80 transition', schedule.type === 'work' ? 'bg-[#C6A15B]/20 text-[#C6A15B]' : 'bg-[#D4A5A5]/20 text-[#D4A5A5]']"
            >
              {{ schedule.hours }}
            </button>
            <button v-else @click="addScheduleSlot(staff, index)" class="text-[#2E2E2E]/20 text-xs hover:text-[#C6A15B] hover:bg-[#C6A15B]/10 px-2 py-1 rounded transition">
              + Agregar
            </button>
          </div>
        </div>
      </div>

      <!-- Legend -->
      <div class="flex flex-wrap items-center gap-6 mt-6">
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded bg-[#C6A15B]/20"></div>
          <span class="text-sm text-[#2E2E2E]/60">Horario laboral</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded bg-[#D4A5A5]/20"></div>
          <span class="text-sm text-[#2E2E2E]/60">Medio tiempo</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded bg-[#2E2E2E]/5 border border-[#D4A5A5]/20"></div>
          <span class="text-sm text-[#2E2E2E]/60">Día libre</span>
        </div>
      </div>

      <!-- Business Hours -->
      <div class="mt-8 bg-white border border-[#D4A5A5]/10 rounded-2xl p-6 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-medium text-[#2E2E2E]">Horario del Salón</h2>
          <button @click="showBusinessHoursModal = true" class="text-sm text-[#C6A15B] hover:underline">Editar</button>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="hours in businessHours" :key="hours.day" class="p-4 bg-[#FAFAFA] rounded-xl">
            <p class="text-sm text-[#2E2E2E]/50 mb-1">{{ hours.day }}</p>
            <p class="font-medium text-[#2E2E2E]">{{ hours.hours }}</p>
          </div>
        </div>
      </div>
    </main>

    <!-- Mobile Bottom Nav -->
    <!-- <nav class="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#D4A5A5]/20 z-30">
      <div class="flex justify-around py-3">
        <button v-for="item in mobileNav" :key="item.label" :class="['flex flex-col items-center gap-1', item.active ? 'text-[#C6A15B]' : 'text-[#2E2E2E]/50']">
          <component :is="item.icon" class="w-5 h-5" />
          <span class="text-xs">{{ item.label }}</span>
        </button>
      </div>
    </nav> -->
    <NavMovilAdmin 
    :datos="mobileNav"
    />

    <!-- Schedule Modal -->
    <div v-if="showScheduleModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showScheduleModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div class="p-6 border-b border-[#D4A5A5]/20">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-serif text-[#2E2E2E]">{{ editingSlot ? 'Editar Horario' : 'Nuevo Horario' }}</h2>
            <button @click="showScheduleModal = false" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg">
              <X class="w-5 h-5 text-[#2E2E2E]" />
            </button>
          </div>
        </div>
        <div class="p-6 space-y-5">
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Empleado</label>
            <select v-model="scheduleForm.staffId" class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] outline-none">
              <option v-for="staff in staffSchedule" :key="staff.id" :value="staff.id">{{ staff.name }}</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Hora inicio</label>
              <input v-model="scheduleForm.startTime" type="time" class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] outline-none" />
            </div>
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Hora fin</label>
              <input v-model="scheduleForm.endTime" type="time" class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] outline-none" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Tipo</label>
            <div class="flex gap-3">
              <button @click="scheduleForm.type = 'work'" :class="['flex-1 py-3 rounded-xl transition', scheduleForm.type === 'work' ? 'bg-[#C6A15B] text-white' : 'bg-[#FAFAFA] border border-[#D4A5A5]/30 text-[#2E2E2E]']">
                Completo
              </button>
              <button @click="scheduleForm.type = 'half'" :class="['flex-1 py-3 rounded-xl transition', scheduleForm.type === 'half' ? 'bg-[#D4A5A5] text-white' : 'bg-[#FAFAFA] border border-[#D4A5A5]/30 text-[#2E2E2E]']">
                Medio tiempo
              </button>
            </div>
          </div>
        </div>
        <div class="p-6 border-t border-[#D4A5A5]/20 flex gap-3">
          <button v-if="editingSlot" @click="removeScheduleSlot" class="px-4 py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition">
            Eliminar
          </button>
          <button @click="showScheduleModal = false" class="flex-1 px-4 py-3 bg-white border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
            Cancelar
          </button>
          <button @click="saveSchedule" class="flex-1 px-4 py-3 bg-[#C6A15B] text-white rounded-xl hover:bg-[#C6A15B]/90 transition">
            Guardar
          </button>
        </div>
      </div>
    </div>

    <!-- Business Hours Modal -->
    <div v-if="showBusinessHoursModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showBusinessHoursModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div class="p-6 border-b border-[#D4A5A5]/20">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-serif text-[#2E2E2E]">Horario del Salón</h2>
            <button @click="showBusinessHoursModal = false" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg">
              <X class="w-5 h-5 text-[#2E2E2E]" />
            </button>
          </div>
        </div>
        <div class="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          <div v-for="(hours, index) in editableBusinessHours" :key="index" class="flex items-center gap-4">
            <span class="w-32 text-sm text-[#2E2E2E]">{{ hours.day }}</span>
            <input v-model="hours.hours" type="text" class="flex-1 px-3 py-2 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-lg text-[#2E2E2E] text-sm focus:border-[#C6A15B] outline-none" />
          </div>
        </div>
        <div class="p-6 border-t border-[#D4A5A5]/20 flex gap-3">
          <button @click="showBusinessHoursModal = false" class="flex-1 px-4 py-3 bg-white border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
            Cancelar
          </button>
          <button @click="saveBusinessHours" class="flex-1 px-4 py-3 bg-[#C6A15B] text-white rounded-xl hover:bg-[#C6A15B]/90 transition">
            Guardar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { Sparkles, LayoutDashboard, Calendar, Scissors, Clock, CreditCard, Users, Settings, LogOut, Menu, Bell, X, Plus, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import NavMovilAdmin from '../components/NavMovilAdmin.vue'

const mobileMenuOpen = ref(false)
const showScheduleModal = ref(false)
const showBusinessHoursModal = ref(false)
const editingSlot = ref(null)
const currentWeekOffset = ref(0)

const scheduleForm = reactive({
  staffId: 1,
  startTime: '09:00',
  endTime: '18:00',
  type: 'work',
  dayIndex: 0
})

const sidebarItems = ref([
  { icon: LayoutDashboard, label: 'Dashboard', href: '#', active: false },
  { icon: Calendar, label: 'Citas', href: '#', active: false },
  { icon: Scissors, label: 'Servicios', href: '#', active: false },
  { icon: Clock, label: 'Horarios', href: '#', active: true },
  { icon: CreditCard, label: 'Pagos', href: '#', active: false },
  { icon: Users, label: 'Clientes', href: '#', active: false },
  { icon: Settings, label: 'Configuración', href: '#', active: false },
])

const mobileNav = ref([
  { icon: LayoutDashboard, label: 'Dashboard', active: false },
  { icon: Calendar, label: 'Citas', active: false },
  { icon: Clock, label: 'Horarios', active: true },
  { icon: Settings, label: 'Config', active: false },
])

const weekDays = computed(() => {
  const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
  const baseDate = 13 + (currentWeekOffset.value * 7)
  return days.map((short, i) => ({ short, date: String(baseDate + i) }))
})

const currentWeekLabel = computed(() => {
  const start = 13 + (currentWeekOffset.value * 7)
  const end = start + 6
  return `${start} - ${end} Enero 2026`
})

const prevWeek = () => { currentWeekOffset.value-- }
const nextWeek = () => { currentWeekOffset.value++ }

const staffSchedule = ref([
  {
    id: 1, name: 'Ana Martínez', role: 'Estilista Senior',
    image: '/placeholder.svg?height=64&width=64',
    schedule: [
      { hours: '9-18', type: 'work' }, { hours: '9-18', type: 'work' }, null,
      { hours: '9-18', type: 'work' }, { hours: '9-18', type: 'work' }, { hours: '9-14', type: 'half' }, null
    ]
  },
  {
    id: 2, name: 'Carlos Rodríguez', role: 'Colorista',
    image: '/placeholder.svg?height=64&width=64',
    schedule: [
      { hours: '10-19', type: 'work' }, { hours: '10-19', type: 'work' }, { hours: '10-19', type: 'work' },
      null, { hours: '10-19', type: 'work' }, { hours: '10-19', type: 'work' }, null
    ]
  },
  {
    id: 3, name: 'Laura Sánchez', role: 'Manicurista',
    image: '/placeholder.svg?height=64&width=64',
    schedule: [
      { hours: '9-17', type: 'work' }, null, { hours: '9-17', type: 'work' },
      { hours: '9-17', type: 'work' }, { hours: '9-17', type: 'work' }, { hours: '9-14', type: 'half' }, null
    ]
  },
])

const businessHours = ref([
  { day: 'Lunes - Viernes', hours: '9:00 AM - 8:00 PM' },
  { day: 'Sábado', hours: '9:00 AM - 6:00 PM' },
  { day: 'Domingo', hours: '10:00 AM - 4:00 PM' },
  { day: 'Días Festivos', hours: 'Cerrado' },
])

const editableBusinessHours = ref([...businessHours.value])

const addScheduleSlot = (staff, dayIndex) => {
  editingSlot.value = null
  scheduleForm.staffId = staff.id
  scheduleForm.dayIndex = dayIndex
  scheduleForm.startTime = '09:00'
  scheduleForm.endTime = '18:00'
  scheduleForm.type = 'work'
  showScheduleModal.value = true
}

const editScheduleSlot = (staff, dayIndex, schedule) => {
  editingSlot.value = { staff, dayIndex }
  scheduleForm.staffId = staff.id
  scheduleForm.dayIndex = dayIndex
  const [start, end] = schedule.hours.split('-')
  scheduleForm.startTime = `${start.padStart(2, '0')}:00`
  scheduleForm.endTime = `${end.padStart(2, '0')}:00`
  scheduleForm.type = schedule.type
  showScheduleModal.value = true
}

const saveSchedule = () => {
  const staff = staffSchedule.value.find(s => s.id === scheduleForm.staffId)
  if (staff) {
    const startHour = scheduleForm.startTime.split(':')[0].replace(/^0/, '')
    const endHour = scheduleForm.endTime.split(':')[0].replace(/^0/, '')
    staff.schedule[scheduleForm.dayIndex] = {
      hours: `${startHour}-${endHour}`,
      type: scheduleForm.type
    }
  }
  showScheduleModal.value = false
}

const removeScheduleSlot = () => {
  if (editingSlot.value) {
    editingSlot.value.staff.schedule[editingSlot.value.dayIndex] = null
  }
  showScheduleModal.value = false
}

const saveBusinessHours = () => {
  businessHours.value = [...editableBusinessHours.value]
  showBusinessHoursModal.value = false
}
</script>
