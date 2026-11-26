<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { PHOTO_PATHS } from '@/constants/assets'
import { useUserStore } from '@/composables/useUserStore'

const router = useRouter()
const store = useUserStore()

const hphtValue = ref('')
const cycleLength = ref(28)
const errorMsg = ref('')
const showCycleDetail = ref(false)
const dateInputRef = ref<HTMLInputElement | null>(null)

function openDatePicker() {
  if (dateInputRef.value) {
    if ('showPicker' in dateInputRef.value && typeof dateInputRef.value.showPicker === 'function') {
      try {
        dateInputRef.value.showPicker()
        return
      } catch {
        // fallback
      }
    }
    dateInputRef.value.focus()
  }
}

// Inisialisasi dari localStorage jika sudah pernah diisi
onMounted(() => {
  if (store.hplData.value?.hpht) {
    hphtValue.value = store.hplData.value.hpht
    cycleLength.value = store.hplData.value.cycleLength || 28
  }
})

function hitungDanSimpanHPL() {
  errorMsg.value = ''

  if (!hphtValue.value) {
    errorMsg.value = 'Silakan pilih tanggal HPHT terlebih dahulu ya, Bun.'
    return
  }

  const selectedDate = new Date(hphtValue.value)
  const today = new Date()
  today.setHours(23, 59, 59, 999)

  if (selectedDate > today) {
    errorMsg.value = 'Tanggal HPHT tidak boleh melebihi hari ini.'
    return
  }

  // Cek apakah tanggal terlalu lampau (> 300 hari yang lalu)
  const diffDays = Math.floor((today.getTime() - selectedDate.getTime()) / (1000 * 60 * 60 * 24))
  if (diffDays > 300) {
    errorMsg.value = 'Tanggal HPHT terlalu lampau (> 42 minggu lalu). Mohon periksa kembali tanggal yang dipilih.'
    return
  }

  // Simpan ke localStorage via store (otomatis menghitung HPL & usia kehamilan real)
  store.saveHpl(hphtValue.value, Number(cycleLength.value) || 28)
}

function handleReset() {
  if (confirm('Bunda yakin ingin menghapus data perhitungan kehamilan ini?')) {
    store.clearHpl()
    hphtValue.value = ''
    cycleLength.value = 28
  }
}

const selectedDateFormatted = computed(() => {
  if (!hphtValue.value) return ''
  const parts = hphtValue.value.split('-').map(Number)
  if (parts.length !== 3) return ''
  const [y, m, d] = parts
  if (!y || !m || !d) return ''
  const dateObj = new Date(y, m - 1, d)
  return dateObj.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
})

const maxDate = computed(() => {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
})
</script>

<template>
  <!-- Outer: Mobile-only centered -->
  <div class="min-h-screen w-full flex justify-center items-start bg-neutral-900 sm:py-4 select-none">

    <!-- Mobile Frame -->
    <div
      class="w-full max-w-[400px] min-h-screen sm:min-h-[844px] sm:max-h-[920px] sm:rounded-[38px] sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col bg-gradient-to-b from-[#ffd3dc] via-[#ffa0b6] to-[#f4688b] text-neutral-800"
    >

      <!-- Header -->
      <div class="flex items-center px-5 pt-8 pb-3">
        <button
          @click="router.push('/home')"
          class="w-9 h-9 rounded-full bg-white/60 backdrop-blur flex items-center justify-center shadow-xs active:scale-95 transition-transform"
          aria-label="Kembali"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#372027" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <h1 class="flex-1 text-center text-lg font-extrabold text-[#372027] pr-9">Perhitungan HPL</h1>
      </div>

      <!-- Scrollable body -->
      <div class="flex-1 overflow-y-auto px-5 pb-8 flex flex-col gap-4 scrollbar-none">

        <!-- Hero Card -->
        <div class="flex flex-col items-center pt-2 pb-1 text-center">
          <div class="w-24 h-24 rounded-full bg-white shadow-sm border-2 border-white flex items-center justify-center overflow-hidden mb-2.5 p-2">
            <template v-if="PHOTO_PATHS.hplIllustration">
              <img :src="PHOTO_PATHS.hplIllustration" alt="HPL illustration" class="w-full h-full object-contain" />
            </template>
            <template v-else>
              <span class="text-4xl">🗓️</span>
            </template>
          </div>
          <p class="text-xl font-extrabold text-[#372027]">Kapan Si Kecil Lahir?</p>
          <p class="text-xs text-[#553b43] mt-1 max-w-[280px]">
            Hitung perkiraan tanggal persalinan & pantau usia kehamilan Bunda secara real dan medis.
          </p>
        </div>

        <!-- ═════════════════════════════════════════════════ -->
        <!-- FORM INPUT HPHT & SIKLUS MENSTRUASI               -->
        <!-- ═════════════════════════════════════════════════ -->
        <div class="bg-white/85 backdrop-blur rounded-2xl p-4 shadow-sm border border-white/80 space-y-3.5">
          <div>
            <label class="block text-xs font-bold text-[#372027] mb-1">
              Hari Pertama Haid Terakhir (HPHT) *
            </label>
            <p class="text-[11px] text-[#6b4c55] mb-2 leading-tight">
              Tanggal pertama keluar darah haid di siklus menstruasi terakhir Bunda sebelum hamil.
            </p>

            <!-- Custom Date Field Picker (Klik langsung membuka kalender) -->
            <div
              @click="openDatePicker"
              class="flex items-center bg-white rounded-xl border-2 border-pink-300 hover:border-[#d21653] focus-within:border-[#d21653] focus-within:ring-2 focus-within:ring-pink-200 px-3 py-2.5 gap-2.5 shadow-xs cursor-pointer transition-all"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d21653" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 pointer-events-none">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <input
                ref="dateInputRef"
                v-model="hphtValue"
                type="date"
                :max="maxDate"
                class="flex-1 bg-transparent text-xs sm:text-sm font-bold text-[#372027] outline-none cursor-pointer"
                aria-label="Pilih tanggal HPHT"
              />
            </div>

            <!-- Konfirmasi Tanggal Cantik Terpilih -->
            <div v-if="selectedDateFormatted" class="mt-2 bg-pink-50 rounded-xl px-3 py-1.5 border border-pink-200 flex items-center justify-between">
              <div class="flex items-center gap-1.5">
                <span class="text-xs text-[#d21653] font-black">🗓️</span>
                <span class="text-xs font-bold text-[#372027]">{{ selectedDateFormatted }}</span>
              </div>
              <span class="text-[10px] font-bold text-[#d21653] uppercase tracking-wide">Terpilih</span>
            </div>
          </div>

          <!-- Opsi Panjang Siklus Haid (Rumus Parikh) -->
          <div class="pt-1 border-t border-pink-100">
            <div class="flex items-center justify-between mb-1.5">
              <label class="text-xs font-bold text-[#372027]">
                Panjang Siklus Haid (Rata-rata)
              </label>
              <button
                type="button"
                @click="showCycleDetail = !showCycleDetail"
                class="text-[10px] font-bold text-[#d21653] underline"
              >
                {{ showCycleDetail ? 'Tutup Info' : 'Apa ini?' }}
              </button>
            </div>

            <p v-if="showCycleDetail" class="text-[10px] text-[#6b4c55] bg-pink-50 p-2 rounded-lg mb-2 leading-relaxed border border-pink-100">
              💡 <b>Rumus Naegele</b> mengasumsikan siklus normal 28 hari. Jika siklus Bunda lebih pendek/panjang (21–40 hari), <b>Rumus Parikh</b> medis digunakan untuk menyesuaikan HPL agar lebih akurat.
            </p>

            <div class="flex items-center gap-3">
              <input
                v-model.number="cycleLength"
                type="range"
                min="21"
                max="40"
                class="flex-1 accent-[#d21653]"
              />
              <span class="text-xs font-black text-[#d21653] bg-pink-100 px-2.5 py-1 rounded-lg shrink-0">
                {{ cycleLength }} Hari
              </span>
            </div>
          </div>

          <p v-if="errorMsg" class="text-xs text-red-600 font-bold bg-red-50 p-2 rounded-xl">{{ errorMsg }}</p>

          <!-- Tombol Hitung & Simpan -->
          <button
            @click="hitungDanSimpanHPL"
            class="w-full py-3 rounded-xl bg-[#d21653] hover:bg-[#ba1248] text-white font-bold text-xs shadow-md shadow-pink-400/40 active:scale-95 transition-transform flex items-center justify-center gap-1.5"
          >
            <span>Hitung & Simpan Data Kehamilan</span>
            <span>✨</span>
          </button>
        </div>

        <!-- ═════════════════════════════════════════════════ -->
        <!-- HASIL PERHITUNGAN HPL & STATUS KEHAMILAN REAL     -->
        <!-- ═════════════════════════════════════════════════ -->
        <div
          v-if="store.hplData.value && store.usiaKehamilan.value"
          class="bg-white/95 backdrop-blur rounded-2xl p-4 shadow-sm border-2 border-pink-300 space-y-3.5"
        >
          <!-- Banner Hasil Utama HPL -->
          <div class="text-center pb-2 border-b border-pink-100">
            <span class="inline-block bg-pink-100 text-[#d21653] text-[10px] font-extrabold px-3 py-1 rounded-full mb-1">
              Hari Perkiraan Lahir (HPL)
            </span>
            <p class="text-xl sm:text-2xl font-black text-[#d21653] leading-tight">
              {{ store.hplFormatted.value }}
            </p>
            <p v-if="store.daysToHpl.value !== null" class="text-xs font-bold text-[#6b4c55] mt-1">
              ⏳ <span class="text-[#d21653] font-black">{{ store.daysToHpl.value > 0 ? `${store.daysToHpl.value} hari lagi` : 'Sudah memasuki hari perkiraan!' }}</span>
            </p>
          </div>

          <!-- Grid Status: Usia Kehamilan & Trimester -->
          <div class="grid grid-cols-2 gap-2 text-center">
            <div class="bg-pink-50/80 p-2.5 rounded-xl border border-pink-100">
              <span class="text-[10px] font-semibold text-neutral-500 block">Usia Kandungan</span>
              <span class="text-sm font-extrabold text-[#372027] block">
                {{ store.usiaKehamilan.value.minggu }} Mgg {{ store.usiaKehamilan.value.hari }} Hari
              </span>
            </div>
            <div class="bg-pink-50/80 p-2.5 rounded-xl border border-pink-100">
              <span class="text-[10px] font-semibold text-neutral-500 block">Tahap Kehamilan</span>
              <span class="text-sm font-extrabold text-[#d21653] block">
                Trimester {{ store.trimester.value }}
              </span>
            </div>
          </div>

          <!-- Progress Bar Menuju Lahir -->
          <div>
            <div class="flex justify-between text-[10px] font-bold text-neutral-500 mb-1">
              <span>Perjalanan Kehamilan</span>
              <span>{{ store.progressPersen.value }}% (dari 40 minggu)</span>
            </div>
            <div class="w-full bg-pink-100 rounded-full h-2.5 overflow-hidden">
              <div
                class="bg-gradient-to-r from-pink-400 to-[#d21653] h-full rounded-full transition-all"
                :style="{ width: `${store.progressPersen.value}%` }"
              ></div>
            </div>
          </div>

          <!-- Milestone Perkembangan Janin Minggu Ini -->
          <div v-if="store.fetalMilestone.value" class="bg-[#fff4f7] rounded-xl p-3 border border-pink-100">
            <div class="flex items-center gap-3 mb-1.5">
              <span class="text-3xl">{{ store.fetalMilestone.value.fruitEmoji }}</span>
              <div>
                <p class="text-xs font-extrabold text-[#372027]">
                  Si kecil seukuran {{ store.fetalMilestone.value.fruit }}
                </p>
                <p class="text-[10px] font-medium text-neutral-500">
                  Panjang: ~{{ store.fetalMilestone.value.length }} • Berat: ~{{ store.fetalMilestone.value.weight }}
                </p>
              </div>
            </div>
            <p class="text-[11px] text-[#6b4c55] font-medium leading-relaxed">
              {{ store.fetalMilestone.value.note }}
            </p>
          </div>

          <!-- Rentang Persalinan Normal (Aterm) -->
          <div class="bg-amber-50/90 rounded-xl p-3 border border-amber-200/80 text-[11px] text-[#4d3a24]">
            <p class="font-bold text-[#b45309] mb-0.5">🌟 Rentang Lahir Cukup Bulan (Aterm):</p>
            <p class="font-semibold">{{ store.atermRangeFormatted.value }}</p>
            <p class="text-[10px] text-neutral-600 mt-1 leading-normal">
              Bayi dianggap cukup bulan bila lahir antara usia kehamilan 37 hingga 42 minggu. Hanya 4–5% bayi lahir tepat di tanggal HPL!
            </p>
          </div>

          <!-- Tombol Reset / Hapus -->
          <div class="pt-1 flex items-center justify-between">
            <button
              @click="router.push('/home')"
              class="text-xs font-bold text-[#d21653] underline"
            >
              ← Kembali ke Beranda
            </button>
            <button
              @click="handleReset"
              class="text-[11px] font-semibold text-neutral-500 hover:text-red-600 transition-colors"
            >
              Hapus Data
            </button>
          </div>
        </div>

        <!-- Disclaimer Medis -->
        <p class="text-center text-[10px] text-[#4e343b]/90 italic leading-relaxed px-2 pb-2">
          Perhitungan ini menggunakan metode medis standar (Naegele & Parikh). Untuk konfirmasi usia kehamilan yang paling akurat, lakukan pemeriksaan USG trimester pertama dengan dokter kandungan atau bidan.
        </p>

      </div>
    </div>
  </div>
</template>
