<script setup>
import { ArrowLeft } from 'lucide-vue-next';

    const props = defineProps({
        pasos:{
            type: String
        },
        selecciona:{
            type: String
        }
    });

</script>

<template>
     <header class="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-[#D4A5A5]/20 shadow-sm">
      <div class="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <button class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
          <ArrowLeft class="w-5 h-5 text-[#2E2E2E]" />
        </button>
        <div class="text-center">
          <p class="text-xs text-[#2E2E2E]/50 uppercase tracking-wider">{{ props.pasos }}</p>
          <h1 class="font-serif text-lg text-[#2E2E2E]">{{ props.selecciona }}</h1>
        </div>
        <div class="w-9"></div>
      </div>
    </header>
</template>