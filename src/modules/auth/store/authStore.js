import { defineStore } from "pinia";
import authService from "../services/authService";
import { computed, ref } from "vue";
import router from "@/router";

export const useAuthStore = defineStore('auth', () =>{
    //verificar si el usuario está autenticado
    const token = ref(sessionStorage.getItem('access_token')) || null;
    const isAuthenticated = computed(() => !!token.value);
    //propiedad privada
    const _user = ref(null);
    // variable que será usada por fuera de la tienda para acceder a la info del user, ademas de que solo será de lectura para evitar modificaciones
    const user = computed( () => _user.value);

    //login
    async function login(credenciales){
        const response = await authService.login(credenciales);
        sessionStorage.setItem('access_token', response.token);
        token.value = response.token;
        return response;
    }

    async function register(credenciales){
        const response = await authService.register(credenciales);
        sessionStorage.setItem('access_token', response.token);
        token.value = response.token;
        return response;
    }

    async function logout(){
       try{
            await authService.logout();
       }catch(error){
            throw error;
       } finally{
            sessionStorage.removeItem('access_token');
            token.value = null;
            _user.value = null;
            router.push('/auth/login');
       }
    }

    // async function fetchUser(){
    //     if(isAuthenticated.value){
    //         try{
    //             _user.value = await authService.me();
    //         }catch(error){
    //             logout();
    //         }
    //     }
    // }

    return{
        login,
        register,
        logout
    }
});