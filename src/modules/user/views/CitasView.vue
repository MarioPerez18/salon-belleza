<script setup>
import { ref } from 'vue'

import { RouterLink } from 'vue-router'
import ProximasCitas from '../dashboard/components/ProximasCitas.vue'
import AnterioresCitas from '../dashboard/components/AnterioresCitas.vue'
import SinCitas from '../dashboard/components/SinCitas.vue'
import BotonTabs from '../dashboard/components/BotonTabs.vue'
import MenuNavegacionMobile from '@/modules/shared/MenuNavegacionMobile.vue'
import HeaderCitas from '../dashboard/components/HeaderCitas.vue'

const activeTab = ref('upcoming')

const tabs = ref([
  { id: 'upcoming', name: 'Próximas', count: 2 },
  { id: 'past', name: 'Anteriores', count: 5 },
])

const upcomingAppointments = ref([
  {
    id: 1,
    service: 'Mechas Balayage',
    date: 'Sábado, 18 Enero',
    time: '10:30 AM',
    professional: 'Fulanita Martínez',
    status: 'confirmed',
    image: '/placeholder.svg?height=160&width=160'
  },
  {
    id: 2,
    service: 'Manicure Gel',
    date: 'Lunes, 20 Enero',
    time: '3:00 PM',
    professional: 'Fulanita Sánchez',
    status: 'pending',
    image: '/placeholder.svg?height=160&width=160'
  },
])

const pastAppointments = ref([
  {
    id: 3,
    service: 'Corte de Cabello',
    date: '5 Enero 2026',
    professional: 'Carlos Rodríguez',
    price: '$450',
    rated: true,
    rating: 5,
    image: '/placeholder.svg?height=160&width=160'
  },
  {
    id: 4,
    service: 'Hidratación Profunda',
    date: '28 Diciembre 2025',
    professional: 'Fulanita Martínez',
    price: '$600',
    rated: false,
    rating: 0,
    image: '/placeholder.svg?height=160&width=160'
  },
])


</script>


<template>
  <!-- Updated to new color palette -->
  <div class="min-h-screen bg-[#FAFAFA] text-[#2E2E2E]">
    <!-- Header -->
    <HeaderCitas />

    <main class="max-w-5xl mx-auto px-4 py-6">
      <!-- Tabs -->
      <div class="flex gap-2 mb-8">
        <BotonTabs 
         v-for="tab in tabs" 
         :datos="tab"
        v-model="activeTab"
        />
      </div>

      <!-- Upcoming Appointments -->
      <ProximasCitas 
       v-for="appointment in upcomingAppointments" 
       :datos="appointment"
       :activeTab="activeTab"
      />

      <!-- Past Appointments -->
       <AnterioresCitas 
         v-for="appointment in pastAppointments" 
          :datos="appointment"
         :activeTab="activeTab"
       />
      

      <!-- Empty State -->
      <SinCitas 
        :activeTab="activeTab"
        :upcomingAppointments="upcomingAppointments"
        :pastAppointments="pastAppointments"
      />
    </main>

    <!-- Bottom Navigation -->
    <MenuNavegacionMobile />
  </div>
</template>

