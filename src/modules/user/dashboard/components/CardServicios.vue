<script setup>
import { Clock, Check } from 'lucide-vue-next'
import { ref } from 'vue';
const props = defineProps(['datos']);
const selectedService = defineModel();
</script>

<template>
     <div 
          @click="selectedService = datos.id"
          :class="[
            'relative p-5 rounded-2xl border cursor-pointer transition-all shadow-sm',
            selectedService === datos.id 
              ? 'bg-[#C6A15B]/10 border-[#C6A15B]' 
              : 'bg-white border-[#D4A5A5]/20 hover:border-[#C6A15B]/50'
          ]"
        >
          <div class="flex gap-4">
            <div class="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
              <img :src="datos.image" :alt="datos.name" class="w-full h-full object-cover" />
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <h3 class="font-medium text-[#2E2E2E]">{{ datos.name }}</h3>
                <div :class="[
                  'w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition',
                  selectedService === datos.id ? 'border-[#C6A15B] bg-[#C6A15B]' : 'border-[#D4A5A5]/50'
                ]">
                  <Check v-if="selectedService === datos.id" class="w-3 h-3 text-white" />
                </div>
              </div>
              <p class="text-sm text-[#2E2E2E]/50 mt-1 line-clamp-2">{{ datos.description }}</p>
              <div class="flex items-center justify-between mt-3">
                <div class="flex items-center gap-2 text-sm text-[#2E2E2E]/50">
                  <Clock class="w-4 h-4" />
                  <span>{{ datos.duration }}</span>
                </div>
                <span class="text-[#C6A15B] font-semibold">${{ datos.price }}</span>
              </div>
            </div>
          </div>
        </div>

</template>