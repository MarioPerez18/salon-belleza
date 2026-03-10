<script setup>
 
    import { Sparkles, LayoutDashboard, Calendar, Scissors, Clock, CreditCard, Users, Settings, LogOut } from 'lucide-vue-next'
    import { ref } from 'vue';
    import AdminNavLink from './AdminNavLink.vue';
   
    
    const sidebarItems = ref([
        { icon: LayoutDashboard, label: 'Dashboard', href: '#', active: true },
        { icon: Calendar, label: 'Citas', href: '#', active: false },
        { icon: Scissors, label: 'Servicios', href: '#', active: false },
        { icon: Clock, label: 'Horarios', href: '#', active: false },
        { icon: CreditCard, label: 'Pagos', href: '#', active: false },
        { icon: Users, label: 'Clientes', href: '#', active: false },
        { icon: Settings, label: 'Configuración', href: '#', active: false },
    ])

const openAsideMobile = defineModel();
</script>

<template>
    <!-- Sidebar - Desktop -->
    <aside :class="openAsideMobile? '' : 'hidden'" class="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-[#D4A5A5]/20  lg:block shadow-sm z-50">
      <div class="p-6">
        <div class="flex items-center gap-3 mb-8">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4A5A5] to-[#C6A15B] flex items-center justify-center">
            <Sparkles class="w-5 h-5 text-white" />
          </div>
          <div>
            <p class="font-serif text-lg text-[#2E2E2E]">Lumière</p>
            <p class="text-xs text-[#2E2E2E]/50">Admin Panel</p>
          </div>
        </div>

        <nav class="space-y-1">
          <AdminNavLink 
            :to="{
                name: 'admin.dashboard.home'
            }">
            <component :is="LayoutDashboard" class="w-5 h-5" />
            Dashboard
          </AdminNavLink>
          <AdminNavLink 
            :to="{
                name: 'admin.dashboard.citas'
            }">
            <component :is="Calendar" class="w-5 h-5" />
            Citas
          </AdminNavLink>
          <AdminNavLink 
            :to="{
                name: 'admin.dashboard.servicios'
            }">
            <component :is="Scissors" class="w-5 h-5" />
            Servicios
          </AdminNavLink>
          <AdminNavLink 
            :to="{
                name: 'admin.dashboard.horarios'
            }">
            <component :is="Clock" class="w-5 h-5" />
            Horarios
          </AdminNavLink>
          <AdminNavLink 
            :to="{
                name: 'admin.dashboard.pagos'
            }">
            <component :is="CreditCard" class="w-5 h-5" />
            Pagos
          </AdminNavLink>
          <AdminNavLink 
            :to="{
                name: 'admin.dashboard'
            }">
            <component :is="Users" class="w-5 h-5" />
            Clientes
          </AdminNavLink>
          <AdminNavLink 
            :to="{
                name: 'admin.dashboard.perfil'
            }">
            <component :is="Settings" class="w-5 h-5" />
            Perfil
          </AdminNavLink>
          
        </nav>
      </div>


      <div class="absolute bottom-0 left-0 right-0 p-6 border-t border-[#D4A5A5]/20">
        <div class="flex items-center gap-3">
          <img src="" alt="Admin" class="w-10 h-10 rounded-full object-cover" />
          <div class="flex-1 min-w-0">
            <p class="font-medium text-[#2E2E2E] truncate">Admin User</p>
            <p class="text-xs text-[#2E2E2E]/50 truncate">admin@lumiere.com</p>
          </div>
          <button class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
            <LogOut class="w-4 h-4 text-[#2E2E2E]/50" />
          </button>
        </div>
      </div>
    </aside>
</template>