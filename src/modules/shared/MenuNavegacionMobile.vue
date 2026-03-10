<script setup>
import {  Calendar, User, Home, Heart } from 'lucide-vue-next'
</script>

<template>
    <nav class="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-[#D4A5A5]/20 sm:hidden">
      <div class="flex justify-around py-3">
        <button class="flex flex-col items-center gap-1 text-[#2E2E2E]/50">
          <Home class="w-5 h-5" />
          <span class="text-xs">Inicio</span>
        </button>
        <button class="flex flex-col items-center gap-1 text-[#C6A15B]">
          <Calendar class="w-5 h-5" />
          <span class="text-xs">Citas</span>
        </button>
        <button class="flex flex-col items-center gap-1 text-[#2E2E2E]/50">
          <Heart class="w-5 h-5" />
          <span class="text-xs">Favoritos</span>
        </button>
        <button class="flex flex-col items-center gap-1 text-[#2E2E2E]/50">
          <User class="w-5 h-5" />
          <span class="text-xs">Perfil</span>
        </button>
      </div>
    </nav>
</template>