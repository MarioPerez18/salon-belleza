<script setup>
import { useAuthStore } from '@/modules/auth/store/authStore';
import { Plus } from 'lucide-vue-next';
import { ref } from 'vue';
const authStore = useAuthStore();

const openDropDown = ref(false);
</script>

<template>
    <header class="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-[#D4A5A5]/20 shadow-sm">
      <div class="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 class="text-xl font-serif text-[#2E2E2E]">Mis Citas</h1>
        <div class="flex gap-3">
          <RouterLink to="reservar"  class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
          <Plus class="w-5 h-5 text-[#C6A15B] cursor-pointer" />
          </RouterLink>
          <div class="cuenta relative">
            <button @click="openDropDown = !openDropDown" type="button" class=" hover:bg-[#C6A15B] hover:text-white transition cursor-pointer border border-solid border-[#C6A15B] px-4 py-1 rounded-2xl">Mi perfil</button>
            <div v-if="openDropDown" class="absolute max-w-52 bg-white  w-100 rounded-lg p-2 border border-solid border-[#C6A15B] top-11 end-0">
              <ul>
                <li class="p-2 hover:bg-[#C6A15B] hover:text-white transition cursor-pointer">
                  <RouterLink to="perfil">
                    Ver Perfil
                  </RouterLink>
                </li>
                <li class="p-2  hover:bg-[#C6A15B] hover:text-white transition  cursor-pointer" @click="authStore.logout()">Cerrar Sesion</li>
              </ul>
            </div>
          </div>
        </div>  
      </div>
    </header>
</template>