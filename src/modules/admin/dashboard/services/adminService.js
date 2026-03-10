import apiClient from "@/api/axiosConfig";

export default{

    async crear_servicio(servicio){
        try{
            const response = await apiClient.post('services', servicio);
            return response.data;
        }catch(error){
            throw error.response.data;
        }
    },

    async traer_servicios(){
        try{
            const response = await apiClient.get('services');
            return response.data;
        }catch(error){
            throw error.response.data;
        }
    }
}