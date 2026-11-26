export interface NutrientDetail {
  id: 'karbohidrat' | 'protein' | 'sayur-buah' | 'kalsium' | 'lemak-sehat' | 'air-putih'
  assetKey: 'karbohidrat' | 'protein' | 'sayurBuah' | 'kalsium' | 'lemakSehat' | 'airPutih'
  title: string
  benefit: string
  sourceSectionTitle: string
  sources: {
    title: string
    items: string
  }[]
  tips: string[]
  footer: {
    title: string
    subtitle: string
  }
}

export const NUTRIENTS_DATA: Record<string, NutrientDetail> = {
  protein: {
    id: 'protein',
    assetKey: 'protein',
    title: 'Protein',
    benefit: 'Mendukung pertumbuhan jaringan dan perkembangan janin',
    sourceSectionTitle: 'Sumber Makanan',
    sources: [
      {
        title: 'Protein hewani',
        items: 'Ikan, telur, ayam, dan daging',
      },
      {
        title: 'Protein nabati',
        items: 'Tempe, tahu, dan kacang-kacangan',
      },
    ],
    tips: [
      'Konsumsi protein hewani dan nabati',
      'Pastikan makanan matang sempurna',
      'Variasikan sumber protein setiap hari',
    ],
    footer: {
      title: 'Lengkapi dengan menu beragam',
      subtitle: 'Pilih olahan matang dan bersih, ya Bun.',
    },
  },
  'sayur-buah': {
    id: 'sayur-buah',
    assetKey: 'sayurBuah',
    title: 'Sayur & Buah',
    benefit: 'Sumber vitamin, mineral, dan serat untuk mendukung kesehatan Bunda',
    sourceSectionTitle: 'Sumber Makanan',
    sources: [
      {
        title: 'Sayuran',
        items: 'Bayam, brokoli, selada, dan wortel',
      },
      {
        title: 'Buah-buahan',
        items: 'Jeruk, pepaya, apel, dan pisang',
      },
    ],
    tips: [
      'Cuci bersih dengan air mengalir',
      'Variasikan warna sayur dan buah',
      'Pilih buah utuh daripada jus',
    ],
    footer: {
      title: 'Lengkapi dengan menu beragam',
      subtitle: 'Pilih yang segar dan bersih, ya Bun.',
    },
  },
  kalsium: {
    id: 'kalsium',
    assetKey: 'kalsium',
    title: 'Kalsium',
    benefit: 'Mendukung tulang dan gigi janin serta menjaga kesehatan tulang Bunda',
    sourceSectionTitle: 'Sumber Makanan',
    sources: [
      {
        title: 'Susu & olahan',
        items: 'Susu pasteurisasi, yoghurt, dan keju',
      },
      {
        title: 'Sumber lainnya',
        items: 'Teri, brokoli, dan tahu berkalsium',
      },
    ],
    tips: [
      'Pilih susu yang dipasteurisasi',
      'Variasikan sumber kalsium harian',
      'Konsultasikan kebutuhan suplemen',
    ],
    footer: {
      title: 'Kebutuhan tiap Bunda berbeda',
      subtitle: 'Ikuti anjuran tenaga kesehatan, ya Bun.',
    },
  },
  'lemak-sehat': {
    id: 'lemak-sehat',
    assetKey: 'lemakSehat',
    title: 'Lemak Sehat',
    benefit: 'Mendukung perkembangan otak janin dan membantu penyerapan vitamin',
    sourceSectionTitle: 'Sumber Makanan',
    sources: [
      {
        title: 'Sumber nabati',
        items: 'Alpukat, kacang, dan minyak zaitun',
      },
      {
        title: 'Sumber hewani',
        items: 'Ikan kembung, sarden, dan salmon',
      },
    ],
    tips: [
      'Konsumsi lemak sehat secukupnya',
      'Masak ikan hingga matang sempurna',
      'Batasi gorengan dan lemak trans',
    ],
    footer: {
      title: 'Kebutuhan tiap Bunda berbeda',
      subtitle: 'Ikuti anjuran tenaga kesehatan, ya Bun.',
    },
  },
  'air-putih': {
    id: 'air-putih',
    assetKey: 'airPutih',
    title: 'Air Putih',
    benefit: 'Menjaga cairan tubuh Bunda dan membantu melancarkan pencernaan',
    sourceSectionTitle: 'Kebiasaan Minum',
    sources: [
      {
        title: 'Waktu minum',
        items: 'Setelah bangun & di sela aktivitas',
      },
      {
        title: 'Pilihan utama',
        items: 'Air putih bersih dan aman diminum',
      },
    ],
    tips: [
      'Minum sedikit tetapi lebih sering',
      'Bawa botol minum saat bepergian',
      'Batasi minuman tinggi gula',
    ],
    footer: {
      title: 'Kebutuhan tiap Bunda berbeda',
      subtitle: 'Ikuti anjuran tenaga kesehatan, ya Bun.',
    },
  },
  karbohidrat: {
    id: 'karbohidrat',
    assetKey: 'karbohidrat',
    title: 'Karbohidrat',
    benefit: 'Sumber energi untuk aktivitas Bunda dan mendukung pertumbuhan janin',
    sourceSectionTitle: 'Sumber Makanan',
    sources: [
      {
        title: 'Biji-bijian',
        items: 'Nasi, oat, dan roti gandum',
      },
      {
        title: 'Umbi & jagung',
        items: 'Kentang, ubi, dan jagung',
      },
    ],
    tips: [
      'Utamakan sumber tinggi serat',
      'Padukan dengan protein dan sayur',
      'Sesuaikan porsi dengan kebutuhan',
    ],
    footer: {
      title: 'Kebutuhan tiap Bunda berbeda',
      subtitle: 'Ikuti anjuran tenaga kesehatan, ya Bun.',
    },
  },
}
