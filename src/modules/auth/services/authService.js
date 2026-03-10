import apiClient from "@/api/axiosConfig";

export default{
    async login(credenciales){
        try{
            const response = await apiClient.post('auth/login', credenciales);
            return response.data;
        }catch(error){
            throw error.response.data;
        }
    },

    async register(credenciales){
        try{
            const response = await apiClient.post('auth/register', credenciales);
            return response.data;
        }catch(error){
            throw error.response.data;
        }
    },

    async logout(){
        try{
            const response = await apiClient.delete('auth/logout');
            return response.data;
        }catch(error){
            throw error.response.data;
        }

    }
}