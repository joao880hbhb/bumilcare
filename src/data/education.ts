export interface EducationItem {
  id: string
  category: 'MITOS ATAU FAKTA' | 'CARI TAHU'
  title: string
  description: string
}

export const EDUCATION_DATA: Record<string, EducationItem> = {
  'perut-gender': {
    id: 'perut-gender',
    category: 'MITOS ATAU FAKTA',
    title: 'Bentuk Perut Ibu Hamil Menunjukkan Gender',
    description:
      'Bentuk perut ibu hamil yang sering dikaitkan dengan jenis kelamin bayi. Benarkah perut yang terlihat bulat atau lonjong dapat menunjukkan bayi laki-laki atau perempuan? Yuk, kenali faktanya agar Bunda tidak salah memahami perubahan bentuk perut selama kehamilan.',
  },
  'garuk-perut': {
    id: 'garuk-perut',
    category: 'MITOS ATAU FAKTA',
    title: 'Dilarang Menggaruk Perut Ibu Hamil Saat Gatal',
    description:
      'Larangan menggaruk perut saat ibu hamil mengalami gatal. Banyak yang percaya bahwa menggaruk perut dapat menyebabkan bekas pada kulit atau berdampak pada janin. Yuk, cari tahu penyebab perut terasa gatal selama kehamilan dan cara mengatasinya dengan aman agar Bunda tetap nyaman.',
  },
  'bunuh-hewan': {
    id: 'bunuh-hewan',
    category: 'MITOS ATAU FAKTA',
    title: 'Suami Dilarang Membunuh Hewan Saat Istri Hamil',
    description:
      'Apakah benar suami dilarang membunuh hewan saat istrinya sedang hamil karena dipercaya dapat berdampak buruk pada bayi dalam kandungan. Benarkah tindakan tersebut dapat menyebabkan kecacatan atau kelainan pada janin? Yuk, kenali faktanya agar Bunda tidak mudah percaya pada mitos selama kehamilan.',
  },
  'handuk-leher': {
    id: 'handuk-leher',
    category: 'MITOS ATAU FAKTA',
    title: 'Ibu Hamil Tidak Boleh Melilitkan Handuk di Leher',
    description:
      'Apakah benar ibu hamil tidak boleh melilitkan handuk di leher karena dipercaya dapat menyebabkan tali pusat melilit leher bayi? Benarkah kebiasaan tersebut berpengaruh terhadap kondisi janin? Yuk, simak penjelasannya agar Bunda dapat membedakan mitos dan fakta selama kehamilan.',
  },
  'bawa-peniti': {
    id: 'bawa-peniti',
    category: 'MITOS ATAU FAKTA',
    title: 'Ibu Hamil Membawa Benda Seperti Peniti',
    description:
      'Apakah benar ibu hamil harus membawa benda seperti peniti? Yuk, kenali fakta medis di balik kepercayaan tersebut agar Bunda tidak mudah khawatir dan dapat menjalani kehamilan dengan lebih tenang.',
  },
  'ambang-pintu': {
    id: 'ambang-pintu',
    category: 'MITOS ATAU FAKTA',
    title: 'Ibu Hamil Tidak Boleh Duduk di Tengah atau Ambang Pintu',
    description:
      'Apakah benar ibu hamil dilarang duduk di tengah atau ambang pintu karena dipercaya dapat mempersulit proses persalinan? Benarkah kebiasaan tersebut dapat berdampak buruk bagi ibu maupun bayi dalam kandungan? Yuk, kenali fakta medis di balik mitos ini agar Bunda tidak mudah percaya pada berbagai pantangan selama kehamilan!',
  },
  'ikan-bau-amis': {
    id: 'ikan-bau-amis',
    category: 'MITOS ATAU FAKTA',
    title: 'Ibu Hamil Makan Ikan Bikin Bayi Bau Amis',
    description:
      'Bunda pernah dengar kalau makan ikan saat hamil bisa bikin bayi bau amis? Anggapan ini sering bikin ibu hamil ragu makan ikan. Tapi, benarkah demikian atau hanya mitos turun-temurun? Yuk, simak videonya sampai selesai untuk tahu jawabannya!',
  },
  'prematur-normal': {
    id: 'prematur-normal',
    category: 'CARI TAHU',
    title: 'Kehamilan Prematur dan Lebih dari Normal',
    description:
      'Kehamilan prematur dan kehamilan yang berlangsung lebih lama dari waktu normal. Yuk, kenali perbedaan keduanya, faktor risiko, serta hal-hal yang perlu diperhatikan agar Bunda dapat menjaga kesehatan diri dan Si Kecil selama kehamilan.',
  },
  'usia-dini': {
    id: 'usia-dini',
    category: 'CARI TAHU',
    title: 'Risiko Hamil Pada Usia Dini dan Strategi Menangani Risiko',
    description:
      'Risiko kehamilan pada usia dini, baik bagi kesehatan ibu maupun perkembangan janin. Kehamilan pada usia remaja dapat menghadapi tantangan dan strategi untuk menangani risiko tersebut. Yuk, simak agar mengetahui informasi yang tepat!',
  },
  'usia-40': {
    id: 'usia-40',
    category: 'CARI TAHU',
    title: 'Risiko Hamil Pada Usia 40 Tahun ke Atas',
    description:
      'Apa saja risiko kehamilan pada ibu yang berusia 40 tahun ke atas. Pada usia tersebut, kehamilan memerlukan perhatian lebih. Yuk, kenali berbagai risikonya agar Bunda dapat mempersiapkan kehamilan dengan lebih baik dan menjaga kesehatan diri serta Si Kecil.',
  },
  'rawat-bayi': {
    id: 'rawat-bayi',
    category: 'CARI TAHU',
    title: 'Perawatan Si Kecil: Panduan Bagi Bunda',
    description:
      'Apakah Bunda sudah mengetahui cara merawat si kecil dengan benar? Bagaimana cara memberikan perawatan yang tepat agar bayi tetap sehat, nyaman, dan terhindar dari berbagai masalah kesehatan? Yuk, simak panduan perawatan si kecil agar Bunda semakin memahami cara merawat buah hati dengan baik dan benar!',
  },
}

export const EDUCATION_LIST = Object.values(EDUCATION_DATA)
