<script setup>
    import {  X } from 'lucide-vue-next'
    import { ref } from 'vue';
    
    const showNewClientModal = defineModel();

    const newClient = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  notes: ''
})
</script>


<template>
    <div v-if="showNewClientModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showNewClientModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-lg">
        <div class="p-6 border-b border-[#D4A5A5]/20">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-serif text-[#2E2E2E]">Nuevo Cliente</h2>
            <button @click="showNewClientModal = false" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg">
              <X class="w-5 h-5 text-[#2E2E2E]" />
            </button>
          </div>
        </div>
        <div class="p-6 space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Nombre</label>
              <input v-model="newClient.firstName" type="text" placeholder="Nombre" 
                     class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E]" />
            </div>
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Apellido</label>
              <input v-model="newClient.lastName" type="text" placeholder="Apellido" 
                     class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E]" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Email</label>
            <input v-model="newClient.email" type="email" placeholder="correo@ejemplo.com" 
                   class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E]" />
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Teléfono</label>
            <input v-model="newClient.phone" type="tel" placeholder="+52 55 1234 5678" 
                   class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E]" />
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Notas</label>
            <textarea v-model="newClient.notes" rows="2" placeholder="Alergias, preferencias..."
                      class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] resize-none"></textarea>
          </div>
        </div>
        <div class="p-6 border-t border-[#D4A5A5]/20 flex gap-3">
          <button @click="showNewClientModal = false" class="flex-1 py-3 border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
            Cancelar
          </button>
          <button @click="createClient" class="flex-1 py-3 bg-[#C6A15B] text-white rounded-xl hover:bg-[#b8944f] transition">
            Crear Cliente
          </button>
        </div>
      </div>
    </div>
</template>