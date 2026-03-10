<script setup>
import { Calendar, Clock, User } from 'lucide-vue-next';
const props = defineProps(['datos', 'activeTab']);
</script>

<template>
    <div v-if="activeTab === 'upcoming'" class="py-3">
        <div 
          :key="datos.id"
          class="bg-white border border-[#D4A5A5]/20 rounded-2xl p-5 hover:border-[#C6A15B]/30 transition shadow-sm"
        >
          <div class="flex flex-col sm:flex-row sm:items-center gap-4">
            <div class="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
              <img :src="datos.image" :alt="datos.service" class="w-full h-full object-cover" />
            </div>
            
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2 mb-2">
                <h3 class="font-medium text-[#2E2E2E]">{{ datos.service }}</h3>
                <span :class="[
                  'px-3 py-1 rounded-full text-xs font-medium',
                  datos.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-[#C6A15B]/20 text-[#C6A15B]'
                ]">
                  {{ datos.status === 'confirmed' ? 'Confirmada' : 'Pendiente' }}
                </span>
              </div>
              
              <div class="flex flex-wrap items-center gap-4 text-sm text-[#2E2E2E]/60">
                <span class="flex items-center gap-1">
                  <Calendar class="w-4 h-4" />
                  {{ datos.date }}
                </span>
                <span class="flex items-center gap-1">
                  <Clock class="w-4 h-4" />
                  {{ datos.time }}
                </span>
                <span class="flex items-center gap-1">
                  <User class="w-4 h-4" />
                  {{ datos.professional }}
                </span>
              </div>
            </div>
            
            <div class="flex sm:flex-col gap-2 sm:gap-2">
              <button class="flex-1 sm:flex-none px-4 py-2 bg-[#C6A15B] hover:bg-[#b8944f] text-white rounded-lg text-sm font-medium transition">
                Ver Detalles
              </button>
              <button class="flex-1 sm:flex-none px-4 py-2 border border-[#D4A5A5]/30 hover:border-[#C6A15B] text-[#2E2E2E] rounded-lg text-sm font-medium transition">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      </div>
</template>