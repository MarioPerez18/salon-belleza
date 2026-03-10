<script setup>
    import {  Calendar, Bell, ChevronDown } from 'lucide-vue-next'
    import { ref, computed } from 'vue';
    

    const openCalendar = defineModel('openCalendar');
    const openNotificacion = defineModel('openNotificacion');
    const selectedDate = defineModel('selectedDate');

    

    const selectedDateLabel = computed(() => {
      const today = new Date();
      if (selectedDate.value.toDateString() === today.toDateString()) {
        return 'Hoy'
      }
      console.log("entra");
      return selectedDate.value.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
  })

  

  
</script>

<template>
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-2xl sm:text-3xl font-serif text-[#2E2E2E]">Dashboard</h1>
          <p class="text-[#2E2E2E]/50">Bienvenido de nuevo, aquí está el resumen de hoy</p>
        </div>
        <div class="flex items-center gap-3">
          <button @click="openCalendar = !openCalendar" class="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-white border border-[#D4A5A5]/30 rounded-xl hover:bg-[#D4A5A5]/10 transition text-[#2E2E2E]">
            <Calendar class="w-4 h-4" />
            {{ selectedDateLabel }}
            <ChevronDown class="w-4 h-4" />
          </button>
          <button @click="openNotificacion = !openNotificacion" class="p-2.5 bg-white border border-[#D4A5A5]/30 rounded-xl hover:bg-[#D4A5A5]/10 transition relative">
            <Bell class="w-5 h-5 text-[#2E2E2E]" />
            <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </div>
</template>