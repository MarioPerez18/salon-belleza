<template>
  <!-- Updated to new color palette -->
  <div class="min-h-screen bg-[#FAFAFA] text-[#2E2E2E]">
    <!-- Header -->
    <HeaderReserva :pasos="primerPaso" :selecciona="seleccionaServicio" />

    <!-- Progress Bar -->
    <div class="max-w-5xl mx-auto px-4 py-4">
      <div class="flex gap-2">
        <div class="flex-1 h-1 rounded-full bg-[#C6A15B]"></div>
        <div class="flex-1 h-1 rounded-full bg-[#D4A5A5]/30"></div>
        <div class="flex-1 h-1 rounded-full bg-[#D4A5A5]/30"></div>
        <div class="flex-1 h-1 rounded-full bg-[#D4A5A5]/30"></div>
      </div>
    </div>

    <main class="max-w-5xl mx-auto px-4 pb-32">
      <!-- Categories -->
      <div class="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-8">
        <BotonCategorias
          v-for="category in categories"
          :datos="category"
          v-model="selectedCategory"
        />
      </div>

      <!-- Services Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <CardServicios 
          v-for="service in filteredServices" 
          :key="service.id" 
          :datos="service"
          v-model="selectedService"
        />
      </div>
    </main>

    <!-- Bottom Bar -->
    <div class="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-[#D4A5A5]/20 p-4">
      <BotonContinuar 
        :selectedServiceData="selectedServiceData"
        v-model="selectedService"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import HeaderReserva from '@/modules/shared/HeaderReserva.vue'
import CardServicios from '../dashboard/components/CardServicios.vue'
import BotonContinuar from '../dashboard/components/BotonContinuar.vue'
import BotonCategorias from '../dashboard/components/BotonCategorias.vue'

const categories = ref([
  { id: 'all', name: 'Todos' },
  { id: 'haircut', name: 'Cortes' },
  { id: 'color', name: 'Coloración' },
  { id: 'treatment', name: 'Tratamientos' },
  { id: 'makeup', name: 'Maquillaje' },
  { id: 'nails', name: 'Uñas' },
])

const services = ref([
  { id: 1, category: 'haircut', name: 'Corte de Cabello Mujer', description: 'Corte personalizado con lavado y secado incluido', duration: '45 min', price: 450, image: '/placeholder.svg?height=160&width=160' },
  { id: 2, category: 'haircut', name: 'Corte de Cabello Hombre', description: 'Corte clásico o moderno con acabado profesional', duration: '30 min', price: 250, image: '/placeholder.svg?height=160&width=160' },
  { id: 3, category: 'color', name: 'Coloración Completa', description: 'Tinte profesional con productos de alta calidad', duration: '2 hrs', price: 1200, image: '/placeholder.svg?height=160&width=160' },
  { id: 4, category: 'color', name: 'Mechas Balayage', description: 'Técnica de mechas naturales y graduales', duration: '3 hrs', price: 2500, image: '/placeholder.svg?height=160&width=160' },
  { id: 5, category: 'treatment', name: 'Keratina Brasileña', description: 'Tratamiento alisador de larga duración', duration: '2.5 hrs', price: 2800, image: '/placeholder.svg?height=160&width=160' },
  { id: 6, category: 'treatment', name: 'Hidratación Profunda', description: 'Mascarilla nutritiva para cabello dañado', duration: '1 hr', price: 600, image: '/placeholder.svg?height=160&width=160' },
  { id: 7, category: 'makeup', name: 'Maquillaje Social', description: 'Maquillaje para eventos y ocasiones especiales', duration: '1 hr', price: 800, image: '/placeholder.svg?height=160&width=160' },
  { id: 8, category: 'nails', name: 'Manicure Gel', description: 'Aplicación de esmalte en gel con diseño', duration: '1 hr', price: 400, image: '/placeholder.svg?height=160&width=160' },
])

const selectedCategory = ref('all')
const selectedService = ref(null)

const filteredServices = computed(() => {
  if (selectedCategory.value === 'all') return services.value
  return services.value.filter(s => s.category === selectedCategory.value)
})

const selectedServiceData = computed(() => {
  return services.value.find(s => s.id === selectedService.value)
})

const primerPaso = "Paso 1 de 4";
const seleccionaServicio = "Selecciona un Servicio";
</script>
