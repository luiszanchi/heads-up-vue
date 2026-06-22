import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CategoryView from '@/views/CategoryView.vue'
import GameView from '@/views/GameView.vue'
import ResultsView from '@/views/ResultsView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/',          name: 'home',     component: HomeView },
    { path: '/category',  name: 'category', component: CategoryView },
    { path: '/game',      name: 'game',     component: GameView },
    { path: '/results',   name: 'results',  component: ResultsView }
  ]
})

export default router
