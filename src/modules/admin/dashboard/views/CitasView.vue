<template>
  <div class="min-h-screen bg-[#FAFAFA]">
   

    <!-- Dropdown Filtros -->
    <div v-if="showFilterDropdown" class="fixed top-32 right-4 lg:top-24 lg:right-80 z-50 w-72 bg-white border border-[#D4A5A5]/20 rounded-2xl shadow-xl p-4">
      <h3 class="font-medium text-[#2E2E2E] mb-4">Filtrar citas</h3>
      <div class="space-y-4">
        <div>
          <label class="block text-sm text-[#2E2E2E]/60 mb-2">Estado</label>
          <div class="flex flex-wrap gap-2">
            <button v-for="status in filterStatuses" :key="status.value"
                    @click="toggleFilterStatus(status.value)"
                    :class="[
                      'px-3 py-1.5 rounded-lg text-xs font-medium transition',
                      selectedFilterStatuses.includes(status.value) ? 'bg-[#C6A15B] text-white' : 'bg-[#D4A5A5]/10 text-[#2E2E2E]/60 hover:bg-[#D4A5A5]/20'
                    ]">
              {{ status.label }}
            </button>
          </div>
        </div>
        <div>
          <label class="block text-sm text-[#2E2E2E]/60 mb-2">Profesional</label>
          <select v-model="filterProfessional" class="w-full px-3 py-2 border border-[#D4A5A5]/30 rounded-lg text-sm text-[#2E2E2E] bg-white">
            <option value="">Todos</option>
            <option v-for="pro in professionals" :key="pro" :value="pro">{{ pro }}</option>
          </select>
        </div>
        <div>
          <label class="block text-sm text-[#2E2E2E]/60 mb-2">Servicio</label>
          <select v-model="filterService" class="w-full px-3 py-2 border border-[#D4A5A5]/30 rounded-lg text-sm text-[#2E2E2E] bg-white">
            <option value="">Todos</option>
            <option v-for="service in services" :key="service" :value="service">{{ service }}</option>
          </select>
        </div>
        <div class="flex gap-2 pt-2">
          <button @click="clearFilters" class="flex-1 py-2 border border-[#D4A5A5]/30 rounded-lg text-sm text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
            Limpiar
          </button>
          <button @click="applyFilters" class="flex-1 py-2 bg-[#C6A15B] text-white rounded-lg text-sm hover:bg-[#b8944f] transition">
            Aplicar
          </button>
        </div>
      </div>
    </div>

    <!-- Main Content -->
     <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div class="hidden lg:block">
          <h1 class="text-2xl sm:text-3xl font-serif text-[#2E2E2E]">Citas</h1>
          <p class="text-[#2E2E2E]/50">Gestiona todas las citas del salón</p>
        </div>
        <div class="flex items-center gap-3">
          <!-- Input búsqueda funcional -->
          <div class="relative flex-1 sm:flex-initial">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2E2E2E]/40" />
            <input v-model="searchQuery" 
                   type="text" 
                   placeholder="Buscar citas..." 
                   @input="handleSearch"
                   class="w-full sm:w-64 pl-10 pr-4 py-2.5 bg-white border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E]" />
          </div>
          <!-- Botón filtrar funcional -->
          <button @click="showFilterDropdown = !showFilterDropdown" 
                  :class="[
                    'flex items-center gap-2 px-4 py-2.5 border rounded-xl transition',
                    hasActiveFilters ? 'bg-[#C6A15B]/10 border-[#C6A15B] text-[#C6A15B]' : 'bg-white border-[#D4A5A5]/30 hover:bg-[#D4A5A5]/10 text-[#2E2E2E]'
                  ]">
            <Filter class="w-4 h-4" />
            <span class="hidden sm:inline">Filtrar</span>
            <span v-if="hasActiveFilters" class="w-5 h-5 bg-[#C6A15B] text-white text-xs rounded-full flex items-center justify-center">{{ activeFiltersCount }}</span>
          </button>
          <!-- Botón nueva cita funcional -->
          <!-- <button @click="showNewAppointmentModal = true" class="flex items-center gap-2 px-4 py-2.5 bg-[#C6A15B] hover:bg-[#b8944f] text-white rounded-xl transition shadow-md">
            <Plus class="w-4 h-4" />
            <span class="hidden sm:inline">Nueva Cita</span>
          </button> -->
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <!-- Stats clickeables -->
        <div v-for="stat in stats" :key="stat.label" 
             @click="filterByStatType(stat.filterType)"
             class="bg-white border border-[#D4A5A5]/20 rounded-xl p-4 shadow-sm cursor-pointer hover:shadow-md hover:border-[#C6A15B]/30 transition">
          <div class="flex items-center gap-3">
            <div :class="['w-10 h-10 rounded-lg flex items-center justify-center', stat.bgColor]">
              <component :is="stat.icon" :class="['w-5 h-5', stat.iconColor]" />
            </div>
            <div>
              <p class="text-xs text-[#2E2E2E]/50">{{ stat.label }}</p>
              <p class="text-xl font-bold text-[#2E2E2E]">{{ stat.value }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- View Toggle & Date Navigation -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <!-- Tabs de vista funcionales -->
        <div class="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
          <button 
            v-for="view in views" 
            :key="view.id"
            @click="setActiveView(view.id)"
            :class="[
              'px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap',
              activeView === view.id ? 'bg-[#C6A15B] text-white' : 'bg-white border border-[#D4A5A5]/30 text-[#2E2E2E]/60 hover:bg-[#D4A5A5]/10'
            ]"
          >
            {{ view.label }}
          </button>
        </div>
        <!-- Navegación de fechas funcional -->
        <div class="flex items-center gap-2">
          <button @click="prevMonth" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
            <ChevronLeft class="w-5 h-5 text-[#2E2E2E]" />
          </button>
          <button @click="showDatePickerModal = true" class="text-sm font-medium text-[#2E2E2E] min-w-[120px] text-center hover:text-[#C6A15B] transition cursor-pointer">
            {{ currentMonthYear }}
          </button>
          <button @click="nextMonth" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition">
            <ChevronRight class="w-5 h-5 text-[#2E2E2E]" />
          </button>
        </div>
      </div>

      <!-- Appointments Table -->
      <!-- <div class="bg-white border border-[#D4A5A5]/20 rounded-2xl overflow-hidden shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-[#D4A5A5]/20 bg-[#FAFAFA]">
                <th class="px-4 py-4 text-left text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider">Cliente</th>
                <th class="px-4 py-4 text-left text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider">Servicio</th>
                <th class="px-4 py-4 text-left text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider hidden sm:table-cell">Fecha</th>
                <th class="px-4 py-4 text-left text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider">Hora</th>
                <th class="px-4 py-4 text-left text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider hidden md:table-cell">Profesional</th>
                <th class="px-4 py-4 text-left text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider">Estado</th>
                <th class="px-4 py-4 text-right text-xs font-semibold text-[#2E2E2E]/60 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#D4A5A5]/10">
              <tr v-for="appointment in filteredAppointments" :key="appointment.id" class="hover:bg-[#D4A5A5]/5 transition">
                <td class="px-4 py-4">
                  <div class="flex items-center gap-3">
                    <img :src="appointment.clientImage" :alt="appointment.client" class="w-10 h-10 rounded-full object-cover border-2 border-[#D4A5A5]/20" />
                    <div>
                      <p class="font-medium text-[#2E2E2E]">{{ appointment.client }}</p>
                      <p class="text-xs text-[#2E2E2E]/50 sm:hidden">{{ appointment.date }}</p>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-4">
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 rounded-lg bg-[#D4A5A5]/10 flex items-center justify-center">
                      <component :is="appointment.serviceIcon" class="w-4 h-4 text-[#D4A5A5]" />
                    </div>
                    <span class="text-[#2E2E2E]">{{ appointment.service }}</span>
                  </div>
                </td>
                <td class="px-4 py-4 hidden sm:table-cell">
                  <span class="text-[#2E2E2E]">{{ appointment.date }}</span>
                </td>
                <td class="px-4 py-4">
                  <span class="text-[#2E2E2E] font-medium">{{ appointment.time }}</span>
                </td>
                <td class="px-4 py-4 hidden md:table-cell">
                  <div class="flex items-center gap-2">
                    <img :src="appointment.professionalImage" :alt="appointment.professional" class="w-8 h-8 rounded-full object-cover" />
                    <span class="text-[#2E2E2E]">{{ appointment.professional }}</span>
                  </div>
                </td>
                <td class="px-4 py-4">
                 
                  <button @click="openStatusDropdown(appointment)"
                    :class="[
                      'px-3 py-1 rounded-full text-xs font-medium transition hover:opacity-80',
                      appointment.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                      appointment.status === 'pending' ? 'bg-[#C6A15B]/20 text-[#C6A15B]' :
                      appointment.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-[#D4A5A5]/20 text-[#D4A5A5]'
                    ]">
                    {{ appointment.statusLabel }}
                  </button>
                </td>
                <td class="px-4 py-4 text-right">
                  <div class="flex items-center justify-end gap-1">
                  
                    <button @click="viewAppointmentDetail(appointment)" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition" title="Ver detalles">
                      <Eye class="w-4 h-4 text-[#2E2E2E]/60" />
                    </button>
                    <button @click="editAppointment(appointment)" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg transition" title="Editar">
                      <Edit2 class="w-4 h-4 text-[#2E2E2E]/60" />
                    </button>
                    <button @click="confirmDeleteAppointment(appointment)" class="p-2 hover:bg-red-50 rounded-lg transition" title="Cancelar">
                      <Trash2 class="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        
        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 py-4 border-t border-[#D4A5A5]/20">
          <p class="text-sm text-[#2E2E2E]/50">Mostrando {{ paginationStart }}-{{ paginationEnd }} de {{ totalAppointments }} citas</p>
          <div class="flex items-center gap-1">
            <button @click="prevPage" :disabled="currentPage === 1" 
                    :class="['px-3 py-1.5 text-sm rounded-lg transition', currentPage === 1 ? 'text-[#2E2E2E]/30 cursor-not-allowed' : 'hover:bg-[#D4A5A5]/10 text-[#2E2E2E]/60']">
              Anterior
            </button>
            <button v-for="page in visiblePages" :key="page" 
                    @click="goToPage(page)"
                    :class="['px-3 py-1.5 text-sm rounded-lg transition', currentPage === page ? 'bg-[#C6A15B] text-white' : 'hover:bg-[#D4A5A5]/10 text-[#2E2E2E]/60']">
              {{ page }}
            </button>
            <span v-if="totalPages > 5" class="px-2 text-[#2E2E2E]/40">...</span>
            <button v-if="totalPages > 5" @click="goToPage(totalPages)" 
                    :class="['px-3 py-1.5 text-sm rounded-lg transition', currentPage === totalPages ? 'bg-[#C6A15B] text-white' : 'hover:bg-[#D4A5A5]/10 text-[#2E2E2E]/60']">
              {{ totalPages }}
            </button>
            <button @click="nextPage" :disabled="currentPage === totalPages"
                    :class="['px-3 py-1.5 text-sm rounded-lg transition', currentPage === totalPages ? 'text-[#2E2E2E]/30 cursor-not-allowed' : 'hover:bg-[#D4A5A5]/10 text-[#2E2E2E]/60']">
              Siguiente
            </button>
          </div>
        </div>
      </div>  -->



      <TablaCitas 
        :filteredAppointments="filteredAppointments"
        v-model="selectedAppointment"
        v-model:showDetailModal="showDetailModal"
        v-model:isEditing="isEditing"
        v-model:appointmentForm="appointmentForm"
        v-model:showNewAppointmentModal="showNewAppointmentModal"
        v-model:showDeleteModal="showDeleteModal"
        v-model:statusToChange="statusToChange"
        v-model:showStatusModal="showStatusModal"
      />


    <!-- Modal Nueva/Editar Cita -->
    <!-- <div v-if="showNewAppointmentModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="closeAppointmentModal"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-[#D4A5A5]/20">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-serif text-[#2E2E2E]">{{ isEditing ? 'Editar Cita' : 'Nueva Cita' }}</h2>
            <button @click="closeAppointmentModal" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg">
              <X class="w-5 h-5 text-[#2E2E2E]" />
            </button>
          </div>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Cliente *</label>
            <input v-model="appointmentForm.client" type="text" placeholder="Nombre del cliente" 
                   class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E]" />
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Servicio *</label>
            <select v-model="appointmentForm.service" 
                    class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] bg-white">
              <option value="">Seleccionar servicio</option>
              <option v-for="service in services" :key="service" :value="service">{{ service }}</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Fecha *</label>
              <input v-model="appointmentForm.date" type="date" 
                     class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E]" />
            </div>
            <div>
              <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Hora *</label>
              <select v-model="appointmentForm.time" 
                      class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] bg-white">
                <option value="">Seleccionar hora</option>
                <option v-for="time in availableTimes" :key="time" :value="time">{{ time }}</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Profesional *</label>
            <select v-model="appointmentForm.professional" 
                    class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] bg-white">
              <option value="">Seleccionar profesional</option>
              <option v-for="pro in professionals" :key="pro" :value="pro">{{ pro }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-[#2E2E2E] mb-2">Notas</label>
            <textarea v-model="appointmentForm.notes" rows="3" placeholder="Notas adicionales..."
                      class="w-full px-4 py-3 border border-[#D4A5A5]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 text-[#2E2E2E] resize-none"></textarea>
          </div>
        </div>
        <div class="p-6 border-t border-[#D4A5A5]/20 flex gap-3">
          <button @click="closeAppointmentModal" class="flex-1 py-3 border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
            Cancelar
          </button>
          <button @click="saveAppointment" class="flex-1 py-3 bg-[#C6A15B] text-white rounded-xl hover:bg-[#b8944f] transition">
            {{ isEditing ? 'Guardar Cambios' : 'Crear Cita' }}
          </button>
        </div>
      </div>
    </div> -->
    <div>
     
    </div>

     <EditarCita 
      v-model:showNewAppointmentModal="showNewAppointmentModal"
      v-model:appointmentForm="appointmentForm"
      :services="services"
      :availableTimes="availableTimes"
    />
   
    <!-- Modal Detalle Cita -->
    <div v-if="showDetailModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showDetailModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div class="p-6 border-b border-[#D4A5A5]/20">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-serif text-[#2E2E2E]">Detalle de Cita</h2>
            <button @click="showDetailModal = false" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg">
              <X class="w-5 h-5 text-[#2E2E2E]" />
            </button>
          </div>
        </div>
        <div class="p-6" v-if="selectedAppointment">
          <div class="flex items-center gap-4 mb-6">
            <img :src="selectedAppointment.clientImage" :alt="selectedAppointment.client" class="w-16 h-16 rounded-full object-cover border-2 border-[#D4A5A5]/20" />
            <div>
              <h3 class="font-medium text-lg text-[#2E2E2E]">{{ selectedAppointment.client }}</h3>
              <p class="text-[#2E2E2E]/50">{{ selectedAppointment.service }}</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="flex items-center gap-3 p-3 bg-[#FAFAFA] rounded-xl">
              <Calendar class="w-5 h-5 text-[#C6A15B]" />
              <div>
                <p class="text-sm text-[#2E2E2E]/50">Fecha</p>
                <p class="font-medium text-[#2E2E2E]">{{ selectedAppointment.date }}</p>
              </div>
            </div>
            <div class="flex items-center gap-3 p-3 bg-[#FAFAFA] rounded-xl">
              <Clock class="w-5 h-5 text-[#C6A15B]" />
              <div>
                <p class="text-sm text-[#2E2E2E]/50">Hora</p>
                <p class="font-medium text-[#2E2E2E]">{{ selectedAppointment.time }}</p>
              </div>
            </div>
            <div class="flex items-center gap-3 p-3 bg-[#FAFAFA] rounded-xl">
              <User class="w-5 h-5 text-[#C6A15B]" />
              <div>
                <p class="text-sm text-[#2E2E2E]/50">Profesional</p>
                <p class="font-medium text-[#2E2E2E]">{{ selectedAppointment.professional }}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="p-6 border-t border-[#D4A5A5]/20 flex gap-3">
          <button @click="editAppointment(selectedAppointment)" class="flex-1 py-3 border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition flex items-center justify-center gap-2">
            <Edit2 class="w-4 h-4" />
            Editar
          </button>
          <button @click="quickConfirmAppointment" class="flex-1 py-3 bg-[#C6A15B] text-white rounded-xl hover:bg-[#b8944f] transition flex items-center justify-center gap-2">
            <Check class="w-4 h-4" />
            Confirmar
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Cambiar Status -->
    <div v-if="showStatusModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showStatusModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-xs">
        <div class="p-4 border-b border-[#D4A5A5]/20">
          <h3 class="font-medium text-[#2E2E2E]">Cambiar Estado</h3>
        </div>
        <div class="p-2">
          <button v-for="status in statusOptions" :key="status.value"
                  @click="changeAppointmentStatus(status.value)"
                  :class="['w-full flex items-center gap-3 px-4 py-3 rounded-xl transition', status.value === statusToChange?.status ? 'bg-[#C6A15B]/10' : 'hover:bg-[#D4A5A5]/10']">
            <span :class="['w-3 h-3 rounded-full', status.color]"></span>
            <span class="text-[#2E2E2E]">{{ status.label }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Confirmar Eliminación -->
    <div v-if="showDeleteModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showDeleteModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-sm">
        <div class="p-6 text-center">
          <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 class="w-8 h-8 text-red-500" />
          </div>
          <h3 class="text-lg font-medium text-[#2E2E2E] mb-2">¿Cancelar esta cita?</h3>
          <p class="text-[#2E2E2E]/60 text-sm mb-6">Esta acción cancelará la cita de {{ appointmentToDelete?.client }}. Se notificará al cliente.</p>
          <div class="flex gap-3">
            <button @click="showDeleteModal = false" class="flex-1 py-3 border border-[#D4A5A5]/30 rounded-xl text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
              No, mantener
            </button>
            <button @click="deleteAppointment" class="flex-1 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition">
              Sí, cancelar
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Selector de Fecha -->
    <div v-if="showDatePickerModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showDatePickerModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-xl p-6">
        <div class="flex items-center justify-between mb-4">
          <button @click="prevCalendarMonth" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg">
            <ChevronLeft class="w-5 h-5 text-[#2E2E2E]" />
          </button>
          <span class="font-medium text-[#2E2E2E]">{{ calendarMonthYear }}</span>
          <button @click="nextCalendarMonth" class="p-2 hover:bg-[#D4A5A5]/10 rounded-lg">
            <ChevronRight class="w-5 h-5 text-[#2E2E2E]" />
          </button>
        </div>
        <div class="grid grid-cols-7 gap-1 text-center mb-4">
          <span v-for="day in ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do']" :key="day" class="text-xs text-[#2E2E2E]/50 py-2">{{ day }}</span>
          <button v-for="date in calendarDays" :key="`${date.month}-${date.day}`" 
                  @click="selectCalendarDate(date)"
                  :class="[
                    'w-10 h-10 rounded-lg text-sm transition',
                    date.isToday ? 'bg-[#C6A15B] text-white' : 
                    date.isCurrentMonth ? 'hover:bg-[#D4A5A5]/10 text-[#2E2E2E]' : 'text-[#2E2E2E]/30'
                  ]">
            {{ date.day }}
          </button>
        </div>
        <div class="flex gap-2">
          <button @click="goToToday" class="flex-1 py-2 border border-[#D4A5A5]/30 rounded-xl text-sm text-[#2E2E2E] hover:bg-[#D4A5A5]/10 transition">
            Hoy
          </button>
          <button @click="showDatePickerModal = false" class="flex-1 py-2 bg-[#C6A15B] text-white rounded-xl text-sm hover:bg-[#b8944f] transition">
            Cerrar
          </button>
        </div>
      </div>
    </div>

    <!-- Toast de confirmación -->
    <div v-if="showToast" class="fixed bottom-20 lg:bottom-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-[#2E2E2E] text-white rounded-xl shadow-lg flex items-center gap-3">
      <Check class="w-5 h-5 text-green-400" />
      {{ toastMessage }}
    </div>

    <!-- Mobile Bottom Navigation -->
    <NavMovilAdmin 
    :datos="mobileNavItems"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { 
  Sparkles, Menu, Bell, X, Search, Filter, Plus, ChevronLeft, ChevronRight,
  Eye, Edit2, Trash2, LayoutDashboard, Calendar, Users, Settings, User,
  Scissors, Droplets, Heart, DollarSign, Clock, CheckCircle, AlertCircle, Check
} from 'lucide-vue-next'
import NavMovilAdmin from '../components/NavMovilAdmin.vue'
import TablaCitas from '../components/TablaCitas.vue'
import EditarCita from '../components/EditarCita.vue'

// Estados de UI
const mobileMenuOpen = ref(false)
const showNotifications = ref(false)
const showFilterDropdown = ref(false)
const showNewAppointmentModal = ref(false)
const showDetailModal = ref(false)
const showStatusModal = ref(false)
const showDeleteModal = ref(false)
const showDatePickerModal = ref(false)
const showToast = ref(false)
const toastMessage = ref('')
const isEditing = ref(false)
const unreadNotifications = ref(3)

// Datos
const searchQuery = ref('')
const activeView = ref('all')
const currentPage = ref(1)
const itemsPerPage = 10
const currentMonth = ref(new Date().getMonth())
const currentYear = ref(new Date().getFullYear())
const calendarMonth = ref(new Date().getMonth())
const calendarYear = ref(new Date().getFullYear())

// Filtros
const selectedFilterStatuses = ref([])
const filterProfessional = ref('')
const filterService = ref('')

// Datos seleccionados
const selectedAppointment = ref(null)
const statusToChange = ref(null)
const appointmentToDelete = ref(null)

// Formulario
const appointmentForm = ref({
  id: null,
  client: '',
  service: '',
  date: '',
  time: '',
  professional: '',
  notes: ''
})

// Opciones
const availableTimes = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00']
const professionals = ['Ana López', 'Carmen Ruiz', 'Elena Sánchez', 'María Torres']
const services = ['Corte y Peinado', 'Coloración', 'Tratamiento Facial', 'Manicura Spa', 'Peinado Evento', 'Masaje Relajante', 'Keratina']

const filterStatuses = [
  { value: 'confirmed', label: 'Confirmada' },
  { value: 'pending', label: 'Pendiente' },
  { value: 'cancelled', label: 'Cancelada' }
]

const statusOptions = [
  { value: 'confirmed', label: 'Confirmada', color: 'bg-green-500' },
  { value: 'pending', label: 'Pendiente', color: 'bg-yellow-500' },
  { value: 'cancelled', label: 'Cancelada', color: 'bg-red-500' }
]

// Navegación
const sidebarItems = ref([
  { icon: LayoutDashboard, label: 'Dashboard', href: '#', active: false },
  { icon: Calendar, label: 'Citas', href: '#', active: true },
  { icon: Scissors, label: 'Servicios', href: '#', active: false },
  { icon: Users, label: 'Clientes', href: '#', active: false },
  { icon: DollarSign, label: 'Pagos', href: '#', active: false },
  { icon: Settings, label: 'Configuración', href: '#', active: false }
])

const mobileNavItems = ref([
  { icon: LayoutDashboard, label: 'Dashboard',  active: false },
  { icon: Calendar, label: 'Citas',  active: true },
  { icon: Users, label: 'Clientes',  active: false },
  { icon: Settings, label: 'Config',  active: false }
])

const views = [
  { id: 'all', label: 'Todas' },
  { id: 'today', label: 'Hoy' },
  { id: 'week', label: 'Esta semana' },
  { id: 'pending', label: 'Pendientes' }
]

const stats = ref([
  { label: 'Hoy', value: '12', icon: Calendar, bgColor: 'bg-[#D4A5A5]/10', iconColor: 'text-[#D4A5A5]', filterType: 'today' },
  { label: 'Pendientes', value: '5', icon: Clock, bgColor: 'bg-[#C6A15B]/10', iconColor: 'text-[#C6A15B]', filterType: 'pending' },
  { label: 'Confirmadas', value: '48', icon: CheckCircle, bgColor: 'bg-green-50', iconColor: 'text-green-500', filterType: 'confirmed' },
  { label: 'Canceladas', value: '3', icon: AlertCircle, bgColor: 'bg-red-50', iconColor: 'text-red-400', filterType: 'cancelled' }
])

const appointments = ref([
  { id: 1, client: 'María García', clientImage: '/placeholder.svg?height=40&width=40', service: 'Corte y Peinado', serviceIcon: Scissors, date: '15 Ene 2026', time: '10:00', professional: 'Ana López', professionalImage: '/placeholder.svg?height=32&width=32', status: 'confirmed', statusLabel: 'Confirmada' },
  { id: 2, client: 'Laura Martínez', clientImage: '/placeholder.svg?height=40&width=40', service: 'Tratamiento Facial', serviceIcon: Heart, date: '15 Ene 2026', time: '11:30', professional: 'Carmen Ruiz', professionalImage: '/placeholder.svg?height=32&width=32', status: 'pending', statusLabel: 'Pendiente' },
  { id: 3, client: 'Isabel Torres', clientImage: '/placeholder.svg?height=40&width=40', service: 'Manicura Spa', serviceIcon: Droplets, date: '15 Ene 2026', time: '14:00', professional: 'Elena Sánchez', professionalImage: '/placeholder.svg?height=32&width=32', status: 'confirmed', statusLabel: 'Confirmada' },
  { id: 4, client: 'Patricia Vega', clientImage: '/placeholder.svg?height=40&width=40', service: 'Coloración', serviceIcon: Droplets, date: '15 Ene 2026', time: '15:30', professional: 'Ana López', professionalImage: '/placeholder.svg?height=32&width=32', status: 'pending', statusLabel: 'Pendiente' },
  { id: 5, client: 'Rosa Méndez', clientImage: '/placeholder.svg?height=40&width=40', service: 'Peinado Evento', serviceIcon: Scissors, date: '16 Ene 2026', time: '09:00', professional: 'Ana López', professionalImage: '/placeholder.svg?height=32&width=32', status: 'confirmed', statusLabel: 'Confirmada' },
  { id: 6, client: 'Sofía Herrera', clientImage: '/placeholder.svg?height=40&width=40', service: 'Masaje Relajante', serviceIcon: Heart, date: '16 Ene 2026', time: '11:00', professional: 'Carmen Ruiz', professionalImage: '/placeholder.svg?height=32&width=32', status: 'cancelled', statusLabel: 'Cancelada' }
])

const notifications = ref([
  { id: 1, message: 'Nueva cita agendada por María García', time: 'Hace 5 min', read: false, icon: Calendar, bgColor: 'bg-[#D4A5A5]/20', iconColor: 'text-[#D4A5A5]' },
  { id: 2, message: 'Pago recibido de $1,200', time: 'Hace 15 min', read: false, icon: DollarSign, bgColor: 'bg-green-100', iconColor: 'text-green-600' },
  { id: 3, message: 'Cita cancelada por Laura M.', time: 'Hace 1 hora', read: true, icon: X, bgColor: 'bg-red-100', iconColor: 'text-red-500' }
])

// Computed
const currentMonthYear = computed(() => {
  const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
  return `${months[currentMonth.value]} ${currentYear.value}`
})

const calendarMonthYear = computed(() => {
  const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
  return `${months[calendarMonth.value]} ${calendarYear.value}`
})

const calendarDays = computed(() => {
  const days = []
  const firstDay = new Date(calendarYear.value, calendarMonth.value, 1)
  const lastDay = new Date(calendarYear.value, calendarMonth.value + 1, 0)
  const startDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1
  
  const prevMonthLastDay = new Date(calendarYear.value, calendarMonth.value, 0).getDate()
  for (let i = startDay - 1; i >= 0; i--) {
    days.push({ day: prevMonthLastDay - i, isCurrentMonth: false, isToday: false, month: calendarMonth.value - 1 })
  }
  
  const today = new Date()
  for (let i = 1; i <= lastDay.getDate(); i++) {
    const isToday = today.getDate() === i && today.getMonth() === calendarMonth.value && today.getFullYear() === calendarYear.value
    days.push({ day: i, isCurrentMonth: true, isToday, month: calendarMonth.value })
  }
  
  const remaining = 42 - days.length
  for (let i = 1; i <= remaining; i++) {
    days.push({ day: i, isCurrentMonth: false, isToday: false, month: calendarMonth.value + 1 })
  }
  
  return days
})

const hasActiveFilters = computed(() => {
  return selectedFilterStatuses.value.length > 0 || filterProfessional.value || filterService.value
})

const activeFiltersCount = computed(() => {
  let count = selectedFilterStatuses.value.length
  if (filterProfessional.value) count++
  if (filterService.value) count++
  return count
})

const filteredAppointments = computed(() => {
  let filtered = [...appointments.value]
  
  // Búsqueda
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(apt => 
      apt.client.toLowerCase().includes(query) ||
      apt.service.toLowerCase().includes(query) ||
      apt.professional.toLowerCase().includes(query)
    )
  }
  
  // Filtro por vista
  if (activeView.value === 'today') {
    filtered = filtered.filter(apt => apt.date === '15 Ene 2026')
  } else if (activeView.value === 'pending') {
    filtered = filtered.filter(apt => apt.status === 'pending')
  }
  
  // Filtros avanzados
  if (selectedFilterStatuses.value.length > 0) {
    filtered = filtered.filter(apt => selectedFilterStatuses.value.includes(apt.status))
  }
  if (filterProfessional.value) {
    filtered = filtered.filter(apt => apt.professional === filterProfessional.value)
  }
  if (filterService.value) {
    filtered = filtered.filter(apt => apt.service === filterService.value)
  }
  
  return filtered
})

const totalAppointments = computed(() => filteredAppointments.value.length)
const totalPages = computed(() => Math.ceil(totalAppointments.value / itemsPerPage))
const paginationStart = computed(() => (currentPage.value - 1) * itemsPerPage + 1)
const paginationEnd = computed(() => Math.min(currentPage.value * itemsPerPage, totalAppointments.value))
const visiblePages = computed(() => {
  const pages = []
  const start = Math.max(1, currentPage.value - 2)
  const end = Math.min(totalPages.value, start + 4)
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})

// Funciones de navegación
const setActiveNav = (item) => {
  sidebarItems.value.forEach(i => i.active = false)
  item.active = true
}

const setMobileNav = (item) => {
  mobileNavItems.value.forEach(i => i.active = false)
  item.active = true
}

const setActiveView = (viewId) => {
  activeView.value = viewId
  currentPage.value = 1
}

// Funciones de fecha
const prevMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
}

const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
}

const prevCalendarMonth = () => {
  if (calendarMonth.value === 0) {
    calendarMonth.value = 11
    calendarYear.value--
  } else {
    calendarMonth.value--
  }
}

const nextCalendarMonth = () => {
  if (calendarMonth.value === 11) {
    calendarMonth.value = 0
    calendarYear.value++
  } else {
    calendarMonth.value++
  }
}

const selectCalendarDate = (date) => {
  if (date.isCurrentMonth) {
    currentMonth.value = calendarMonth.value
    currentYear.value = calendarYear.value
    showDatePickerModal.value = false
  }
}

const goToToday = () => {
  const today = new Date()
  currentMonth.value = today.getMonth()
  currentYear.value = today.getFullYear()
  calendarMonth.value = today.getMonth()
  calendarYear.value = today.getFullYear()
  showDatePickerModal.value = false
}

// Funciones de filtro
const toggleFilterStatus = (status) => {
  const index = selectedFilterStatuses.value.indexOf(status)
  if (index > -1) {
    selectedFilterStatuses.value.splice(index, 1)
  } else {
    selectedFilterStatuses.value.push(status)
  }
}

const clearFilters = () => {
  selectedFilterStatuses.value = []
  filterProfessional.value = ''
  filterService.value = ''
}

const applyFilters = () => {
  showFilterDropdown.value = false
  currentPage.value = 1
}

const filterByStatType = (type) => {
  clearFilters()
  if (type === 'today') {
    activeView.value = 'today'
  } else if (type === 'pending') {
    selectedFilterStatuses.value = ['pending']
  } else if (type === 'confirmed') {
    selectedFilterStatuses.value = ['confirmed']
  } else if (type === 'cancelled') {
    selectedFilterStatuses.value = ['cancelled']
  }
  currentPage.value = 1
}

const handleSearch = () => {
  currentPage.value = 1
}

// Funciones de paginación
const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++
}

const goToPage = (page) => {
  currentPage.value = page
}

// Funciones de citas
const viewAppointmentDetail = (apt) => {
  selectedAppointment.value = apt
  showDetailModal.value = true
}

const editAppointment = (apt) => {
  isEditing.value = true
  appointmentForm.value = {
    id: apt.id,
    client: apt.client,
    service: apt.service,
    date: '',
    time: apt.time,
    professional: apt.professional,
    notes: ''
  }
  showDetailModal.value = false
  showNewAppointmentModal.value = true
}

const closeAppointmentModal = () => {
  showNewAppointmentModal.value = false
  isEditing.value = false
  appointmentForm.value = { id: null, client: '', service: '', date: '', time: '', professional: '', notes: '' }
}

const saveAppointment = () => {
  if (isEditing.value) {
    const index = appointments.value.findIndex(a => a.id === appointmentForm.value.id)
    if (index > -1) {
      appointments.value[index].client = appointmentForm.value.client
      appointments.value[index].service = appointmentForm.value.service
      appointments.value[index].time = appointmentForm.value.time
      appointments.value[index].professional = appointmentForm.value.professional
    }
    showToastMessage('Cita actualizada exitosamente')
  } else {
    const newId = Math.max(...appointments.value.map(a => a.id)) + 1
    appointments.value.push({
      id: newId,
      client: appointmentForm.value.client,
      clientImage: '/placeholder.svg?height=40&width=40',
      service: appointmentForm.value.service,
      serviceIcon: Scissors,
      date: '15 Ene 2026',
      time: appointmentForm.value.time,
      professional: appointmentForm.value.professional,
      professionalImage: '/placeholder.svg?height=32&width=32',
      status: 'pending',
      statusLabel: 'Pendiente'
    })
    showToastMessage('Cita creada exitosamente')
  }
  closeAppointmentModal()
}

const openStatusDropdown = (apt) => {
  statusToChange.value = apt
  showStatusModal.value = true
}

const changeAppointmentStatus = (newStatus) => {
  if (statusToChange.value) {
    statusToChange.value.status = newStatus
    statusToChange.value.statusLabel = statusOptions.find(s => s.value === newStatus)?.label || newStatus
    showToastMessage(`Estado cambiado a ${statusToChange.value.statusLabel}`)
  }
  showStatusModal.value = false
  statusToChange.value = null
}

const quickConfirmAppointment = () => {
  if (selectedAppointment.value) {
    selectedAppointment.value.status = 'confirmed'
    selectedAppointment.value.statusLabel = 'Confirmada'
    showToastMessage('Cita confirmada exitosamente')
  }
  showDetailModal.value = false
}

const confirmDeleteAppointment = (apt) => {
  appointmentToDelete.value = apt
  showDeleteModal.value = true
}

const deleteAppointment = () => {
  if (appointmentToDelete.value) {
    appointmentToDelete.value.status = 'cancelled'
    appointmentToDelete.value.statusLabel = 'Cancelada'
    showToastMessage('Cita cancelada exitosamente')
  }
  showDeleteModal.value = false
  appointmentToDelete.value = null
}

const markAllAsRead = () => {
  notifications.value.forEach(n => n.read = true)
  unreadNotifications.value = 0
}

const showToastMessage = (message) => {
  toastMessage.value = message
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 3000)
}
</script>
