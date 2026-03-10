<script setup>
    import { LayoutDashboard, Calendar, Users, Settings,  DollarSign, TrendingUp, CalendarCheck, UserPlus, Plus, FileText, BarChart3 } from 'lucide-vue-next'
    import { ref } from 'vue'
    import DropDownCalendario from '../components/DropDownCalendario.vue'
    import DropDownNotificaciones from '../components/DropDownNotificaciones.vue'
    import HeaderDashboard from '../components/HeaderDashboard.vue'
    import ModalNuevaCita from '../components/ModalNuevaCita.vue'
import Dashboard from './Dashboard.vue'
import ModalNuevoCliente from '../components/ModalNuevoCliente.vue'
import NavMovilAdmin from '../components/NavMovilAdmin.vue'
    

    const stats = ref([
    { icon: CalendarCheck, label: 'Citas Hoy', value: '18', change: '+3', changeColor: 'text-green-600', bgColor: 'bg-[#D4A5A5]/20', iconColor: 'text-[#C6A15B]' },
    { icon: DollarSign, label: 'Ingresos Hoy', value: '$8,540', change: '+15%', changeColor: 'text-green-600', bgColor: 'bg-green-100', iconColor: 'text-green-600' },
    { icon: UserPlus, label: 'Nuevos Clientes', value: '7', change: '+2', changeColor: 'text-green-600', bgColor: 'bg-blue-100', iconColor: 'text-blue-600' },
    { icon: TrendingUp, label: 'Ocupación', value: '85%', change: '+5%', changeColor: 'text-green-600', bgColor: 'bg-[#C6A15B]/20', iconColor: 'text-[#C6A15B]' },
    ])

    const todayAppointments = ref([
    { id: 1, client: 'María García', service: 'Mechas Balayage', time: '09:00', professional: 'Ana M.', status: 'confirmed', clientImage: '' },
    { id: 2, client: 'Sofía López', service: 'Corte + Secado', time: '10:30', professional: 'Carlos R.', status: 'in-progress', clientImage: '' },
    { id: 3, client: 'Andrea Ruiz', service: 'Manicure Gel', time: '11:00', professional: 'Laura S.', status: 'pending', clientImage: '' },
    { id: 4, client: 'Carmen Torres', service: 'Keratina', time: '14:00', professional: 'Ana M.', status: 'confirmed', clientImage: '' },
    ])

    const quickActions = ref([
  { icon: Plus, label: 'Nueva Cita', action: 'newAppointment' },
  { icon: UserPlus, label: 'Nuevo Cliente', action: 'newClient' },
  { icon: FileText, label: 'Generar Reporte', action: 'generateReport' },
  { icon: BarChart3, label: 'Ver Estadísticas', action: 'viewStats' },
])

    const openCalendar = ref(false);
    const openNotificacion = ref(false);
    const selectedDate = ref(new Date());

    const showNewClientModal = ref(false);
    const showNewAppointmentModal = ref(false);

    const executeQuickAction = (action) => {
    switch (action.action) {
      case 'newAppointment':
        showNewAppointmentModal.value = true
        break
      case 'newClient':
        showNewClientModal.value = true
        break
      case 'generateReport':
        showToastMessage('Generando reporte...')
        break
      case 'viewStats':
        showToastMessage('Abriendo estadísticas...')
        break
    }
  }

   const mobileNav = ref([
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: Calendar, label: 'Citas', active: false },
    { icon: Users, label: 'Clientes', active: false },
    { icon: Settings, label: 'Config', active: false },
    ])

</script>

<template>

    <DropDownCalendario v-model:openCalendar="openCalendar"
    v-model:selectedDate="selectedDate" />
    <DropDownNotificaciones v-model:openNotificacion="openNotificacion" />
    
    <!-- Header -->
      <HeaderDashboard v-model:openCalendar="openCalendar"
       v-model:openNotificacion="openNotificacion"
       v-model:selectedDate="selectedDate" />
      

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div v-for="stat in stats" :key="stat.label" class="bg-white border border-[#D4A5A5]/10 rounded-2xl p-5 shadow-sm">
          <div class="flex items-center justify-between mb-3">
            <div :class="['w-10 h-10 rounded-xl flex items-center justify-center', stat.bgColor]">
              <component :is="stat.icon" :class="['w-5 h-5', stat.iconColor]" />
            </div>
            <span :class="['text-sm font-medium', stat.changeColor]">{{ stat.change }}</span>
          </div>
          <p class="text-2xl font-semibold mb-1 text-[#2E2E2E]">{{ stat.value }}</p>
          <p class="text-sm text-[#2E2E2E]/50">{{ stat.label }}</p>
        </div>
      </div>

      <div class="grid lg:grid-cols-3 gap-6">
        <!-- Today's Appointments -->
        <div class="lg:col-span-2 bg-white border border-[#D4A5A5]/10 rounded-2xl shadow-sm">
          <div class="p-5 border-b border-[#D4A5A5]/10 flex items-center justify-between">
            <h2 class="font-medium text-[#2E2E2E]">Citas de Hoy</h2>
            <button class="text-sm text-[#C6A15B] hover:underline transition">Ver todas</button>
          </div>
          <div class="divide-y divide-[#D4A5A5]/10">
            <div v-for="apt in todayAppointments" :key="apt.id" class="p-4 flex items-center gap-4 hover:bg-[#D4A5A5]/5 transition">
              <img :src="apt.clientImage" :alt="apt.client" class="w-10 h-10 rounded-full object-cover" />
              <div class="flex-1 min-w-0">
                <p class="font-medium text-[#2E2E2E] truncate">{{ apt.client }}</p>
                <p class="text-sm text-[#2E2E2E]/50 truncate">{{ apt.service }}</p>
              </div>
              <div class="text-right">
                <p class="text-sm font-medium text-[#2E2E2E]">{{ apt.time }}</p>
                <p class="text-xs text-[#2E2E2E]/50">{{ apt.professional }}</p>
              </div>
              <span :class="[
                'px-2.5 py-1 rounded-full text-xs font-medium hidden sm:inline',
                apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 
                apt.status === 'in-progress' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
              ]">
                {{ apt.status === 'confirmed' ? 'Confirmada' : apt.status === 'in-progress' ? 'En curso' : 'Pendiente' }}
              </span>
            </div>
          </div>
        </div>

        <!-- Revenue -->
        <div class="bg-white border border-[#D4A5A5]/10 rounded-2xl p-5 shadow-sm">
          <h2 class="font-medium text-[#2E2E2E] mb-4">Ingresos del Mes</h2>
          <div class="aspect-square flex items-center justify-center">
            <div class="text-center">
              <p class="text-4xl font-serif text-[#C6A15B] mb-2">$124,500</p>
              <p class="text-sm text-[#2E2E2E]/50">Total del mes</p>
              <p class="text-sm text-green-600 mt-2">+12.5% vs mes anterior</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
       <!-- <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
        
        <button v-for="action in quickActions" :key="action.label" 
                @click="executeQuickAction(action)"
                class="flex flex-col items-center gap-3 p-5 bg-white border border-[#D4A5A5]/10 rounded-2xl hover:bg-[#D4A5A5]/5 hover:border-[#C6A15B]/30 transition shadow-sm">
          <component :is="action.icon" class="w-6 h-6 text-[#C6A15B]" />
          <span class="text-sm text-[#2E2E2E]">{{ action.label }}</span>
        </button>
      </div> -->

      <div>
        <ModalNuevaCita v-model:showNewAppointmentModal = "showNewAppointmentModal" />
        <ModalNuevoCliente v-model="showNewClientModal" />
      </div>

      <NavMovilAdmin 
     :datos="mobileNav"
    />
</template>