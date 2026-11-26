<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { PHOTO_PATHS } from '@/constants/assets'
import PillIcon from '@/components/PillIcon.vue'

const router = useRouter()

const KEY_VITAMIN = 'bumil_vitamin_schedule'

// 6 Nutrisi pada Piring Nutrisi Seimbang (disesuaikan agar proporsional dan presisi)
const nutrientList = [
  {
    id: 'karbohidrat' as const,
    slug: 'karbohidrat',
    title: 'Karbohidrat',
    left: '35%',
    top: '25%',
  },
  {
    id: 'protein' as const,
    slug: 'protein',
    title: 'Protein',
    left: '65%',
    top: '25%',
  },
  {
    id: 'sayurBuah' as const,
    slug: 'sayur-buah',
    title: 'Sayur &\nBuah',
    left: '79%',
    top: '50%',
  },
  {
    id: 'kalsium' as const,
    slug: 'kalsium',
    title: 'Kalsium',
    left: '65%',
    top: '75%',
  },
  {
    id: 'lemakSehat' as const,
    slug: 'lemak-sehat',
    title: 'Lemak\nSehat',
    left: '35%',
    top: '75%',
  },
  {
    id: 'airPutih' as const,
    slug: 'air-putih',
    title: 'Air Putih',
    left: '21%',
    top: '50%',
  },
]

const handleNutrientClick = (slug: string) => {
  router.push(`/nutrisi/${slug}`)
}

// Jadwal 7 Hari Konsumsi Vitamin
const vitaminDays = ref([
  { day: 'Sen', isTaken: false },
  { day: 'Sel', isTaken: false },
  { day: 'Rab', isTaken: false },
  { day: 'Kam', isTaken: false },
  { day: 'Jum', isTaken: false },
  { day: 'Sab', isTaken: false },
  { day: 'Min', isTaken: false },
])

// Indeks hari ini (Senin = 0, Selasa = 1, ... Minggu = 6)
const todayDayIndex = computed(() => {
  const day = new Date().getDay()
  return (day + 6) % 7
})

// Muat data dari localStorage
onMounted(() => {
  try {
    const raw = localStorage.getItem(KEY_VITAMIN)
    if (raw) {
      const saved = JSON.parse(raw) as boolean[]
      if (Array.isArray(saved)) {
        saved.forEach((taken, idx) => {
          if (vitaminDays.value[idx]) {
            vitaminDays.value[idx].isTaken = !!taken
          }
        })
      }
    }
  } catch {
    // fallback default
  }
})

// Simpan jadwal ke localStorage
function saveVitaminSchedule() {
  const data = vitaminDays.value.map(d => d.isTaken)
  localStorage.setItem(KEY_VITAMIN, JSON.stringify(data))
}

const toggleVitamin = (index: number) => {
  const day = vitaminDays.value[index]
  if (day) {
    day.isTaken = !day.isTaken
    saveVitaminSchedule()
  }
}

const totalTaken = computed(() => vitaminDays.value.filter(d => d.isTaken).length)

function resetVitaminWeek() {
  if (confirm('Bunda ingin mereset jadwal vitamin untuk memulai minggu baru?')) {
    vitaminDays.value.forEach(d => { d.isTaken = false })
    saveVitaminSchedule()
  }
}
</script>

<template>
  <!-- Wrapper luar: Memastikan tampilan Mobile-Only di tengah layar desktop -->
  <div class="min-h-screen w-full flex flex-col justify-center items-center bg-neutral-900 sm:p-4 select-none">
    
    <!-- Mobile Screen Frame Container -->
    <div
      class="w-full max-w-[400px] min-h-screen sm:min-h-[844px] sm:max-h-[920px] sm:rounded-[38px] sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col justify-between p-5 bg-gradient-to-b from-[#ffd3dc] via-[#ffa0b6] to-[#f4688b] text-neutral-800"
    >
      <!-- Konten Atas -->
      <div class="flex-1 flex flex-col">
        
        <!-- Header: Back Button & Judul Halaman -->
        <div class="flex items-center gap-3 pt-8 mb-2">
          <button
            type="button"
            @click="router.push('/home')"
            class="w-9 h-9 -ml-1 flex items-center justify-center rounded-full hover:bg-white/20 active:scale-95 transition-all text-neutral-800"
            aria-label="Kembali ke Beranda"
          >
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          
          <h1 class="text-2xl font-extrabold tracking-tight text-[#372027]">
            Nutrisi & Vitamin
          </h1>
        </div>

        <!-- ============================================== -->
        <!-- SECTION 1: PIRING NUTRISI BUMIL                -->
        <!-- ============================================== -->
        
        <!-- Badge Header -->
        <div class="text-center mb-1">
          <span class="inline-block bg-[#d21653] text-white text-xs font-bold py-1.5 px-6 rounded-full shadow-xs">
            Piring Nutrisi Bumil
          </span>
        </div>

        <p class="text-[11px] text-[#4e343b] text-center font-semibold mb-1">
          Ketuk salah satu nutrisi untuk melihat panduan lengkap
        </p>

        <!-- ============================================== -->
        <!-- PIRING NUTRISI BULAT (WHEEL 6 SEGMEN DIPERBESAR) -->
        <!-- ============================================== -->
        <div class="relative w-full aspect-square max-w-[340px] sm:max-w-[360px] mx-auto my-1 flex items-center justify-center">
          
          <!-- SVG Background Segmen Roda -->
          <svg class="w-full h-full drop-shadow-[0_8px_16px_rgba(0,0,0,0.06)]" viewBox="0 0 320 320">
            <!-- 1. Karbohidrat (Top-Left: 210° ke 270°) -->
            <path
              d="M 160 160 L 25.77 82.5 A 155 155 0 0 1 160 5 Z"
              fill="#fde2e8"
              stroke="#ffffff"
              stroke-width="3"
            />
            <!-- 2. Protein (Top-Right: 270° ke 330°) -->
            <path
              d="M 160 160 L 160 5 A 155 155 0 0 1 294.23 82.5 Z"
              fill="#fde2e8"
              stroke="#ffffff"
              stroke-width="3"
            />
            <!-- 3. Sayur & Buah (Middle-Right: 330° ke 30°) -->
            <path
              d="M 160 160 L 294.23 82.5 A 155 155 0 0 1 294.23 237.5 Z"
              fill="#f9a8bd"
              stroke="#ffffff"
              stroke-width="3"
            />
            <!-- 4. Kalsium (Bottom-Right: 30° ke 90°) -->
            <path
              d="M 160 160 L 294.23 237.5 A 155 155 0 0 1 160 315 Z"
              fill="#fde2e8"
              stroke="#ffffff"
              stroke-width="3"
            />
            <!-- 5. Lemak Sehat (Bottom-Left: 90° ke 150°) -->
            <path
              d="M 160 160 L 160 315 A 155 155 0 0 1 25.77 237.5 Z"
              fill="#fde2e8"
              stroke="#ffffff"
              stroke-width="3"
            />
            <!-- 6. Air Putih (Middle-Left: 150° ke 210°) -->
            <path
              d="M 160 160 L 25.77 237.5 A 155 155 0 0 1 25.77 82.5 Z"
              fill="#f9a8bd"
              stroke="#ffffff"
              stroke-width="3"
            />

            <!-- Lingkaran Luar Putih -->
            <circle cx="160" cy="160" r="154" fill="none" stroke="#ffffff" stroke-width="3" />

            <!-- Lingkaran Tengah Putih (Pusat Donat) -->
            <circle cx="160" cy="160" r="34" fill="#ffffff" stroke="#ffffff" stroke-width="3" />
          </svg>

          <!-- Overlay Konten Masing-Masing Nutrisi (Foto Besar & Label Jelas) -->
          <div
            v-for="item in nutrientList"
            :key="item.id"
            @click="handleNutrientClick(item.slug)"
            class="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-center pointer-events-auto cursor-pointer hover:scale-110 active:scale-95 transition-all p-1 rounded-2xl group"
            :style="{ left: item.left, top: item.top }"
          >
            <!-- WADAH FOTO: Foto Nutrisi Diperbesar -->
            <div class="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mb-0.5">
              <!-- Jika foto sudah diisi di PHOTO_PATHS.nutrisi[item.id] -->
              <img
                v-if="PHOTO_PATHS.nutrisi[item.id]"
                :src="PHOTO_PATHS.nutrisi[item.id]"
                :alt="item.title"
                class="w-full h-full object-contain filter drop-shadow-xs group-hover:scale-105 transition-transform"
              />
              <!-- Wadah Placeholder Foto -->
              <div
                v-else
                class="w-12 h-12 rounded-xl bg-white/70 border border-dashed border-pink-300 flex flex-col items-center justify-center text-pink-400 shadow-2xs"
              >
                <svg class="w-5 h-5 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
                <span class="text-[8px] font-semibold text-pink-500/80">Foto</span>
              </div>
            </div>

            <!-- Label Nutrisi -->
            <span class="text-[11px] sm:text-xs font-black text-[#372027] whitespace-pre-line leading-tight">
              {{ item.title }}
            </span>
          </div>

        </div>

        <!-- ============================================== -->
        <!-- SECTION 2: JADWAL KONSUMSI VITAMIN             -->
        <!-- ============================================== -->
        <div class="mt-3 mb-2">
          <!-- Badge Header -->
          <div class="text-center mb-2">
            <span class="inline-block w-full bg-[#d21653] text-white text-xs font-bold py-1.5 px-6 rounded-full shadow-xs">
              Jadwal Konsumsi Vitamin
            </span>
          </div>

          <!-- Wadah Kartu 7 Hari Vitamin -->
          <div class="bg-white/95 rounded-2xl p-3 shadow-sm border border-white/80">
            <div class="grid grid-cols-7 gap-1.5 mb-2">
              <div
                v-for="(day, idx) in vitaminDays"
                :key="day.day"
                @click="toggleVitamin(idx)"
                class="flex flex-col items-center cursor-pointer select-none group"
                :title="day.isTaken ? 'Sudah diminum (klik untuk batal)' : 'Klik jika sudah minum vitamin'"
              >
                <!-- Nama Hari & Indikator Hari Ini -->
                <span
                  class="text-[10px] font-black mb-1 transition-colors"
                  :class="idx === todayDayIndex ? 'text-[#d21653] underline font-extrabold' : 'text-[#372027]'"
                >
                  {{ day.day }}
                </span>

                <!-- Wadah Kotak Pil/Kapsul -->
                <div
                  class="w-10 h-10 rounded-xl flex items-center justify-center transition-all border-2 relative"
                  :class="day.isTaken ? 'bg-[#d21653] border-[#d21653] shadow-xs' : 'bg-pink-50/80 border-pink-200 hover:border-pink-300'"
                >
                  <!-- Komponen Kapsul 2 Warna (Putih - Pink) -->
                  <PillIcon :taken="day.isTaken" />
                  
                  <!-- Badge checklist kecil saat diminum -->
                  <div
                    v-if="day.isTaken"
                    class="absolute -top-1 -right-1 w-3.5 h-3.5 bg-white text-[#d21653] rounded-full flex items-center justify-center text-[9px] font-black shadow-2xs"
                  >
                    ✓
                  </div>
                </div>
              </div>
            </div>

            <!-- Footer Status Simpan & Reset -->
            <div class="flex items-center justify-between pt-1 border-t border-pink-100 text-[10px]">
              <span class="text-[#6b4c55] font-semibold">
                Tercatat: <b class="text-[#d21653]">{{ totalTaken }}/7 hari</b> minggu ini
              </span>
              <button
                v-if="totalTaken > 0"
                type="button"
                @click="resetVitaminWeek"
                class="text-neutral-400 hover:text-red-600 font-bold underline"
              >
                Reset Minggu Ini
              </button>
            </div>
          </div>
        </div>

      </div>

      <!-- Tombol "Selesai" di Bagian Bawah -->
      <div class="pt-1 pb-1">
        <button
          type="button"
          @click="router.push('/home')"
          class="w-full bg-[#d21653] hover:bg-[#ba1248] active:scale-[0.98] text-white font-bold py-3 px-6 rounded-2xl shadow-[0_6px_20px_rgba(210,22,83,0.35)] transition-all text-center text-xs tracking-wide"
        >
          Selesai
        </button>
      </div>

    </div>
  </div>
</template>
