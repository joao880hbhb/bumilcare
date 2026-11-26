<script setup lang="ts">
import { useRouter } from 'vue-router'

const props = defineProps<{
  activeTab?: 'home' | 'notification' | 'journal' | 'profile'
}>()

const router = useRouter()

const navigateTo = (tab: 'home' | 'notification' | 'journal' | 'profile') => {
  if (tab === 'home') {
    router.push('/home')
  } else if (tab === 'journal') {
    router.push('/jurnal-kehamilan')
  } else if (tab === 'notification') {
    router.push('/notifikasi')
  } else if (tab === 'profile') {
    router.push('/profile')
  }
}
</script>

<template>
  <!-- Bottom Navigation Bar sesuai Screenshot -->
  <nav class="w-full bg-white border-t border-pink-100/80 py-2 px-4 flex items-center justify-around shadow-sm select-none z-30">
    
    <!-- 1. HOME -->
    <button
      type="button"
      @click="navigateTo('home')"
      class="flex items-center justify-center transition-all cursor-pointer active:scale-95"
      :class="props.activeTab === 'home' ? 'bg-[#ffd7e2] px-4 py-1.5 rounded-full' : 'p-2 text-[#d21653] hover:opacity-80'"
      aria-label="Home"
    >
      <svg class="w-6 h-6 text-[#d21653]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
      </svg>
    </button>

    <!-- 2. NOTIFIKASI / REMINDER -->
    <button
      type="button"
      @click="navigateTo('notification')"
      class="flex items-center justify-center transition-all cursor-pointer active:scale-95"
      :class="props.activeTab === 'notification' ? 'bg-[#ffd7e2] px-4 py-1.5 rounded-full' : 'p-2 text-[#d21653] hover:opacity-80'"
      aria-label="Notifikasi"
    >
      <svg class="w-6 h-6 text-[#d21653]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
      </svg>
    </button>

    <!-- 3. JURNAL KEHAMILAN -->
    <button
      type="button"
      @click="navigateTo('journal')"
      class="flex items-center justify-center transition-all cursor-pointer active:scale-95"
      :class="props.activeTab === 'journal' ? 'bg-[#ffd7e2] px-4 py-1.5 rounded-full' : 'p-2 text-[#d21653] hover:opacity-80'"
      aria-label="Jurnal Kehamilan"
    >
      <svg class="w-6 h-6 text-[#d21653]" viewBox="0 0 24 24" fill="currentColor">
        <!-- Square note with pencil cut out -->
        <path d="M3 3v18h18V3H3zm14.71 5.71l-1.42 1.42-2.42-2.42 1.42-1.42a1 1 0 0 1 1.42 0l1 1a1 1 0 0 1 0 1.42zM7 17v-2.42l6.87-6.87 2.42 2.42L9.42 17H7z"/>
      </svg>
    </button>

    <!-- 4. PROFIL -->
    <button
      type="button"
      @click="navigateTo('profile')"
      class="flex items-center justify-center transition-all cursor-pointer active:scale-95"
      :class="props.activeTab === 'profile' ? 'bg-[#ffd7e2] px-4 py-1.5 rounded-full' : 'p-2 text-[#d21653] hover:opacity-80'"
      aria-label="Profil"
    >
      <svg class="w-6 h-6 text-[#d21653]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
      </svg>
    </button>

  </nav>
</template>
