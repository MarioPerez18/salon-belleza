<script setup>
import { computed,  } from 'vue';
import { useRoute } from 'vue-router';


    const props  = defineProps({
        to: [String, Object]
    });

    const route = useRoute();

    const isActive = computed( () => {
    if(!props.to){
        return false;
    }

    if(typeof props.to === 'string'){
        return route.path === props.to
    }

    if( props.to.name){
        return route.name === props.to.name;
    }

    return false;

})
</script>

<template>
    <RouterLink class="flex items-center gap-3 px-4 py-2 rounded-xl transition" :to="props.to" :class="{
          
            'bg-[#C6A15B]/10 text-[#C6A15B]' : isActive,
            'text-[#2E2E2E]/60 hover:bg-[#D4A5A5]/10 hover:text-[#2E2E2E]':!isActive
    }">
            <slot></slot>
            
    </RouterLink>

</template>