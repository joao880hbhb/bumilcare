<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { PHOTO_PATHS } from '@/constants/assets'
import BottomNavBar from '@/components/BottomNavBar.vue'
import ImgPlaceholder from '@/components/ImgPlaceholder.vue'
import { useUserStore } from '@/composables/useUserStore'

const router = useRouter()
const store = useUserStore()

// 4 Menu Utama
const mainMenus = [
  {
    id: 'hpl' as const,
    title: 'Perhitungan\nHPL',
  },
  {
    id: 'nutrisi' as const,
    title: 'Nutrisi &\nPengingat Vitamin',
  },
  {
    id: 'notes' as const,
    title: 'Notes\nPersalinan',
  },
  {
    id: 'edukasi' as const,
    title: 'Edukasi\nKehamilan',
  },
]

// 6 Pilihan Emosi di Dialog
const moodOptions = [
  { id: 'bahagia' as const, name: 'Bahagia', emoji: '😄', desc: 'Penuh energi positif' },
  { id: 'senang' as const,  name: 'Senang',  emoji: '🙂', desc: 'Hati terasa tenang' },
  { id: 'biasa' as const,   name: 'Biasa',   emoji: '😐', desc: 'Menjalani hari santai' },
  { id: 'sedih' as const,   name: 'Sedih',   emoji: '😢', desc: 'Butuh pelukan hangat' },
  { id: 'marah' as const,   name: 'Marah',   emoji: '😤', desc: 'Tarik napas dalam-dalam' },
  { id: 'stres' as const,   name: 'Stres',   emoji: '😰', desc: 'Istirahat sejenak yuk' },
]

// Status dialog emosi: Otomatis muncul jika hari ini belum mengisi mood (New Day)!
const showDialog = ref(false)

onMounted(() => {
  // Jika hari baru atau belum ada mood hari ini, dialog otomatis muncul untuk menyapa Bunda
  if (!store.hasMoodToday.value) {
    showDialog.value = true
  } else {
    showDialog.value = false
  }
})

const selectMood = (id: string) => {
  store.saveMood(id)
  showDialog.value = false
  router.push(`/mood/${id}`)
}

const handleMenuClick = (id: string) => {
  if (id === 'nutrisi') {
    router.push('/nutrisi-vitamin')
  } else if (id === 'edukasi') {
    router.push('/edukasi-kehamilan')
  } else if (id === 'notes') {
    router.push('/notes-persalinan')
  } else if (id === 'hpl') {
    router.push('/hpl')
  }
}
</script>

<template>
  <!-- Wrapper luar: Desktop centering -->
  <div class="min-h-screen w-full flex flex-col justify-center items-center bg-neutral-900 sm:p-4 select-none">
    
    <!-- Mobile Screen Frame Container -->
    <div
      class="w-full max-w-[400px] min-h-screen sm:min-h-[844px] sm:max-h-[920px] sm:rounded-[38px] sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col bg-gradient-to-b from-[#ffd3dc] via-[#ffa0b6] to-[#f4688b] text-neutral-800"
    >
      <!-- Konten Utama Halaman (Scrollable) -->
      <div class="relative flex-1 flex flex-col px-5 pt-8 pb-4 overflow-y-auto scrollbar-none">
        
        <!-- Header: Avatar Bunda & Salam Waktu Dinamis -->
        <div class="flex items-center justify-between mt-2 mb-3">
          <div class="flex items-center gap-3">
            <!-- Avatar Bunda -->
            <div
              @click="router.push('/profile')"
              class="relative w-12 h-12 rounded-full overflow-hidden shadow-sm ring-2 ring-white/70 bg-white flex-shrink-0 cursor-pointer active:scale-95 transition-transform flex items-center justify-center p-0.5"
            >
              <ImgPlaceholder
                :src="PHOTO_PATHS.avatarBunda"
                alt="Avatar Bunda"
                class="w-full h-full object-contain"
              />
            </div>

            <div>
              <span class="text-[11px] font-bold text-[#7a4856] uppercase tracking-wider block">
                {{ store.greetingTime.value }}
              </span>
              <h1 class="text-xl font-extrabold tracking-tight text-[#d21653] leading-none">
                {{ store.name.value || 'Bunda' }} 🌸
              </h1>
            </div>
          </div>

          <!-- Indikator Tanggal Hari Ini -->
          <div class="bg-white/60 backdrop-blur px-2.5 py-1.5 rounded-xl border border-white/70 text-right">
            <span class="text-[10px] font-bold text-[#4e343b] block leading-tight">Hari Ini</span>
            <span class="text-[11px] font-extrabold text-[#d21653] block leading-tight">
              {{ new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) }}
            </span>
          </div>
        </div>

        <!-- ============================================== -->
        <!-- WIDGET PERASAAN BUNDA HARI INI                 -->
        <!-- Tampil aktif jika hari ini sudah log perasaan  -->
        <!-- ============================================== -->
        <div
          v-if="store.todayMood.value"
          class="bg-white/80 backdrop-blur rounded-2xl p-3.5 shadow-sm border border-white/80 mb-3 flex items-center justify-between"
        >
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-xl bg-pink-100 flex items-center justify-center p-1 border border-pink-200">
              <ImgPlaceholder
                :src="PHOTO_PATHS.moods[store.todayMood.value.mood as keyof typeof PHOTO_PATHS.moods]"
                :alt="store.todayMood.value.mood"
                class="w-full h-full object-contain"
              />
            </div>
            <div>
              <p class="text-[11px] font-semibold text-[#664650]">Perasaan Bunda hari ini:</p>
              <p class="text-sm font-extrabold text-[#d21653] capitalize">
                {{ store.todayMood.value.mood }}
                <span v-if="store.todayMood.value.time" class="text-[10px] font-normal text-neutral-500 ml-1">
                  ({{ store.todayMood.value.time }})
                </span>
              </p>
            </div>
          </div>
          <div class="flex items-center gap-1.5">
            <button
              @click="router.push(`/mood/${store.todayMood.value.mood}`)"
              class="text-[11px] font-bold text-[#d21653] bg-pink-50 hover:bg-pink-100 border border-pink-200 px-2.5 py-1.5 rounded-xl transition-all active:scale-95"
            >
              Tips
            </button>
            <button
              @click="showDialog = true"
              class="text-[11px] font-bold text-neutral-600 bg-white/90 hover:bg-white border border-pink-100 px-2 py-1.5 rounded-xl transition-all active:scale-95"
              title="Ganti Perasaan"
            >
              ✏️
            </button>
          </div>
        </div>

        <!-- Card ajakan cek mood bila belum isi hari ini & dialog tertutup -->
        <div
          v-else-if="!showDialog"
          @click="showDialog = true"
          class="bg-white/75 hover:bg-white backdrop-blur rounded-2xl p-3 shadow-sm border border-white/80 mb-3 flex items-center justify-between cursor-pointer transition-all active:scale-[0.99]"
        >
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-base">
              ✨
            </div>
            <div>
              <p class="text-xs font-bold text-[#372027]">Hari baru telah tiba!</p>
              <p class="text-[11px] text-[#664650]">Bagaimana perasaan Bunda hari ini?</p>
            </div>
          </div>
          <span class="text-xs font-extrabold text-[#d21653] bg-pink-100/80 px-3 py-1 rounded-full">
            Isi Mood →
          </span>
        </div>

        <!-- ============================================== -->
        <!-- WIDGET TRACKER KEHAMILAN & HPL INTERAKTIF      -->
        <!-- ============================================== -->
        <div
          v-if="store.hplData.value && store.usiaKehamilan.value"
          @click="router.push('/hpl')"
          class="bg-white/90 backdrop-blur rounded-2xl p-4 shadow-sm border border-white/90 mb-4 cursor-pointer hover:shadow-md transition-all active:scale-[0.99]"
        >
          <div class="flex items-center justify-between mb-2">
            <span class="inline-flex items-center gap-1.5 bg-pink-100 text-[#d21653] text-[11px] font-extrabold px-2.5 py-0.5 rounded-full">
              <span>Trimester {{ store.trimester.value }}</span>
              <span>•</span>
              <span>Minggu ke-{{ store.usiaKehamilan.value.minggu }}</span>
            </span>
            <span class="text-[11px] font-bold text-[#553b43]">
              Detail HPL →
            </span>
          </div>

          <div class="flex items-center justify-between mb-2.5">
            <div>
              <p class="text-xs font-medium text-neutral-600">Usia Kandungan Saat Ini:</p>
              <h2 class="text-lg font-black text-[#d21653] leading-tight">
                {{ store.usiaKehamilan.value.minggu }} Minggu {{ store.usiaKehamilan.value.hari }} Hari
              </h2>
            </div>
            <div class="text-right">
              <p class="text-[10px] font-semibold text-neutral-500">Perkiraan Lahir:</p>
              <p class="text-xs font-extrabold text-[#372027]">
                {{ store.hplFormatted.value.split(',')[1] || store.hplFormatted.value }}
              </p>
            </div>
          </div>

          <!-- Progress Bar Kehamilan (40 Minggu) -->
          <div class="w-full bg-pink-100/90 rounded-full h-2.5 mb-2.5 overflow-hidden">
            <div
              class="bg-gradient-to-r from-pink-400 to-[#d21653] h-full rounded-full transition-all duration-500"
              :style="{ width: `${store.progressPersen.value}%` }"
            ></div>
          </div>

          <!-- Info Milestone Janin -->
          <div
            v-if="store.fetalMilestone.value"
            class="bg-[#fff5f7] rounded-xl p-2.5 flex items-center justify-between border border-pink-100"
          >
            <div class="flex items-center gap-2">
              <span class="text-2xl">{{ store.fetalMilestone.value.fruitEmoji }}</span>
              <div>
                <p class="text-[11px] font-extrabold text-[#372027] leading-tight">
                  Ukuran si kecil seukuran {{ store.fetalMilestone.value.fruit }}
                </p>
                <p class="text-[10px] text-neutral-500 leading-tight mt-0.5">
                  Est. {{ store.fetalMilestone.value.length }} • {{ store.fetalMilestone.value.weight }}
                </p>
              </div>
            </div>
            <div v-if="store.daysToHpl.value !== null" class="text-right pl-2">
              <span class="text-xs font-black text-[#d21653] block leading-tight">
                {{ store.daysToHpl.value > 0 ? `${store.daysToHpl.value} hari` : 'Waktunya tiba!' }}
              </span>
              <span class="text-[9px] text-neutral-500 block leading-tight">lagi</span>
            </div>
          </div>
        </div>

        <!-- Banner Hitung HPL jika belum diisi -->
        <div
          v-else
          @click="router.push('/hpl')"
          class="bg-gradient-to-r from-white/90 to-pink-50/90 backdrop-blur rounded-2xl p-3.5 shadow-sm border border-white/80 mb-4 cursor-pointer hover:shadow-md transition-all active:scale-[0.99] flex items-center justify-between"
        >
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-2xl bg-[#d21653]/10 flex items-center justify-center text-xl shrink-0">
              🗓️
            </div>
            <div>
              <p class="text-xs font-bold text-[#d21653] uppercase tracking-wide">Perhitungan HPL</p>
              <p class="text-xs font-bold text-[#372027]">Hitung perkiraan lahir si kecil yuk!</p>
              <p class="text-[10px] text-neutral-500">Estimasi akurat rumus medis Naegele & Parikh</p>
            </div>
          </div>
          <span class="w-7 h-7 rounded-full bg-[#d21653] text-white flex items-center justify-center text-sm font-bold shadow-xs shrink-0">
            →
          </span>
        </div>

        <!-- ============================================== -->
        <!-- WADAH FOTO: BANNER EDUKASI                    -->
        <!-- ============================================== -->
        <div
          @click="router.push('/edukasi-kehamilan')"
          class="relative w-full rounded-2xl overflow-hidden shadow-sm bg-white/40 border border-white/50 mb-4 min-h-[120px] flex items-center justify-center cursor-pointer hover:shadow-md transition-all active:scale-[0.99]"
        >
          <ImgPlaceholder
            :src="PHOTO_PATHS.bannerEdukasi"
            alt="Banner Edukasi"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- ============================================== -->
        <!-- 4 MENU UTAMA DI HALAMAN INI                   -->
        <!-- ============================================== -->
        <div class="grid grid-cols-2 gap-3 mb-4">
          <div
            v-for="menu in mainMenus"
            :key="menu.id"
            @click="handleMenuClick(menu.id)"
            class="bg-white rounded-2xl p-4 shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-md active:scale-95 transition-all min-h-[110px]"
          >
            <!-- WADAH FOTO: Icon Menu -->
            <div class="w-12 h-12 flex items-center justify-center mb-2">
              <ImgPlaceholder
                :src="PHOTO_PATHS.menus[menu.id]"
                :alt="menu.title"
                class="w-full h-full object-contain"
              />
            </div>

            <!-- Judul Menu -->
            <span class="text-xs font-bold text-[#372027] leading-tight whitespace-pre-line">
              {{ menu.title }}
            </span>
          </div>
        </div>

        <!-- ============================================== -->
        <!-- DIALOG / MODAL PILIHAN EMOSI (OVERLAY DIALOG)  -->
        <!-- ============================================== -->
        <transition
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 scale-95 translate-y-4"
          enter-to-class="opacity-100 scale-100 translate-y-0"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="opacity-100 scale-100 translate-y-0"
          leave-to-class="opacity-0 scale-95 translate-y-4"
        >
          <div
            v-if="showDialog"
            class="absolute inset-x-4 top-16 z-30 bg-[#fffbfc] rounded-[30px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/80 p-5 flex flex-col"
          >
            <!-- Header Dialog dengan Tombol Tutup -->
            <div class="flex items-center justify-between mb-3 px-1">
              <div>
                <span class="text-[10px] font-bold text-[#d21653] uppercase tracking-wide">
                  {{ store.todayFormatted.value }}
                </span>
                <h2 class="font-extrabold text-[#372027] text-[15px] leading-snug">
                  Bagaimana perasaan Bunda hari ini?
                </h2>
              </div>
              <button
                type="button"
                @click="showDialog = false"
                class="w-7 h-7 rounded-full bg-pink-100/80 hover:bg-pink-200 text-[#d21653] flex items-center justify-center text-xs font-extrabold transition-all shrink-0"
                aria-label="Tutup Dialog"
              >
                ✕
              </button>
            </div>

            <p class="text-xs text-[#664650] mb-3 px-1 font-medium">
              Pilih satu emosi yang paling menggambarkan hati Bunda hari ini:
            </p>

            <!-- Grid 6 Pilihan Emosi -->
            <div class="grid grid-cols-2 gap-2.5">
              <div
                v-for="mood in moodOptions"
                :key="mood.id"
                @click="selectMood(mood.id)"
                class="group relative bg-[#fff4f6] hover:bg-[#ffeaf0] rounded-2xl p-2.5 flex flex-col items-center justify-center border transition-all cursor-pointer shadow-xs active:scale-95"
                :class="store.todayMood.value?.mood === mood.id ? 'border-[#d21653] ring-2 ring-[#d21653]/30 bg-[#ffe8ee]' : 'border-pink-100/80'"
              >
                <!-- WADAH FOTO: Mood / Emosi -->
                <div class="w-14 h-14 flex items-center justify-center mb-1 transition-transform group-hover:scale-105">
                  <ImgPlaceholder
                    :src="PHOTO_PATHS.moods[mood.id]"
                    :alt="mood.name"
                    class="w-full h-full object-contain"
                  />
                </div>

                <!-- Label Emosi -->
                <span class="text-xs font-extrabold text-[#d21653] tracking-wide">
                  {{ mood.name }}
                </span>
                <span class="text-[10px] text-neutral-500 font-medium text-center">
                  {{ mood.desc }}
                </span>

                <!-- Badge Checklist jika dipilih -->
                <div
                  v-if="store.todayMood.value?.mood === mood.id"
                  class="absolute top-1.5 right-1.5 w-4 h-4 bg-[#d21653] text-white rounded-full flex items-center justify-center text-[10px] font-bold"
                >
                  ✓
                </div>
              </div>
            </div>

            <!-- Pesan notifikasi jika mood sudah dipilih -->
            <div v-if="store.todayMood.value" class="mt-3 text-center">
              <p class="text-xs font-semibold text-[#d21653] bg-pink-100/60 py-1.5 px-3 rounded-full inline-block">
                Tersimpan di Ruang Cerita Bunda ❤️
              </p>
            </div>
          </div>
        </transition>

      </div>

      <!-- BOTTOM NAVIGATION BAR (DOCK) -->
      <BottomNavBar active-tab="home" />

    </div>
  </div>
</template>
