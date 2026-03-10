

const routes = [
    {
        path: 'dashboard',
        name: 'admin.dashboard',
        component: () => import('@/modules/admin/dashboard/views/Dashboard.vue'),
        children: [
            {
                path: '',
                name: 'admin.dashboard.home',
                component: () => import('@/modules/admin/dashboard/views/HomeDashboard.vue')
            },
            {
                path: 'citas',
                name: 'admin.dashboard.citas',
                component: () => import('@/modules/admin/dashboard/views/CitasView.vue')
            },
            {
                path: 'servicios',
                name: 'admin.dashboard.servicios',
                component: () => import('@/modules/admin/dashboard/views/Servicios.vue')
            },
            {
                path: 'horarios',
                name: 'admin.dashboard.horarios',
                component: () => import('@/modules/admin/dashboard/views/Horarios.vue')
            },
            {
                path: 'pagos',
                name: 'admin.dashboard.pagos',
                component: () => import('@/modules/admin/dashboard/views/Pagos.vue')
            },
            {
                path: 'perfil',
                name: 'admin.dashboard.perfil',
                component: () => import('@/modules/admin/dashboard/views/Perfil.vue')
            }

        ]
    },
    
];

export default routes;