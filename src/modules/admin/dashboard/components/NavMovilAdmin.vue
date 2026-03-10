<script setup>
const props = defineProps(['datos']);
console.log(props.datos);
</script>

<template>
    <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-[#D4A5A5]/20 lg:hidden z-40">
      <div class="flex items-center justify-around py-2">
        <a v-for="item in datos" :key="item.label" :href="item.href"
           @click.prevent="setMobileNav(item)"
           :class="[
             'flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition',
             item.active ? 'text-[#C6A15B]' : 'text-[#2E2E2E]/50'
           ]">
          <component :is="item.icon" class="w-5 h-5" />
          <span class="text-xs">{{ item.label }}</span>
        </a>
      </div>
    </nav>
</template>