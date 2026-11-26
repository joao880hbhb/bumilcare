export interface EmotionDetail {
  id: 'bahagia' | 'senang' | 'biasa' | 'sedih' | 'marah' | 'stres'
  title: string
  description: string
  tips: string[]
}

export const EMOTIONS_DATA: Record<string, EmotionDetail> = {
  bahagia: {
    id: 'bahagia',
    title: 'Bahagia',
    description:
      'Wah, Bunda sedang bahagia! Nikmati momen indah ini, ya. Kebahagiaan Bunda juga menjadi energi positif bagi si kecil.',
    tips: [
      'Luangkan waktu untuk melakukan aktivitas favorit',
      'Habiskan waktu bersama pasangan atau keluarga',
      'Dengarkan musik yang menyenangkan',
      'Tuliskan hal-hal yang Bunda syukuri',
      'Lakukan aktivitas ringan seperti jalan santai',
    ],
  },
  senang: {
    id: 'senang',
    title: 'Senang',
    description:
      'Senang ya, Bunda! Perasaan positif seperti ini patut disyukuri. Terus nikmati setiap perjalanan kehamilan.',
    tips: [
      'Berbagi cerita menyenangkan dengan pasangan',
      'Lakukan peregangan ringan',
      'Berikan apresiasi pada diri sendiri',
      'Lakukan hobi yang disukai',
      'Dengarkan musik favorit',
    ],
  },
  biasa: {
    id: 'biasa',
    title: 'Biasa',
    description:
      'Hallo, Bunda! Hari ini terasa seperti hari-hari biasanya, ya? Tidak perlu khawatir, setiap hari memiliki cerita dan maknanya sendiri. Tetap nikmati perjalanan kehamilan Bunda.',
    tips: [
      'Lakukan aktivitas yang Bunda sukai',
      'Luangkan waktu untuk bersantai',
      'Tetap jaga pola makan dan istirahat',
      'Nikmati waktu bersama orang tersayang',
      'Tetap perhatikan kondisi tubuh dan perasaan Bunda',
    ],
  },
  sedih: {
    id: 'sedih',
    title: 'Sedih',
    description:
      'Bunda sedang merasa sedih? Tidak apa-apa untuk merasakan kesedihan. Bunda tidak harus menghadapi semuanya sendiri',
    tips: [
      'Tarik napas perlahan',
      'Dengarkan musik yang Bunda sukai',
      'Ceritakan perasaan kepada keluarga atau pasangan',
      'Lakukan aktivitas yang membuat nyaman',
      'Berikan waktu kepada diri sendiri untuk beristirahat',
    ],
  },
  marah: {
    id: 'marah',
    title: 'Marah',
    description:
      'Bunda sedang merasa marah? Wajar jika terkadang emosi meningkat. Yuk, tenangkan diri sejenak sebelum melakukan sesuatu.',
    tips: [
      'Berhenti sejenak dari situasi yang memicu emosi',
      'Tarik napas dalam secara perlahan',
      'Lakukan peregangan ringan',
      'Sampaikan perasaan dengan tenang kepada orang terdekat',
      'Berikan waktu kepada diri sendiri untuk beristirahat',
    ],
  },
  stres: {
    id: 'stres',
    title: 'Stres',
    description:
      'Bunda sedang merasa stres? Tidak apa-apa untuk merasa lelah. Yuk, luangkan waktu untuk diri sendiri dan jangan ragu untuk meminta bantuan.',
    tips: [
      'Tarik napas secara perlahan',
      'Dengarkan musik yang menenangkan',
      'Lakukan peregangan ringan',
      'Istirahat dan tidur yang cukup',
      'Ceritakan beban pikiran kepada orang terdekat',
    ],
  },
}
