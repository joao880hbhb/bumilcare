<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BottomNavBar from '@/components/BottomNavBar.vue'
import { useUserStore } from '@/composables/useUserStore'

const router = useRouter()
const store = useUserStore()

export interface JournalEntry {
  id: string
  date: string
  rawDate: string
  time: string
  content: string
}

const KEY_ENTRIES = 'bumil_journal_entries'
const KEY_DRAFT = 'bumil_journal_draft'

// Mode tampilan: 'write' (menulis) atau 'list' (riwayat cerita)
const activeTab = ref<'write' | 'list'>('write')

const journalContent = ref('')
const entries = ref<JournalEntry[]>([])

onMounted(() => {
  // 1. Muat draft yang belum tersimpan jika ada
  const savedDraft = localStorage.getItem(KEY_DRAFT)
  if (savedDraft) {
    journalContent.value = savedDraft
  }

  // 2. Muat riwayat cerita
  try {
    const raw = localStorage.getItem(KEY_ENTRIES)
    if (raw) {
      entries.value = JSON.parse(raw)
    } else {
      // Cek migrasi dari key lama bumil_journal
      const legacy = localStorage.getItem('bumil_journal')
      if (legacy && legacy.trim()) {
        const legacyDate = localStorage.getItem('bumil_journal_date') || 'Catatan sebelumnya'
        entries.value = [
          {
            id: 'legacy-1',
            date: legacyDate,
            rawDate: new Date().toISOString().split('T')[0] ?? '',
            time: '12:00',
            content: legacy.trim(),
          },
        ]
        saveEntriesToStorage()
      }
    }
  } catch {
    entries.value = []
  }
})

function saveEntriesToStorage() {
  localStorage.setItem(KEY_ENTRIES, JSON.stringify(entries.value))
}

function onContentInput() {
  // Auto-save draft saat mengetik
  localStorage.setItem(KEY_DRAFT, journalContent.value)
}

function handleSave() {
  const content = journalContent.value.trim()
  if (!content) {
    alert('Yuk, tulis cerita Bunda hari ini terlebih dahulu sebelum menyimpan.')
    return
  }

  const now = new Date()
  const dateFormatted = now.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  const timeFormatted = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

  const newEntry: JournalEntry = {
    id: 'entry-' + Date.now(),
    date: dateFormatted,
    rawDate: now.toISOString().split('T')[0] ?? '',
    time: timeFormatted,
    content,
  }

  // Tambahkan ke paling atas
  entries.value.unshift(newEntry)
  saveEntriesToStorage()

  // Bersihkan draft
  journalContent.value = ''
  localStorage.removeItem(KEY_DRAFT)

  alert('Cerita Bunda berhasil disimpan ke dalam Jurnal Kehamilan! ❤️')
  activeTab.value = 'list'
}

function deleteEntry(id: string) {
  if (confirm('Bunda yakin ingin menghapus cerita ini?')) {
    entries.value = entries.value.filter(e => e.id !== id)
    saveEntriesToStorage()
  }
}

const handleBack = () => {
  router.push('/notes-persalinan')
}
</script>

<template>
  <!-- Wrapper luar: Memastikan tampilan Mobile-Only di tengah layar desktop -->
  <div class="min-h-screen w-full flex flex-col justify-center items-center bg-neutral-900 sm:p-4 select-none">
    
    <!-- Mobile Screen Frame Container -->
    <div
      class="w-full max-w-[400px] min-h-screen sm:min-h-[844px] sm:max-h-[920px] sm:rounded-[38px] sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col bg-gradient-to-b from-[#ffd3dc] via-[#ffa0b6] to-[#f4688b] text-neutral-800"
    >
      <!-- Konten Utama (Scrollable) -->
      <div class="flex-1 flex flex-col p-5 overflow-y-auto scrollbar-none pb-2">

        <!-- Header: Back Button & Judul -->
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
            
            <div>
              <h1 class="text-xl font-extrabold tracking-tight text-[#2d2024] leading-tight">
                Jurnal Kehamilan
              </h1>
              <p class="text-[11px] text-[#6b4c55] font-semibold">
                Buku harian {{ store.name.value || 'Bunda' }} & si kecil 📖
              </p>
            </div>
          </div>
        </div>

        <!-- Tab Navigasi: Tulis Cerita vs Riwayat Cerita -->
        <div class="bg-white/60 backdrop-blur p-1 rounded-2xl flex items-center mb-3.5 border border-white/70">
          <button
            type="button"
            @click="activeTab = 'write'"
            class="flex-1 py-1.5 text-xs font-bold rounded-xl transition-all"
            :class="activeTab === 'write' ? 'bg-[#d21653] text-white shadow-xs' : 'text-[#4e343b] hover:bg-white/40'"
          >
            Tulis Cerita ✍️
          </button>
          <button
            type="button"
            @click="activeTab = 'list'"
            class="flex-1 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5"
            :class="activeTab === 'list' ? 'bg-[#d21653] text-white shadow-xs' : 'text-[#4e343b] hover:bg-white/40'"
          >
            <span>Riwayat Cerita</span>
            <span class="text-[10px] px-1.5 py-0.2 rounded-full" :class="activeTab === 'list' ? 'bg-white/30 text-white' : 'bg-pink-100 text-[#d21653]'">
              {{ entries.length }}
            </span>
          </button>
        </div>

        <!-- ============================================== -->
        <!-- TAB 1: FORM TULIS CERITA (SPIRAL NOTEBOOK)     -->
        <!-- ============================================== -->
        <div
          v-if="activeTab === 'write'"
          class="relative w-full flex-1 min-h-[460px] bg-white rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col border border-white/80"
        >
          <!-- Header Binder Pink dengan Lubang Spiral Putih -->
          <div class="w-full bg-[#d21653] py-2.5 px-6 flex items-center justify-between shadow-xs">
            <div class="flex items-center gap-3">
              <div class="w-2.5 h-2.5 rounded-full bg-white shadow-inner"></div>
              <div class="w-2.5 h-2.5 rounded-full bg-white shadow-inner"></div>
              <div class="w-2.5 h-2.5 rounded-full bg-white shadow-inner"></div>
            </div>
            <span class="text-[10px] text-pink-100 font-bold">
              {{ new Date().toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' }) }}
            </span>
          </div>

          <!-- Lembar Kertas Bergaris (Lined Paper) -->
          <div class="relative flex-1 p-5 overflow-hidden flex flex-col">
            <!-- Background Garis Kertas Halus -->
            <div
              class="absolute inset-x-5 inset-y-5 pointer-events-none"
              style="background-image: repeating-linear-gradient(transparent, transparent 31px, #fecdd3 31px, #fecdd3 32px);"
            ></div>

            <!-- Textarea Interaktif untuk Menulis Cerita -->
            <textarea
              v-model="journalContent"
              @input="onContentInput"
              placeholder="Tulis cerita kecil Bunda hari ini... bagaimana gerak si kecil, apa yang Bunda rasakan, atau harapan hangat untuknya..."
              class="relative z-10 w-full flex-1 bg-transparent resize-none outline-none text-neutral-800 font-semibold text-sm leading-8 placeholder-[#735e64] focus:placeholder-transparent"
              rows="12"
            ></textarea>
          </div>

          <!-- Tombol Simpan Jurnal di Bawah Kertas -->
          <div class="p-3 bg-pink-50/70 border-t border-pink-100/60 flex items-center justify-between">
            <span class="text-[10px] text-neutral-400 font-medium">
              Tersimpan aman di HP Bunda 💾
            </span>
            <button
              type="button"
              @click="handleSave"
              class="text-xs font-bold bg-[#d21653] hover:bg-[#ba1248] text-white px-4 py-2 rounded-full shadow-xs active:scale-95 transition-all flex items-center gap-1.5"
            >
              <span>Simpan Cerita</span>
              <span>❤️</span>
            </button>
          </div>
        </div>

        <!-- ============================================== -->
        <!-- TAB 2: DAFTAR RIWAYAT CERITA BUNDA             -->
        <!-- ============================================== -->
        <div v-else class="flex-1 flex flex-col gap-3">
          <div v-if="entries.length === 0" class="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white/70 rounded-3xl border border-white/80">
            <span class="text-4xl mb-2">📖</span>
            <p class="text-sm font-extrabold text-[#372027]">Belum Ada Cerita Tersimpan</p>
            <p class="text-xs text-[#6b4c55] mt-1 mb-4">Yuk, mulai abadikan momen berharga kehamilan Bunda hari ini!</p>
            <button
              type="button"
              @click="activeTab = 'write'"
              class="text-xs font-bold bg-[#d21653] text-white px-4 py-2 rounded-full shadow-xs"
            >
              Tulis Cerita Pertama ✍️
            </button>
          </div>

          <div
            v-for="item in entries"
            :key="item.id"
            class="bg-white/90 backdrop-blur rounded-2xl p-4 shadow-sm border border-white/80 flex flex-col gap-2"
          >
            <!-- Header Kartu: Tanggal, Jam & Hapus -->
            <div class="flex items-center justify-between border-b border-pink-100 pb-2">
              <div class="flex items-center gap-2">
                <span class="text-sm">🌸</span>
                <div>
                  <p class="text-xs font-black text-[#d21653] leading-none">{{ item.date }}</p>
                  <p class="text-[10px] text-neutral-400 font-semibold mt-0.5">Pukul {{ item.time }}</p>
                </div>
              </div>
              <button
                type="button"
                @click="deleteEntry(item.id)"
                class="text-neutral-400 hover:text-red-600 text-xs p-1 rounded-lg"
                title="Hapus Cerita"
              >
                🗑️
              </button>
            </div>

            <!-- Isi Cerita -->
            <p class="text-xs sm:text-[13px] font-semibold text-[#372027] whitespace-pre-wrap leading-relaxed">
              {{ item.content }}
            </p>
          </div>
        </div>

      </div>

      <!-- BOTTOM NAVIGATION BAR -->
      <BottomNavBar active-tab="journal" />

    </div>
  </div>
</template>
