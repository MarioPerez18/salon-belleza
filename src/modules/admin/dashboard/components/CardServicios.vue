<script setup>
import { Clock, MoreHorizontal, Edit, Copy, Trash2 } from 'lucide-vue-next';
import { ref, reactive, toRaw } from 'vue';
import { useAdminStore } from '../store/adminStore';
const adminStore = useAdminStore();
const servicios_cliente = ref([]);

const props = defineProps(['datos']);
const activeDropdown = defineModel('activeDropdown');
const editingService = defineModel('editingService');
const showServiceModal = defineModel('showServiceModal');
let serviceForm = defineModel('serviceForm');

const toggleDropdown = (id) => {
  activeDropdown.value = activeDropdown.value === id ? null : id
}

const openServiceModal = (service = null) => {
  editingService.value = service
  if (service) {
    serviceForm.name = service.name
    serviceForm.category = service.category
    serviceForm.description = service.description
    serviceForm.duration = service.duration
    serviceForm.price = service.price
    serviceForm.active = service.active
  } else {
    serviceForm.name = ''
    serviceForm.category = 'haircut'
    serviceForm.description = ''
    serviceForm.duration = ''
    serviceForm.price = ''
    serviceForm.active = true
  }
  activeDropdown.value = null
  showServiceModal.value = true
}

async function Servicios(){
    try{
        const response = await adminStore.traer_servicios();
        servicios_cliente.value = response;
        console.log(response);
    }catch(error){
        throw error;
    }
}

</script>


<template>
    <div 
        :key="datos.id"
        class="bg-white border border-[#D4A5A5]/10 rounded-2xl overflow-hidden hover:border-[#C6A15B]/30 hover:shadow-md transition shadow-sm"
    >
        <div class="aspect-video relative bg-[#D4A5A5]/10">
        <img :src="datos.image" :alt="datos.name" class="w-full h-full object-cover" />
        <div class="absolute top-3 right-3">
            <button @click="toggleServiceStatus(datos)" :class="[
            'px-2.5 py-1 rounded-full text-xs font-medium transition',
            datos.active ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'
            ]">
            {{ datos.active ? 'Activo' : 'Inactivo' }}
            </button>
        </div>
        </div>
        <div class="p-5">
        <div class="flex items-start justify-between mb-2">
            <h3 class="font-medium text-[#2E2E2E]">{{ datos.name }}</h3>
            <div class="relative">
            <button @click="toggleDropdown(datos.id)" class="p-1 hover:bg-[#D4A5A5]/10 rounded transition">
                <MoreHorizontal class="w-4 h-4 text-[#2E2E2E]/50" />
            </button>
            <!-- Dropdown Menu -->
            <div v-if="activeDropdown === datos.id" class="absolute right-30 top-0 w-40 bg-white border border-[#D4A5A5]/20 rounded-xl shadow-lg py-2 z-10">
                <button @click="openServiceModal(datos)" class="w-full px-4 py-2 text-left text-sm text-[#2E2E2E] hover:bg-[#D4A5A5]/10 flex items-center gap-2">
                <Edit class="w-4 h-4" /> Editar
                </button>
                <button @click="duplicateService(datos)" class="w-full px-4 py-2 text-left text-sm text-[#2E2E2E] hover:bg-[#D4A5A5]/10 flex items-center gap-2">
                <Copy class="w-4 h-4" /> Duplicar
                </button>
                <button @click="confirmDeleteService(datos)" class="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                <Trash2 class="w-4 h-4" /> Eliminar
                </button>
            </div>
            </div>
        </div>
        <p class="text-sm text-[#2E2E2E]/50 mb-4 line-clamp-2">{{ datos.description }}</p>
        <div class="flex items-center justify-between">
            <div class="flex items-center gap-2 text-sm text-[#2E2E2E]/60">
            <Clock class="w-4 h-4" />
            {{ datos.duration }}
            </div>
            <span class="text-[#C6A15B] font-semibold">${{ datos.price }}</span>
        </div>
        </div>
    </div>
</template>