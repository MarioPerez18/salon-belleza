<script setup>
const showFilters = defineModel();
const filterStatus = defineModel('filterStatus');
const filterPrice = defineModel('filterPrice');

const resetFilters = () => {
  filterStatus.value = 'all'
  filterPrice.value = 'all'
}
</script>


<template>
    <div v-if="showFilters" class="bg-white border border-[#D4A5A5]/10 rounded-2xl p-5 mb-6 shadow-sm">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Estado</label>
            <select v-model="filterStatus" class="w-full px-4 py-2.5 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none">
              <option value="all">Todos</option>
              <option value="active">Activos</option>
              <option value="inactive">Inactivos</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Precio</label>
            <select v-model="filterPrice" class="w-full px-4 py-2.5 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none">
              <option value="all">Todos</option>
              <option value="low">$0 - $500</option>
              <option value="medium">$500 - $1500</option>
              <option value="high">$1500+</option>
            </select>
          </div>
          <div class="flex items-end">
            <button @click="resetFilters" class="px-4 py-2.5 text-[#2E2E2E]/60 hover:text-[#2E2E2E] transition">
              Limpiar filtros
            </button>
          </div>
        </div>
      </div>
</template>