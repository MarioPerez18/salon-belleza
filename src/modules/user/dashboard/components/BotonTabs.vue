<script setup>
const props = defineProps(['datos']);
const activeTab = defineModel();
</script>

<template>
    <button 
        :key="datos.id"
        @click="activeTab = datos.id"
        :class="[
        'px-5 py-2.5 rounded-full text-sm font-medium transition',
        activeTab === datos.id 
            ? 'bg-[#C6A15B] text-white' 
            : 'bg-white border border-[#D4A5A5]/30 text-[#2E2E2E]/70 hover:bg-[#D4A5A5]/10'
        ]"
    >
        {{ datos.name }} ({{ datos.count }})
    </button>
</template>