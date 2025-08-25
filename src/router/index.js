import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import Dashboard from '@/views/DashboardView.vue'
import StudentInsightsView from '@/views/StudentInsightsView.vue'
import Home from '@/views/HomeView.vue' 
import GrupaView from '@/views/GroupView.vue'
import GradePredictionsView from '@/views/GradePredictionsView.vue'

const routes = [
  {
    path: '/',
    component: DefaultLayout,
    children: [
      {
        path: '',
        name: 'Home',
        component: Home
      },
      {
        path: 'dashboard',
        name: 'DashboardView',
        component: Dashboard
      },
      {
        path: 'studenti',
        name: 'Studenti',
        component: StudentInsightsView
      },
      {
        path: 'grupa',
        name: 'Grupa',
        component: GrupaView
      },
      {
        path: 'analitika',
        name: 'analitika',
        component: GradePredictionsView
      },
    ]
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
