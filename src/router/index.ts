import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
import SignupView from '@/views/SignupView.vue'
import PdpsView from '@/views/PdpsView.vue'
import PdpView from '@/views/PdpView.vue'
import CreateItemView from '@/views/CreateItemView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      alias: '/home',
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/register',
      name: 'register',
      component: SignupView,
    },
    {
      path: '/pdps',
      children: [
        { path: '', component: PdpsView },
        { path: ':id(\\d+)', component: PdpView },
      ]
    },
    {
      path: '/items/create',
      name: 'create-item',
      component: CreateItemView,
    },
  ],
})

export default router
