<script setup>
import { onMounted } from 'vue';
import { RouterLink, RouterView } from 'vue-router';
import { useAdminStore } from './modules/admin/dashboard/store/adminStore';
import { useAuthStore } from './modules/auth/store/authStore';
const authStore = useAuthStore();
const adminStore = useAdminStore();

onMounted( async () =>{
  try{
    await adminStore.fetchServiciosClientes();
    console.log(adminStore.servicios);
  }catch(error){
    throw error;
  }
});

</script>


<template>
  <RouterView />
</template>


<style scoped>

</style>