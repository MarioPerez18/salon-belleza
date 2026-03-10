<script setup>
import { CalendarX } from 'lucide-vue-next'
const props = defineProps(['activeTab', 'upcomingAppointments', 'pastAppointments']);
</script>


<template>
    <div v-if="(activeTab === 'upcoming' && upcomingAppointments.length === 0) || (activeTab === 'past' && pastAppointments.length === 0)" 
        class="text-center py-16">
    <CalendarX class="w-16 h-16 text-[#D4A5A5]/50 mx-auto mb-4" />
    <h3 class="text-lg font-medium mb-2 text-[#2E2E2E]">No tienes citas {{ activeTab === 'upcoming' ? 'próximas' : 'pasadas' }}</h3>
    <p class="text-[#2E2E2E]/50 mb-6">{{ activeTab === 'upcoming' ? 'Reserva una cita y comienza tu experiencia de belleza' : 'Tus citas anteriores aparecerán aquí' }}</p>
    <button v-if="activeTab === 'upcoming'" class="px-6 py-3 bg-[#C6A15B] hover:bg-[#b8944f] text-white rounded-full font-medium transition shadow-md">
        Reservar Ahora
    </button>
    </div>
</template>