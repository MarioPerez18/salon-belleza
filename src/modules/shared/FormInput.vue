<script setup>
const model = defineModel();
</script>


<template>
    <input v-model="model" type="text" class="w-full px-4 py-3.5 bg-white border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30">
</template>