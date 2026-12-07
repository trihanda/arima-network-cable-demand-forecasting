import { createRouter, createWebHistory } from 'vue-router'
import ForecastingInventory from '@/components/ForecastingInventory.vue'
import LineChart from '@/components/LineChart.vue'

const routes = [
  { path: '/', component: ForecastingInventory },
  { path: '/line', component: LineChart },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router