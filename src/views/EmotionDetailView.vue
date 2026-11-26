<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { PHOTO_PATHS } from '@/constants/assets'
import { EMOTIONS_DATA, type EmotionDetail } from '@/data/emotions'
import { useUserStore } from '@/composables/useUserStore'

const route = useRoute()
const router = useRouter()
const store = useUserStore()

// Ambil tipe emosi dari parameter URL (misal: /mood/senang)
const moodKey = computed(() => {
  const key = (route.params.type as string)?.toLowerCase()
  return (key in EMOTIONS_DATA ? key : 'senang') as keyof typeof EMOTIONS_DATA
})

// Simpan mood ke localStorage
onMounted(() => {
  store.saveMood(moodKey.value)
})

// Data detail emosi saat ini (dijamin EmotionDetail)
const currentEmotion = computed<EmotionDetail>(() => {
  return EMOTIONS_DATA[moodKey.value] ?? (EMOTIONS_DATA.senang as EmotionDetail)
})

// Path foto emosi saat ini (nama file ada di PHOTO_PATHS.moods)
const moodPhoto = computed(
  () => PHOTO_PATHS.moods[moodKey.value as keyof typeof PHOTO_PATHS.moods] ?? '',
)

const handleSelesai = () => {
  router.push('/home')
}
</script>

<template>
  <!-- Wrapper luar: Memastikan tampilan Mobile-Only di tengah layar desktop -->
  <div class="min-h-screen w-full flex flex-col justify-center items-center bg-neutral-900 sm:p-4 select-none">
    
    <!-- Mobile Screen Frame Container -->
    <div
      class="w-full max-w-[400px] min-h-screen sm:min-h-[844px] sm:max-h-[900px] sm:rounded-[38px] sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col justify-between p-5 bg-gradient-to-b from-[#ffd3dc] via-[#ffa0b6] to-[#f4688b] text-neutral-800"
    >
      <!-- Konten Atas -->
      <div class="flex-1 flex flex-col">
        
        <!-- Header: Judul Halaman -->
        <h1 class="text-2xl font-extrabold tracking-tight text-[#372027] pt-10 mb-4">
          Ruang Cerita Bunda
        </h1>

        <!-- Kartu Identitas Emosi Terpilih -->
        <div class="w-full bg-white rounded-2xl p-4 shadow-[0_8px_20px_rgba(0,0,0,0.06)] flex items-center gap-4 mb-4">
          <!-- WADAH ASSET FOTO: Foto Emosi -->
          <div class="w-14 h-14 rounded-2xl bg-[#fff4f6] border border-dashed border-pink-300 flex items-center justify-center overflow-hidden flex-shrink-0">
            <!-- Memakai foto dari PHOTO_PATHS.moods -->
            <img
              v-if="moodPhoto"
              :src="moodPhoto"
              :alt="currentEmotion.title"
              class="w-full h-full object-contain"
            />
            <!-- Placeholder saat foto belum ada -->
            <div v-else class="flex flex-col items-center justify-center text-pink-400">
              <svg class="w-6 h-6 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
              <span class="text-[9px] font-semibold text-pink-500/80">Foto</span>
            </div>
          </div>

          <!-- Nama Emosi -->
          <h2 class="text-xl font-extrabold text-[#372027]">
            {{ currentEmotion.title }}
          </h2>
        </div>

        <!-- Teks Deskripsi Emosi -->
        <p class="text-xs sm:text-[13px] font-semibold text-[#372027] leading-relaxed mb-4 px-1">
          {{ currentEmotion.description }}
        </p>

        <!-- Badge "Tips & Solusi" -->
        <div class="mb-3">
          <span class="inline-block bg-[#d21653] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-xs">
            Tips & Solusi
          </span>
        </div>

        <!-- Daftar 5 Tips & Solusi -->
        <div class="space-y-2.5 mb-6">
          <div
            v-for="(tip, idx) in currentEmotion.tips"
            :key="idx"
            class="w-full bg-white rounded-xl py-3 px-3.5 shadow-[0_4px_12px_rgba(0,0,0,0.04)] flex items-center gap-3"
          >
            <!-- Checkmark Bulat Pink -->
            <div class="w-5 h-5 rounded-full bg-[#d21653] text-white flex items-center justify-center flex-shrink-0 text-[11px] font-bold">
              ✓
            </div>
            <!-- Teks Tips -->
            <span class="text-xs sm:text-[13px] font-semibold text-[#302126] leading-snug">
              {{ tip }}
            </span>
          </div>
        </div>

      </div>

      <!-- Tombol "Selesai" di Bagian Bawah -->
      <div class="pt-2 pb-2">
        <button
          type="button"
          @click="handleSelesai"
          class="w-full bg-[#d21653] hover:bg-[#ba1248] active:scale-[0.98] text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_6px_20px_rgba(210,22,83,0.35)] transition-all text-center text-sm tracking-wide"
        >
          Selesai
        </button>
      </div>

    </div>
  </div>
</template>
