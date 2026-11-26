<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const KEY_NOTES = 'bumil_notes_persalinan'

// Data Checklist Untuk Ibu (default: belum diceklis)
const ibuItems = ref([
  { id: 'i1', text: 'Pompa ASI', checked: false },
  { id: 'i2', text: 'Pakaian ganti', checked: false },
  { id: 'i3', text: 'Pembalut dan pakaian dalam', checked: false },
  { id: 'i4', text: 'Kain panjang/sarung/stagen', checked: false },
  { id: 'i5', text: 'Perlengkapan mandi', checked: false },
])

// Data Checklist Untuk Bayi (default: belum diceklis)
const bayiItems = ref([
  { id: 'b1', text: 'Pakaian bayi', checked: false },
  { id: 'b2', text: 'Popok newborn', checked: false },
  { id: 'b3', text: 'Topi, sarung tangan, kaus kaki', checked: false },
  { id: 'b4', text: 'Perlengkapan mandi bayi', checked: false },
  { id: 'b5', text: 'Kain bedong/selimut bayi', checked: false },
  { id: 'b6', text: 'Tisu basah, tisu kering', checked: false },
])

// Data Checklist Dokumen Penting (default: belum diceklis)
const dokumenItems = ref([
  { id: 'd1', text: 'Buku KIA/hasil USG/surat rujukan', checked: false },
  { id: 'd2', text: 'KTP, KK, dan kartu BPJS', checked: false },
])

// Muat data dari localStorage saat halaman dibuka
onMounted(() => {
  try {
    const raw = localStorage.getItem(KEY_NOTES)
    if (raw) {
      const savedMap: Record<string, boolean> = JSON.parse(raw)
      ibuItems.value.forEach(item => {
        if (item.id in savedMap) item.checked = !!savedMap[item.id]
      })
      bayiItems.value.forEach(item => {
        if (item.id in savedMap) item.checked = !!savedMap[item.id]
      })
      dokumenItems.value.forEach(item => {
        if (item.id in savedMap) item.checked = !!savedMap[item.id]
      })
    }
  } catch {
    // Abaikan jika data corrupt
  }
})

// Simpan otomatis ke localStorage setiap ada perubahan ceklis
function saveChecklist() {
  const map: Record<string, boolean> = {}
  ibuItems.value.forEach(item => { map[item.id] = item.checked })
  bayiItems.value.forEach(item => { map[item.id] = item.checked })
  dokumenItems.value.forEach(item => { map[item.id] = item.checked })
  localStorage.setItem(KEY_NOTES, JSON.stringify(map))
}

watch(
  [ibuItems, bayiItems, dokumenItems],
  () => {
    saveChecklist()
  },
  { deep: true }
)

// Progress Persiapan
const totalCount = computed(() => ibuItems.value.length + bayiItems.value.length + dokumenItems.value.length)
const checkedCount = computed(() => {
  return (
    ibuItems.value.filter(i => i.checked).length +
    bayiItems.value.filter(b => b.checked).length +
    dokumenItems.value.filter(d => d.checked).length
  )
})
const progressPercent = computed(() => {
  if (totalCount.value === 0) return 0
  return Math.round((checkedCount.value / totalCount.value) * 100)
})

function resetAll() {
  if (confirm('Bunda ingin mengosongkan semua ceklis persiapan persalinan?')) {
    ibuItems.value.forEach(item => { item.checked = false })
    bayiItems.value.forEach(item => { item.checked = false })
    dokumenItems.value.forEach(item => { item.checked = false })
    saveChecklist()
  }
}

const handleBack = () => {
  router.push('/home')
}

const goToJurnal = () => {
  router.push('/jurnal-kehamilan')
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
        
        <!-- Header: Back Button & Judul "Notes Persalinan" -->
        <div class="flex items-center justify-between pt-8 mb-3">
          <div class="flex items-center gap-3">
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
              Notes Persalinan
            </h1>
          </div>

          <!-- Tombol Cepat ke Jurnal Kehamilan -->
          <button
            type="button"
            @click="goToJurnal"
            class="text-[11px] font-bold text-[#d21653] bg-white/80 hover:bg-white px-3 py-1.5 rounded-full shadow-xs active:scale-95 transition-all"
          >
            Jurnal →
          </button>
        </div>

        <!-- Progress Box Persiapan -->
        <div class="bg-white/85 backdrop-blur rounded-2xl p-3.5 shadow-sm border border-white/80 mb-3">
          <div class="flex items-center justify-between mb-1.5">
            <span class="text-xs font-black text-[#372027]">
              Kesiapan Perlengkapan:
            </span>
            <span class="text-xs font-black text-[#d21653]">
              {{ checkedCount }} / {{ totalCount }} ({{ progressPercent }}%)
            </span>
          </div>

          <!-- Progress Bar -->
          <div class="w-full bg-pink-100 rounded-full h-2 overflow-hidden mb-2">
            <div
              class="bg-gradient-to-r from-pink-400 to-[#d21653] h-full rounded-full transition-all duration-300"
              :style="{ width: `${progressPercent}%` }"
            ></div>
          </div>

          <div class="flex items-center justify-between text-[11px]">
            <span class="text-[#6b4c55] font-semibold">Tersimpan otomatis di HP Bunda</span>
            <button
              v-if="checkedCount > 0"
              type="button"
              @click="resetAll"
              class="text-[10px] text-neutral-500 hover:text-red-600 font-bold underline"
            >
              Reset Ceklis
            </button>
          </div>
        </div>

        <!-- Subtitle Header -->
        <div class="mb-3 px-1">
          <h2 class="text-xs sm:text-[13px] font-bold text-[#4a2a32] leading-snug">
            Checklist Persiapan Persalinan
          </h2>
          <p class="text-[11px] font-semibold text-[#5c3e46] leading-snug">
            Centang perlengkapan yang sudah siap dimasukkan ke tas persalinan, Bun!
          </p>
        </div>

        <!-- ============================================== -->
        <!-- KARTU 1: UNTUK IBU                             -->
        <!-- ============================================== -->
        <div class="bg-white/95 rounded-2xl p-4 shadow-[0_4px_15px_rgba(0,0,0,0.05)] mb-3.5">
          <!-- Badge Header -->
          <div class="flex items-center justify-between mb-3">
            <span class="inline-block bg-[#d21653] text-white text-xs font-bold px-3.5 py-1 rounded-full shadow-xs">
              Untuk Ibu
            </span>
            <span class="text-[10px] font-bold text-neutral-400">
              {{ ibuItems.filter(i => i.checked).length }}/{{ ibuItems.length }}
            </span>
          </div>

          <!-- Checklist Items -->
          <div class="space-y-2.5">
            <label
              v-for="item in ibuItems"
              :key="item.id"
              class="flex items-center gap-3 cursor-pointer group select-none p-1 rounded-lg hover:bg-pink-50/50 transition-colors"
            >
              <div
                class="w-5 h-5 rounded-md border-2 border-[#d21653] flex items-center justify-center transition-all shrink-0"
                :class="item.checked ? 'bg-[#d21653] text-white' : 'bg-white'"
              >
                <svg v-if="item.checked" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <input type="checkbox" v-model="item.checked" class="hidden" />
              <span
                class="text-xs sm:text-[13px] font-bold transition-all"
                :class="item.checked ? 'text-[#d21653] line-through opacity-80' : 'text-neutral-700'"
              >
                {{ item.text }}
              </span>
            </label>
          </div>
        </div>

        <!-- ============================================== -->
        <!-- KARTU 2: UNTUK BAYI                            -->
        <!-- ============================================== -->
        <div class="bg-white/95 rounded-2xl p-4 shadow-[0_4px_15px_rgba(0,0,0,0.05)] mb-3.5">
          <!-- Badge Header -->
          <div class="flex items-center justify-between mb-3">
            <span class="inline-block bg-[#d21653] text-white text-xs font-bold px-3.5 py-1 rounded-full shadow-xs">
              Untuk Bayi
            </span>
            <span class="text-[10px] font-bold text-neutral-400">
              {{ bayiItems.filter(b => b.checked).length }}/{{ bayiItems.length }}
            </span>
          </div>

          <!-- Checklist Items -->
          <div class="space-y-2.5">
            <label
              v-for="item in bayiItems"
              :key="item.id"
              class="flex items-center gap-3 cursor-pointer group select-none p-1 rounded-lg hover:bg-pink-50/50 transition-colors"
            >
              <div
                class="w-5 h-5 rounded-md border-2 border-[#d21653] flex items-center justify-center transition-all shrink-0"
                :class="item.checked ? 'bg-[#d21653] text-white' : 'bg-white'"
              >
                <svg v-if="item.checked" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <input type="checkbox" v-model="item.checked" class="hidden" />
              <span
                class="text-xs sm:text-[13px] font-bold transition-all"
                :class="item.checked ? 'text-[#d21653] line-through opacity-80' : 'text-neutral-700'"
              >
                {{ item.text }}
              </span>
            </label>
          </div>
        </div>

        <!-- ============================================== -->
        <!-- KARTU 3: DOKUMEN PENTING                       -->
        <!-- ============================================== -->
        <div class="bg-white/95 rounded-2xl p-4 shadow-[0_4px_15px_rgba(0,0,0,0.05)] mb-2">
          <!-- Badge Header -->
          <div class="flex items-center justify-between mb-3">
            <span class="inline-block bg-[#d21653] text-white text-xs font-bold px-3.5 py-1 rounded-full shadow-xs">
              Dokumen Penting
            </span>
            <span class="text-[10px] font-bold text-neutral-400">
              {{ dokumenItems.filter(d => d.checked).length }}/{{ dokumenItems.length }}
            </span>
          </div>

          <!-- Checklist Items -->
          <div class="space-y-2.5">
            <label
              v-for="item in dokumenItems"
              :key="item.id"
              class="flex items-center gap-3 cursor-pointer group select-none p-1 rounded-lg hover:bg-pink-50/50 transition-colors"
            >
              <div
                class="w-5 h-5 rounded-md border-2 border-[#d21653] flex items-center justify-center transition-all shrink-0"
                :class="item.checked ? 'bg-[#d21653] text-white' : 'bg-white'"
              >
                <svg v-if="item.checked" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <input type="checkbox" v-model="item.checked" class="hidden" />
              <span
                class="text-xs sm:text-[13px] font-bold transition-all"
                :class="item.checked ? 'text-[#d21653] line-through opacity-80' : 'text-neutral-700'"
              >
                {{ item.text }}
              </span>
            </label>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>
