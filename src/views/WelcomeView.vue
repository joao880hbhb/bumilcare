<script setup lang="ts">
import { ref, nextTick, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/composables/useUserStore'
import { PHOTO_PATHS } from '@/constants/assets'
import ImgPlaceholder from '@/components/ImgPlaceholder.vue'

const router = useRouter()
const store = useUserStore()

// Jika sudah pernah onboarding, langsung diarahkan ke home
onMounted(() => {
  if (store.onboarded.value) {
    router.replace('/home')
  }
})

// Step: 'name' → 'mood' → selesai
const step = ref<'name' | 'mood'>('name')

const inputName = ref('')
const inputRef = ref<HTMLInputElement | null>(null)
const selectedMood = ref('')
const errorMsg = ref('')

const moodList = [
  { id: 'bahagia' as const, label: 'Bahagia', emoji: '😄' },
  { id: 'senang' as const,  label: 'Senang',  emoji: '🙂' },
  { id: 'biasa' as const,   label: 'Biasa',   emoji: '😐' },
  { id: 'sedih' as const,   label: 'Sedih',   emoji: '😢' },
  { id: 'marah' as const,   label: 'Marah',   emoji: '😤' },
  { id: 'stres' as const,   label: 'Stres',   emoji: '😰' },
]

async function goToMoodStep() {
  if (!inputName.value.trim()) {
    errorMsg.value = 'Masukkan nama panggilan Bunda dulu ya! 🌸'
    return
  }
  errorMsg.value = ''
  store.setName(inputName.value.trim())
  step.value = 'mood'
  await nextTick()
}

function selectMoodAndFinish(moodId: string) {
  selectedMood.value = moodId
  store.saveMood(moodId)
  store.setOnboarded()
  router.push('/home')
}

function skipMoodAndFinish() {
  store.setOnboarded()
  router.push('/home')
}
</script>

<template>
  <div class="min-h-screen w-full flex flex-col justify-center items-center bg-neutral-900 sm:p-4 select-none">
    <div
      class="w-full max-w-[400px] min-h-screen sm:min-h-[844px] sm:max-h-[880px] sm:rounded-[38px] sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col justify-between p-6 bg-gradient-to-b from-[#ffd3dc] via-[#ffa0b6] to-[#f4688b] text-neutral-800"
    >

      <!-- ═══════════════════════════════════════ -->
      <!-- STEP 1: Input Nama Bunda                 -->
      <!-- ═══════════════════════════════════════ -->
      <div v-if="step === 'name'" class="flex flex-col flex-1">

        <!-- Header -->
        <div class="pt-10 mb-8">
          <div class="w-16 h-16 rounded-2xl bg-white/90 shadow-md flex items-center justify-center overflow-hidden mb-4 border border-white/80 p-2">
            <img :src="PHOTO_PATHS.logo" alt="Logo Bumilcare" class="w-full h-full object-contain" />
          </div>
          <h1 class="text-3xl font-extrabold tracking-tight text-[#d21653]">Selamat Datang, Bunda!</h1>
          <p class="text-sm leading-relaxed font-semibold text-[#302126] mt-2 max-w-[300px]">
            Setiap cerita istimewa dimulai dari sebuah nama.<br/>
            Siapa nama panggilan Bunda?
          </p>
        </div>

        <!-- Kartu Input Nama -->
        <div class="space-y-4">
          <div
            class="w-full bg-white rounded-2xl shadow-lg px-4 py-3.5 flex items-center gap-3 ring-2 ring-transparent focus-within:ring-[#d21653]/40 transition-all"
          >
            <svg class="w-6 h-6 text-[#d21653] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <input
              ref="inputRef"
              v-model="inputName"
              type="text"
              placeholder="Contoh: Bunda Sarah"
              maxlength="30"
              class="w-full bg-transparent text-neutral-800 placeholder-[#a69aa0] font-bold text-base outline-none"
              @keydown.enter="goToMoodStep"
            />
          </div>
          <p v-if="errorMsg" class="text-xs text-red-600 font-bold pl-1">{{ errorMsg }}</p>

          <button
            @click="goToMoodStep"
            class="w-full bg-[#d21653] hover:bg-[#ba1248] text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-pink-400/40 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <span>Lanjut</span>
            <span>→</span>
          </button>
        </div>

        <!-- Spacer -->
        <div class="flex-1"></div>

        <!-- Footer -->
        <p class="text-center text-xs text-white/80 font-medium pb-4">Bumilcare — Teman setia perjalanan kehamilan Bunda ✨</p>
      </div>

      <!-- ═══════════════════════════════════════ -->
      <!-- STEP 2: Pilih Perasaan Hari Ini         -->
      <!-- ═══════════════════════════════════════ -->
      <div v-else class="flex flex-col flex-1">

        <!-- Header -->
        <div class="pt-8 mb-4">
          <span class="inline-block bg-white/60 text-[#d21653] font-bold text-xs px-3 py-1 rounded-full mb-2">
            Langkah 2 dari 2
          </span>
          <h1 class="text-2xl font-extrabold text-[#372027]">Halo, {{ store.name.value }}! 👋</h1>
          <p class="text-sm font-semibold text-[#4e343b] mt-1">
            Bagaimana perasaan Bunda hari ini? Catatan ini akan tersimpan di ruang cerita Bunda.
          </p>
        </div>

        <!-- Grid 2 kolom mood -->
        <div class="grid grid-cols-2 gap-3 mb-4">
          <button
            v-for="mood in moodList"
            :key="mood.id"
            @click="selectMoodAndFinish(mood.id)"
            class="bg-white/85 hover:bg-white rounded-2xl p-3.5 flex flex-col items-center justify-center shadow-xs active:scale-95 transition-all border-2"
            :class="selectedMood === mood.id ? 'border-[#d21653] bg-pink-50 ring-2 ring-[#d21653]/30' : 'border-transparent'"
          >
            <div class="w-12 h-12 flex items-center justify-center mb-1.5">
              <ImgPlaceholder
                :src="PHOTO_PATHS.moods[mood.id]"
                :alt="mood.label"
                class="w-full h-full object-contain"
              />
            </div>
            <span class="text-xs font-bold text-[#372027]">{{ mood.label }}</span>
          </button>
        </div>

        <!-- Tombol Lewati -->
        <button
          @click="skipMoodAndFinish"
          class="text-center text-xs text-[#4e343b]/80 font-semibold underline underline-offset-2 hover:text-[#372027] transition-colors py-2"
        >
          Lewati & langsung ke beranda
        </button>

        <div class="flex-1"></div>
        <p class="text-center text-xs text-white/80 font-medium pb-4">Data tersimpan aman di perangkat Bunda 💾</p>
      </div>

    </div>
  </div>
</template>
