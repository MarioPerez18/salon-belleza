<template>
  <!-- Updated to new color palette -->
  <div class="min-h-screen bg-[#FAFAFA] text-[#2E2E2E]">
    <!-- Header -->
    <HeaderReserva :pasos="pasoCuatro" :selecciona="metodoPago" />

    <!-- Progress Bar -->
    <div class="max-w-5xl mx-auto px-4 py-4">
      <div class="flex gap-2">
        <div class="flex-1 h-1 rounded-full bg-[#C6A15B]"></div>
        <div class="flex-1 h-1 rounded-full bg-[#C6A15B]"></div>
        <div class="flex-1 h-1 rounded-full bg-[#C6A15B]"></div>
        <div class="flex-1 h-1 rounded-full bg-[#C6A15B]"></div>
      </div>
    </div>

    <main class="max-w-2xl mx-auto px-4 pb-32">
      <!-- Payment Methods -->
      <div class="mb-8">
        <h2 class="text-lg font-medium mb-4 text-[#2E2E2E]">Selecciona un método de pago</h2>
        
        <div class="space-y-3">
          <div 
            v-for="method in paymentMethods" 
            :key="method.id"
            @click="selectedMethod = method.id"
            :class="[
              'flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition shadow-sm',
              selectedMethod === method.id 
                ? 'bg-[#C6A15B]/10 border-[#C6A15B]' 
                : 'bg-white border-[#D4A5A5]/20 hover:border-[#C6A15B]/50'
            ]"
          >
            <div class="w-12 h-12 rounded-xl bg-[#D4A5A5]/20 flex items-center justify-center">
              <component :is="method.icon" class="w-6 h-6 text-[#C6A15B]" />
            </div>
            <div class="flex-1">
              <p class="font-medium text-[#2E2E2E]">{{ method.name }}</p>
              <p class="text-sm text-[#2E2E2E]/50">{{ method.description }}</p>
            </div>
            <div :class="[
              'w-5 h-5 rounded-full border-2 flex items-center justify-center',
              selectedMethod === method.id ? 'border-[#C6A15B] bg-[#C6A15B]' : 'border-[#D4A5A5]/50'
            ]">
              <Check v-if="selectedMethod === method.id" class="w-3 h-3 text-white" />
            </div>
          </div>
        </div>
      </div>

      <!-- Card Form -->
      <div v-if="selectedMethod === 'card'" class="mb-8">
        <h2 class="text-lg font-medium mb-4 text-[#2E2E2E]">Datos de la Tarjeta</h2>
        
        <div class="bg-white border border-[#D4A5A5]/20 rounded-2xl p-6 space-y-5 shadow-sm">
          <div>
            <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Nombre en la tarjeta</label>
            <input 
              type="text" 
              v-model="cardForm.name"
              placeholder="Como aparece en la tarjeta"
              class="w-full px-4 py-3.5 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Número de tarjeta</label>
            <div class="relative">
              <input 
                type="text" 
                v-model="cardForm.number"
                placeholder="1234 5678 9012 3456"
                maxlength="19"
                class="w-full px-4 py-3.5 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30 pr-20"
              />
              <div class="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                <svg class="w-8 h-5" viewBox="0 0 32 20"><rect fill="#1A1F71" width="32" height="20" rx="2"/><text fill="white" x="5" y="14" font-size="8" font-weight="bold">VISA</text></svg>
                <svg class="w-8 h-5" viewBox="0 0 32 20"><rect fill="#EB001B" cx="10" cy="10" width="32" height="20" rx="2"/><circle fill="#EB001B" cx="12" cy="10" r="6" opacity="0.8"/><circle fill="#F79E1B" cx="20" cy="10" r="6" opacity="0.8"/></svg>
              </div>
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">Fecha de expiración</label>
              <input 
                type="text" 
                v-model="cardForm.expiry"
                placeholder="MM/AA"
                maxlength="5"
                class="w-full px-4 py-3.5 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30"
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2 text-[#2E2E2E]">CVV</label>
              <div class="relative">
                <input 
                  type="text" 
                  v-model="cardForm.cvv"
                  placeholder="123"
                  maxlength="4"
                  class="w-full px-4 py-3.5 bg-[#FAFAFA] border border-[#D4A5A5]/30 rounded-xl focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B] outline-none transition placeholder:text-[#2E2E2E]/30"
                />
                <Lock class="w-4 h-4 text-[#2E2E2E]/30 absolute right-4 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>
          
          <label class="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" v-model="cardForm.save" class="w-4 h-4 rounded border-[#D4A5A5]/30 bg-[#FAFAFA] text-[#C6A15B] focus:ring-[#C6A15B]" />
            <span class="text-sm text-[#2E2E2E]/70">Guardar tarjeta para futuras compras</span>
          </label>
        </div>
      </div>

      <!-- Secure Payment Notice -->
      <div class="flex items-center gap-3 mb-8 text-sm text-[#2E2E2E]/50">
        <Shield class="w-5 h-5 text-green-600" />
        <span>Tus datos están protegidos con encriptación SSL de 256 bits</span>
      </div>

      <!-- Order Summary -->
      <div class="bg-white border border-[#D4A5A5]/20 rounded-2xl p-6 shadow-sm">
        <h3 class="font-medium mb-4 text-[#2E2E2E]">Resumen del pedido</h3>
        <div class="space-y-3 text-sm">
          <div class="flex justify-between text-[#2E2E2E]">
            <span class="text-[#2E2E2E]/60">Mechas Balayage</span>
            <span>$2,500.00</span>
          </div>
          <div class="flex justify-between text-[#2E2E2E]">
            <span class="text-[#2E2E2E]/60">IVA</span>
            <span>$400.00</span>
          </div>
          <div class="flex justify-between text-green-600">
            <span>Descuento</span>
            <span>-$290.00</span>
          </div>
          <div class="border-t border-[#D4A5A5]/20 pt-3 flex justify-between font-semibold">
            <span class="text-[#2E2E2E]">Total</span>
            <span class="text-[#C6A15B]">$2,610.00</span>
          </div>
        </div>
      </div>
    </main>

    <!-- Bottom Bar -->
    <div class="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-[#D4A5A5]/20 p-4">
      <div class="max-w-2xl mx-auto">
        <button 
          @click="processPayment"
          :disabled="isProcessing"
          class="w-full py-4 bg-[#C6A15B] hover:bg-[#b8944f] text-white rounded-full font-medium transition flex items-center justify-center gap-2 disabled:opacity-50 shadow-md"
        >
          <Loader2 v-if="isProcessing" class="w-5 h-5 animate-spin" />
          <Lock v-else class="w-5 h-5" />
          {{ isProcessing ? 'Procesando...' : 'Pagar $2,610.00' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ArrowLeft, CreditCard, Wallet, Building2, Check, Lock, Shield, Loader2 } from 'lucide-vue-next'
import HeaderReserva from '@/modules/shared/HeaderReserva.vue'

const selectedMethod = ref('card')
const isProcessing = ref(false)

const paymentMethods = ref([
  { id: 'card', name: 'Tarjeta de Crédito/Débito', description: 'Visa, Mastercard, American Express', icon: CreditCard },
  { id: 'paypal', name: 'PayPal', description: 'Paga con tu cuenta PayPal', icon: Wallet },
  { id: 'transfer', name: 'Transferencia Bancaria', description: 'SPEI o transferencia interbancaria', icon: Building2 },
])

const cardForm = reactive({
  name: '',
  number: '',
  expiry: '',
  cvv: '',
  save: false
})

const processPayment = () => {
  isProcessing.value = true
  setTimeout(() => {
    isProcessing.value = false
  }, 2000)
}

const pasoCuatro = "Paso 4 de 4";
const metodoPago = "Método de Pago";
</script>
