import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MenuView from '../views/MenuView.vue'
import CartView from '../views/CartView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'HomeView',
      component: HomeView,
    },
    {
      path: '/menu',
      name: 'MenuView',
      component: MenuView,
    },
    {
      path: '/cart',
      name: 'CartView',
      component: CartView,
    },
  ],
})

export default router
