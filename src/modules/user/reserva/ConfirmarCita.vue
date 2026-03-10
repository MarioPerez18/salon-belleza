<template>
  <!-- Updated to new color palette -->
  <div class="min-h-screen bg-[#FAFAFA] text-[#2E2E2E]">
    <!-- Header -->
   <HeaderReserva :pasos="tercerPaso" :selecciona="confirmarCita" />

    <!-- Progress Bar -->
    <div class="max-w-5xl mx-auto px-4 py-4">
      <div class="flex gap-2">
        <div class="flex-1 h-1 rounded-full bg-[#C6A15B]"></div>
        <div class="flex-1 h-1 rounded-full bg-[#C6A15B]"></div>
        <div class="flex-1 h-1 rounded-full bg-[#C6A15B]"></div>
        <div class="flex-1 h-1 rounded-full bg-[#D4A5A5]/30"></div>
      </div>
    </div>

    <main class="max-w-2xl mx-auto px-4 pb-32">
      <!-- Appointment Summary Card -->
      <div class="bg-white border border-[#D4A5A5]/20 rounded-2xl p-6 mb-6 shadow-sm">
        <h2 class="text-lg font-medium mb-6 text-[#2E2E2E]">Resumen de tu Cita</h2>
        
        <!-- Service -->
        <div class="flex items-start gap-4 mb-6 pb-6 border-b border-[#D4A5A5]/20">
          <div class="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
            <img src="" alt="Service" class="w-full h-full object-cover" />
          </div>
          <div class="flex-1">
            <h3 class="font-medium text-[#2E2E2E]">Mechas Balayage</h3>
            <p class="text-sm text-[#2E2E2E]/50 mt-1">Técnica de mechas naturales y graduales</p>
            <div class="flex items-center gap-4 mt-2">
              <span class="flex items-center gap-1 text-sm text-[#2E2E2E]/50">
                <Clock class="w-4 h-4" /> 3 hrs
              </span>
              <span class="text-[#C6A15B] font-semibold">$2,500</span>
            </div>
          </div>
        </div>
        
        <!-- Professional -->
        <div class="flex items-center gap-4 mb-6 pb-6 border-b border-[#D4A5A5]/20">
          <img src="" alt="Professional" class="w-12 h-12 rounded-full object-cover" />
          <div>
            <p class="text-sm text-[#2E2E2E]/50">Atendido por</p>
            <p class="font-medium text-[#2E2E2E]">Ana Martínez</p>
          </div>
        </div>
        
        <!-- Date & Time -->
        <div class="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-[#D4A5A5]/20">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-[#D4A5A5]/20 flex items-center justify-center">
              <Calendar class="w-5 h-5 text-[#C6A15B]" />
            </div>
            <div>
              <p class="text-sm text-[#2E2E2E]/50">Fecha</p>
              <p class="font-medium text-[#2E2E2E]">Sábado, 18 Enero</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-[#D4A5A5]/20 flex items-center justify-center">
              <Clock class="w-5 h-5 text-[#C6A15B]" />
            </div>
            <div>
              <p class="text-sm text-[#2E2E2E]/50">Hora</p>
              <p class="font-medium text-[#2E2E2E]">10:30 AM</p>
            </div>
          </div>
        </div>
        
        <!-- Location -->
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-lg bg-[#D4A5A5]/20 flex items-center justify-center flex-shrink-0">
            <MapPin class="w-5 h-5 text-[#C6A15B]" />
          </div>
          <div>
            <p class="text-sm text-[#2E2E2E]/50">Ubicación</p>
            <p class="font-medium text-[#2E2E2E]">Lumière Beauty - Sucursal Centro</p>
            <p class="text-sm text-[#2E2E2E]/50 mt-1">Av. Principal 123, Col. Centro</p>
          </div>
        </div>
      </div>

      <!-- Notes -->
      <div class="mb-6">
        <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Notas adicionales (opcional)</label>
        <textarea 
          v-model="notes"
          rows="3"
          placeholder="¿Alguna preferencia o indicación especial?"
          class="w-full px-4 py-3 bg-white border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30 resize-none"
        ></textarea>
      </div>

      <!-- Policies -->
      <div class="bg-[#C6A15B]/10 border border-[#C6A15B]/30 rounded-xl p-4 mb-6">
        <div class="flex gap-3">
          <AlertCircle class="w-5 h-5 text-[#C6A15B] flex-shrink-0 mt-0.5" />
          <div>
            <p class="font-medium text-[#C6A15B] mb-1">Política de Cancelación</p>
            <p class="text-sm text-[#2E2E2E]/60">
              Puedes cancelar o reprogramar tu cita hasta 24 horas antes sin cargo. 
              Cancelaciones tardías pueden generar un cargo del 50%.
            </p>
          </div>
        </div>
      </div>

      <!-- Promo Code -->
      <div class="flex gap-3 mb-6">
        <input 
          type="text" 
          v-model="promoCode"
          placeholder="Código promocional"
          class="flex-1 px-4 py-3 bg-white border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30"
        />
        <button class="px-6 py-3 border border-[#C6A15B] text-[#C6A15B] rounded-xl hover:bg-[#C6A15B]/10 transition font-medium">
          Aplicar
        </button>
      </div>

      <!-- Price Summary -->
      <div class="bg-white border border-[#D4A5A5]/20 rounded-2xl p-6 shadow-sm">
        <div class="space-y-3">
          <div class="flex justify-between text-[#2E2E2E]">
            <span class="text-[#2E2E2E]/60">Subtotal</span>
            <span>$2,500.00</span>
          </div>
          <div class="flex justify-between text-[#2E2E2E]">
            <span class="text-[#2E2E2E]/60">IVA (16%)</span>
            <span>$400.00</span>
          </div>
          <div class="flex justify-between text-green-600">
            <span>Descuento nuevo cliente</span>
            <span>-$290.00</span>
          </div>
          <div class="border-t border-[#D4A5A5]/20 pt-3 flex justify-between text-lg font-semibold">
            <span class="text-[#2E2E2E]">Total</span>
            <span class="text-[#C6A15B]">$2,610.00</span>
          </div>
        </div>
      </div>
    </main>

    <!-- Bottom Bar -->
    <div class="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-[#D4A5A5]/20 p-4">
      <div class="max-w-2xl mx-auto flex items-center justify-between gap-4">
        <div>
          <p class="text-sm text-[#2E2E2E]/50">Total a pagar</p>
          <p class="text-xl font-semibold text-[#C6A15B]">$2,610.00</p>
        </div>
        <button class="px-8 py-3.5 bg-[#C6A15B] hover:bg-[#b8944f] text-white rounded-full font-medium transition shadow-md">
          Proceder al Pago
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ArrowLeft, Clock, Calendar, MapPin, AlertCircle } from 'lucide-vue-next'
import HeaderReserva from '@/modules/shared/HeaderReserva.vue';

const notes = ref('')
const promoCode = ref('')

const tercerPaso = "Paso 3 de 4";
const confirmarCita = "Confirmar Cita";
</script>
