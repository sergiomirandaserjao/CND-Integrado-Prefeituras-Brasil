import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import History from '../components/History.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/history', component: History }
  ]
})
