<script setup>
    import { ref } from 'vue'
    import { Sparkles, Clock, Award, Heart, Menu, ChevronDown } from 'lucide-vue-next'
    import MyButton from '@/modules/shared/MyButton.vue'

    const mobileMenuOpen = ref(false)

    const services = ref([
    {
        name: 'Corte & Estilo',
        description: 'Cortes personalizados por expertos estilistas',
        price: '$450',
        image: 'https://images.unsplash.com/photo-1761931403671-d020a14928d9?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
        name: 'Coloración',
        description: 'Técnicas avanzadas de color y mechas',
        price: '$800',
        image: 'https://plus.unsplash.com/premium_photo-1669675935185-e578a6774c1c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fENvbG9yYWNpb24lMjBiZWxsZXphfGVufDB8fDB8fHww'
    },
    {
        name: 'Tratamientos',
        description: 'Tratamientos capilares premium',
        price: '$600',
        image: 'https://images.unsplash.com/photo-1722350553295-ba84043b64cc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTMyfHx0cmF0YW1pZW50b3MlMjBiZWxsZXphfGVufDB8fDB8fHww'
    },
    {
        name: 'Maquillaje',
        description: 'Maquillaje profesional para toda ocasión',
        price: '$350',
        image: 'https://images.unsplash.com/photo-1764333746348-1df13b3a4aae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWFxdWlsbGFqZSUyMGJlbGxlemF8ZW58MHx8MHx8fDA%3D'
    }
    ])

    const features = ref([
    {
        icon: Sparkles,
        title: 'Productos Premium',
        description: 'Utilizamos solo las mejores marcas internacionales'
    },
    {
        icon: Award,
        title: 'Estilistas Certificados',
        description: 'Equipo con formación continua y certificaciones'
    },
    {
        icon: Clock,
        title: 'Horarios Flexibles',
        description: 'Abiertos 7 días a la semana para tu comodidad'
    },
    {
        icon: Heart,
        title: 'Atención Personalizada',
        description: 'Cada cliente recibe un trato único y especial'
    }
    ])
</script>

<template>
  <div class="min-h-screen bg-[#FAFAFA] text-[#2E2E2E]">
   
    <!-- Sección Hero -->
    <section class="relative min-h-screen flex items-center justify-center pt-16">
      <div class="absolute inset-0 bg-gradient-to-b from-[#D4A5A5]/10 to-[#FAFAFA]"></div>
      <img
        src=""
        alt="Salon interior"
        class="absolute inset-0 w-full h-full object-cover opacity-20"
      />

      <div class="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p class="text-[#C6A15B] text-sm tracking-[0.3em] uppercase mb-4 font-medium">Bienvenidos a</p>
        <h1 class="text-5xl sm:text-6xl lg:text-8xl font-serif mb-6 text-[#2E2E2E] text-balance">Lumière Beauty</h1>
        <p class="text-lg sm:text-xl text-[#2E2E2E]/60 mb-10 max-w-2xl mx-auto text-pretty">
          Donde la elegancia se encuentra con la excelencia. Descubre una experiencia de belleza única y transformadora.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <my-button color="reservar_ahora">
            Reservar Ahora
          </my-button>
          <my-button color="secundario_transparente">
            Ver Servicios
          </my-button>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown class="w-6 h-6 text-[#D4A5A5]" />
      </div>
    </section>

    <!-- Sección de Servicios -->
    <section class="py-20 lg:py-20 px-4 bg-white">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <p class="text-[#C6A15B] text-sm tracking-[0.3em] uppercase mb-4 font-medium">Nuestros Servicios</p>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#2E2E2E]">Tratamientos Exclusivos</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="service in services" :key="service.name"
               class="group relative overflow-hidden rounded-2xl bg-[#FAFAFA] border border-[#D4A5A5]/20 hover:border-[#C6A15B]/50 transition-all duration-300 shadow-sm hover:shadow-lg">
            <div class="aspect-[4/5] overflow-hidden">
              <img :src="service.image" :alt="service.name"
                   class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-[#2E2E2E]/80 via-[#2E2E2E]/30 to-transparent"></div>
            <div class="absolute bottom-0 left-0 right-0 p-6">
              <h3 class="text-xl font-serif mb-2 text-white">{{ service.name }}</h3>
              <p class="text-sm text-white/80 mb-3">{{ service.description }}</p>
              <p class="text-[#C6A15B] font-medium">Desde {{ service.price }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sección de características -->
    <section class="py-20 lg:py-20 px-4 bg-[#FAFAFA]">
      <div class="max-w-7xl mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p class="text-[#C6A15B] text-sm tracking-[0.3em] uppercase mb-4 font-medium">Por qué elegirnos</p>
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif mb-6 text-[#2E2E2E]">Una Experiencia Incomparable</h2>
            <p class="text-[#2E2E2E]/60 mb-10">
              En Lumière, cada detalle está diseñado para brindarte una experiencia de belleza excepcional.
              Nuestro equipo de expertos utiliza las técnicas más avanzadas y productos de la más alta calidad.
            </p>

            <div class="space-y-6">
              <div v-for="feature in features" :key="feature.title" class="flex gap-4">
                <div class="flex-shrink-0 w-12 h-12 rounded-full bg-[#D4A5A5]/20 flex items-center justify-center">
                  <component :is="feature.icon" class="w-6 h-6 text-[#C6A15B]" />
                </div>
                <div>
                  <h3 class="font-medium mb-1 text-[#2E2E2E]">{{ feature.title }}</h3>
                  <p class="text-sm text-[#2E2E2E]/60">{{ feature.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="relative">
            <div class="aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
              <img src="https://plus.unsplash.com/premium_photo-1663040098711-ab1706dee999?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                   alt="Beauty treatment" class="w-full h-full object-cover"/>
            </div>
            <div class="absolute -bottom-8 -left-8 bg-[#C6A15B] rounded-2xl p-6 hidden lg:block shadow-lg">
              <p class="text-4xl font-serif mb-1 text-white">10+</p>
              <p class="text-sm text-white/80">Años de experiencia</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sección CTA -->
    <section class="py-20 lg:py-32 px-4 bg-[#D4A5A5]/10">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif mb-6 text-[#2E2E2E]">Reserva Tu Cita Hoy</h2>
        <p class="text-[#2E2E2E]/60 mb-10 max-w-2xl mx-auto">
          Déjate consentir por nuestros expertos. Reserva tu cita ahora y descubre por qué somos el salón preferido de la ciudad.
        </p>
        <my-button color="agendar_cita">
          Agendar Cita
        </my-button>
      </div>
    </section> 

  </div>
</template>


