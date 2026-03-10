<template>
  <div class="min-h-screen bg-[#FAFAFA]">
    

    <!-- Main Content -->
    <main class="lg:ml-auto p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-2xl sm:text-3xl font-serif text-[#2E2E2E]">Configuración del Perfil</h1>
        <p class="text-[#2E2E2E]/50">Administra tu cuenta y preferencias</p>
      </div>

      <div class="grid lg:grid-cols-3 gap-6">
        <!-- Profile Card -->
        <div class="lg:col-span-1">
          <div class="bg-white border border-[#D4A5A5]/10 rounded-2xl p-6 text-center shadow-sm">
            <div class="relative inline-block mb-4">
              <img :src="profileImage" alt="Admin" class="w-24 h-24 rounded-full object-cover" />
              <button @click="triggerImageUpload" class="absolute bottom-0 right-0 p-2 bg-[#C6A15B] rounded-full hover:bg-[#C6A15B]/90 transition">
                <Camera class="w-4 h-4 text-white" />
              </button>
              <input ref="imageInput" type="file" accept="image/*" class="hidden" @change="handleImageUpload" />
            </div>
            <h2 class="text-xl font-medium mb-1 text-[#2E2E2E]">{{ form.firstName }} {{ form.lastName }}</h2>
            <p class="text-[#2E2E2E]/50 mb-4">Administrador Principal</p>
            <span class="px-3 py-1 bg-[#C6A15B]/20 text-[#C6A15B] rounded-full text-sm">Super Admin</span>
          </div>
        </div>

        <!-- Form -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Personal Info -->
          <div class="bg-white border border-[#D4A5A5]/10 rounded-2xl p-6 shadow-sm">
            <h3 class="font-medium mb-6 text-[#2E2E2E]">Información Personal</h3>
            <div class="grid sm:grid-cols-2 gap-5">
              <div>
                <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Nombre</label>
                <input 
                  type="text" 
                  v-model="form.firstName"
                  class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition text-[#2E2E2E]"
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Apellido</label>
                <input 
                  type="text" 
                  v-model="form.lastName"
                  class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition text-[#2E2E2E]"
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Correo Electrónico</label>
                <input 
                  type="email" 
                  v-model="form.email"
                  class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition text-[#2E2E2E]"
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Teléfono</label>
                <input 
                  type="tel" 
                  v-model="form.phone"
                  class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition text-[#2E2E2E]"
                />
              </div>
            </div>
          </div>

          <!-- Security -->
          <div class="bg-white border border-[#D4A5A5]/10 rounded-2xl p-6 shadow-sm">
            <h3 class="font-medium mb-6 text-[#2E2E2E]">Seguridad</h3>
            <div class="space-y-5">
              <div>
                <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Contraseña Actual</label>
                <div class="relative">
                  <input 
                    :type="showCurrentPassword ? 'text' : 'password'" 
                    v-model="passwords.current"
                    placeholder="••••••••"
                    class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition text-[#2E2E2E]"
                  />
                  <button @click="showCurrentPassword = !showCurrentPassword" type="button" class="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-[#D4A5A5]/10 rounded">
                    <Eye v-if="!showCurrentPassword" class="w-4 h-4 text-[#2E2E2E]/50" />
                    <EyeOff v-else class="w-4 h-4 text-[#2E2E2E]/50" />
                  </button>
                </div>
              </div>
              <div class="grid sm:grid-cols-2 gap-5">
                <div>
                  <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Nueva Contraseña</label>
                  <div class="relative">
                    <input 
                      :type="showNewPassword ? 'text' : 'password'" 
                      v-model="passwords.new"
                      placeholder="••••••••"
                      class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition text-[#2E2E2E]"
                    />
                    <button @click="showNewPassword = !showNewPassword" type="button" class="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-[#D4A5A5]/10 rounded">
                      <Eye v-if="!showNewPassword" class="w-4 h-4 text-[#2E2E2E]/50" />
                      <EyeOff v-else class="w-4 h-4 text-[#2E2E2E]/50" />
                    </button>
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Confirmar Contraseña</label>
                  <div class="relative">
                    <input 
                      :type="showConfirmPassword ? 'text' : 'password'" 
                      v-model="passwords.confirm"
                      placeholder="••••••••"
                      class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition text-[#2E2E2E]"
                    />
                    <button @click="showConfirmPassword = !showConfirmPassword" type="button" class="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-[#D4A5A5]/10 rounded">
                      <Eye v-if="!showConfirmPassword" class="w-4 h-4 text-[#2E2E2E]/50" />
                      <EyeOff v-else class="w-4 h-4 text-[#2E2E2E]/50" />
                    </button>
                  </div>
                </div>
              </div>
              <p v-if="passwordError" class="text-sm text-red-500">{{ passwordError }}</p>
            </div>
          </div>

          <!-- Notifications -->
          <div class="bg-white border border-[#D4A5A5]/10 rounded-2xl p-6 shadow-sm">
            <h3 class="font-medium mb-6 text-[#2E2E2E]">Notificaciones</h3>
            <div class="space-y-4">
              <label v-for="notification in notifications" :key="notification.id" 
                     class="flex items-center justify-between p-4 bg-[#FAFAFA] rounded-xl cursor-pointer hover:bg-[#D4A5A5]/10 transition">
                <div>
                  <p class="font-medium text-[#2E2E2E]">{{ notification.title }}</p>
                  <p class="text-sm text-[#2E2E2E]/50">{{ notification.description }}</p>
                </div>
                <button @click="notification.enabled = !notification.enabled" 
                        :class="['w-12 h-6 rounded-full transition relative', notification.enabled ? 'bg-[#C6A15B]' : 'bg-[#D4A5A5]/30']">
                  <span :class="['absolute top-1 w-4 h-4 bg-white rounded-full transition shadow', notification.enabled ? 'right-1' : 'left-1']"></span>
                </button>
              </label>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex items-center justify-end gap-4">
            <button @click="resetForm" class="px-6 py-3 bg-white border border-[#D4A5A5]/30 rounded-xl hover:bg-[#D4A5A5]/10 transition text-[#2E2E2E]">
              Cancelar
            </button>
            <button @click="saveChanges" class="px-6 py-3 bg-[#C6A15B] hover:bg-[#C6A15B]/90 rounded-xl transition text-white">
              Guardar Cambios
            </button>
          </div>
        </div>
      </div>
    </main>

    <!-- Mobile Bottom Nav -->
    <!-- <nav class="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#D4A5A5]/20 z-30">
      <div class="flex justify-around py-3">
        <button v-for="item in mobileNav" :key="item.label" :class="['flex flex-col items-center gap-1', item.active ? 'text-[#C6A15B]' : 'text-[#2E2E2E]/50']">
          <component :is="item.icon" class="w-5 h-5" />
          <span class="text-xs">{{ item.label }}</span>
        </button>
      </div>
    </nav> -->

    <NavMovilAdmin
    :datos="mobileNav"
    />

    <!-- Success Toast -->
    <div v-if="showToast" class="fixed bottom-24 lg:bottom-8 right-4 bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 z-50">
      <Check class="w-5 h-5" />
      Cambios guardados exitosamente
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Sparkles, LayoutDashboard, Calendar, Scissors, Clock, CreditCard, Users, Settings, LogOut, Menu, Bell, X, Camera, Eye, EyeOff, Check } from 'lucide-vue-next'
import NavMovilAdmin from '../components/NavMovilAdmin.vue'

const mobileMenuOpen = ref(false)
const showCurrentPassword = ref(false)
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)
const showToast = ref(false)
const passwordError = ref('')
const imageInput = ref(null)
const profileImage = ref('/placeholder.svg?height=192&width=192')

const form = reactive({
  firstName: 'Admin',
  lastName: 'Usuario',
  email: 'admin@lumiere.com',
  phone: '+52 55 1234 5678'
})

const originalForm = { ...form }

const passwords = reactive({
  current: '',
  new: '',
  confirm: ''
})

const sidebarItems = ref([
  { icon: LayoutDashboard, label: 'Dashboard', href: '#', active: false },
  { icon: Calendar, label: 'Citas', href: '#', active: false },
  { icon: Scissors, label: 'Servicios', href: '#', active: false },
  { icon: Clock, label: 'Horarios', href: '#', active: false },
  { icon: CreditCard, label: 'Pagos', href: '#', active: false },
  { icon: Users, label: 'Clientes', href: '#', active: false },
  { icon: Settings, label: 'Configuración', href: '#', active: true },
])

const mobileNav = ref([
  { icon: LayoutDashboard, label: 'Dashboard', active: false },
  { icon: Calendar, label: 'Citas', active: false },
  { icon: Users, label: 'Clientes', active: false },
  { icon: Settings, label: 'Config', active: true },
])

const notifications = ref([
  { id: 1, title: 'Nuevas citas', description: 'Recibe notificaciones cuando se agende una nueva cita', enabled: true },
  { id: 2, title: 'Cancelaciones', description: 'Alertas cuando un cliente cancele su cita', enabled: true },
  { id: 3, title: 'Pagos', description: 'Notificaciones de pagos recibidos', enabled: true },
  { id: 4, title: 'Reportes semanales', description: 'Resumen semanal de actividad del salón', enabled: false },
])

const triggerImageUpload = () => {
  imageInput.value?.click()
}

const handleImageUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      profileImage.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const resetForm = () => {
  Object.assign(form, originalForm)
  passwords.current = ''
  passwords.new = ''
  passwords.confirm = ''
  passwordError.value = ''
}

const saveChanges = () => {
  passwordError.value = ''
  
  if (passwords.new || passwords.confirm) {
    if (!passwords.current) {
      passwordError.value = 'Ingresa tu contraseña actual'
      return
    }
    if (passwords.new !== passwords.confirm) {
      passwordError.value = 'Las contraseñas no coinciden'
      return
    }
    if (passwords.new.length < 8) {
      passwordError.value = 'La contraseña debe tener al menos 8 caracteres'
      return
    }
  }
  
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 3000)
  
  passwords.current = ''
  passwords.new = ''
  passwords.confirm = ''
}
</script>
