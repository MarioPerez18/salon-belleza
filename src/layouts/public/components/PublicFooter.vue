<script setup lang="ts">
import AppLogo from '@/modules/shared/AppLogo.vue';

</script>



<template>
    <footer class="bg-white border-t border-[#D4A5A5]/20 py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <AppLogo class="mb-4" />
            <p class="text-sm text-[#2E2E2E]/60">Tu destino de belleza y bienestar.</p>
          </div>

          <div>
            <h4 class="font-medium mb-4 text-[#2E2E2E]">Enlaces</h4>
            <div class="space-y-2">
              <a href="#" class="block text-sm text-[#2E2E2E]/60 hover:text-[#C6A15B] transition">Inicio</a>
              <a href="#" class="block text-sm text-[#2E2E2E]/60 hover:text-[#C6A15B] transition">Servicios</a>
              <a href="#" class="block text-sm text-[#2E2E2E]/60 hover:text-[#C6A15B] transition">Nosotros</a>
              <a href="#" class="block text-sm text-[#2E2E2E]/60 hover:text-[#C6A15B] transition">Contacto</a>
            </div>
          </div>

          <div>
            <h4 class="font-medium mb-4 text-[#2E2E2E]">Servicios</h4>
            <div class="space-y-2">
              <a href="#" class="block text-sm text-[#2E2E2E]/60 hover:text-[#C6A15B] transition">Corte de Cabello</a>
              <a href="#" class="block text-sm text-[#2E2E2E]/60 hover:text-[#C6A15B] transition">Coloración</a>
              <a href="#" class="block text-sm text-[#2E2E2E]/60 hover:text-[#C6A15B] transition">Tratamientos</a>
              <a href="#" class="block text-sm text-[#2E2E2E]/60 hover:text-[#C6A15B] transition">Maquillaje</a>
            </div>
          </div>

          <div>
            <h4 class="font-medium mb-4 text-[#2E2E2E]">Contacto</h4>
            <div class="space-y-2 text-sm text-[#2E2E2E]/60">
              <p>Av. Principal 123</p>
              <p>+52 55 1234 5678</p>
              <p>info@lumiere.com</p>
            </div>
          </div>
        </div>

        <div class="border-t border-[#D4A5A5]/20 mt-12 pt-8 text-center text-sm text-[#2E2E2E]/40">
          <p>&copy; 2026 Lumière Beauty. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
</template>