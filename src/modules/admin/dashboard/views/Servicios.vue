<template>
  <div class="min-h-screen bg-[#FAFAFA]">
    

    <!-- Main Content -->
    <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-2xl sm:text-3xl font-serif text-[#2E2E2E]">Servicios</h1>
          <p class="text-[#2E2E2E]/50">Administra los servicios del salón</p>
        </div>
        <div class="flex items-center gap-3">
          <button @click="showFilters = !showFilters" class="cursor-pointer flex items-center gap-2 px-4 py-2.5 bg-white border border-[#D4A5A5]/30 rounded-xl hover:bg-[#D4A5A5]/10 transition text-[#2E2E2E]">
            <Filter class="w-4 h-4" />
            Filtrar
          </button>
          <button @click="openServiceModal()" class="cursor-pointer flex items-center gap-2 px-4 py-2.5 bg-[#C6A15B] hover:bg-[#C6A15B]/90 text-white rounded-xl transition">
            <Plus class="w-4 h-4" />
            Nuevo Servicio
          </button>
        </div>
      </div>

      <!-- Filters Panel -->
      <FiltradoServicios 
        v-model="showFilters"
        v-model:filterStatus="filterStatus"
        v-model:filterPrice="filterPrice"

      />

      <!-- Categories -->
      <div class="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        <BotonCategorias 
          v-for="category in categories" 
          :datos="category"
          v-model="selectedCategory"
        />
      </div>

      <!-- Services Grid -->
      <!-- <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div 
          v-for="service in filteredServices" 
          :key="service.id"
          class="bg-white border border-[#D4A5A5]/10 rounded-2xl overflow-hidden hover:border-[#C6A15B]/30 hover:shadow-md transition shadow-sm"
        >
          <div class="aspect-video relative bg-[#D4A5A5]/10">
            <img :src="service.image" :alt="service.name" class="w-full h-full object-cover" />
            <div class="absolute top-3 right-3">
              <button @click="toggleServiceStatus(service)" :class="[
                'px-2.5 py-1 rounded-full text-xs font-medium transition',
                service.active ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'
              ]">
                {{ service.active ? 'Activo' : 'Inactivo' }}
              </button>
            </div>
          </div>
          <div class="p-5">
            <div class="flex items-start justify-between mb-2">
              <h3 class="font-medium text-[#2E2E2E]">{{ service.name }}</h3>
              <div class="relative">
                <button @click="toggleDropdown(service.id)" class="p-1 hover:bg-[#D4A5A5]/10 rounded transition">
                  <MoreHorizontal class="w-4 h-4 text-[#2E2E2E]/50" />
                </button>
               
                <div v-if="activeDropdown === service.id" class="absolute right-30 top-0 w-40 bg-white border border-[#D4A5A5]/20 rounded-xl shadow-lg py-2 z-10">
                  <button @click="openServiceModal(service)" class="w-full px-4 py-2 text-left text-sm text-[#2E2E2E] hover:bg-[#D4A5A5]/10 flex items-center gap-2">
                    <Edit class="w-4 h-4" /> Editar
                  </button>
                  <button @click="duplicateService(service)" class="w-full px-4 py-2 text-left text-sm text-[#2E2E2E] hover:bg-[#D4A5A5]/10 flex items-center gap-2">
                    <Copy class="w-4 h-4" /> Duplicar
                  </button>
                  <button @click="confirmDeleteService(service)" class="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                    <Trash2 class="w-4 h-4" /> Eliminar
                  </button>
                </div>
              </div>
            </div>
            <p class="text-sm text-[#2E2E2E]/50 mb-4 line-clamp-2">{{ service.description }}</p>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2 text-sm text-[#2E2E2E]/60">
                <Clock class="w-4 h-4" />
                {{ service.duration }}
              </div>
              <span class="text-[#C6A15B] font-semibold">${{ service.price }}</span>
            </div>
          </div>
        </div>
      </div> -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <CardServicios 
        v-for="service in filteredServices" 
        :datos="service"
        v-model:activeDropdown="activeDropdown"
        v-model:editingService="editingService"
        v-model:showServiceModal="showServiceModal"
        v-model:serviceForm="serviceForm"
      />
      </div>
      

    <!-- Mobile Bottom Nav -->
    <NavMovilAdmin 
     :datos="mobileNav"
    />
    

    <!-- Service Modal -->
    <!-- <div v-if="showServiceModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showServiceModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-[#D4A5A5]/20">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-serif text-[#2E2E2E]">{{ editingService ? 'Editar Servicio' : 'Nuevo Servicio' }}</h2>
            <button @click="showServiceModal = false" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg">
              <X class="w-5 h-5 text-[#2E2E2E]" />
            </button>
          </div>
        </div>
        <div class="p-6 space-y-5">
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Nombre del servicio</label>
            <input v-model="serviceForm.name" type="text" class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none" placeholder="Ej: Corte de cabello" />
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Categoría</label>
            <select v-model="serviceForm.category" class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none">
              <option v-for="cat in categories.filter(c => c.id !== 'all')" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Descripción</label>
            <textarea v-model="serviceForm.description" rows="3" class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none resize-none" placeholder="Describe el servicio..."></textarea>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Duración</label>
              <input v-model="serviceForm.duration" type="text" class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none" placeholder="Ej: 45 min" />
            </div>
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Precio</label>
              <input v-model="serviceForm.price" type="number" class="w-full px-4 py-3 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none" placeholder="0" />
            </div>
          </div>
          <div class="flex items-center justify-between p-4 bg-[#FAFAFA] rounded-xl">
            <span class="text-sm font-medium text-[#2E2E2E]">Servicio activo</span>
            <button @click="serviceForm.active = !serviceForm.active" :class="['w-12 h-6 rounded-full transition relative', serviceForm.active ? 'bg-[#C6A15B]' : 'bg-[#D4A5A5]/30']">
              <span :class="['absolute top-1 w-4 h-4 bg-white rounded-full transition shadow', serviceForm.active ? 'right-1' : 'left-1']"></span>
            </button>
          </div>
        </div>
        <div class="p-6 border-t border-[#D4A5A5]/20 flex gap-3">
          <button @click="showServiceModal = false" class="flex-1 px-4 py-3 bg-white border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
            Cancelar
          </button>
          <button @click="saveService" class="flex-1 px-4 py-3 bg-[#C6A15B] text-white rounded-xl hover:bg-[#C6A15B]/90 transition">
            {{ editingService ? 'Guardar Cambios' : 'Crear Servicio' }}
          </button>
        </div>
      </div>
    </div> -->

    <ModalServicio
      v-model="showServiceModal"
      v-model:serviceForm="serviceForm"
      v-model:categories="categories"
      v-model:editingService="editingService"
    />

    <!-- Delete Confirmation Modal -->
    <div v-if="showDeleteModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showDeleteModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-sm p-6">
        <div class="text-center">
          <div class="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 class="w-6 h-6 text-red-600" />
          </div>
          <h3 class="text-lg font-medium text-[#2E2E2E] mb-2">Eliminar Servicio</h3>
          <p class="text-[#2E2E2E]/60 mb-6">¿Estás seguro de que deseas eliminar "{{ serviceToDelete?.name }}"? Esta acción no se puede deshacer.</p>
          <div class="flex gap-3">
            <button @click="showDeleteModal = false" class="flex-1 px-4 py-3 bg-white border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
              Cancelar
            </button>
            <button @click="deleteService" class="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition">
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { LayoutDashboard, Calendar, Scissors, Clock, CreditCard, Users, Settings, Filter, Plus, Trash2 } from 'lucide-vue-next'
import CardServicios from '../components/CardServicios.vue'
import ModalServicio from '../components/ModalServicio.vue'
import BotonCategorias from '../components/BotonCategorias.vue'
import FiltradoServicios from '../components/FiltradoServicios.vue'
import NavMovilAdmin from '../components/NavMovilAdmin.vue'

const mobileMenuOpen = ref(false)
const showFilters = ref(false)
const showServiceModal = ref(false)
const showDeleteModal = ref(false)
const editingService = ref(null)
const serviceToDelete = ref(null)
const activeDropdown = ref(null)
const selectedCategory = ref('all')
const filterStatus = ref('all')
const filterPrice = ref('all')


const mobileNav = ref([
    { icon: LayoutDashboard, label: 'Dashboard', active: false },
    { icon: Calendar, label: 'Citas', active: false },
    { icon: Scissors, label: 'Servicios', active: true },
    { icon: Settings, label: 'Config', active: false },
])

let serviceForm = reactive({
  nombre: '',
  descripcion: 'haircut',
  precio: '',
  duracion_minutos: '',
  is_active: true
})

const sidebarItems = ref([
  { icon: LayoutDashboard, label: 'Dashboard', href: '#', active: false },
  { icon: Calendar, label: 'Citas', href: '#', active: false },
  { icon: Scissors, label: 'Servicios', href: '#', active: true },
  { icon: Clock, label: 'Horarios', href: '#', active: false },
  { icon: CreditCard, label: 'Pagos', href: '#', active: false },
  { icon: Users, label: 'Clientes', href: '#', active: false },
  { icon: Settings, label: 'Configuración', href: '#', active: false },
])


const categories = ref([
  { id: 'all', name: 'Todos' },
  { id: 'haircut', name: 'Cortes' },
  { id: 'color', name: 'Coloración' },
  { id: 'treatment', name: 'Tratamientos' },
  { id: 'makeup', name: 'Maquillaje' },
  { id: 'nails', name: 'Uñas' },
])

const services = ref([
  { id: 1, category: 'haircut', name: 'Corte Mujer', description: 'Corte personalizado con lavado y secado incluido', duration: '45 min', price: '450', active: true, image: '/placeholder.svg?height=320&width=480' },
  { id: 2, category: 'haircut', name: 'Corte Hombre', description: 'Corte clásico o moderno con acabado profesional', duration: '30 min', price: '250', active: true, image: '/placeholder.svg?height=320&width=480' },
  { id: 3, category: 'color', name: 'Coloración Completa', description: 'Tinte profesional con productos de alta calidad', duration: '2 hrs', price: '1200', active: true, image: '/placeholder.svg?height=320&width=480' },
  { id: 4, category: 'color', name: 'Mechas Balayage', description: 'Técnica de mechas naturales y graduales', duration: '3 hrs', price: '2500', active: true, image: '/placeholder.svg?height=320&width=480' },
  { id: 5, category: 'treatment', name: 'Keratina Brasileña', description: 'Tratamiento alisador de larga duración', duration: '2.5 hrs', price: '2800', active: true, image: '/placeholder.svg?height=320&width=480' },
  { id: 6, category: 'treatment', name: 'Hidratación Profunda', description: 'Mascarilla nutritiva para cabello dañado', duration: '1 hr', price: '600', active: false, image: '/placeholder.svg?height=320&width=480' },
])

const filteredServices = computed(() => {
  let result = services.value
  if (selectedCategory.value !== 'all') {
    result = result.filter(s => s.category === selectedCategory.value)
  }
  if (filterStatus.value !== 'all') {
    result = result.filter(s => filterStatus.value === 'active' ? s.active : !s.active)
  }
  if (filterPrice.value !== 'all') {
    result = result.filter(s => {
      const price = parseInt(s.price)
      if (filterPrice.value === 'low') return price <= 500
      if (filterPrice.value === 'medium') return price > 500 && price <= 1500
      return price > 1500
    })
  }
  return result
})

const resetFilters = () => {
  filterStatus.value = 'all'
  filterPrice.value = 'all'
}

const toggleDropdown = (id) => {
  activeDropdown.value = activeDropdown.value === id ? null : id
}

const toggleServiceStatus = (service) => {
  service.active = !service.active
}

const openServiceModal = (service = null) => {
  editingService.value = service
  if (service) {
    serviceForm.name = service.name
    serviceForm.category = service.category
    serviceForm.description = service.description
    serviceForm.duration = service.duration
    serviceForm.price = service.price
    serviceForm.active = service.active
  } else {
    serviceForm.name = ''
    serviceForm.category = 'haircut'
    serviceForm.description = ''
    serviceForm.duration = ''
    serviceForm.price = ''
    serviceForm.active = true
  }
  activeDropdown.value = null
  showServiceModal.value = true
}

const saveService = () => {
  if (editingService.value) {
    const index = services.value.findIndex(s => s.id === editingService.value.id)
    if (index !== -1) {
      services.value[index] = { ...services.value[index], ...serviceForm }
    }
  } else {
    services.value.push({
      id: Date.now(),
      ...serviceForm,
      image: '/placeholder.svg?height=320&width=480'
    })
  }
  showServiceModal.value = false
}

const duplicateService = (service) => {
  services.value.push({
    ...service,
    id: Date.now(),
    name: `${service.name} (Copia)`
  })
  activeDropdown.value = null
}

const confirmDeleteService = (service) => {
  serviceToDelete.value = service
  activeDropdown.value = null
  showDeleteModal.value = true
}

const deleteService = () => {
  services.value = services.value.filter(s => s.id !== serviceToDelete.value.id)
  showDeleteModal.value = false
  serviceToDelete.value = null
}
</script>
