<script setup>

    import {  X } from 'lucide-vue-next'
    import { ref } from 'vue';


const showNewAppointmentModal = defineModel('showNewAppointmentModal');

   

const createAppointment = () => {
  showNewAppointmentModal.value = false
  showToastMessage('Cita creada exitosamente')
  newAppointment.value = { client: '', service: '', date: '', time: '', professional: '', notes: '' }
}

const editAppointment = () => {
  showAppointmentDetailModal.value = false
  showNewAppointmentModal.value = true
  if (selectedAppointment.value) {
    newAppointment.value.client = selectedAppointment.value.client
    newAppointment.value.service = selectedAppointment.value.service
  }
}

// Formularios
const newAppointment = ref({
  client: '',
  service: '',
  date: '',
  time: '',
  professional: '',
  notes: ''
})


const availableTimes = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00']

</script>

<template>
    <div v-if="showNewAppointmentModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showNewAppointmentModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-[#D4A5A5]/20">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-serif text-[#2E2E2E]">Nueva Cita</h2>
            <button @click="showNewAppointmentModal = false" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg">
              <X class="w-5 h-5 text-[#2E2E2E]" />
            </button>
          </div>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Cliente</label>
            <input v-model="newAppointment.client" type="text" placeholder="Nombre del cliente" 
                   class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E]" />
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Servicio</label>
            <select v-model="newAppointment.service" 
                    class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] bg-white">
              <option value="">Seleccionar servicio</option>
              <option value="corte">Corte y Peinado</option>
              <option value="color">Coloración</option>
              <option value="manicure">Manicure</option>
              <option value="facial">Tratamiento Facial</option>
              <option value="masaje">Masaje Relajante</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Fecha</label>
              <input v-model="newAppointment.date" type="date" 
                     class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E]" />
            </div>
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Hora</label>
              <select v-model="newAppointment.time" 
                      class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] bg-white">
                <option value="">Seleccionar hora</option>
                <option v-for="time in availableTimes" :key="time" :value="time">{{ time }}</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Profesional</label>
            <select v-model="newAppointment.professional" 
                    class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] bg-white">
              <option value="">Seleccionar profesional</option>
              <option value="ana">Ana López</option>
              <option value="carmen">Carmen Ruiz</option>
              <option value="elena">Elena Sánchez</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Notas</label>
            <textarea v-model="newAppointment.notes" rows="3" placeholder="Notas adicionales..."
                      class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] resize-none"></textarea>
          </div>
        </div>
        <div class="p-6 border-t border-[#D4A5A5]/20 flex gap-3">
          <button @click="showNewAppointmentModal = false" class="flex-1 py-3 border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
            Cancelar
          </button>
          <button @click="createAppointment" class="flex-1 py-3 bg-[#C6A15B] text-white rounded-xl hover:bg-[#b8944f] transition">
            Crear Cita
          </button>
        </div>
      </div>
    </div>
</template>