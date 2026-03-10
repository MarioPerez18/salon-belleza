<script setup>
    import AppLogo from '@/modules/shared/AppLogo.vue';
import MyButton from '@/modules/shared/MyButton.vue';
import {  Menu } from 'lucide-vue-next'
    const mobileMenuOpen = defineModel();
</script>

<template>
    <nav class="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-sm border-b border-[#D4A5A5]/20 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 lg:h-20">
          <AppLogo />

          <!-- Desktop Menu -->
          <div class="hidden md:flex items-center gap-8">
            <a href="#" class="text-sm text-[#2E2E2E]/70 hover:text-[#C6A15B] transition">Inicio</a>
            <a href="#" class="text-sm text-[#2E2E2E]/70 hover:text-[#C6A15B] transition">Servicios</a>
            <a href="#" class="text-sm text-[#2E2E2E]/70 hover:text-[#C6A15B] transition">Nosotros</a>
            <a href="#" class="text-sm text-[#2E2E2E]/70 hover:text-[#C6A15B] transition">Contacto</a>
          </div>

          <div class="hidden md:flex items-center gap-4">
            <router-link to="auth/login" class="text-sm text-[#2E2E2E]/70 hover:text-[#C6A15B] transition">Iniciar Sesión</router-link>
            <MyButton color="primario">
              Reservar Cita
            </MyButton>
          </div>

          <!-- Mobile Menu Button -->
          <button class="md:hidden p-2 text-[#2E2E2E]" @click="mobileMenuOpen = !mobileMenuOpen">
            <Menu class="w-6 h-6" />
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" class="md:hidden bg-white border-t border-[#D4A5A5]/20">
        <div class="px-4 py-4 space-y-3">
          <a href="#" class="block py-2 text-[#2E2E2E]/70 hover:text-[#C6A15B]">Inicio</a>
          <a href="#" class="block py-2 text-[#2E2E2E]/70 hover:text-[#C6A15B]">Servicios</a>
          <a href="#" class="block py-2 text-[#2E2E2E]/70 hover:text-[#C6A15B]">Nosotros</a>
          <a href="#" class="block py-2 text-[#2E2E2E]/70 hover:text-[#C6A15B]">Contacto</a>
          <hr class="border-[#D4A5A5]/20" />
          <button class="w-full py-3 bg-[#C6A15B] text-white rounded-full font-medium">Reservar Cita</button>
        </div>
      </div>
    </nav>
</template>