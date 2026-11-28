<script setup lang="ts">
import { useRouter } from 'vue-router'
import { PHOTO_PATHS } from '@/constants/assets'
import { EDUCATION_LIST } from '@/data/education'

const router = useRouter()

const handleBack = () => {
  router.push('/home')
}

const handleCardClick = (id: string) => {
  router.push(`/edukasi-kehamilan/${id}`)
}
</script>

<template>
  <!-- Wrapper luar: Memastikan tampilan Mobile-Only di tengah layar desktop -->
  <div class="min-h-screen w-full flex flex-col justify-center items-center bg-neutral-900 sm:p-4 select-none">
    
    <!-- Mobile Screen Frame Container -->
    <div
      class="w-full max-w-[400px] min-h-screen sm:min-h-[844px] sm:max-h-[920px] sm:rounded-[38px] sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-y-auto relative flex flex-col justify-between p-5 bg-gradient-to-b from-[#ffd3dc] via-[#ffa0b6] to-[#f4688b] text-neutral-800 scrollbar-none"
    >
      <!-- Konten Utama -->
      <div class="flex-1 flex flex-col pb-4">
        
        <!-- Header: Tombol Kembali & Judul "Edukasi Kehamilan" -->
        <div class="flex items-center gap-3 pt-10 mb-4">
          <button
            type="button"
            @click="handleBack"
            class="w-9 h-9 -ml-1 flex items-center justify-center rounded-full hover:bg-white/20 active:scale-95 transition-all text-neutral-800"
            aria-label="Kembali"
          >
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          
          <h1 class="text-2xl font-extrabold tracking-tight text-[#2d2024]">
            Edukasi Kehamilan
          </h1>
        </div>

        <!-- Judul Bagian & Subjudul -->
        <div class="mb-3 px-1">
          <h2 class="text-xl sm:text-[22px] font-extrabold text-[#3a1d25] leading-snug mb-1">
            Bekal pengetahuan untuk Bunda
          </h2>
          <p class="text-xs sm:text-[13px] font-semibold text-[#543b42]">
            Kenali mitos dan pahami perjalanan kehamilan.
          </p>
        </div>

        <!-- Badge "11 video pilihan Bunda" -->
        <div class="mb-4 px-1">
          <span class="inline-block bg-[#fce3e8] text-[#c2185b] font-extrabold text-xs px-3.5 py-1.5 rounded-full shadow-2xs">
            11 video pilihan Bunda
          </span>
        </div>

        <!-- ============================================== -->
        <!-- GRID VIDEO EDUKASI KEHAMILAN (2 KOLOM)         -->
        <!-- ============================================== -->
        <div class="grid grid-cols-2 gap-3">
          <div
            v-for="item in EDUCATION_LIST"
            :key="item.id"
            @click="handleCardClick(item.id)"
            class="bg-white rounded-2xl overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.06)] flex flex-col cursor-pointer hover:shadow-md active:scale-[0.98] transition-all"
          >
            <!-- WADAH FOTO: Foto Konten Edukasi -->
            <div class="relative w-full aspect-[16/10] bg-[#fff0f3] flex items-center justify-center overflow-hidden">
              <!-- Memakai thumbnail dari PHOTO_PATHS.edukasiPhotos -->
              <img
                v-if="PHOTO_PATHS.edukasiPhotos[item.id]"
                :src="PHOTO_PATHS.edukasiPhotos[item.id]"
                :alt="item.title"
                class="w-full h-full object-cover scale-[1.75]"
              />
              <!-- Wadah Placeholder Foto Murni (Bukan Video) -->
              <div
                v-else
                class="w-full h-full border border-dashed border-pink-200/80 flex flex-col items-center justify-center text-pink-400 p-2 text-center"
              >
                <!-- Icon Foto / Gambar -->
                <svg class="w-6 h-6 mb-1 opacity-60 text-[#d21653]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
                <span class="text-[9px] font-semibold text-pink-500/80">Foto</span>
              </div>
            </div>

            <!-- Konten Kartu: Badge Kategori & Judul -->
            <div class="p-3 pt-2.5 flex flex-col flex-1 justify-start">
              <!-- Badge "MITOS ATAU FAKTA" / "CARI TAHU" -->
              <span
                class="self-start px-2 py-0.5 rounded-full text-[9px] font-extrabold tracking-wide uppercase text-white mb-1.5"
                :class="item.category === 'CARI TAHU' ? 'bg-[#9d174d]' : 'bg-[#9d174d]'"
              >
                {{ item.category }}
              </span>

              <!-- Judul Artikel / Edukasi -->
              <h3 class="text-xs font-bold text-[#2d2024] leading-snug line-clamp-2">
                {{ item.title }}
              </h3>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>
