import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import beforeEach from '@/router/beforeEach.ts'
import afterEach from '@/router/afterEach.ts'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
    },
    {
      path: '/services',
      name: 'services',
      component: () => import('../views/ServicesView.vue'),
    },
    {
      path: '/work',
      name: 'work',
      component: () => import('../views/WorkView.vue'),
    },
  ],
})

router.beforeEach(beforeEach)
router.afterEach(afterEach)

export default router
