// ==============================================================================
// KONFIGURASI PATH ASSET FOTO & VIDEO
// Menggunakan import langsung dari src/assets/foto agar otomatis dibundle oleh Vite
// ==============================================================================

// Logo Aplikasi
import logoImg from '@/assets/foto/logo.png'

// Banner
import bannerEdukasi from '@/assets/foto/banner-edukasi.png'

// Menus
import menuHpl from '@/assets/foto/menu/hpl.png'
import menuNutrisi from '@/assets/foto/menu/nutrisi.png'
import menuNotes from '@/assets/foto/menu/notes.png'
import menuEdukasi from '@/assets/foto/menu/edukasi.png'

// Moods (file setres.png dipetakan ke stres & setres)
import moodBahagia from '@/assets/foto/mood/bahagia.png'
import moodSenang from '@/assets/foto/mood/senang.png'
import moodBiasa from '@/assets/foto/mood/biasa.png'
import moodSedih from '@/assets/foto/mood/sedih.png'
import moodMarah from '@/assets/foto/mood/marah.png'
import moodSetres from '@/assets/foto/mood/setres.png'

// Nutrisi (file karbo.png, lemak.png, sayur.png dipetakan dengan alias lengkap)
import nutrisiKarbo from '@/assets/foto/nutrisi/karbo.png'
import nutrisiProtein from '@/assets/foto/nutrisi/protein.png'
import nutrisiSayur from '@/assets/foto/nutrisi/sayur.png'
import nutrisiKalsium from '@/assets/foto/nutrisi/kalsium.png'
import nutrisiLemak from '@/assets/foto/nutrisi/lemak.png'
import nutrisiAirPutih from '@/assets/foto/nutrisi/air-putih.png'

// Thumbnail Edukasi Kehamilan (dari src/assets/foto/thumbnail_edukasi/)
import thumbBentukPerut from '@/assets/foto/thumbnail_edukasi/bentuk-perut.png'
import thumbDilarangMenggaruk from '@/assets/foto/thumbnail_edukasi/dilarang-menggaruk.png'
import thumbSuamiBunuhHewan from '@/assets/foto/thumbnail_edukasi/suami-dilarang-membunuh-hewan.png'
import thumbHandukLeher from '@/assets/foto/thumbnail_edukasi/handuk-dileher.png'
import thumbBawaPeniti from '@/assets/foto/thumbnail_edukasi/ibu-hamil-peniti.png'
import thumbDudukPintu from '@/assets/foto/thumbnail_edukasi/duduk-tengah-jalan.png'
import thumbBayiBauAmis from '@/assets/foto/thumbnail_edukasi/bayi-bau-amis.png'
import thumbPrematur from '@/assets/foto/thumbnail_edukasi/prematur.png'
import thumbHamilUsiaDini from '@/assets/foto/thumbnail_edukasi/hamil-usia-dini.png'
import thumbHamilTua from '@/assets/foto/thumbnail_edukasi/hamil-tua.png'
import thumbPerawatanSiKecil from '@/assets/foto/thumbnail_edukasi/perawatan-si-kecil.png'

export const PHOTO_PATHS = {
  // Logo & Avatar Profil Bunda (menggunakan logo.png)
  logo: logoImg,
  avatarBunda: logoImg,

  // Foto Banner Belakang di HomeView
  bannerEdukasi,

  // Ilustrasi halaman HPL (menggunakan logo.png)
  hplIllustration: logoImg,

  // Foto 6 Pilihan Emosi di Dialog Mood
  moods: {
    bahagia: moodBahagia,
    senang:  moodSenang,
    biasa:   moodBiasa,
    sedih:   moodSedih,
    marah:   moodMarah,
    stres:   moodSetres,
    setres:  moodSetres,
  } as Record<string, string>,

  // Foto 4 Menu Utama di HomeView
  menus: {
    hpl:     menuHpl,
    nutrisi: menuNutrisi,
    notes:   menuNotes,
    edukasi: menuEdukasi,
  } as Record<string, string>,

  // Foto 6 Nutrisi (Piring Nutrisi) di NutrisiVitaminView & Detail
  nutrisi: {
    karbohidrat: nutrisiKarbo,
    karbo:       nutrisiKarbo,
    protein:     nutrisiProtein,
    sayurBuah:   nutrisiSayur,
    sayur:       nutrisiSayur,
    kalsium:     nutrisiKalsium,
    lemakSehat:  nutrisiLemak,
    lemak:       nutrisiLemak,
    airPutih:    nutrisiAirPutih,
  } as Record<string, string>,

  // Foto Thumbnail 11 Edukasi Kehamilan
  edukasiPhotos: {
    // 1. Bentuk Perut Ibu Hamil Menunjukkan Gender
    'perut-gender':        thumbBentukPerut,
    // 2. Dilarang Menggaruk Perut Ibu Hamil Saat Gatal
    'garuk-perut':         thumbDilarangMenggaruk,
    'garuk-perut-2':       thumbDilarangMenggaruk,
    // 3. Suami Dilarang Membunuh Hewan Saat Istri Hamil
    'bunuh-hewan':         thumbSuamiBunuhHewan,
    'suami-bunuh-hewan':   thumbSuamiBunuhHewan,
    // 4. Ibu Hamil Tidak Boleh Melilitkan Handuk di Leher
    'handuk-leher':        thumbHandukLeher,
    // 5. Ibu Hamil Membawa Benda Seperti Peniti
    'bawa-peniti':         thumbBawaPeniti,
    // 6. Ibu Hamil Tidak Boleh Duduk di Tengah atau Ambang Pintu
    'ambang-pintu':        thumbDudukPintu,
    'duduk-ambang-pintu':  thumbDudukPintu,
    // 7. Ibu Hamil Makan Ikan Bikin Bayi Bau Amis
    'ikan-bau-amis':       thumbBayiBauAmis,
    'makan-ikan':          thumbBayiBauAmis,
    // 8. Kehamilan Prematur dan Lebih dari Normal
    'prematur-normal':     thumbPrematur,
    'kehamilan-prematur':  thumbPrematur,
    'prematur':            thumbPrematur,
    // 9. Risiko Hamil Pada Usia Dini dan Strategi Menangani Risiko
    'usia-dini':           thumbHamilUsiaDini,
    'risiko-usia-dini':    thumbHamilUsiaDini,
    // 10. Risiko Hamil Pada Usia 40 Tahun ke Atas
    'usia-40':             thumbHamilTua,
    'risiko-usia-40':      thumbHamilTua,
    // 11. Perawatan Si Kecil: Panduan Bagi Bunda
    'rawat-bayi':          thumbPerawatanSiKecil,
    'perawatan-si-kecil':  thumbPerawatanSiKecil,
  } as Record<string, string>,
}

// URL / Path 11 Video Edukasi Kehamilan (tersimpan di public/assets/video/)
export const VIDEO_PATHS: Record<string, string> = {
  // 1. Bentuk Perut Ibu Hamil Menunjukkan Gender
  'perut-gender':        '/assets/video/betuk-perut.mp4',
  // 2. Dilarang Menggaruk Perut Ibu Hamil Saat Gatal
  'garuk-perut':         '/assets/video/menggaruk.mp4',
  'garuk-perut-2':       '/assets/video/menggaruk.mp4',
  // 3. Suami Dilarang Membunuh Hewan Saat Istri Hamil
  'bunuh-hewan':         '/assets/video/jangan-membunuh-hewan.mp4',
  'suami-bunuh-hewan':   '/assets/video/jangan-membunuh-hewan.mp4',
  // 4. Ibu Hamil Tidak Boleh Melilitkan Handuk di Leher
  'handuk-leher':        '/assets/video/handuk-ibu-hamil.mp4',
  // 5. Ibu Hamil Membawa Benda Seperti Peniti
  'bawa-peniti':         '/assets/video/ibu-hamil-peniti.mp4',
  // 6. Ibu Hamil Tidak Boleh Duduk di Tengah atau Ambang Pintu
  'ambang-pintu':        '/assets/video/duduk-tengah-jalan.mp4',
  'duduk-ambang-pintu':  '/assets/video/duduk-tengah-jalan.mp4',
  // 7. Ibu Hamil Makan Ikan Bikin Bayi Bau Amis
  'ikan-bau-amis':       '/assets/video/bau-amis-ikan.mp4',
  'makan-ikan':          '/assets/video/bau-amis-ikan.mp4',
  // 8. Kehamilan Prematur dan Lebih dari Normal
  'prematur-normal':     '/assets/video/prematur.mp4',
  'kehamilan-prematur':  '/assets/video/prematur.mp4',
  'prematur':            '/assets/video/prematur.mp4',
  // 9. Risiko Hamil Pada Usia Dini dan Strategi Menangani Risiko
  'usia-dini':           '/assets/video/hamil-usia-dini.mp4',
  'risiko-usia-dini':    '/assets/video/hamil-usia-dini.mp4',
  // 10. Risiko Hamil Pada Usia 40 Tahun ke Atas
  'usia-40':             '/assets/video/hamil-usia-tua.mp4',
  'risiko-usia-40':      '/assets/video/hamil-usia-tua.mp4',
  // 11. Perawatan Si Kecil: Panduan Bagi Bunda
  'rawat-bayi':          '/assets/video/perawatan-si-kecil.mp4',
  'perawatan-si-kecil':  '/assets/video/perawatan-si-kecil.mp4',
}

// ==============================================================================
// BACKWARD COMPATIBILITY
// ==============================================================================
export const PHOTO_ASSETS = PHOTO_PATHS
export const VIDEO_ASSETS = VIDEO_PATHS

export function assetPath(path: string | undefined): string {
  return path ?? ''
}
