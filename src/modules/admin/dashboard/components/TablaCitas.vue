<script setup>
import { 
  Eye, Edit2, Trash2
} from 'lucide-vue-next';
import { computed, ref } from 'vue';


const props = defineProps(['filteredAppointments']);
const selectedAppointment = defineModel();
const showDetailModal = defineModel('showDetailModal');
const isEditing = defineModel('isEditing');
const appointmentForm = defineModel('appointmentForm');
const showNewAppointmentModal = defineModel('showNewAppointmentModal')
const appointmentToDelete = defineModel('appointmentToDelete')
const showDeleteModal = defineModel('showDeleteModal')
const statusToChange = defineModel('statusToChange')
const showStatusModal = defineModel('showStatusModal')
const currentPage = ref(1)
const itemsPerPage = 10

// Funciones de citas
const viewAppointmentDetail = (apt) => {
  selectedAppointment.value = apt
  showDetailModal.value = true
}

const editAppointment = (apt) => {
  isEditing.value = true
  appointmentForm.value = {
    id: apt.id,
    client: apt.client,
    service: apt.service,
    date: '',
    time: apt.time,
    professional: apt.professional,
    notes: ''
  }
  showDetailModal.value = false
  showNewAppointmentModal.value = true
}

const confirmDeleteAppointment = (apt) => {
  appointmentToDelete.value = apt
  showDeleteModal.value = true
}

const openStatusDropdown = (apt) => {
  statusToChange.value = apt
  showStatusModal.value = true
}

const totalAppointments = computed(() => props.filteredAppointments.length)
const totalPages = computed(() => Math.ceil(totalAppointments.value / itemsPerPage))
const paginationStart = computed(() => (currentPage.value - 1) * itemsPerPage + 1)
const paginationEnd = computed(() => Math.min(currentPage.value * itemsPerPage, totalAppointments.value))
const visiblePages = computed(() => {
  const pages = []
  const start = Math.max(1, currentPage.value - 2)
  const end = Math.min(totalPages.value, start + 4)
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})
</script>


<template>
  <div class="bg-white border border-[#D4A5A5]/20 rounded-2xl overflow-hidden shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-[#D4A5A5]/20 bg-[#FAFAFA]">
                <th class="px-4 py-4 text-left text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider">Cliente</th>
                <th class="px-4 py-4 text-left text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider">Servicio</th>
                <th class="px-4 py-4 text-left text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider hidden sm:table-cell">Fecha</th>
                <th class="px-4 py-4 text-left text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider">Hora</th>
                <th class="px-4 py-4 text-left text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider hidden md:table-cell">Profesional</th>
                <th class="px-4 py-4 text-left text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider">Estado</th>
                <th class="px-4 py-4 text-right text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#D4A5A5]/10">
              <tr v-for="appointment in filteredAppointments" :key="appointment.id" class="hover:bg-[#D4A5A5]/5 transition">
                <td class="px-4 py-4">
                  <div class="flex items-center gap-3">
                    <img :src="appointment.clientImage" :alt="appointment.client" class="w-10 h-10 rounded-full object-cover border-2 border-[#D4A5A5]/20" />
                    <div>
                      <p class="font-medium text-[#2E2E2E]">{{ appointment.client }}</p>
                      <p class="text-xs text-[#2E2E2E]/50 sm:hidden">{{ appointment.date }}</p>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-4">
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 rounded-lg bg-[#D4A5A5]/10 flex items-center justify-center">
                      <component :is="appointment.serviceIcon" class="w-4 h-4 text-[#D4A5A5]" />
                    </div>
                    <span class="text-[#2E2E2E]">{{ appointment.service }}</span>
                  </div>
                </td>
                <td class="px-4 py-4 hidden sm:table-cell">
                  <span class="text-[#2E2E2E]">{{ appointment.date }}</span>
                </td>
                <td class="px-4 py-4">
                  <span class="text-[#2E2E2E] font-medium">{{ appointment.time }}</span>
                </td>
                <td class="px-4 py-4 hidden md:table-cell">
                  <div class="flex items-center gap-2">
                    <img :src="appointment.professionalImage" :alt="appointment.professional" class="w-8 h-8 rounded-full object-cover" />
                    <span class="text-[#2E2E2E]">{{ appointment.professional }}</span>
                  </div>
                </td>
                <td class="px-4 py-4">
                 
                  <button @click="openStatusDropdown(appointment)"
                    :class="[
                      'px-3 py-1 rounded-full text-xs font-medium transition hover:opacity-80',
                      appointment.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                      appointment.status === 'pending' ? 'bg-[#C6A15B]/20 text-[#C6A15B]' :
                      appointment.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-[#D4A5A5]/20 text-[#D4A5A5]'
                    ]">
                    {{ appointment.statusLabel }}
                  </button>
                </td>
                <td class="px-4 py-4 text-right">
                  <div class="flex items-center justify-end gap-1">
                  
                    <button @click="viewAppointmentDetail(appointment)" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition" title="Ver detalles">
                      <Eye class="w-4 h-4 text-[#2E2E2E]/60" />
                    </button>
                    <button @click="editAppointment(appointment)" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition" title="Editar">
                      <Edit2 class="w-4 h-4 text-[#2E2E2E]/60" />
                    </button>
                    <button @click="confirmDeleteAppointment(appointment)" class="p-2 hover:bg-red-50 rounded-lg transition" title="Cancelar">
                      <Trash2 class="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        
        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 py-4 border-t border-[#D4A5A5]/20">
          <p class="text-sm text-[#2E2E2E]/50">Mostrando {{ paginationStart }}-{{ paginationEnd }} de {{ totalAppointments }} citas</p>
          <div class="flex items-center gap-1">
            <button @click="prevPage" :disabled="currentPage === 1" 
                    :class="['px-3 py-1.5 text-sm rounded-lg transition', currentPage === 1 ? 'text-[#2E2E2E]/30 cursor-not-allowed' : 'hover:bg-[#D4A5A5]/10 text-[#2E2E2E]/60']">
              Anterior
            </button>
            <button v-for="page in visiblePages" :key="page" 
                    @click="goToPage(page)"
                    :class="['px-3 py-1.5 text-sm rounded-lg transition', currentPage === page ? 'bg-[#C6A15B] text-white' : 'hover:bg-[#D4A5A5]/10 text-[#2E2E2E]/60']">
              {{ page }}
            </button>
            <span v-if="totalPages > 5" class="px-2 text-[#2E2E2E]/40">...</span>
            <button v-if="totalPages > 5" @click="goToPage(totalPages)" 
                    :class="['px-3 py-1.5 text-sm rounded-lg transition', currentPage === totalPages ? 'bg-[#C6A15B] text-white' : 'hover:bg-[#D4A5A5]/10 text-[#2E2E2E]/60']">
              {{ totalPages }}
            </button>
            <button @click="nextPage" :disabled="currentPage === totalPages"
                    :class="['px-3 py-1.5 text-sm rounded-lg transition', currentPage === totalPages ? 'text-[#2E2E2E]/30 cursor-not-allowed' : 'hover:bg-[#D4A5A5]/10 text-[#2E2E2E]/60']">
              Siguiente
            </button>
          </div>
        </div>
      </div> 
</template>