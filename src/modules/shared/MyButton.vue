<script setup>
import { RouterLink } from 'vue-router';



    const props = defineProps({
        color: {
            type: String,
            default: 'primario'
        }
    });

    const defineClasses = {
        primario: 'px-5 py-2.5 bg-[#C6A15B] hover:bg-[#b8944f] text-white text-sm font-medium rounded-full transition shadow-md',
        secundario_transparente: 'px-8 py-4 border-2 border-[#D4A5A5] text-[#2E2E2E] hover:bg-[#D4A5A5]/10 text-base font-medium rounded-full transition',
        reservar_ahora: 'px-8 py-4 bg-[#C6A15B] hover:bg-[#b8944f] text-white text-base font-medium rounded-full transition shadow-lg',
        agendar_cita: 'px-10 py-4 bg-[#C6A15B] hover:bg-[#b8944f] text-white text-base font-medium rounded-full transition shadow-lg',
        iniciar_sesion: 'w-full py-4 bg-[#C6A15B] hover:bg-[#b8944f] text-white font-medium rounded-xl transition shadow-md',
    }[props.color] || 'px-5 py-2.5 bg-[#C6A15B] hover:bg-[#b8944f] text-white text-sm font-medium rounded-full transition shadow-md';
</script>

<template>
    <button class="cursor-pointer" :class="defineClasses">
        <slot></slot>
    </button>
</template>

