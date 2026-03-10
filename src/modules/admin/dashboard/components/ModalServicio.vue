<script setup>
import FormInput from '@/modules/shared/FormInput.vue';
import { X } from 'lucide-vue-next'
import { useAdminStore } from '../store/adminStore';

const showServiceModal = defineModel();
const serviceForm = defineModel('serviceForm');
const categories = defineModel('categories');
const editingService = defineModel('editingService');
const adminStore = useAdminStore();

async function guardarServicio(){
  try{
    const response = await adminStore.crear_servicio(serviceForm.value);
    showServiceModal.value = false;
    Swal.fire({
      title: 'Servicio Creado!',
      text: response,
      icon: 'success',
      confirmButtonText: 'Continuar'
    });
  }catch(error){
    throw error;
  }
}
</script>


<template>
    <div v-if="showServiceModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showServiceModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-[#D4A5A5]/20">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-serif text-[#2E2E2E]">{{ editingService ? 'Editar Servicio' : 'Nuevo Servicio' }}</h2>
            <button @click="showServiceModal = false" class="cursor-pointer p-2 hover:bg-[#D4A5A5]/10 rounded-lg">
              <X class="w-5 h-5 text-[#2E2E2E]" />
            </button>
          </div>
        </div>
        <form @submit.prevent="guardarServicio">
          <div class="p-6 space-y-5">
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Nombre del servicio</label>
              <FormInput v-model="serviceForm.nombre" type="text"  placeholder="Ej: Corte de cabello" />
            </div>
            <!-- <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Categoría</label>
              <select v-model="serviceForm.category" class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none">
                <option v-for="cat in categories.filter(c => c.id !== 'all')" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
              </select>
            </div> -->
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Descripción</label>
              <textarea v-model="serviceForm.descripcion" rows="3" class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none resize-none" placeholder="Describe el servicio..."></textarea>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Precio</label>
                <input v-model="serviceForm.precio" type="number" class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none" placeholder="0" />
              </div>
              <div>
                <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Duración</label>
                <input v-model="serviceForm.duracion_minutos" type="text" class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none" placeholder="Ej: 45 min" />
              </div>
            </div>
            <div class="flex items-center justify-between p-4 bg-[#FAFAFA] rounded-xl">
              <span class="text-sm font-medium text-[#2E2E2E]">Servicio activo</span>
              <button @click="serviceForm.is_active = !serviceForm.is_active" :class="['w-12 h-6 rounded-full transition relative', serviceForm.active ? 'bg-[#C6A15B]' : 'bg-[#D4A5A5]/30']">
                <span :class="['absolute top-1 w-4 h-4 bg-white rounded-full transition shadow', serviceForm.active ? 'right-1' : 'left-1']"></span>
              </button>
            </div>
          </div>
          <div class="p-6 border-t border-[#D4A5A5]/20 flex gap-3">
            <button @click="showServiceModal = false" class="cursor-pointer flex-1 px-4 py-3 bg-white border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
              Cancelar
            </button>
            <button  type="submit" class="cursor-pointer flex-1 px-4 py-3 bg-[#C6A15B] text-white rounded-xl hover:bg-[#C6A15B]/90 transition">
              {{ editingService ? 'Guardar Cambios' : 'Crear Servicio' }}
            </button>
          </div> 
        </form>
       
      </div>
    </div>
</template>