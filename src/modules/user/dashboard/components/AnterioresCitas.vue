<script setup>
const props = defineProps(['datos', 'activeTab']);
</script>

<template>
     <div v-if="activeTab === 'past'" class="py-3">
        <div 
          :key="datos.id"
          class="bg-white border border-[#D4A5A5]/20 rounded-2xl p-5 shadow-sm"
        >
          <div class="flex flex-col sm:flex-row sm:items-center gap-4">
            <div class="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 opacity-70">
              <img :src="datos.image" :alt="datos.service" class="w-full h-full object-cover" />
            </div>
            
            <div class="flex-1 min-w-0">
              <h3 class="font-medium mb-2 text-[#2E2E2E]">{{ datos.service }}</h3>
              <div class="flex flex-wrap items-center gap-4 text-sm text-[#2E2E2E]/50">
                <span class="flex items-center gap-1">
                  <Calendar class="w-4 h-4" />
                  {{ datos.date }}
                </span>
                <span class="flex items-center gap-1">
                  <User class="w-4 h-4" />
                  {{ datos.professional }}
                </span>
                <span class="text-[#C6A15B] font-medium">
                  {{ datos.price }}
                </span>
              </div>
              
              <!-- Rating -->
              <div v-if="datos.rated" class="flex items-center gap-1 mt-2">
                <Star v-for="i in 5" :key="i" class="w-4 h-4" :class="i <= datos.rating ? 'text-[#C6A15B] fill-[#C6A15B]' : 'text-[#D4A5A5]/30'" />
              </div>
            </div>
            
            <div class="flex sm:flex-col gap-2">
              <button v-if="!datos.rated" class="flex-1 sm:flex-none px-4 py-2 bg-[#C6A15B] hover:bg-[#b8944f] text-white rounded-lg text-sm font-medium transition">
                Calificar
              </button>
              <button class="flex-1 sm:flex-none px-4 py-2 border border-[#D4A5A5]/30 hover:border-[#C6A15B] text-[#2E2E2E] rounded-lg text-sm font-medium transition">
                Reservar Otra
              </button>
            </div>
          </div>
        </div>
      </div>
</template>