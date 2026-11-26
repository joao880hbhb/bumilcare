<script setup lang="ts">
import { useRouter } from 'vue-router'
import BottomNavBar from '@/components/BottomNavBar.vue'
import ImgPlaceholder from '@/components/ImgPlaceholder.vue'
import { PHOTO_PATHS } from '@/constants/assets'
import { useUserStore } from '@/composables/useUserStore'

const router = useRouter()
const store = useUserStore()

const menus = [
  { id: 'edit', label: 'Ubah nama Bunda ✏️' },
  { id: 'data', label: 'Data kehamilan (HPL) 🗓️' },
  { id: 'notif', label: 'Pengingat & notifikasi 🔔' },
  { id: 'help', label: 'Pusat bantuan & info medis 💡' },
]

function handleMenu(id: string) {
  if (id === 'notif') {
    router.push('/notifikasi')
  } else if (id === 'data') {
    router.push('/hpl')
  } else if (id === 'edit') {
    const newName = prompt('Masukkan nama panggilan Bunda yang baru:', store.name.value)
    if (newName && newName.trim()) {
      store.setName(newName.trim())
      alert(`Nama Bunda berhasil diperbarui menjadi ${newName.trim()}! 🌸`)
    }
  } else if (id === 'help') {
    alert('Bumilcare dirancang untuk mendampingi masa kehamilan Bunda dengan perhitungan HPL rumus medis Naegele & Parikh, pemantauan nutrisi, dan jurnal kehamilan.')
  }
}

function handleKeluar() {
  if (confirm('Bunda yakin ingin keluar dan mereset semua data di perangkat ini?')) {
    store.resetOnboarding()
    router.push('/')
  }
}
</script>

<template>
  <div class="min-h-screen w-full flex justify-center items-start bg-neutral-900 sm:py-4 select-none">
    <div
      class="w-full max-w-[400px] min-h-screen sm:min-h-[844px] sm:max-h-[920px] sm:rounded-[38px] sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col bg-gradient-to-b from-[#ffd3dc] via-[#ffa0b6] to-[#f4688b] text-neutral-800"
    >

      <!-- Header -->
      <div class="flex items-center px-5 pt-8 pb-2">
        <button
          @click="router.push('/home')"
          class="w-9 h-9 rounded-full bg-white/50 backdrop-blur flex items-center justify-center shadow-xs active:scale-95 transition-transform"
          aria-label="Kembali"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#372027" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <h1 class="flex-1 text-center text-lg font-extrabold text-[#372027] pr-9">Profil Bunda</h1>
      </div>

      <!-- Body -->
      <div class="flex-1 overflow-y-auto px-5 pb-4 flex flex-col gap-3.5 scrollbar-none">

        <!-- Avatar -->
        <div class="flex flex-col items-center pt-2 pb-1 text-center">
          <div class="relative w-24 h-24">
            <div class="w-24 h-24 rounded-full bg-white border-4 border-white shadow-md overflow-hidden flex items-center justify-center p-1.5">
              <ImgPlaceholder
                :src="PHOTO_PATHS.avatarBunda"
                alt="Avatar Bunda"
                class="w-full h-full object-contain"
              />
            </div>
            <!-- Edit badge -->
            <button
              @click="handleMenu('edit')"
              class="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-white border-2 border-pink-200 shadow flex items-center justify-center active:scale-90 transition-transform"
              title="Ubah Nama"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#d21653" stroke-width="2.5" stroke-linecap="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
          </div>
          <p class="mt-2 text-lg font-black text-[#372027]">
            {{ store.name.value || 'Bunda' }}
          </p>
          <p class="text-xs text-[#553b43] font-semibold">Teman setia perjalanan kehamilan Bunda 🌸</p>
        </div>

        <!-- Kartu data kehamilan -->
        <div
          @click="router.push('/hpl')"
          class="bg-white/85 backdrop-blur rounded-2xl px-4 py-3.5 shadow-sm cursor-pointer hover:shadow-md transition-all active:scale-[0.99] border border-white/80"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <p class="font-extrabold text-[#372027] text-xs uppercase tracking-wide">Data Kehamilan Bunda</p>
              <template v-if="store.hplData.value && store.usiaKehamilan.value">
                <p class="text-sm text-[#d21653] font-black mt-1">
                  HPL: {{ store.hplFormatted.value }}
                </p>
                <p class="text-xs text-[#4e343b] mt-0.5 font-bold">
                  {{ store.usiaKehamilan.value.minggu }} Minggu {{ store.usiaKehamilan.value.hari }} Hari (Trimester {{ store.trimester.value }})
                </p>
                <span class="inline-block mt-2 text-[11px] font-bold text-[#d21653] underline">
                  Buka rincian & hitung ulang →
                </span>
              </template>
              <template v-else>
                <p class="text-xs text-neutral-500 mt-1">Data kehamilan belum dihitung</p>
                <span class="inline-block mt-2 text-xs font-bold text-[#d21653]">
                  Hitung HPL & usia kehamilan →
                </span>
              </template>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d21653" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 mt-1">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>

        <!-- Riwayat Mood Terakhir -->
        <div class="bg-white/85 backdrop-blur rounded-2xl p-4 shadow-sm border border-white/80">
          <p class="text-xs font-extrabold text-[#372027] mb-2">Riwayat Emosi Bunda</p>
          <div v-if="store.moods.value.length > 0" class="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            <div
              v-for="(m, idx) in store.moods.value.slice(0, 5)"
              :key="idx"
              class="flex flex-col items-center bg-pink-50/80 rounded-xl px-2.5 py-2 border border-pink-100 shrink-0 min-w-[62px]"
            >
              <span class="text-[10px] font-semibold text-neutral-500">
                {{ m.date.slice(5) }}
              </span>
              <div class="w-8 h-8 flex items-center justify-center my-0.5">
                <ImgPlaceholder
                  :src="PHOTO_PATHS.moods[m.mood as keyof typeof PHOTO_PATHS.moods]"
                  :alt="m.mood"
                  class="w-full h-full object-contain"
                />
              </div>
              <span class="text-[10px] font-bold text-[#d21653] capitalize">{{ m.mood }}</span>
            </div>
          </div>
          <p v-else class="text-xs text-neutral-400 italic">Belum ada riwayat mood tercatat.</p>
        </div>

        <!-- Menu list -->
        <div class="bg-white/85 backdrop-blur rounded-2xl shadow-sm overflow-hidden divide-y divide-pink-100 border border-white/80">
          <button
            v-for="menu in menus"
            :key="menu.id"
            @click="handleMenu(menu.id)"
            class="w-full flex items-center justify-between px-4 py-3.5 text-left active:bg-pink-50 transition-colors"
          >
            <span class="text-xs font-bold text-[#372027]">{{ menu.label }}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d21653" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>

        <!-- Keluar akun & reset -->
        <button
          @click="handleKeluar"
          class="w-full py-3 rounded-2xl border-2 border-[#d21653] bg-white/70 text-[#d21653] font-bold text-xs active:scale-95 transition-transform shadow-xs"
        >
          Reset Data & Keluar
        </button>

      </div>

      <!-- Bottom Nav -->
      <BottomNavBar active-tab="profile" />
    </div>
  </div>
</template>
