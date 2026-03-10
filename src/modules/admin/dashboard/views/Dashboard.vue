<script setup>
    import { ref } from 'vue'
    import {  LayoutDashboard, Calendar, Users, Settings, Bell, ChevronDown, DollarSign, TrendingUp, CalendarCheck, UserPlus, Plus, FileText, BarChart3 } from 'lucide-vue-next'
    import AdminAside from '@/layouts/admin/components/AdminAside.vue'
    import AdminNavMobile from '@/layouts/admin/components/AdminNavMobile.vue'
    import { RouterView } from 'vue-router'
import NavMovilAdmin from '../components/NavMovilAdmin.vue'

    


    const mobileNav = ref([
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: Calendar, label: 'Citas', active: false },
    { icon: Users, label: 'Clientes', active: false },
    { icon: Settings, label: 'Config', active: false },
    ])
    const openAsideMobile = ref(false);
    
    
</script>

<template>
  <div class="min-h-screen bg-[#FAFAFA]">
    <!-- Sidebar - Desktop -->
    <AdminAside v-model="openAsideMobile"  />

    <!-- Mobile Header -->
    <AdminNavMobile v-model="openAsideMobile" />

    

    <!-- Main Content -->
    <main class="lg:ml-64 p-4 sm:p-6 lg:p-8">
      
      <RouterView></RouterView>
    </main>
    

    

    <!-- Mobile Bottom Nav -->
    <!-- <nav class="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#D4A5A5]/20">
      <div class="flex justify-around py-3">
        <button v-for="item in mobileNav" :key="item.label" :class="['flex flex-col items-center gap-1', item.active ? 'text-[#C6A15B]' : 'text-[#2E2E2E]/50']">
          <component :is="item.icon" class="w-5 h-5" />
          <span class="text-xs">{{ item.label }}</span>
        </button>
      </div>
    </nav> -->
    
    
  </div>
</template>


