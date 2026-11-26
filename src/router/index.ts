import { createRouter, createWebHistory } from 'vue-router'
import SplashView from '@/views/SplashView.vue'
import WelcomeView from '@/views/WelcomeView.vue'
import HomeView from '@/views/HomeView.vue'
import EmotionDetailView from '@/views/EmotionDetailView.vue'
import NutrisiVitaminView from '@/views/NutrisiVitaminView.vue'
import NutrientDetailView from '@/views/NutrientDetailView.vue'
import EdukasiKehamilanView from '@/views/EdukasiKehamilanView.vue'
import EdukasiVideoDetailView from '@/views/EdukasiVideoDetailView.vue'
import NotesPersalinanView from '@/views/NotesPersalinanView.vue'
import JurnalKehamilanView from '@/views/JurnalKehamilanView.vue'
import HplView from '@/views/HplView.vue'
import ProfileView from '@/views/ProfileView.vue'
import NotifikasiView from '@/views/NotifikasiView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'splash',
      component: SplashView,
    },
    {
      path: '/splash',
      redirect: '/',
    },
    {
      path: '/welcome',
      name: 'welcome',
      component: WelcomeView,
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/mood/:type',
      name: 'emotion-detail',
      component: EmotionDetailView,
    },
    {
      path: '/nutrisi-vitamin',
      name: 'nutrisi-vitamin',
      component: NutrisiVitaminView,
    },
    {
      path: '/nutrisi/:type',
      name: 'nutrient-detail',
      component: NutrientDetailView,
    },
    {
      path: '/edukasi-kehamilan',
      name: 'edukasi-kehamilan',
      component: EdukasiKehamilanView,
    },
    {
      path: '/edukasi-kehamilan/:id',
      name: 'edukasi-detail',
      component: EdukasiVideoDetailView,
    },
    {
      path: '/notes-persalinan',
      name: 'notes-persalinan',
      component: NotesPersalinanView,
    },
    {
      path: '/jurnal-kehamilan',
      name: 'jurnal-kehamilan',
      component: JurnalKehamilanView,
    },
    {
      path: '/hpl',
      name: 'hpl',
      component: HplView,
    },
    {
      path: '/profile',
      name: 'profile',
      component: ProfileView,
    },
    {
      path: '/notifikasi',
      name: 'notifikasi',
      component: NotifikasiView,
    },
  ],
})

export default router
