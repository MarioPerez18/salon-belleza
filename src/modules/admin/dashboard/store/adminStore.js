import { defineStore } from "pinia";
import adminService from "../services/adminService";
import { ref, computed } from "vue";


export const useAdminStore = defineStore( 'admin', () => {

    //Verificar si el usuario está autenticado
    const token = ref(sessionStorage.getItem('access_token')) || null;
    const isAuthenticated = computed(() => !!token.value);
    const _servicios = ref(null);
    const servicios = computed( () => _servicios.value);

    async function crear_servicio(servicio){
        const response = await adminService.crear_servicio(servicio);
        return response;
    }

    // async function traer_servicios(){
    //     const response = await adminService.traer_servicios();
    //     return response;
    // }

    async function fetchServiciosClientes(){
        if(isAuthenticated.value){
            try{
                _servicios.value = await adminService.traer_servicios();
            }catch(error){
                throw error;
            }
        }
    }

    return{
        isAuthenticated,
        crear_servicio,
        fetchServiciosClientes,
        servicios
    }

});

