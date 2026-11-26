<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/composables/useUserStore'
import { PHOTO_PATHS } from '@/constants/assets'

const router = useRouter()
const store = useUserStore()

// Tahapan animasi sesuai screenshot (1 s/d 7)
// 1: Blank putih
// 2: Bola warna bg muncul & mantul
// 3: Bola membesar
// 4: Memenuhi seluruh layar (warna bg penuh)
// 5: Logo muncul
// 6: Text tagline muncul
// 7: Tombol "Mulai" muncul
const animStep = ref<number>(1)
const isExpanded = ref(false)

function runAnimation() {
  animStep.value = 1
  isExpanded.value = false

  // Step 1 -> Step 2: Bola muncul & mantul (setelah 400ms)
  setTimeout(() => {
    animStep.value = 2
  }, 400)

  // Step 2 -> Step 3 & 4: Bola membesar memenuhi layar (setelah 1400ms)
  setTimeout(() => {
    animStep.value = 3
    isExpanded.value = true
  }, 1400)

  // Step 4: Layar penuh gradien & bola menyatu (setelah 2000ms)
  setTimeout(() => {
    animStep.value = 4
  }, 2000)

  // Step 5: Logo BumilCare muncul (setelah 2300ms)
  setTimeout(() => {
    animStep.value = 5
  }, 2300)

  // Step 6: Text tagline muncul (setelah 3000ms)
  setTimeout(() => {
    animStep.value = 6
  }, 3000)

  // Step 7: Tombol Mulai muncul (setelah 3600ms)
  setTimeout(() => {
    animStep.value = 7
  }, 3600)
}

function handleMulai() {
  if (store.onboarded.value) {
    router.push('/home')
  } else {
    router.push('/welcome')
  }
}

// Lewati langsung ke akhir jika pengguna mengetuk layar sebelum tombol muncul
function skipAnimation() {
  if (animStep.value < 7) {
    animStep.value = 7
    isExpanded.value = true
  }
}

onMounted(() => {
  runAnimation()
})
</script>

<template>
  <div class="min-h-screen w-full flex flex-col justify-center items-center bg-neutral-900 sm:p-4 select-none">
    <!-- Mobile Frame Container -->
    <div
      class="w-full max-w-[400px] min-h-screen sm:min-h-[844px] sm:max-h-[880px] sm:rounded-[38px] sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col justify-between p-6 transition-colors duration-700"
      :class="animStep >= 4 ? 'bg-gradient-to-b from-[#ffd3dc] via-[#ffa0b6] to-[#f4688b]' : 'bg-white'"
      @click="skipAnimation"
    >
      <!-- BOLA ANIMASI (Step 2, 3, 4) -->
      <div
        v-if="animStep >= 2 && animStep <= 4"
        class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none z-10"
        :class="[
          animStep === 2 ? 'ball-bounce shadow-xl' : '',
          isExpanded ? 'ball-expand' : ''
        ]"
      ></div>

      <!-- KONTEN TENGAH: Logo & Teks (Step 5, 6, 7) -->
      <div class="flex-1 flex flex-col items-center justify-center relative z-20">
        <!-- Step 5: Foto Logo BumilCare -->
        <div
          v-if="animStep >= 5"
          class="flex flex-col items-center transition-all duration-700 ease-out"
          :class="animStep >= 5 ? 'opacity-100 scale-100 animate-fade-zoom' : 'opacity-0 scale-75'"
        >
          <div class="w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center mb-1 drop-shadow-md">
            <img
              :src="PHOTO_PATHS.logo"
              alt="Logo BumilCare"
              class="w-full h-full object-contain"
            />
          </div>
        </div>

        <!-- Step 6: Text Tagline -->
        <div
          v-if="animStep >= 6"
          class="text-center px-6 mt-2 transition-all duration-700 ease-out animate-fade-slide-up"
        >
          <p class="text-[#3b2028] font-bold text-sm sm:text-base leading-relaxed tracking-wide drop-shadow-xs">
            Satu Aplikasi untuk Menemani<br />
            Perjalanan Kehamilan Menjadi<br />
            Lebih Terarah
          </p>
        </div>
      </div>

      <!-- Step 7: Tombol "Mulai" di Bagian Bawah -->
      <div class="w-full flex flex-col items-center pb-6 sm:pb-8 relative z-30">
        <div
          v-if="animStep >= 7"
          class="w-full flex justify-center animate-pop-up"
        >
          <button
            @click.stop="handleMulai"
            class="w-full max-w-[280px] py-3.5 px-8 bg-[#d21653] hover:bg-[#ba1248] text-white font-bold text-base rounded-full shadow-lg shadow-pink-600/30 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Mulai</span>
          </button>
        </div>
        <!-- Spacer saat tombol belum muncul agar layout tetap stabil -->
        <div v-else class="h-12 w-full"></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Animasi Bola Memantul (Step 2) */
.ball-bounce {
  width: 90px;
  height: 90px;
  background: radial-gradient(circle at 35% 35%, #ffd3dc 0%, #ffa0b6 50%, #f4688b 100%);
  animation: bounceBall 0.9s cubic-bezier(0.28, 0.84, 0.42, 1) forwards;
}

@keyframes bounceBall {
  0% {
    transform: translate(-50%, -180px) scale(0.6);
    opacity: 0;
  }
  35% {
    transform: translate(-50%, 0) scale(1.15, 0.85);
    opacity: 1;
  }
  55% {
    transform: translate(-50%, -40px) scale(0.95, 1.05);
  }
  75% {
    transform: translate(-50%, 0) scale(1.05, 0.95);
  }
  90% {
    transform: translate(-50%, -10px) scale(0.98, 1.02);
  }
  100% {
    transform: translate(-50%, 0) scale(1, 1);
  }
}

/* Animasi Bola Membesar Memenuhi Layar (Step 3 & 4) */
.ball-expand {
  width: 90px;
  height: 90px;
  background: radial-gradient(circle at 50% 50%, #ffd3dc 0%, #ffa0b6 50%, #f4688b 100%);
  animation: expandScreen 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes expandScreen {
  0% {
    transform: translate(-50%, 0) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, 0) scale(25);
    opacity: 1;
  }
}

/* Animasi Logo Muncul (Step 5) */
.animate-fade-zoom {
  animation: fadeZoomIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeZoomIn {
  0% {
    opacity: 0;
    transform: scale(0.75);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

/* Animasi Teks Tagline (Step 6) */
.animate-fade-slide-up {
  animation: fadeSlideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeSlideUp {
  0% {
    opacity: 0;
    transform: translateY(16px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Animasi Tombol Mulai (Step 7) */
.animate-pop-up {
  animation: popUp 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

@keyframes popUp {
  0% {
    opacity: 0;
    transform: translateY(20px) scale(0.9);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>
