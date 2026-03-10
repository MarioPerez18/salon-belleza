<template>
  <!-- Updated to new color palette -->
  <div class="min-h-screen bg-[#FAFAFA] text-[#2E2E2E] flex items-center justify-center p-4">
    <div class="max-w-md w-full text-center">
      <!-- Success Animation -->
      <div class="relative w-32 h-32 mx-auto mb-8">
        <div class="absolute inset-0 bg-[#C6A15B]/20 rounded-full animate-ping"></div>
        <div class="relative w-full h-full bg-gradient-to-br from-[#D4A5A5] to-[#C6A15B] rounded-full flex items-center justify-center shadow-lg">
          <Check class="w-16 h-16 text-white" />
        </div>
      </div>

      <h1 class="text-3xl sm:text-4xl font-serif mb-4 text-[#2E2E2E]">Reserva Confirmada</h1>
      <p class="text-[#2E2E2E]/60 mb-8">Tu cita ha sido agendada exitosamente. Hemos enviado los detalles a tu correo electrónico.</p>

      <!-- Appointment Card -->
      <div class="bg-white border border-[#D4A5A5]/20 rounded-2xl p-6 mb-8 text-left shadow-sm">
        <div class="flex items-center gap-4 mb-6 pb-6 border-b border-[#D4A5A5]/20">
          <div class="w-16 h-16 rounded-xl overflow-hidden">
            <img src="" alt="Service" class="w-full h-full object-cover" />
          </div>
          <div>
            <h3 class="font-medium text-[#2E2E2E]">Mechas Balayage</h3>
            <p class="text-sm text-[#2E2E2E]/50">con Ana Martínez</p>
          </div>
        </div>

        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <Calendar class="w-5 h-5 text-[#C6A15B]" />
            <div>
              <p class="text-sm text-[#2E2E2E]/50">Fecha</p>
              <p class="font-medium text-[#2E2E2E]">Sábado, 18 de Enero 2026</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <Clock class="w-5 h-5 text-[#C6A15B]" />
            <div>
              <p class="text-sm text-[#2E2E2E]/50">Hora</p>
              <p class="font-medium text-[#2E2E2E]">10:30 AM</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <MapPin class="w-5 h-5 text-[#C6A15B]" />
            <div>
              <p class="text-sm text-[#2E2E2E]/50">Ubicación</p>
              <p class="font-medium text-[#2E2E2E]">Lumière Beauty - Centro</p>
            </div>
          </div>
        </div>

        <div class="mt-6 pt-6 border-t border-[#D4A5A5]/20 flex justify-between items-center">
          <div>
            <p class="text-sm text-[#2E2E2E]/50">Código de reserva</p>
            <p class="font-mono font-bold text-lg text-[#2E2E2E]">LUM-2026-0118</p>
          </div>
          <button class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
            <Copy class="w-5 h-5 text-[#C6A15B]" />
          </button>
        </div>
      </div>

      <!-- Actions -->
      <div class="space-y-3">
        <button class="w-full py-4 bg-[#C6A15B] hover:bg-[#b8944f] text-white rounded-full font-medium transition flex items-center justify-center gap-2 shadow-md">
          <CalendarPlus class="w-5 h-5" />
          Agregar al Calendario
        </button>
        <button class="w-full py-4 bg-white hover:bg-[#D4A5A5]/10 border border-[#D4A5A5]/30 text-[#2E2E2E] rounded-full font-medium transition">
          Ver Mis Citas
        </button>
        <button class="w-full py-4 text-[#2E2E2E]/60 hover:text-[#C6A15B] transition">
          Volver al Inicio
        </button>
      </div>
      <!-- Help -->
      <div class="mt-10 pt-8 border-t border-[#D4A5A5]/20">
        <p class="text-sm text-[#2E2E2E]/50 mb-2">¿Necesitas hacer cambios?</p>
        <p class="text-sm text-[#2E2E2E]/60">
          Puedes modificar o cancelar tu cita hasta 24 horas antes desde 
          <a href="#" class="text-[#C6A15B] hover:underline">Mis Citas</a> o llamando al 
          <a href="tel:+525512345678" class="text-[#C6A15B] hover:underline">55 1234 5678</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>

import { Check, Calendar, Clock, MapPin, Copy, CalendarPlus } from 'lucide-vue-next'
</script>
