<script setup>
    import { Sparkles, Menu, Bell } from 'lucide-vue-next'
    

    const openAsideMobile = defineModel();
</script>

<template>
    <header class="lg:hidden sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-[#D4A5A5]/20">
      <div class="px-4 py-4 flex items-center justify-between">
        <button @click="openAsideMobile = !openAsideMobile" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
          <Menu class="w-5 h-5 text-[#2E2E2E]" />
        </button>
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4A5A5] to-[#C6A15B] flex items-center justify-center">
            <Sparkles class="w-4 h-4 text-white" />
          </div>
          <span class="font-serif text-[#2E2E2E]">Lumière Admin</span>
        </div>
        <button class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition relative">
          <Bell class="w-5 h-5 text-[#2E2E2E]" />
          <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </div>
    </header>
</template>