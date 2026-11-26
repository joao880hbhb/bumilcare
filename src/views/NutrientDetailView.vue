<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { PHOTO_PATHS } from '@/constants/assets'
import { NUTRIENTS_DATA, type NutrientDetail } from '@/data/nutrients'

const route = useRoute()
const router = useRouter()

// Ambil tipe nutrisi dari parameter URL (misal: /nutrisi/protein)
const nutrientKey = computed(() => {
  const key = (route.params.type as string)?.toLowerCase()
  return (key in NUTRIENTS_DATA ? key : 'protein') as keyof typeof NUTRIENTS_DATA
})

// Data detail nutrisi saat ini
const currentNutrient = computed<NutrientDetail>(() => {
  return NUTRIENTS_DATA[nutrientKey.value] ?? (NUTRIENTS_DATA.protein as NutrientDetail)
})

// Path foto nutrisi saat ini (nama file ada di PHOTO_PATHS.nutrisi)
const photoUrl = computed(() => PHOTO_PATHS.nutrisi[currentNutrient.value.assetKey])

const handleBack = () => {
  router.push('/nutrisi-vitamin')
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
        
        <!-- Header: Back Button & Judul Nutrisi -->
        <div class="flex items-center gap-3 pt-8 mb-3">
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
            {{ currentNutrient.title }}
          </h1>
        </div>

        <!-- Bagian Ilustrasi Wedge/Potongan Roda di Bagian Atas (Besar & Jelas) -->
        <div class="flex justify-center my-3">
          <!-- Card Nutrisi Diperbesar -->
          <div class="relative w-52 h-48 sm:w-56 sm:h-52 bg-white/95 rounded-[32px] border-4 border-white shadow-lg flex flex-col items-center justify-center p-3">
            <!-- WADAH FOTO: Foto Nutrisi Besar -->
            <div class="w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center mb-1">
              <!-- Memakai foto dari PHOTO_PATHS.nutrisi -->
              <img
                v-if="photoUrl"
                :src="photoUrl"
                :alt="currentNutrient.title"
                class="w-full h-full object-contain filter drop-shadow-sm"
              />
              <!-- Placeholder saat foto belum ada -->
              <div
                v-else
                class="w-24 h-24 rounded-2xl bg-white/70 border border-dashed border-pink-300 flex flex-col items-center justify-center text-pink-400"
              >
                <svg class="w-8 h-8 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
                <span class="text-[10px] font-semibold text-pink-500/80 mt-1">Foto Nutrisi</span>
              </div>
            </div>

            <!-- Label Nutrisi di dalam badge -->
            <span class="text-sm sm:text-base font-extrabold text-[#372027] text-center leading-tight">
              {{ currentNutrient.title }}
            </span>
          </div>
        </div>

        <!-- Card 1: Manfaat Nutrisi -->
        <div class="w-full bg-white rounded-2xl p-4 shadow-[0_4px_15px_rgba(0,0,0,0.05)] text-center my-2.5">
          <p class="text-xs sm:text-[13px] font-bold text-[#372027] leading-relaxed">
            {{ currentNutrient.benefit }}
          </p>
        </div>

        <!-- Section 2: Badge Sumber Makanan / Kebiasaan Minum -->
        <div class="mb-2">
          <span class="inline-block bg-[#d21653] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-xs">
            {{ currentNutrient.sourceSectionTitle }}
          </span>
        </div>

        <!-- 2 Kolom Sumber Makanan -->
        <div class="grid grid-cols-2 gap-3 mb-3">
          <div
            v-for="(source, idx) in currentNutrient.sources"
            :key="idx"
            class="bg-white rounded-2xl p-3.5 shadow-[0_4px_12px_rgba(0,0,0,0.04)] min-h-[92px] flex flex-col justify-center"
          >
            <h3 class="text-xs font-bold text-[#d21653] mb-1 leading-snug">
              {{ source.title }}
            </h3>
            <p class="text-[11px] font-semibold text-[#372027] leading-relaxed">
              {{ source.items }}
            </p>
          </div>
        </div>

        <!-- Card 3: Tips untuk Bunda -->
        <div class="w-full bg-white rounded-2xl p-4 shadow-[0_4px_15px_rgba(0,0,0,0.05)] mb-3">
          <h2 class="text-xs sm:text-[13px] font-bold text-[#372027] mb-2.5">
            Tips untuk Bunda
          </h2>
          <div class="space-y-2.5">
            <div
              v-for="(tip, idx) in currentNutrient.tips"
              :key="idx"
              class="flex items-center gap-2.5"
            >
              <!-- Checkmark Bulat Pink -->
              <div class="w-4 h-4 rounded-full bg-[#d21653] text-white flex items-center justify-center flex-shrink-0 text-[10px] font-bold">
                ✓
              </div>
              <span class="text-[11px] sm:text-xs font-semibold text-[#372027] leading-snug">
                {{ tip }}
              </span>
            </div>
          </div>
        </div>

        <!-- Card 4: Footer Info -->
        <div class="w-full bg-white rounded-2xl p-3.5 shadow-[0_4px_12px_rgba(0,0,0,0.04)] mb-2">
          <h3 class="text-xs font-bold text-[#d21653] mb-0.5">
            {{ currentNutrient.footer.title }}
          </h3>
          <p class="text-[11px] font-semibold text-[#372027] leading-snug">
            {{ currentNutrient.footer.subtitle }}
          </p>
        </div>

      </div>

      <!-- Tombol "Kembali" di Bagian Bawah -->
      <div class="pt-2 pb-2">
        <button
          type="button"
          @click="handleBack"
          class="w-full bg-[#d21653] hover:bg-[#ba1248] active:scale-[0.98] text-white font-bold py-3 px-6 rounded-2xl shadow-[0_6px_20px_rgba(210,22,83,0.35)] transition-all text-center text-xs tracking-wide"
        >
          Kembali ke Piring Nutrisi
        </button>
      </div>

    </div>
  </div>
</template>
