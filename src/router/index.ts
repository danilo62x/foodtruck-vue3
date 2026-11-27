import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    // Public site (navbar + footer + cart drawer)
    {
      path: '/',
      component: () => import('@/components/layout/PublicLayout.vue'),
      children: [
        { path: '', name: 'home', component: () => import('@/views/public/HomeView.vue') },
        { path: 'cardapio', name: 'menu', component: () => import('@/views/public/MenuView.vue') },
        { path: 'item/:slug', name: 'item', component: () => import('@/views/public/ItemView.vue') },
        { path: 'carrinho', name: 'cart', component: () => import('@/views/public/CartView.vue') },
        { path: 'pedido/:code', name: 'track', component: () => import('@/views/public/TrackOrderView.vue') },
        { path: 'onde-estamos', name: 'location', component: () => import('@/views/public/LocationView.vue') },
        { path: 'sobre', name: 'about', component: () => import('@/views/public/AboutView.vue') },
      ],
    },

    // Auth (blank layout)
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/public/LoginView.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/registro',
      name: 'register',
      component: () => import('@/views/public/RegisterView.vue'),
      meta: { layout: 'blank' },
    },

    // App (guarded, sidebar layout — truck operation)
    {
      path: '/app',
      component: () => import('@/components/layout/AppLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        { path: '', name: 'dashboard', component: () => import('@/views/app/DashboardView.vue') },
        { path: 'pedidos', name: 'orders', component: () => import('@/views/app/OrdersQueueView.vue') },
        { path: 'cardapio', name: 'manage-menu', component: () => import('@/views/app/MenuAdminView.vue') },
        { path: 'localizacao', name: 'manage-location', component: () => import('@/views/app/LocationAdminView.vue') },
        { path: 'configuracoes', name: 'settings', component: () => import('@/views/app/SettingsView.vue') },
      ],
    },

    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/app/NotFoundView.vue'),
      meta: { layout: 'blank' },
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()
  if (to.matched.some((r) => r.meta.requiresAuth) && !auth.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else if (to.name === 'login' && auth.isAuthenticated) {
    next({ name: 'dashboard' })
  } else {
    next()
  }
})

export default router
