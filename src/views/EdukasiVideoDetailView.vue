<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { PHOTO_PATHS, VIDEO_PATHS } from '@/constants/assets'
import { EDUCATION_DATA, type EducationItem } from '@/data/education'

const route = useRoute()
const router = useRouter()

// State tombol aksi
const isLiked = ref(false)
const isBookmarked = ref(false)

const videoId = computed(() => {
  const id = (route.params.id as string)?.toLowerCase()
  return id in EDUCATION_DATA ? id : 'perut-gender'
})

// Data konten edukasi saat ini
const currentVideo = computed<EducationItem>(() => {
  return EDUCATION_DATA[videoId.value] ?? (EDUCATION_DATA['perut-gender'] as EducationItem)
})

// Path video & thumbnail (nama file ada di manifest assets.ts)
const videoSrc = computed(() => VIDEO_PATHS[videoId.value] ?? '')
const photoThumbnail = computed(() => PHOTO_PATHS.edukasiPhotos[videoId.value] ?? '')

const handleBack = () => {
  router.push('/edukasi-kehamilan')
}

const toggleLike = () => {
  isLiked.value = !isLiked.value
}

const toggleBookmark = () => {
  isBookmarked.value = !isBookmarked.value
}

const handleShare = () => {
  if (navigator.share) {
    navigator.share({
      title: currentVideo.value.title,
      text: currentVideo.value.description,
      url: window.location.href,
    }).catch(() => {})
  } else {
    alert(`Link video "${currentVideo.value.title}" disalin!`)
  }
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
      <div class="flex-1 flex flex-col">
        
        <!-- Header: Back Button & Judul Halaman -->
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

        <!-- ============================================== -->
        <!-- WADAH PEMUTAR VIDEO (BORDER MAGENTA KHAS)     -->
        <!-- ============================================== -->
        <div class="w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-md bg-black border-4 border-[#d21653] relative mb-3 flex items-center justify-center">
          
          <!-- Pemutar Video dengan Poster Thumbnail -->
          <video
            v-if="videoSrc"
            :src="videoSrc"
            :poster="photoThumbnail"
            controls
            playsinline
            preload="metadata"
            class="w-full h-full object-contain bg-black"
          ></video>

          <!-- Fallback jika belum ada video tapi ada thumbnail foto -->
          <div v-else-if="photoThumbnail" class="relative w-full h-full">
            <img :src="photoThumbnail" :alt="currentVideo.title" class="w-full h-full object-cover" />
            <!-- Play button overlay -->
            <div class="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div class="w-14 h-14 rounded-full bg-[#d21653] text-white flex items-center justify-center shadow-lg active:scale-90 transition-all cursor-pointer">
                <svg class="w-6 h-6 ml-1 fill-current" viewBox="0 0 24 24">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </div>
            </div>
          </div>

          <!-- Wadah Placeholder Video (Saat belum ada video & foto) -->
          <div v-else class="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-neutral-800 to-neutral-950 text-white/90">
            <!-- Tombol Play Bundar Pink -->
            <div class="w-13 h-13 rounded-full bg-[#d21653] text-white flex items-center justify-center shadow-lg mb-2">
              <svg class="w-6 h-6 ml-1 fill-current" viewBox="0 0 24 24">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            </div>
            <span class="text-xs font-bold text-white tracking-wide">Wadah Pemutar Video</span>
            <span class="text-[10px] text-white/60 mt-0.5">Siap diisi file video / url mp4</span>
          </div>
        </div>

        <!-- Judul Video -->
        <h2 class="text-base sm:text-[17px] font-extrabold text-[#d21653] leading-snug mb-2.5">
          {{ currentVideo.title }}
        </h2>

        <!-- ============================================== -->
        <!-- 3 TOMBOL AKSI: LOVE, BOOKMARK, SHARE           -->
        <!-- ============================================== -->
        <div class="flex items-center gap-2 mb-3">
          <!-- Tombol Love / Like -->
          <button
            type="button"
            @click="toggleLike"
            class="w-8 h-8 rounded-full bg-white/80 shadow-xs flex items-center justify-center transition-all active:scale-90"
            :class="isLiked ? 'text-red-500 bg-white' : 'text-[#d21653] hover:bg-white'"
            aria-label="Suka"
          >
            <svg class="w-4 h-4" :fill="isLiked ? 'currentColor' : 'none'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          <!-- Tombol Bookmark / Simpan -->
          <button
            type="button"
            @click="toggleBookmark"
            class="w-8 h-8 rounded-full bg-white/80 shadow-xs flex items-center justify-center transition-all active:scale-90"
            :class="isBookmarked ? 'text-[#d21653] bg-white' : 'text-[#d21653] hover:bg-white'"
            aria-label="Simpan"
          >
            <svg class="w-4 h-4" :fill="isBookmarked ? 'currentColor' : 'none'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>

          <!-- Tombol Share / Bagikan -->
          <button
            type="button"
            @click="handleShare"
            class="w-8 h-8 rounded-full bg-white/80 shadow-xs flex items-center justify-center text-[#d21653] hover:bg-white active:scale-90 transition-all"
            aria-label="Bagikan"
          >
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </div>

        <!-- ============================================== -->
        <!-- KARTU DESKRIPSI                                -->
        <!-- ============================================== -->
        <div class="w-full bg-white rounded-2xl p-4 shadow-[0_4px_15px_rgba(0,0,0,0.05)] mt-1">
          <!-- Header Deskripsi -->
          <div class="flex items-center gap-2 mb-2.5">
            <!-- Icon Dokumen / List Pink -->
            <svg class="w-4 h-4 text-[#d21653]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="8" y1="8" x2="16" y2="8"></line>
              <line x1="8" y1="12" x2="16" y2="12"></line>
              <line x1="8" y1="16" x2="12" y2="16"></line>
            </svg>
            <h3 class="text-xs sm:text-[13px] font-bold text-[#372027]">
              Deskripsi
            </h3>
          </div>

          <!-- Garis Pemisah Halus -->
          <div class="border-b border-neutral-100 mb-2.5"></div>

          <!-- Isi Teks Deskripsi -->
          <p class="text-xs sm:text-[12px] font-medium text-[#4e343b] leading-relaxed">
            {{ currentVideo.description }}
          </p>
        </div>

      </div>
    </div>
  </div>
</template>
