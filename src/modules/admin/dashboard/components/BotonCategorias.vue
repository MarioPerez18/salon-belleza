<script setup>
const props = defineProps(['datos']);
const selectedCategory = defineModel();
</script>

<template>
     <button 
          :key="datos.id"
          @click="selectedCategory = datos.id"
          :class="[
            'cursor-pointer flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition',
            selectedCategory === datos.id 
              ? 'bg-[#C6A15B] text-white' 
              : 'bg-white border border-[#D4A5A5]/30 text-[#2E2E2E]/70 hover:bg-[#D4A5A5]/10'
          ]"
        >
          {{ datos.name }}
    </button>
</template>