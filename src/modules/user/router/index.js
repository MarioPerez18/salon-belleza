import reservadRoutes from '@/modules/user/dashboard/router/index'

const routes = [
    {
        path: 'perfil',
        name: 'perfil',
        component: () => import('@/modules/user/views/PerfilView.vue')
    },
    {
        path: 'mis-citas',
        name: 'mis-citas',
        component: () => import('@/modules/user/views/CitasView.vue')
    },
    {
        path: 'reservar',
        children: reservadRoutes
    }
];

export default routes;