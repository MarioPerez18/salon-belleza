<script setup>

    const openNotificacion = defineModel('openNotificacion');
    import {  Calendar, DollarSign, UserPlus, X } from 'lucide-vue-next'
    import { ref } from 'vue';

    const notifications = ref([
        { id: 1, message: 'Nueva cita agendada por María García', time: 'Hace 5 min', read: false, icon: Calendar, bgColor: 'bg-[#D4A5A5]/20', iconColor: 'text-[#D4A5A5]' },
        { id: 2, message: 'Pago recibido de $1,200', time: 'Hace 15 min', read: false, icon: DollarSign, bgColor: 'bg-green-100', iconColor: 'text-green-600' },
        { id: 3, message: 'Nuevo cliente registrado', time: 'Hace 1 hora', read: false, icon: UserPlus, bgColor: 'bg-blue-100', iconColor: 'text-blue-600' },
        { id: 4, message: 'Cita cancelada por Laura M.', time: 'Hace 2 horas', read: true, icon: X, bgColor: 'bg-red-100', iconColor: 'text-red-500' },
    ])

</script>

<template>
     <div v-if="openNotificacion" class="fixed top-16 right-4 lg:right-8 z-50 w-80 bg-white border border-[#D4A5A5]/20 rounded-2xl shadow-xl">
      <div class="p-4 border-b border-[#D4A5A5]/20 flex items-center justify-between">
        <h3 class="font-medium text-[#2E2E2E]">Notificaciones</h3>
        <button @click="markAllAsRead" class="text-xs text-[#C6A15B] hover:underline">Marcar todo leído</button>
      </div>
      <div class="max-h-80 overflow-y-auto divide-y divide-[#D4A5A5]/10">
        <div v-for="notif in notifications" :key="notif.id" 
             :class="['p-4 hover:bg-[#D4A5A5]/5 transition cursor-pointer', !notif.read && 'bg-[#C6A15B]/5']">
          <div class="flex items-start gap-3">
            <div :class="['w-8 h-8 rounded-full flex items-center justify-center', notif.bgColor]">
              <component :is="notif.icon" :class="['w-4 h-4', notif.iconColor]" />
            </div>
            <div class="flex-1">
              <p class="text-sm text-[#2E2E2E]">{{ notif.message }}</p>
              <p class="text-xs text-[#2E2E2E]/50 mt-1">{{ notif.time }}</p>
            </div>
          </div>
        </div>
      </div>
      <div class="p-3 border-t border-[#D4A5A5]/20">
        <button @click="openNotificacion = !openNotificacion" class="w-full py-2 text-sm text-[#C6A15B] hover:bg-[#C6A15B]/10 rounded-lg transition">
          Ver todas las notificaciones
        </button>
      </div>
    </div>

</template>