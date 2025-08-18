import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Lista from '../views/ListaView.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/lista/:id',
    name: 'Lista',
    component: Lista
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;