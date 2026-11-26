<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import BottomNavBar from '@/components/BottomNavBar.vue'

const router = useRouter()

type NotifItem = {
  id: number
  icon: 'bell' | 'check'
  title: string
  body: string
  isRead: boolean
  group: 'today' | 'yesterday'
}

const notifications = ref<NotifItem[]>([
  { id: 1, icon: 'bell', title: 'Waktunya minum air, Bunda', body: 'Yuk, ambil jeda dan minum air putih agar Bunda tetap segar.', isRead: false, group: 'today' },
  { id: 2, icon: 'check', title: 'Bagaimana perasaan Bunda?', body: 'Luangkan waktu untuk bercerita di jurnal harian Bunda.', isRead: false, group: 'today' },
  { id: 3, icon: 'check', title: 'Kenali nutrisi untuk Bunda', body: 'Baca pilihan nutrisi dan vitamin di menu edukasi kehamilan.', isRead: false, group: 'today' },
  { id: 4, icon: 'bell', title: 'Saatnya beristirahat', body: 'Terima kasih sudah menjalani hari. Luangkan waktu untuk diri Bunda.', isRead: true, group: 'yesterday' },
  { id: 5, icon: 'bell', title: 'Selamat datang di Bumilcare!', body: 'Teman untuk mencatat cerita dan menemani perjalanan kehamilan.', isRead: true, group: 'yesterday' },
])

const activeTab = ref<'all' | 'unread'>('all')

const unreadCount = computed(() => notifications.value.filter(n => !n.isRead).length)

const filtered = computed(() =>
  activeTab.value === 'unread'
    ? notifications.value.filter(n => !n.isRead)
    : notifications.value
)

const todayItems = computed(() => filtered.value.filter(n => n.group === 'today'))
const yesterdayItems = computed(() => filtered.value.filter(n => n.group === 'yesterday'))

function markAllRead() {
  notifications.value.forEach(n => { n.isRead = true })
}

function markRead(id: number) {
  const n = notifications.value.find(n => n.id === id)
  if (n) n.isRead = true
}
</script>

<template>
  <div class="min-h-screen w-full flex justify-center items-start bg-neutral-900 sm:py-4">
    <div
      class="w-full max-w-[400px] min-h-screen sm:min-h-[844px] sm:max-h-[920px] sm:rounded-[38px] sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col bg-gradient-to-b from-[#ffd3dc] via-[#ffa0b6] to-[#f4688b]"
    >

      <!-- Header -->
      <div class="flex items-center px-5 pt-10 pb-3">
        <button
          @click="router.push('/home')"
          class="w-9 h-9 rounded-full bg-white/50 backdrop-blur flex items-center justify-center shadow-sm"
          aria-label="Kembali"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#372027" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <h1 class="flex-1 text-center text-lg font-bold text-[#372027] pr-9">Notifikasi</h1>
      </div>

      <!-- Body -->
      <div class="flex-1 overflow-y-auto flex flex-col">

        <!-- Sub-header info -->
        <div class="px-5 pb-3 flex items-center justify-between">
          <p class="text-xs text-[#4e343b] font-medium">
            {{ unreadCount }} notifikasi baru untuk Bunda
          </p>
          <button @click="markAllRead" class="text-xs font-semibold text-[#d21653]">Tandai dibaca</button>
        </div>

        <!-- Tab pills -->
        <div class="px-5 pb-4 flex gap-2">
          <button
            @click="activeTab = 'all'"
            class="px-4 py-1.5 rounded-full text-sm font-semibold transition-all"
            :class="activeTab === 'all' ? 'bg-[#d21653] text-white shadow' : 'bg-white/60 text-[#4e343b]'"
          >Semua</button>
          <button
            @click="activeTab = 'unread'"
            class="px-4 py-1.5 rounded-full text-sm font-semibold transition-all"
            :class="activeTab === 'unread' ? 'bg-[#d21653] text-white shadow' : 'bg-white/60 text-[#4e343b]'"
          >Belum dibaca ({{ unreadCount }})</button>
        </div>

        <!-- Notifikasi list -->
        <div class="px-5 pb-4 space-y-5 flex-1">

          <!-- Hari ini -->
          <div v-if="todayItems.length">
            <p class="text-xs font-bold text-[#372027] mb-2">Hari ini</p>
            <div class="space-y-2">
              <button
                v-for="item in todayItems"
                :key="item.id"
                @click="markRead(item.id)"
                class="w-full bg-white/80 backdrop-blur rounded-2xl px-4 py-3 flex items-start gap-3 text-left shadow-sm active:scale-[0.98] transition-transform"
              >
                <!-- Icon -->
                <div
                  class="w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                  :class="item.icon === 'bell' ? 'bg-orange-100' : 'bg-pink-100'"
                >
                  <svg v-if="item.icon === 'bell'" width="18" height="18" viewBox="0 0 24 24" fill="#f97316">
                    <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
                  </svg>
                  <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="#d21653">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>

                <!-- Text -->
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-semibold text-[#372027] leading-snug">{{ item.title }}</p>
                  <p class="text-xs text-[#4e343b]/80 mt-0.5 leading-relaxed">{{ item.body }}</p>
                </div>

                <!-- Unread dot -->
                <div v-if="!item.isRead" class="w-2 h-2 rounded-full bg-red-500 shrink-0 mt-1.5"></div>
              </button>
            </div>
          </div>

          <!-- Kemarin -->
          <div v-if="yesterdayItems.length">
            <p class="text-xs font-bold text-[#372027] mb-2">Kemarin</p>
            <div class="space-y-2">
              <button
                v-for="item in yesterdayItems"
                :key="item.id"
                @click="markRead(item.id)"
                class="w-full bg-white/80 backdrop-blur rounded-2xl px-4 py-3 flex items-start gap-3 text-left shadow-sm active:scale-[0.98] transition-transform"
              >
                <!-- Icon -->
                <div class="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#f97316">
                    <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
                  </svg>
                </div>
                <!-- Text -->
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-semibold text-[#372027] leading-snug">{{ item.title }}</p>
                  <p class="text-xs text-[#4e343b]/80 mt-0.5 leading-relaxed">{{ item.body }}</p>
                </div>
              </button>
            </div>
          </div>

          <!-- Empty state -->
          <div v-if="!todayItems.length && !yesterdayItems.length" class="flex flex-col items-center pt-10 gap-3">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#d21653" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
            </svg>
            <p class="text-sm text-[#4e343b] text-center">Tidak ada notifikasi baru, Bunda 🌸</p>
          </div>

        </div>
      </div>

      <!-- Bottom Nav -->
      <BottomNavBar active-tab="notification" />
    </div>
  </div>
</template>
