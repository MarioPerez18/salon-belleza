const routes = [
    {
        path: '',
        component: import('@/modules/user/reserva/SeleccionaServicio.vue')
    },
    {
        path: 'fecha-hora',
        component: import('@/modules/user/reserva/SeleccionaHorario.vue')
    },
    {
        path: 'confirmar',
        component:  import('@/modules/user/reserva/ConfirmarCita.vue')
    },
    {
        path: 'pago',
        component: import('@/modules/user/reserva/Pago.vue')
    },
    {
        path: 'pago-exitoso',
        component:  import('@/modules/user/reserva/Exito.vue')
    }
];


export default routes;