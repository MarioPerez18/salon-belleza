<template>
  <!-- Updated to new color palette: #FAFAFA background, #D4A5A5 rosa palo, #C6A15B dorado, #2E2E2E texto -->
  <div class="min-h-screen bg-[#FAFAFA] text-[#2E2E2E] flex">
    <!-- Left Side - Image (Hidden on mobile) -->
    <div class="hidden lg:block lg:w-1/2 relative">
      <img 
        src="https://plus.unsplash.com/premium_photo-1664048712492-9d395c204e37?q=80&w=415&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
        alt="Salon" 
        class="absolute inset-0 w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-[#2E2E2E]/60 to-transparent"></div>
      <div class="absolute bottom-12 left-12 max-w-md">
        <div class="flex items-center gap-2 mb-6">
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A5A5] to-[#C6A15B]"></div>
          <span class="text-2xl font-serif tracking-wide text-white">Lumière</span>
        </div>
        <h2 class="text-3xl font-serif mb-4 text-white">Bienvenido de nuevo</h2>
        <p class="text-white/80">Accede a tu cuenta para gestionar tus citas y disfrutar de beneficios exclusivos.</p>
      </div>
    </div>

    <!-- Right Side - Form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
      <div class="w-full max-w-md">
        <!-- Mobile Logo -->
        <div class="lg:hidden flex items-center gap-2 mb-10">
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A5A5] to-[#C6A15B]"></div>
          <span class="text-2xl font-serif tracking-wide text-[#2E2E2E]">Lumière</span>
        </div>

        <div class="mb-10">
          <h1 class="text-3xl sm:text-4xl font-serif mb-3 text-[#2E2E2E]">Iniciar Sesión</h1>
          <p class="text-[#2E2E2E]/60">Ingresa tu correo y contraseña para continuar</p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-6">
          <div>
            <FormLabel >Correo Electrónico</FormLabel>
            <FormInput 
              type="email" 
              v-model="credenciales.correo"
              placeholder="tu@email.com"
            />
          </div>

          <div>
            <FormLabel >Contraseña</FormLabel>
            <div class="relative">
              <FormInput 
                :type="showPassword ? 'text' : 'password'" 
                v-model="credenciales.password"
                placeholder="••••••••"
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

          <div class="flex items-center justify-between">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" v-model="rememberMe" class="w-4 h-4 rounded border-[#D4A5A5]/30 bg-white text-[#C6A15B] focus:ring-[#C6A15B]" />
              <span class="text-sm text-[#2E2E2E]/70">Recordarme</span>
            </label>
            <a href="#" class="text-sm text-[#C6A15B] hover:underline transition">¿Olvidaste tu contraseña?</a>
          </div>
          <template v-if="isLoading">
            <IsLoading />
          </template>
          <div v-else>
            <MyButton 
            type="submit"
            color="iniciar_sesion"
          >
            Iniciar Sesión
          </MyButton>
          </div>
          
         
        </form>

        <div class="mt-8">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-[#D4A5A5]/30"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-4 bg-[#FAFAFA] text-[#2E2E2E]/50">O continúa con</span>
            </div>
          </div>

          <div class="mt-6 grid grid-cols-2 gap-4">
            <button class="flex items-center justify-center gap-2 py-3.5 bg-white border border-[#D4A5A5]/30 rounded-xl hover:bg-[#D4A5A5]/10 transition text-[#2E2E2E]">
              <svg class="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            <button class="flex items-center justify-center gap-2 py-3.5 bg-white border border-[#D4A5A5]/30 rounded-xl hover:bg-[#D4A5A5]/10 transition text-[#2E2E2E]">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
              Facebook
            </button>
          </div>
        </div>

        <p class="mt-10 text-center text-[#2E2E2E]/60">
          ¿No tienes una cuenta? 
          <RouterLink to="register" class="text-[#C6A15B] hover:underline transition">Regístrate</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { Eye, EyeOff, Route } from 'lucide-vue-next'
import FormLabel from '@/modules/shared/FormLabel.vue'
import FormInput from '@/modules/shared/FormInput.vue'
import MyButton from '@/modules/shared/MyButton.vue'
import { useAuthStore } from '../store/authStore'
import { useRouter } from 'vue-router'
import IsLoading from '../components/isLoading.vue'



const showPassword = ref(false)
const rememberMe = ref(false)
const errores = ref([]);
const isLoading = ref(false);
const authStore = useAuthStore();
const route = useRouter();

const credenciales = reactive({
  correo: '',
  password: ''
});

async function handleLogin(){
  errores.value = [];
  try{
    isLoading.value = true;
    const usuario = await authStore.login(credenciales);
    if(usuario["user"].rol != "admin"){
      route.push({name: 'usuario', params: {usuario: usuario["user"].nombre}});
    }else{
      route.push('/admin/dashboard');
    }
  }catch(error){
    const responseErrors = error.errores;
    for(const field in responseErrors){
      errores.value.push(responseErrors[field][0])
    }
  }finally{
    isLoading.value = false;
  }
}
</script>
