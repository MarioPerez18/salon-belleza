<script setup>
import { X } from 'lucide-vue-next'

let showNewAppointmentModal = defineModel('showNewAppointmentModal')
let appointmentForm = defineModel('appointmentForm')
const props = defineProps(['services', 'availableTimes'])



const closeAppointmentModal = () => {
  showNewAppointmentModal.value = false
//   isEditing.value = false
//   appointmentForm.value = { id: null, client: '', service: '', date: '', time: '', professional: '', notes: '' }
}
</script>


<template>
    <div  v-if="showNewAppointmentModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="closeAppointmentModal"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-[#D4A5A5]/20">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-serif text-[#2E2E2E]">{{ 'Editar Cita' }}</h2>
            <button @click="closeAppointmentModal" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg">
              <X class="w-5 h-5 text-[#2E2E2E]" />
            </button>
          </div>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Cliente *</label>
            <input v-model="appointmentForm.client" type="text" placeholder="Nombre del cliente" 
                   class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E]" />
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Servicio *</label>
            <select v-model="appointmentForm.service" 
                    class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] bg-white">
              <option value="">Seleccionar servicio</option>
              <option v-for="service in services" :key="service" :value="service">{{ service }}</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Fecha *</label>
              <input v-model="appointmentForm.date" type="date" 
                     class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E]" />
            </div>
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Hora *</label>
              <select v-model="appointmentForm.time" 
                      class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] bg-white">
                <option value="">Seleccionar hora</option>
                <option v-for="time in availableTimes" :key="time" :value="time">{{ time }}</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Profesional *</label>
            <select v-model="appointmentForm.professional" 
                    class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] bg-white">
              <option value="">Seleccionar profesional</option>
              <option v-for="pro in professionals" :key="pro" :value="pro">{{ pro }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Notas</label>
            <textarea v-model="appointmentForm.notes" rows="3" placeholder="Notas adicionales..."
                      class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] resize-none"></textarea>
          </div>
        </div>
        <div class="p-6 border-t border-[#D4A5A5]/20 flex gap-3">
          <button @click="closeAppointmentModal" class="flex-1 py-3 border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
            Cancelar
          </button>
          <button @click="saveAppointment" class="flex-1 py-3 bg-[#C6A15B] text-white rounded-xl hover:bg-[#b8944f] transition">
            {{ 'Guardar Cambios' }}
          </button>
        </div>
      </div>
    </div>
</template>