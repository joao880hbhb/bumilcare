/**
 * useUserStore.ts
 * Composable sentral untuk seluruh data user bumil yang disimpan di localStorage.
 * Dilengkapi dengan perhitungan HPL medis real (Rumus Naegele & Parikh),
 * usia kehamilan harian, serta deteksi "Hari Baru" (New Day) untuk mood harian.
 */

import { ref, computed } from 'vue'

// ─── TIPE DATA ─────────────────────────────────────────────────────────────

export interface DailyMood {
  date: string   // format YYYY-MM-DD
  mood: string   // 'bahagia' | 'senang' | 'biasa' | 'sedih' | 'marah' | 'stres'
  time?: string  // format HH:mm
}

export interface HplData {
  hpht: string        // format YYYY-MM-DD
  cycleLength: number // durasi siklus haid Bunda (default: 28 hari)
  hpl: string         // format YYYY-MM-DD (hasil kalkulasi Naegele/Parikh)
  savedAt: string     // ISO timestamp
}

export interface FetalMilestone {
  fruit: string
  fruitEmoji: string
  weight: string
  length: string
  note: string
}

// ─── HELPER TANGGAL & PENYIMPANAN ──────────────────────────────────────────

export function getTodayDateStr(): string {
  const d = new Date()
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const date = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${date}`
}

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function saveJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.error('Gagal menyimpan ke localStorage:', e)
  }
}

// ─── KALKULASI HPL MEDIS REAL (NAEGELE & PARIKH) ───────────────────────────
/**
 * 1. Rumus Naegele (Standar siklus 28 hari):
 *    - HPHT bulan Januari - Maret : Tanggal + 7, Bulan + 9, Tahun tetap
 *    - HPHT bulan April - Desember : Tanggal + 7, Bulan - 3, Tahun + 1
 * 
 * 2. Rumus Parikh (Siklus tidak 28 hari, misal 21 s/d 45 hari):
 *    - HPL = Rumus Naegele + (Panjang Siklus - 28 hari)
 *    Ini adalah perhitungan ilmiah yang dipakai dokter & bidan.
 */
export function hitungHPLDariHPHT(hphtStr: string, cycleLength = 28): Date | null {
  if (!hphtStr) return null
  const parts = hphtStr.split('-').map(Number)
  if (parts.length !== 3) return null
  const [tahun, bulan, tgl] = parts
  if (!tahun || !bulan || !tgl) return null

  const newTgl = tgl + 7
  let newBulan: number
  let newTahun: number

  if (bulan <= 3) {
    newBulan = bulan + 9
    newTahun = tahun
  } else {
    newBulan = bulan - 3
    newTahun = tahun + 1
  }

  // Objek Date dasar dari Naegele (bulan di JavaScript 0-indexed)
  const naegeleDate = new Date(newTahun, newBulan - 1, newTgl)
  if (isNaN(naegeleDate.getTime())) return null

  // Penyesuaian Parikh jika siklus haid berbeda dari 28 hari
  const cycleDiff = (cycleLength || 28) - 28
  if (cycleDiff !== 0) {
    naegeleDate.setDate(naegeleDate.getDate() + cycleDiff)
  }

  return naegeleDate
}

/**
 * Menghitung usia kehamilan real-time hari ini dari HPHT
 */
export function usiaKehamilanDariHPHT(hphtStr: string): {
  minggu: number
  hari: number
  totalHari: number
} | null {
  if (!hphtStr) return null
  const parts = hphtStr.split('-').map(Number)
  if (parts.length !== 3) return null
  const [y, m, d] = parts
  if (!y || !m || !d) return null

  const hpht = new Date(y, m - 1, d)
  const now = new Date()
  const todayOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  const diffMs = todayOnly.getTime() - hpht.getTime()
  if (diffMs < 0) {
    return { totalHari: 0, minggu: 0, hari: 0 }
  }

  const totalHari = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  return {
    totalHari,
    minggu: Math.floor(totalHari / 7),
    hari: totalHari % 7,
  }
}

export function getTrimester(minggu: number): 1 | 2 | 3 {
  if (minggu < 14) return 1
  if (minggu < 28) return 2
  return 3
}

/**
 * Milestone janin & ukuran buah per minggu kehamilan
 */
export function getFetalMilestone(minggu: number): FetalMilestone {
  if (minggu <= 4) {
    return {
      fruit: 'Biji Poppy',
      fruitEmoji: '🌱',
      weight: '< 1 gram',
      length: '1 mm',
      note: 'Sel telur telah dibuahi dan mulai menempel di dinding rahim Bunda.',
    }
  } else if (minggu <= 8) {
    return {
      fruit: 'Buah Raspberry',
      fruitEmoji: '🍇',
      weight: '~1 gram',
      length: '1.6 cm',
      note: 'Detak jantung si kecil mulai berdenyut dan tunas tangan-kaki terbentuk.',
    }
  } else if (minggu <= 12) {
    return {
      fruit: 'Jeruk Nipis',
      fruitEmoji: '🍋',
      weight: '~14 gram',
      length: '5.4 cm',
      note: 'Organ vital si kecil telah terbentuk lengkap dan jari-jemari mulai terlihat.',
    }
  } else if (minggu <= 16) {
    return {
      fruit: 'Buah Alpukat',
      fruitEmoji: '🥑',
      weight: '~100 gram',
      length: '11.6 cm',
      note: 'Si kecil mulai bisa mengisap jempol dan merespons cahaya dari luar!',
    }
  } else if (minggu <= 20) {
    return {
      fruit: 'Buah Pisang',
      fruitEmoji: '🍌',
      weight: '~300 gram',
      length: '25 cm',
      note: 'Bunda mungkin mulai merasakan tendangan halus (quickening) pertama.',
    }
  } else if (minggu <= 24) {
    return {
      fruit: 'Jagung Manis',
      fruitEmoji: '🌽',
      weight: '~600 gram',
      length: '30 cm',
      note: 'Pendengaran si kecil aktif! Dia bisa mendengar suara hangat Bunda.',
    }
  } else if (minggu <= 28) {
    return {
      fruit: 'Terong Ungu',
      fruitEmoji: '🍆',
      weight: '~1.000 gram',
      length: '37 cm',
      note: 'Memasuki Trimester 3! Mata si kecil mulai membuka dan berkedip.',
    }
  } else if (minggu <= 32) {
    return {
      fruit: 'Nanas Madu',
      fruitEmoji: '🍍',
      weight: '~1.700 gram',
      length: '42 cm',
      note: 'Lapisan lemak si kecil makin tebal, kulitnya semakin lembut dan berisi.',
    }
  } else if (minggu <= 36) {
    return {
      fruit: 'Buah Pepaya',
      fruitEmoji: '🍈',
      weight: '~2.600 gram',
      length: '47 cm',
      note: 'Kepala si kecil perlahan mulai turun ke rongga panggul menyambut lahir.',
    }
  } else {
    return {
      fruit: 'Semangka Utuh',
      fruitEmoji: '🍉',
      weight: '~3.200 gram',
      length: '50 cm',
      note: 'Si kecil sudah siap menyapa dunia! Semoga persalinan lancar ya Bunda.',
    }
  }
}

// ─── KEYS LOCAL STORAGE ────────────────────────────────────────────────────

const KEY_NAME             = 'bumil_name'
const KEY_MOODS            = 'bumil_moods'
const KEY_HPL              = 'bumil_hpl'
const KEY_ONBOARDED        = 'bumil_onboarded'
const KEY_LAST_ACTIVE_DATE = 'bumil_last_active_date'

// ─── STATE SINGLETON ───────────────────────────────────────────────────────

const name           = ref<string>(loadJSON(KEY_NAME, ''))
const moods          = ref<DailyMood[]>(loadJSON(KEY_MOODS, []))
const hplData        = ref<HplData | null>(loadJSON(KEY_HPL, null))
const onboarded      = ref<boolean>(loadJSON(KEY_ONBOARDED, false))
const lastActiveDate = ref<string>(loadJSON(KEY_LAST_ACTIVE_DATE, ''))

// ─── COMPOSABLE ────────────────────────────────────────────────────────────

export function useUserStore() {

  // Sapaan waktu dinamis (Pagi, Siang, Sore, Malam)
  const greetingTime = computed(() => {
    const hour = new Date().getHours()
    if (hour >= 4 && hour < 11) return 'Selamat Pagi'
    if (hour >= 11 && hour < 15) return 'Selamat Siang'
    if (hour >= 15 && hour < 18) return 'Selamat Sore'
    return 'Selamat Malam'
  })

  // Format tanggal hari ini dalam Bahasa Indonesia yang cantik
  const todayFormatted = computed(() => {
    const now = new Date()
    return now.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  })

  // ── Nama Bunda ───────────────────────────────────────────────────────────

  function setName(val: string) {
    name.value = val.trim()
    saveJSON(KEY_NAME, name.value)
  }

  // ── Onboarding ───────────────────────────────────────────────────────────

  function setOnboarded() {
    onboarded.value = true
    saveJSON(KEY_ONBOARDED, true)
    updateLastActiveDate()
  }

  function resetOnboarding() {
    onboarded.value = false
    name.value = ''
    moods.value = []
    hplData.value = null
    lastActiveDate.value = ''
    localStorage.removeItem(KEY_NAME)
    localStorage.removeItem(KEY_MOODS)
    localStorage.removeItem(KEY_HPL)
    localStorage.removeItem(KEY_ONBOARDED)
    localStorage.removeItem(KEY_LAST_ACTIVE_DATE)
  }

  function updateLastActiveDate() {
    const today = getTodayDateStr()
    lastActiveDate.value = today
    saveJSON(KEY_LAST_ACTIVE_DATE, today)
  }

  // ── Deteksi Hari Baru & Mood Harian ──────────────────────────────────────

  /**
   * Catatan mood hari ini (jika ada).
   */
  const todayMood = computed<DailyMood | null>(() => {
    const today = getTodayDateStr()
    return moods.value.find(m => m.date === today) ?? null
  })

  /**
   * Apakah hari ini Bunda sudah mengisi perasaan/mood?
   */
  const hasMoodToday = computed<boolean>(() => {
    return todayMood.value !== null
  })

  /**
   * Apakah ini hari baru yang berbeda dari hari terakhir Bunda aktif?
   */
  const isNewDay = computed<boolean>(() => {
    const today = getTodayDateStr()
    return !lastActiveDate.value || lastActiveDate.value !== today
  })

  function saveMood(mood: string) {
    const today = getTodayDateStr()
    const now = new Date()
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

    const existingIndex = moods.value.findIndex(m => m.date === today)
    if (existingIndex >= 0) {
      const existing = moods.value[existingIndex]
      if (existing) {
        existing.mood = mood
        existing.time = timeStr
      }
    } else {
      moods.value.unshift({ date: today, mood, time: timeStr })
    }

    // Simpan 90 hari riwayat mood
    moods.value = moods.value
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 90)

    saveJSON(KEY_MOODS, moods.value)
    updateLastActiveDate()
  }

  // ── HPL & Kehamilan ──────────────────────────────────────────────────────

  function saveHpl(hphtStr: string, cycleLength = 28) {
    const hpl = hitungHPLDariHPHT(hphtStr, cycleLength)
    if (!hpl) return

    const y = hpl.getFullYear()
    const m = String(hpl.getMonth() + 1).padStart(2, '0')
    const d = String(hpl.getDate()).padStart(2, '0')
    const hplStr = `${y}-${m}-${d}`

    hplData.value = {
      hpht: hphtStr,
      cycleLength: cycleLength || 28,
      hpl: hplStr,
      savedAt: new Date().toISOString(),
    }
    saveJSON(KEY_HPL, hplData.value)
  }

  function clearHpl() {
    hplData.value = null
    localStorage.removeItem(KEY_HPL)
  }

  const usiaKehamilan = computed(() => {
    if (!hplData.value) return null
    return usiaKehamilanDariHPHT(hplData.value.hpht)
  })

  const trimester = computed(() => {
    if (!usiaKehamilan.value) return null
    return getTrimester(usiaKehamilan.value.minggu)
  })

  const fetalMilestone = computed(() => {
    if (!usiaKehamilan.value) return null
    return getFetalMilestone(usiaKehamilan.value.minggu)
  })

  const hplFormatted = computed(() => {
    if (!hplData.value) return ''
    const parts = hplData.value.hpl.split('-').map(Number)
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

  const hphtFormatted = computed(() => {
    if (!hplData.value) return ''
    const parts = hplData.value.hpht.split('-').map(Number)
    if (parts.length !== 3) return ''
    const [y, m, d] = parts
    if (!y || !m || !d) return ''
    const dateObj = new Date(y, m - 1, d)
    return dateObj.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  })

  /**
   * Sisa hari menuju tanggal HPL (Countdown)
   */
  const daysToHpl = computed(() => {
    if (!hplData.value) return null
    const parts = hplData.value.hpl.split('-').map(Number)
    if (parts.length !== 3) return null
    const [y, m, d] = parts
    if (!y || !m || !d) return null
    const hplDate = new Date(y, m - 1, d)
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const diff = hplDate.getTime() - today.getTime()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  })

  /**
   * Rentang kelahiran cukup bulan (Aterm: 37 minggu s/d 42 minggu)
   */
  const atermRangeFormatted = computed(() => {
    if (!hplData.value) return null
    const parts = hplData.value.hpht.split('-').map(Number)
    if (parts.length !== 3) return null
    const [y, m, d] = parts
    if (!y || !m || !d) return null

    const hpht = new Date(y, m - 1, d)
    const startAterm = new Date(hpht.getTime() + 37 * 7 * 86400000)
    const endAterm = new Date(hpht.getTime() + 42 * 7 * 86400000)

    const startStr = startAterm.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
    const endStr = endAterm.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
    return `${startStr} - ${endStr}`
  })

  /**
   * Persentase perkembangan kehamilan (0 - 100%)
   * Rata-rata 280 hari (40 minggu)
   */
  const progressPersen = computed(() => {
    if (!usiaKehamilan.value) return 0
    return Math.min(Math.max(Math.round((usiaKehamilan.value.totalHari / 280) * 100), 1), 100)
  })

  return {
    // State
    name,
    moods,
    hplData,
    onboarded,
    lastActiveDate,

    // Computed Info
    greetingTime,
    todayFormatted,
    todayMood,
    hasMoodToday,
    isNewDay,
    usiaKehamilan,
    trimester,
    fetalMilestone,
    hplFormatted,
    hphtFormatted,
    daysToHpl,
    atermRangeFormatted,
    progressPersen,

    // Actions
    setName,
    setOnboarded,
    resetOnboarding,
    updateLastActiveDate,
    saveMood,
    saveHpl,
    clearHpl,
  }
}
