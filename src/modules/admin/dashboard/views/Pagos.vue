<template>
  <div class="min-h-screen bg-[#FAFAFA]">
    

    <!-- Main Content -->
    <main class="lg:ml-auto p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-2xl sm:text-3xl font-serif text-[#2E2E2E]">Pagos</h1>
          <p class="text-[#2E2E2E]/50">Historial de transacciones y reportes</p>
        </div>
        <div class="flex items-center gap-3">
          <button @click="exportPayments" class="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#D4A5A5]/30 rounded-xl hover:bg-[#D4A5A5]/10 transition text-[#2E2E2E]">
            <Download class="w-4 h-4" />
            Exportar
          </button>
          <div class="relative">
            <button @click="showDatePicker = !showDatePicker" class="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#D4A5A5]/30 rounded-xl hover:bg-[#D4A5A5]/10 transition text-[#2E2E2E]">
              <Calendar class="w-4 h-4" />
              {{ selectedPeriod }}
              <ChevronDown class="w-4 h-4" />
            </button>
            <div v-if="showDatePicker" class="absolute right-0 top-12 w-48 bg-white border border-[#D4A5A5]/20 rounded-xl shadow-lg py-2 z-10">
              <button v-for="period in periods" :key="period" @click="selectPeriod(period)" 
                      :class="['w-full px-4 py-2 text-left text-sm hover:bg-[#D4A5A5]/10 transition', selectedPeriod === period ? 'text-[#C6A15B] bg-[#C6A15B]/5' : 'text-[#2E2E2E]']">
                {{ period }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div v-for="stat in stats" :key="stat.label" class="bg-white border border-[#D4A5A5]/10 rounded-2xl p-5 shadow-sm">
          <div class="flex items-center justify-between mb-3">
            <div :class="['w-10 h-10 rounded-xl flex items-center justify-center', stat.bgColor]">
              <component :is="stat.icon" :class="['w-5 h-5', stat.iconColor]" />
            </div>
          </div>
          <p class="text-2xl font-semibold mb-1 text-[#2E2E2E]">{{ stat.value }}</p>
          <p class="text-sm text-[#2E2E2E]/50">{{ stat.label }}</p>
        </div>
      </div>

      <!-- Transactions Table -->
      <div class="bg-white border border-[#D4A5A5]/10 rounded-2xl overflow-hidden shadow-sm">
        <div class="p-4 border-b border-[#D4A5A5]/10 flex items-center justify-between">
          <h2 class="font-medium text-[#2E2E2E]">Transacciones Recientes</h2>
          <div class="flex items-center gap-2">
            <button @click="showFilters = !showFilters" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
              <Filter class="w-4 h-4 text-[#2E2E2E]" />
            </button>
            <div class="relative">
              <Search class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#2E2E2E]/40" />
              <input v-model="searchQuery" type="text" placeholder="Buscar..." 
                     class="pl-9 pr-4 py-2 bg-[#FAFAFA] border border-[#D4A5A5]/20 rounded-lg text-sm text-[#2E2E2E] focus:border-[#C6A15B] outline-none w-40" />
            </div>
          </div>
        </div>

        <!-- Filters -->
        <div v-if="showFilters" class="p-4 border-b border-[#D4A5A5]/10 bg-[#FAFAFA]">
          <div class="flex flex-wrap gap-3">
            <select v-model="filterStatus" class="px-3 py-2 bg-white border border-[#D4A5A5]/20 rounded-lg text-sm text-[#2E2E2E]">
              <option value="all">Todos los estados</option>
              <option value="completed">Completado</option>
              <option value="pending">Pendiente</option>
              <option value="refunded">Reembolsado</option>
            </select>
            <select v-model="filterMethod" class="px-3 py-2 bg-white border border-[#D4A5A5]/20 rounded-lg text-sm text-[#2E2E2E]">
              <option value="all">Todos los métodos</option>
              <option value="card">Tarjeta</option>
              <option value="cash">Efectivo</option>
              <option value="transfer">Transferencia</option>
            </select>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-[#D4A5A5]/10 bg-[#FAFAFA]">
                <th class="px-4 py-3 text-left text-sm font-medium text-[#2E2E2E]/50">ID</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-[#2E2E2E]/50">Cliente</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-[#2E2E2E]/50 hidden sm:table-cell">Servicio</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-[#2E2E2E]/50 hidden md:table-cell">Fecha</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-[#2E2E2E]/50">Método</th>
                <th class="px-4 py-3 text-right text-sm font-medium text-[#2E2E2E]/50">Monto</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-[#2E2E2E]/50">Estado</th>
                <th class="px-4 py-3 text-center text-sm font-medium text-[#2E2E2E]/50">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#D4A5A5]/10">
              <tr v-for="payment in filteredPayments" :key="payment.id" class="hover:bg-[#D4A5A5]/5 transition">
                <td class="px-4 py-4 font-mono text-sm text-[#2E2E2E]">{{ payment.id }}</td>
                <td class="px-4 py-4">
                  <div class="flex items-center gap-3">
                    <img :src="payment.clientImage" :alt="payment.client" class="w-8 h-8 rounded-full object-cover" />
                    <span class="font-medium text-[#2E2E2E]">{{ payment.client }}</span>
                  </div>
                </td>
                <td class="px-4 py-4 text-[#2E2E2E]/70 hidden sm:table-cell">{{ payment.service }}</td>
                <td class="px-4 py-4 text-[#2E2E2E]/70 hidden md:table-cell">{{ payment.date }}</td>
                <td class="px-4 py-4">
                  <div class="flex items-center gap-2">
                    <CreditCard class="w-4 h-4 text-[#2E2E2E]/50" />
                    <span class="text-sm text-[#2E2E2E]">{{ payment.method }}</span>
                  </div>
                </td>
                <td class="px-4 py-4 text-right font-semibold text-[#2E2E2E]">${{ payment.amount }}</td>
                <td class="px-4 py-4">
                  <span :class="[
                    'px-2.5 py-1 rounded-full text-xs font-medium',
                    payment.status === 'completed' ? 'bg-green-100 text-green-700' : 
                    payment.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                  ]">
                    {{ getStatusLabel(payment.status) }}
                  </span>
                </td>
                <td class="px-4 py-4 text-center">
                  <div class="flex items-center justify-center gap-1">
                    <button @click="viewPaymentDetail(payment)" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition" title="Ver detalle">
                      <Eye class="w-4 h-4 text-[#2E2E2E]/50" />
                    </button>
                    <button v-if="payment.status === 'completed'" @click="initiateRefund(payment)" class="p-2 hover:bg-red-50 rounded-lg transition" title="Reembolsar">
                      <RotateCcw class="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="px-4 py-4 border-t border-[#D4A5A5]/10 flex items-center justify-between">
          <p class="text-sm text-[#2E2E2E]/50">Mostrando {{ (currentPage - 1) * 10 + 1 }}-{{ Math.min(currentPage * 10, totalPayments) }} de {{ totalPayments }} transacciones</p>
          <div class="flex items-center gap-2">
            <button @click="currentPage--" :disabled="currentPage === 1" class="px-3 py-1.5 bg-white border border-[#D4A5A5]/20 rounded-lg text-sm hover:bg-[#D4A5A5]/10 transition disabled:opacity-50 text-[#2E2E2E]">Anterior</button>
            <button v-for="page in visiblePages" :key="page" @click="currentPage = page"
                    :class="['px-3 py-1.5 rounded-lg text-sm transition', currentPage === page ? 'bg-[#C6A15B] text-white' : 'bg-white border border-[#D4A5A5]/20 text-[#2E2E2E] hover:bg-[#D4A5A5]/10']">
              {{ page }}
            </button>
            <button @click="currentPage++" :disabled="currentPage === totalPages" class="px-3 py-1.5 bg-white border border-[#D4A5A5]/20 rounded-lg text-sm hover:bg-[#D4A5A5]/10 transition disabled:opacity-50 text-[#2E2E2E]">Siguiente</button>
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

    <!-- Payment Detail Modal -->
    <div v-if="showDetailModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showDetailModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div class="p-6 border-b border-[#D4A5A5]/20">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-serif text-[#2E2E2E]">Detalle de Pago</h2>
            <button @click="showDetailModal = false" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg">
              <X class="w-5 h-5 text-[#2E2E2E]" />
            </button>
          </div>
        </div>
        <div v-if="selectedPayment" class="p-6 space-y-4">
          <div class="flex items-center gap-4 pb-4 border-b border-[#D4A5A5]/10">
            <img :src="selectedPayment.clientImage" :alt="selectedPayment.client" class="w-12 h-12 rounded-full object-cover" />
            <div>
              <p class="font-medium text-[#2E2E2E]">{{ selectedPayment.client }}</p>
              <p class="text-sm text-[#2E2E2E]/50">{{ selectedPayment.service }}</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-[#2E2E2E]/50 mb-1">ID Transacción</p>
              <p class="font-mono text-[#2E2E2E]">{{ selectedPayment.id }}</p>
            </div>
            <div>
              <p class="text-sm text-[#2E2E2E]/50 mb-1">Fecha</p>
              <p class="text-[#2E2E2E]">{{ selectedPayment.date }}</p>
            </div>
            <div>
              <p class="text-sm text-[#2E2E2E]/50 mb-1">Método de pago</p>
              <p class="text-[#2E2E2E]">Tarjeta {{ selectedPayment.method }}</p>
            </div>
            <div>
              <p class="text-sm text-[#2E2E2E]/50 mb-1">Estado</p>
              <span :class="['px-2.5 py-1 rounded-full text-xs font-medium', selectedPayment.status === 'completed' ? 'bg-green-100 text-green-700' : selectedPayment.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700']">
                {{ getStatusLabel(selectedPayment.status) }}
              </span>
            </div>
          </div>
          <div class="pt-4 border-t border-[#D4A5A5]/10">
            <div class="flex items-center justify-between">
              <span class="text-[#2E2E2E]/50">Total</span>
              <span class="text-2xl font-semibold text-[#C6A15B]">${{ selectedPayment.amount }}</span>
            </div>
          </div>
        </div>
        <div class="p-6 border-t border-[#D4A5A5]/20">
          <button @click="showDetailModal = false" class="w-full px-4 py-3 bg-[#C6A15B] text-white rounded-xl hover:bg-[#C6A15B]/90 transition">
            Cerrar
          </button>
        </div>
      </div>
    </div>

    <!-- Refund Confirmation Modal -->
    <div v-if="showRefundModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showRefundModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-sm p-6">
        <div class="text-center">
          <div class="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <RotateCcw class="w-6 h-6 text-yellow-600" />
          </div>
          <h3 class="text-lg font-medium text-[#2E2E2E] mb-2">Confirmar Reembolso</h3>
          <p class="text-[#2E2E2E]/60 mb-6">¿Estás seguro de que deseas reembolsar ${{ paymentToRefund?.amount }} a {{ paymentToRefund?.client }}?</p>
          <div class="flex gap-3">
            <button @click="showRefundModal = false" class="flex-1 px-4 py-3 bg-white border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
              Cancelar
            </button>
            <button @click="confirmRefund" class="flex-1 px-4 py-3 bg-yellow-500 text-white rounded-xl hover:bg-yellow-600 transition">
              Reembolsar
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Sparkles, LayoutDashboard, Calendar, Scissors, Clock, CreditCard, Users, Settings, LogOut, Menu, Bell, X, Download, ChevronDown, Filter, Search, Eye, RotateCcw, DollarSign, TrendingUp, Receipt, Wallet } from 'lucide-vue-next'
import NavMovilAdmin from '../components/NavMovilAdmin.vue'

const mobileMenuOpen = ref(false)
const showFilters = ref(false)
const showDatePicker = ref(false)
const showDetailModal = ref(false)
const showRefundModal = ref(false)
const selectedPayment = ref(null)
const paymentToRefund = ref(null)
const searchQuery = ref('')
const filterStatus = ref('all')
const filterMethod = ref('all')
const selectedPeriod = ref('Este mes')
const currentPage = ref(1)

const periods = ['Hoy', 'Esta semana', 'Este mes', 'Este año', 'Personalizado']

const sidebarItems = ref([
  { icon: LayoutDashboard, label: 'Dashboard', href: '#', active: false },
  { icon: Calendar, label: 'Citas', href: '#', active: false },
  { icon: Scissors, label: 'Servicios', href: '#', active: false },
  { icon: Clock, label: 'Horarios', href: '#', active: false },
  { icon: CreditCard, label: 'Pagos', href: '#', active: true },
  { icon: Users, label: 'Clientes', href: '#', active: false },
  { icon: Settings, label: 'Configuración', href: '#', active: false },
])

const mobileNav = ref([
  { icon: LayoutDashboard, label: 'Dashboard', active: false },
  { icon: Calendar, label: 'Citas', active: false },
  { icon: CreditCard, label: 'Pagos', active: true },
  { icon: Settings, label: 'Config', active: false },
])

const stats = ref([
  { icon: DollarSign, label: 'Ingresos del Mes', value: '$124,500', bgColor: 'bg-green-100', iconColor: 'text-green-600' },
  { icon: TrendingUp, label: 'Crecimiento', value: '+12.5%', bgColor: 'bg-blue-100', iconColor: 'text-blue-600' },
  { icon: Receipt, label: 'Transacciones', value: '234', bgColor: 'bg-[#D4A5A5]/20', iconColor: 'text-[#C6A15B]' },
  { icon: Wallet, label: 'Ticket Promedio', value: '$532', bgColor: 'bg-[#C6A15B]/20', iconColor: 'text-[#C6A15B]' },
])

const payments = ref([
  { id: '#PAY-001', client: 'María García', service: 'Mechas Balayage', date: '14 Ene 2026', method: '•••• 4532', amount: '2,610', status: 'completed', clientImage: '/placeholder.svg?height=64&width=64' },
  { id: '#PAY-002', client: 'Sofía López', service: 'Corte + Secado', date: '14 Ene 2026', method: '•••• 8821', amount: '522', status: 'completed', clientImage: '/placeholder.svg?height=64&width=64' },
  { id: '#PAY-003', client: 'Andrea Ruiz', service: 'Manicure Gel', date: '14 Ene 2026', method: '•••• 1234', amount: '464', status: 'pending', clientImage: '/placeholder.svg?height=64&width=64' },
  { id: '#PAY-004', client: 'Carmen Torres', service: 'Keratina', date: '13 Ene 2026', method: '•••• 5678', amount: '3,248', status: 'completed', clientImage: '/placeholder.svg?height=64&width=64' },
  { id: '#PAY-005', client: 'Elena Vega', service: 'Maquillaje Novia', date: '13 Ene 2026', method: '•••• 9012', amount: '928', status: 'refunded', clientImage: '/placeholder.svg?height=64&width=64' },
])

const totalPayments = ref(234)
const totalPages = computed(() => Math.ceil(totalPayments.value / 10))
const visiblePages = computed(() => {
  const pages = []
  for (let i = Math.max(1, currentPage.value - 1); i <= Math.min(totalPages.value, currentPage.value + 1); i++) {
    pages.push(i)
  }
  return pages
})

const filteredPayments = computed(() => {
  let result = payments.value
  if (searchQuery.value) {
    result = result.filter(p => p.client.toLowerCase().includes(searchQuery.value.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.value.toLowerCase()))
  }
  if (filterStatus.value !== 'all') {
    result = result.filter(p => p.status === filterStatus.value)
  }
  return result
})

const getStatusLabel = (status) => {
  const labels = { completed: 'Completado', pending: 'Pendiente', refunded: 'Reembolsado' }
  return labels[status] || status
}

const selectPeriod = (period) => {
  selectedPeriod.value = period
  showDatePicker.value = false
}

const exportPayments = () => {
  alert('Exportando pagos...')
}

const viewPaymentDetail = (payment) => {
  selectedPayment.value = payment
  showDetailModal.value = true
}

const initiateRefund = (payment) => {
  paymentToRefund.value = payment
  showRefundModal.value = true
}

const confirmRefund = () => {
  if (paymentToRefund.value) {
    paymentToRefund.value.status = 'refunded'
  }
  showRefundModal.value = false
}
</script>
