import { createRouter, createWebHistory } from 'vue-router'
import publicRoutes from '@/modules/public/router/index'
import authRoutes from '@/modules/auth/router/index'
import userRoutes from '@/modules/user/router/index'
import adminRoutes from '@/modules/admin/router/index'


const routes = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/public/PublicLayout.vue'),
      children: publicRoutes
    },
    {
      path: '/auth',
      component: () => import('@/layouts/auth/AuthLayout.vue'),
      children: authRoutes
    },
    {
      path: '/admin',
      component: () => import('@/layouts/admin/AdminLayout.vue'),
      children: adminRoutes
    },
    {
      path: '/:usuario',
      name: 'usuario',
      redirect: {
        name: 'mis-citas',
      },
      component: () => import('@/layouts/user/UserLayout.vue'),
      children: userRoutes
    },
  ],
})

export default routes
