
<script setup>
    import { RouterView } from 'vue-router';
    import PublicNav from './components/PublicNav.vue';
    import PublicFooter from './components/PublicFooter.vue';
    import { ref } from 'vue';

    const mobileMenuOpen = ref(false);
</script>

<template>
    <public-nav v-model="mobileMenuOpen" />
    <RouterView></RouterView>
    <public-footer />
</template>