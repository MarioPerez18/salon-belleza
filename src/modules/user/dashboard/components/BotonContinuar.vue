<script setup>
    const props = defineProps(['selectedServiceData']);
    const selectedService = defineModel();
</script>


<template>
    <div class="max-w-5xl mx-auto flex items-center justify-between gap-4">
        <div v-if="selectedServiceData">
          <p class="text-sm text-[#2E2E2E]/50">Seleccionado</p>
          <p class="font-medium text-[#2E2E2E]">{{ selectedServiceData.name }}</p>
        </div>
        <div v-else class="text-[#2E2E2E]/50">Selecciona un servicio</div>
        <button
          :disabled="!selectedService"
          :class="[
            'px-8 py-3.5 rounded-full font-medium transition',
            selectedService 
              ? 'bg-[#C6A15B] hover:bg-[#b8944f] text-white shadow-md' 
              : 'bg-[#D4A5A5]/20 text-[#2E2E2E]/30 cursor-not-allowed'
          ]"
        >
          Continuar
        </button>
      </div>
</template>