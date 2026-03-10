<template>
  <!-- Updated to new color palette -->
  <div class="min-h-screen bg-[#FAFAFA] text-[#2E2E2E] flex">
    <!-- Left Side - Form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
      <div class="w-full max-w-md">
        <!-- Logo -->
        <div class="flex items-center gap-2 mb-10">
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A5A5] to-[#C6A15B]"></div>
          <span class="text-2xl font-serif tracking-wide text-[#2E2E2E]">Lumière</span>
        </div>

        <div class="mb-10">
          <h1 class="text-3xl sm:text-4xl font-serif mb-3 text-[#2E2E2E]">Crear Cuenta</h1>
          <p class="text-[#2E2E2E]/60">Únete y disfruta de beneficios exclusivos</p>
        </div>

        <form @submit.prevent="handleRegister" class="space-y-5">
          <div class="grid grid-cols-1 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Nombre</label>
              <FormInput
                type="text" 
                v-model="credenciales.nombre"
                placeholder="María"
                class="w-full px-4 py-3.5 bg-white border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30"
              />
            </div>
            <!-- <div>
              <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Apellido</label>
              <input 
                type="text" 
                v-model="credenciales.lastName"
                placeholder="García"
                class="w-full px-4 py-3.5 bg-white border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30"
              />
            </div> -->
          </div>

          <div>
            <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Correo Electrónico</label>
            <FormInput
              type="email" 
              v-model="credenciales.correo"
              placeholder="tu@email.com"
              class="w-full px-4 py-3.5 bg-white border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Teléfono</label>
            <FormInput
              type="tel" 
              v-model="credenciales.phone"
              placeholder="+52 55 1234 5678"
              class="w-full px-4 py-3.5 bg-white border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Contraseña</label>
            <div class="relative">
              <FormInput
                :type="showPassword ? 'text' : 'password'" 
                v-model="credenciales.password"
                placeholder="Mínimo 8 caracteres"
                class="w-full px-4 py-3.5 bg-white border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30"
              />
              <button 
                type="button" 
                @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-[#2E2E2E]/50 hover:text-[#C6A15B] transition"
              >
                <Eye v-if="!showPassword" class="w-5 h-5" />
                <EyeOff v-else class="w-5 h-5" />
              </button>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Confirmar Contraseña</label>
            <FormInput
              type="password" 
              v-model="credenciales.password_confirmation"
              placeholder="••••••••"
              class="w-full px-4 py-3.5 bg-white border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30"
            />
          </div>

          <!-- <label class="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" v-model="credenciales.terms" class="mt-1 w-4 h-4 rounded border-[#D4A5A5]/30 bg-white text-[#C6A15B] focus:ring-[#C6A15B]" />
            <span class="text-sm text-[#2E2E2E]/70">
              Acepto los <a href="#" class="text-[#C6A15B] hover:underline">Términos de Servicio</a> y la 
              <a href="#" class="text-[#C6A15B] hover:underline">Política de Privacidad</a>
            </span>
          </label> -->
          <template v-if="isLoading">
            <IsLoading />
          </template>

          <div v-else>
            <MyButton
              type="submit"
              color="iniciar_sesion"
            >
              Crear Cuenta
            </MyButton>
          </div>
         
        </form>

        <p class="mt-8 text-center text-[#2E2E2E]/60">
          ¿Ya tienes una cuenta? 
          <RouterLink to="login" class="text-[#C6A15B] hover:underline transition">Inicia Sesión</RouterLink>
        </p>
      </div>
    </div>

    <!-- Right Side - Image (Hidden on mobile) -->
    <div class="hidden lg:block lg:w-1/2 relative">
      <img 
        src="https://plus.unsplash.com/premium_photo-1664048712492-9d395c204e37?q=80&w=415&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
        alt="Beauty Treatment" 
        class="absolute inset-0 w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-l from-[#2E2E2E]/60 to-transparent"></div>
      <div class="absolute bottom-12 right-12 max-w-md text-right">
        <h2 class="text-3xl font-serif mb-4 text-white">Únete a Lumière</h2>
        <p class="text-white/80">Crea tu cuenta y accede a promociones exclusivas, reserva tus citas en segundos y acumula puntos de fidelidad.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Eye, EyeOff } from 'lucide-vue-next'
import { useAuthStore } from '../store/authStore'
import FormInput from '@/modules/shared/FormInput.vue'
import { useRouter } from 'vue-router';
import MyButton from '@/modules/shared/MyButton.vue';
import IsLoading from '../components/isLoading.vue';

const authStore = useAuthStore();
const route = useRouter();
const isLoading = ref(false);
const errores = ref([]);


const showPassword = ref(false)

const credenciales = reactive({
  nombre: '',
  correo: '',
  password: '',
  phone: '',
  password_confirmation: '',
})

async function handleRegister(){
  errores.value = [];
  try{
    isLoading.value = true;
    const usuario = await authStore.register(credenciales);
    route.push({name: 'usuario', params: {usuario: usuario["user"].nombre}});
  }catch(error){
    const responeErrors = error.errores;
    for (field in responeErrors) {
      errores.value.push( responeErrors[field][0]);
    }
  }finally{
    isLoading.value = false;
  }
}
</script>
