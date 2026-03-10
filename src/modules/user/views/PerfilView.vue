<template>
  <!-- Updated to new color palette -->
  <div class="min-h-screen bg-[#FAFAFA] text-[#2E2E2E] pb-20 sm:pb-0">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-[#D4A5A5]/20 shadow-sm">
      <div class="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 class="text-xl font-serif text-[#2E2E2E]">Mi Perfil</h1>
        <button class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
          <Settings class="w-5 h-5 text-[#2E2E2E]" />
        </button>
      </div>
    </header>

    <main class="max-w-3xl mx-auto px-4 py-6">
      <!-- Profile Card -->
      <div class="bg-white border border-[#D4A5A5]/20 rounded-2xl p-6 mb-6 shadow-sm">
        <div class="flex flex-col sm:flex-row items-center gap-6">
          <div class="relative">
            <img src="" alt="Profile" class="w-24 h-24 rounded-full object-cover" />
            <button class="absolute bottom-0 right-0 p-2 bg-[#C6A15B] rounded-full hover:bg-[#b8944f] transition">
              <Camera class="w-4 h-4 text-white" />
            </button>
          </div>
          <div class="text-center sm:text-left">
            <h2 class="text-2xl font-serif mb-1 text-[#2E2E2E]">Mario Perez</h2>
            <p class="text-[#2E2E2E]/60">marrio.perez@gmail.com</p>
            <div class="flex items-center justify-center sm:justify-start gap-2 mt-3">
              <span class="px-3 py-1 bg-[#C6A15B]/20 text-[#C6A15B] rounded-full text-sm font-medium">Cliente VIP</span>
              <span class="text-sm text-[#2E2E2E]/50">Desde 2024</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-3 gap-4 mb-6">
        <div class="bg-white border border-[#D4A5A5]/20 rounded-xl p-4 text-center shadow-sm">
          <p class="text-2xl font-semibold text-[#C6A15B]">24</p>
          <p class="text-sm text-[#2E2E2E]/50">Citas</p>
        </div>
        <div class="bg-white border border-[#D4A5A5]/20 rounded-xl p-4 text-center shadow-sm">
          <p class="text-2xl font-semibold text-[#C6A15B]">1,250</p>
          <p class="text-sm text-[#2E2E2E]/50">Puntos</p>
        </div>
        <div class="bg-white border border-[#D4A5A5]/20 rounded-xl p-4 text-center shadow-sm">
          <p class="text-2xl font-semibold text-[#C6A15B]">$12.5K</p>
          <p class="text-sm text-[#2E2E2E]/50">Gastado</p>
        </div>
      </div>

      <!-- Personal Info -->
      <div class="bg-white border border-[#D4A5A5]/20 rounded-2xl mb-6 shadow-sm">
        <div class="p-4 border-b border-[#D4A5A5]/20 flex items-center justify-between">
          <h3 class="font-medium text-[#2E2E2E]">Información Personal</h3>
          <button class="text-[#C6A15B] text-sm hover:underline transition">Editar</button>
        </div>
        <div class="p-4 space-y-4">
          <div class="flex items-center gap-4">
            <User class="w-5 h-5 text-[#D4A5A5]" />
            <div>
              <p class="text-sm text-[#2E2E2E]/50">Nombre completo</p>
              <p class="text-[#2E2E2E]">Mario Perez Ramirezz</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <Mail class="w-5 h-5 text-[#D4A5A5]" />
            <div>
              <p class="text-sm text-[#2E2E2E]/50">Correo electrónico</p>
              <p class="text-[#2E2E2E]">mario.perez@email.com</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <Phone class="w-5 h-5 text-[#D4A5A5]" />
            <div>
              <p class="text-sm text-[#2E2E2E]/50">Teléfono</p>
              <p class="text-[#2E2E2E]">+52 55 1234 5678</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <CalendarDays class="w-5 h-5 text-[#D4A5A5]" />
            <div>
              <p class="text-sm text-[#2E2E2E]/50">Fecha de nacimiento</p>
              <p class="text-[#2E2E2E]">25 de agosto, 1999</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Menu Options -->
      <div class="bg-white border border-[#D4A5A5]/20 rounded-2xl overflow-hidden mb-6 shadow-sm">
        <button v-for="item in menuItems" :key="item.label" 
                class="w-full flex items-center gap-4 p-4 hover:bg-[#D4A5A5]/5 transition border-b border-[#D4A5A5]/20 last:border-b-0">
          <component :is="item.icon" class="w-5 h-5 text-[#D4A5A5]" />
          <span class="flex-1 text-left text-[#2E2E2E]">{{ item.label }}</span>
          <ChevronRight class="w-5 h-5 text-[#D4A5A5]/50" />
        </button>
      </div>

      <!-- Logout -->
      <button class="w-full flex items-center justify-center gap-2 p-4 text-red-500 hover:bg-red-50 rounded-xl transition">
        <LogOut class="w-5 h-5" />
        Cerrar Sesión
      </button>
    </main>

    <!-- Bottom Navigation -->
    <MenuNavegacionMobile />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Settings, Camera, User, Mail, Phone, CalendarDays, CreditCard, Bell, Shield, Gift, HelpCircle, ChevronRight, LogOut } from 'lucide-vue-next'
import { useRoute } from 'vue-router';
import MenuNavegacionMobile from '@/modules/shared/MenuNavegacionMobile.vue';

const menuItems = ref([
  { icon: CreditCard, label: 'Métodos de Pago' },
  { icon: Bell, label: 'Notificaciones' },
  { icon: Shield, label: 'Privacidad y Seguridad' },
  { icon: Gift, label: 'Programa de Lealtad' },
  { icon: HelpCircle, label: 'Ayuda y Soporte' },
])

const route = useRoute();
console.log(route.params.usuario);
</script>
