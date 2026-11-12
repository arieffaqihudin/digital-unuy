/**
 * Static editorial content for /strategi-roadmap.
 *
 * Source: "V2 Roadmap Plan — UNU Yogyakarta Digital Leap: From Foundations to
 * Future-Ready University" (Roadmap Plan 2025). The document is a plan, not a
 * completion report. Phase status below is deliberately conservative:
 * only evidence already published on this site is marked as verified.
 */

export type RoadmapStatus = 'verified' | 'planned' | 'future' | 'concept'

export interface RoadmapPhase {
  id: string
  index: string
  years: string
  name: string
  focus: string
  summary: string
  initiatives: { title: string; note: string }[]
  status: RoadmapStatus
  statusLabel: string
  statusNote: string
  evidence?: { label: string; to: string }[]
}

export const roadmapMeta = {
  eyebrow: 'Strategi & Peta Jalan',
  headline: 'Dari Fondasi Menuju Kampus Siap Masa Depan.',
  supporting:
    'Perjalanan transformasi digital UNU Yogyakarta, dari membangun fondasi hingga mengembangkan ekosistem kampus berbasis data dan AI.',
  document: {
    title: 'Rencana Peta Jalan 2025',
    note: 'Dokumen perencanaan tiga fase 2024–2027. Bukan laporan penyelesaian.',
    source: 'Lompatan Digital UNU Yogyakarta: Dari Fondasi Menuju Kampus Siap Masa Depan'
  }
}

export const statusLegend: { status: RoadmapStatus; label: string; description: string }[] = [
  {
    status: 'verified',
    label: 'Terverifikasi / berjalan',
    description: 'Memiliki bukti atau angka yang dipublikasikan di situs ini.'
  },
  {
    status: 'planned',
    label: 'Rencana',
    description: 'Ditetapkan dalam dokumen peta jalan; penyelesaian belum diverifikasi.'
  },
  {
    status: 'future',
    label: 'Arah ke depan',
    description: 'Masih berupa arah strategis, belum diklaim berjalan.'
  },
  {
    status: 'concept',
    label: 'Konsep',
    description: 'Eksplorasi desain, bukan produk aktif atau fitur yang sudah tersedia.'
  }
]

export const roadmapPhases: RoadmapPhase[] = [
  {
    id: 'digital-foundation',
    index: '01',
    years: '2024–2025',
    name: 'Fondasi Digital',
    focus: 'Membangun infrastruktur digital',
    summary:
      'Meletakkan fondasi layanan inti: portal pegawai, LMS, dan digitalisasi layanan akademik.',
    initiatives: [
      { title: 'Portal Green Team', note: 'Portal terpadu untuk proses kepegawaian dan administrasi.' },
      { title: 'LMS', note: 'Ruang pembelajaran digital sebagai dasar pengalaman akademik.' },
      { title: 'Digitalisasi layanan akademik', note: 'Proses akademik dipindahkan ke alur digital yang terukur.' }
    ],
    status: 'verified',
    statusLabel: 'Fondasi berjalan',
    statusNote:
      'Sebagian hasil fase ini memiliki bukti pada produk dan capaian yang dipublikasikan. Fase tidak dinyatakan selesai secara keseluruhan.',
    evidence: [
      { label: 'Lihat ekosistem digital', to: '/ekosistem-digital' },
      { label: 'Lihat capaian terukur', to: '/#dampak' }
    ]
  },
  {
    id: 'digital-optimization',
    index: '02',
    years: '2025–2026',
    name: 'Optimasi Digital',
    focus: 'Optimasi & integrasi sistem',
    summary:
      'Menghubungkan sistem yang sudah ada dan memperluas otomasi di lingkungan kampus.',
    initiatives: [
      { title: 'Dasbor Pendukung Keputusan', note: 'Dasbor pendukung keputusan berbasis indikator kinerja.' },
      { title: 'IoT Kampus Cerdas', note: 'Perangkat dan operasional kampus yang saling terhubung.' },
      { title: 'LMS Berbantuan AI', note: 'Pembelajaran adaptif dengan dukungan AI.' }
    ],
    status: 'planned',
    statusLabel: 'Rencana',
    statusNote:
      'Dokumen peta jalan 2025 menetapkan fase ini sebagai rencana. Tidak ada bukti penyelesaian menyeluruh yang dipublikasikan; inisiatif dapat berjalan sebagian tanpa ditampilkan sebagai capaian.'
  },
  {
    id: 'ai-driven-excellence',
    index: '03',
    years: '2026–2027',
    name: 'Keunggulan Berbasis AI',
    focus: 'AI & pengambilan keputusan berbasis data',
    summary:
      'Mengarahkan AI untuk dokumen, prediksi, dan riset—bukan sebagai tujuan, melainkan penguat keputusan.',
    initiatives: [
      { title: 'Dokumen Berbantuan AI', note: 'Penyusunan dokumen dan korespondensi resmi dengan bantuan AI.' },
      { title: 'Analitik Prediktif', note: 'Pembacaan pola untuk mendukung keputusan yang lebih awal.' },
      { title: 'AI untuk Riset', note: 'Dukungan produktivitas dan kualitas riset.' }
    ],
    status: 'future',
    statusLabel: 'Arah ke depan',
    statusNote:
      'Fase ini masih berupa arah strategis dalam dokumen peta jalan. Tidak ada klaim implementasi atau capaian yang ditampilkan.'
  }
]

export interface StrategicPillar {
  id: string
  index: string
  title: string
  description: string
  items: string[]
  icon: 'campus' | 'services' | 'data' | 'learning' | 'governance'
}

export const strategicPillars: StrategicPillar[] = [
  {
    id: 'smart-campus',
    index: '01',
    title: 'Kampus Cerdas & Pengalaman Digital',
    description: 'Menghubungkan pengalaman fisik dan digital kampus dalam satu alur.',
    items: [
      'Presensi berbasis QR',
      'Infrastruktur kampus dengan IoT',
      'Pengelolaan kampus berbasis komputasi awan & otomatis',
      'Pembelajaran hibrida dengan VR/AR'
    ],
    icon: 'campus'
  },
  {
    id: 'ai-services',
    index: '02',
    title: 'Layanan Administratif & Mahasiswa Berbantuan AI',
    description: 'Mengurangi friksi layanan administratif melalui otomasi yang terarah.',
    items: [
      'Asisten virtual admisi & layanan akademik',
      'Dokumen & korespondensi otomatis',
      'Agenda digital dengan verifikasi QR'
    ],
    icon: 'services'
  },
  {
    id: 'data-decisions',
    index: '03',
    title: 'Keputusan Berbasis Data & Pemantauan Kinerja',
    description: 'Menjadikan data operasional sebagai dasar keputusan pimpinan.',
    items: [
      'Dasbor pendukung keputusan berbasis indikator kinerja',
      'Analitik prediktif mahasiswa, dosen, pegawai',
      'Integrasi data besar untuk mutu akademik'
    ],
    icon: 'data'
  },
  {
    id: 'ai-learning',
    index: '04',
    title: 'Pembelajaran & Riset Berbantuan AI',
    description: 'Mendukung pembelajaran adaptif dan produktivitas riset.',
    items: [
      'LMS adaptif berbasis AI',
      'Alat riset: plagiarisme, penulisan, wawasan',
      'Perpustakaan digital dengan jurnal internasional'
    ],
    icon: 'learning'
  },
  {
    id: 'digital-governance',
    index: '05',
    title: 'Tata Kelola Digital & Operasional Cerdas',
    description: 'Menata proses, peran, dan keputusan dalam satu model tata kelola.',
    items: [
      'Portal Green Team untuk kepegawaian & administrasi',
      'Layanan akademik terintegrasi',
      'Tata kelola berbasis data'
    ],
    icon: 'governance'
  }
]

export interface ArchitectureLayer {
  id: string
  index: string
  title: string
  kicker: string
  description: string
  items: string[]
}

/** Top-to-bottom reading order: decision ← data ← integration ← services. */
export const architectureLayers: ArchitectureLayer[] = [
  {
    id: 'keputusan',
    index: '04',
    title: 'Pengambilan keputusan',
    kicker: 'Orientasi',
    description: 'Keputusan pimpinan dibaca dari indikator yang sama, bukan dari laporan terpisah.',
    items: ['Pimpinan universitas', 'Dekan & unit kerja', 'Yayasan', 'Pemangku kepentingan']
  },
  {
    id: 'data-analitik',
    index: '03',
    title: 'Data & analitik',
    kicker: 'Dasbor eksekutif',
    description: 'Data agregat dari layanan dan sistem dibaca sebagai indikator kinerja.',
    items: ['Data mahasiswa', 'Data keuangan', 'Data kepegawaian', 'Data riset']
  },
  {
    id: 'integrasi',
    index: '02',
    title: 'Sistem kampus terintegrasi',
    kicker: 'Layanan terintegrasi & otomatis',
    description: 'Alur dan data antarunit disatukan, tidak dibiarkan berdiri sendiri.',
    items: ['Alur layanan terhubung', 'Otomasi proses', 'Satu sumber data operasional']
  },
  {
    id: 'layanan',
    index: '01',
    title: 'Digitalisasi proses layanan',
    kicker: 'Titik awal',
    description: 'Fondasi dibangun dari proses nyata yang dilayani kampus setiap hari.',
    items: ['Mahasiswa: penerimaan mahasiswa baru, akademik, layanan, beasiswa, pembelajaran daring, alumni', 'Dosen: pendidikan, penelitian, pengabdian', 'Direktorat: keuangan, kepegawaian, aset, akademik, arsip & tamu']
  }
]

export const architectureFoundation = {
  kicker: 'Lapisan penopang',
  title: 'Infrastruktur pendukung',
  description: 'IoT, pusat data, dan fasilitas pembelajaran menopang layanan serta integrasi di atasnya.',
  groups: [
    {
      title: 'Kampus cerdas',
      items: ['Parkir elektronik', 'Kontrol akses', 'CCTV', 'Gerbang otomatis']
    },
    {
      title: 'Pusat data & AI',
      items: ['Pusat data', 'Pusat kendali AI', 'Manajemen gedung']
    },
    {
      title: 'Pembelajaran berbasis teknologi',
      items: ['Kelas virtual', 'Konferensi video', 'Ruang kerja digital']
    }
  ]
}

export const architectureNote =
  'Diagram ini menggambarkan rancangan arsitektur dalam dokumen peta jalan 2025. Bukan klaim bahwa seluruh lapisan telah diimplementasikan.'

export interface DataDomain {
  id: string
  label: string
  index: string
  lead: string
  question: string
  signals: string[]
}

export const dataDomains: DataDomain[] = [
  {
    id: 'mahasiswa',
    label: 'Mahasiswa',
    index: '01',
    lead: 'Profil mahasiswa yang lebih utuh untuk membaca progres dan keterlibatan.',
    question: 'Di mana intervensi akademik paling dibutuhkan, dan kapan?',
    signals: ['Profil & aktivitas belajar', 'Progres studi', 'Keterlibatan layanan', 'Jalur alumni']
  },
  {
    id: 'keuangan',
    label: 'Keuangan',
    index: '02',
    lead: 'Efektivitas anggaran dan proyeksi belanja dalam satu pandangan.',
    question: 'Apakah belanja berjalan efektif, dan apa yang perlu diantisipasi?',
    signals: ['Realisasi anggaran', 'Efektivitas belanja', 'Proyeksi pengeluaran']
  },
  {
    id: 'kepegawaian',
    label: 'Kepegawaian',
    index: '03',
    lead: 'Evaluasi dan penilaian SDM yang berpijak pada data kinerja.',
    question: 'Bagaimana kapasitas dan kinerja dosen serta pegawai dapat dibaca lebih adil?',
    signals: ['Beban & kinerja dosen', 'Evaluasi pegawai', 'Kapasitas unit']
  },
  {
    id: 'riset',
    label: 'Riset',
    index: '04',
    lead: 'Analitik riset untuk membaca kekuatan, kolaborasi, dan peluang.',
    question: 'Di mana kekuatan riset kampus, dan bagaimana kolaborasinya dapat tumbuh?',
    signals: ['Luaran riset', 'Kolaborasi', 'Tema & kapasitas riset']
  }
]

export const dataAiNote =
  'Arah strategis dari dokumen peta jalan. Bagian ini bukan dasbor langsung, bukan data aktual, dan tidak menampilkan target sebagai capaian.'

export interface FutureConcept {
  id: string
  title: string
  category: string
  description: string
  image: string
  width: number
  height: number
  orientation: 'phone' | 'desktop'
  alt: string
}

export const futureConcepts: FutureConcept[] = [
  {
    id: 'student-portal',
    title: 'Portal Mahasiswa',
    category: 'Aplikasi seluler',
    description: 'Jadwal, tugas, dan akses layanan mahasiswa dalam satu layar.',
    image: '/images/strategi-roadmap/konsep-student-portal.webp',
    width: 414,
    height: 1087,
    orientation: 'phone',
    alt: 'Contoh desain Portal Mahasiswa dengan jadwal kuliah, tugas, dan akses layanan mahasiswa'
  },
  {
    id: 'visitor-management',
    title: 'Manajemen Pengunjung',
    category: 'Aplikasi seluler',
    description: 'Pelacakan pengunjung dan titik lokasi di lingkungan kampus.',
    image: '/images/strategi-roadmap/konsep-visitor-management.webp',
    width: 780,
    height: 2048,
    orientation: 'phone',
    alt: 'Contoh desain Manajemen Pengunjung dengan peta dalam ruang dan penanda lokasi pengunjung'
  },
  {
    id: 'employee-portal',
    title: 'Portal Pegawai',
    category: 'Aplikasi seluler',
    description: 'Presensi, dokumen, ruang, dan keuangan pegawai dalam satu pintu.',
    image: '/images/strategi-roadmap/konsep-employee-portal.webp',
    width: 598,
    height: 2048,
    orientation: 'phone',
    alt: 'Contoh desain Portal Pegawai dengan menu presensi, dokumen, ruang, dan keuangan'
  },
  {
    id: 'wellness-monitoring',
    title: 'Pemantauan Kesejahteraan',
    category: 'Aplikasi seluler',
    description: 'Pemantauan kesejahteraan dan akses layanan pendampingan.',
    image: '/images/strategi-roadmap/konsep-wellness-monitoring.webp',
    width: 449,
    height: 2048,
    orientation: 'phone',
    alt: 'Contoh desain Pemantauan Kesejahteraan dengan progres harian dan rekomendasi aktivitas'
  },
  {
    id: 'live-map',
    title: 'Asisten Peta Langsung',
    category: 'Aplikasi seluler',
    description: 'Navigasi ruang kampus untuk menemukan lokasi tujuan.',
    image: '/images/strategi-roadmap/konsep-live-map.webp',
    width: 780,
    height: 2048,
    orientation: 'phone',
    alt: 'Contoh desain Asisten Peta Langsung dengan rute dalam ruang menuju ruang kampus'
  },
  {
    id: 'academic-assistant',
    title: 'Asisten Akademik',
    category: 'Aplikasi seluler',
    description: 'Materi, kelas, dan agenda akademik yang dipersonalisasi.',
    image: '/images/strategi-roadmap/konsep-academic-assistant.webp',
    width: 407,
    height: 2048,
    orientation: 'phone',
    alt: 'Contoh desain Asisten Akademik dengan daftar mata kuliah, materi, dan agenda'
  },
  {
    id: 'university-dashboard',
    title: 'Dasbor Universitas',
    category: 'Dasbor eksekutif',
    description: 'Indikator kelulusan, kompetensi, dan prospek lulusan.',
    image: '/images/strategi-roadmap/konsep-university-dashboard.webp',
    width: 1100,
    height: 2048,
    orientation: 'desktop',
    alt: 'Contoh desain Dasbor Universitas dengan grafik kelulusan, IPK, dan data alumni'
  },
  {
    id: 'alumnae-portal',
    title: 'Portal Alumni',
    category: 'Portal web',
    description: 'Jejaring alumni, peluang karier, dan pertukaran pengetahuan.',
    image: '/images/strategi-roadmap/konsep-alumnae-portal.webp',
    width: 972,
    height: 1948,
    orientation: 'desktop',
    alt: 'Contoh desain Portal Alumni dengan direktori alumni dan jejaring profesional'
  },
  {
    id: 'admission-assistant',
    title: 'Asisten Admisi',
    category: 'Dasbor admisi',
    description: 'Pemantauan pendaftar, kualitas berkas, dan tindak lanjut.',
    image: '/images/strategi-roadmap/konsep-admission-assistant.webp',
    width: 1200,
    height: 791,
    orientation: 'desktop',
    alt: 'Contoh desain Asisten Admisi dengan tren pendaftar dan status berkas'
  },
  {
    id: 'energy-dashboard',
    title: 'Dasbor Penggunaan Energi',
    category: 'Dasbor operasional',
    description: 'Konsumsi energi, anggaran, dan pola penggunaan fasilitas.',
    image: '/images/strategi-roadmap/konsep-energy-dashboard.webp',
    width: 1200,
    height: 973,
    orientation: 'desktop',
    alt: 'Contoh desain Dasbor Penggunaan Energi dengan konsumsi listrik dan proyeksi anggaran'
  }
]

export const conceptsNote =
  'Seluruh visual di bagian ini adalah contoh desain dari dokumen peta jalan 2025. Bukan tangkapan layar produk aktif, bukan katalog fitur yang sudah tersedia, dan bukan klaim peluncuran 12 inovasi kampus cerdas. Data di dalamnya bersifat ilustratif.'

export interface RealityLink {
  id: string
  kicker: string
  title: string
  description: string
  to: string
  cta: string
  proof: { value: string; label: string }[]
}

export const realityLinks: RealityLink[] = [
  {
    id: 'ekosistem',
    kicker: 'Produk nyata',
    title: 'Ekosistem Digital',
    description: 'Produk dan status yang tercatat di situs—bukan konsep desain.',
    to: '/ekosistem-digital',
    cta: 'Jelajahi ekosistem',
    proof: [{ value: 'Status per produk', label: 'Rilis · uji coba · dalam pengembangan' }]
  },
  {
    id: 'dampak',
    kicker: 'Dampak aktual',
    title: 'Dampak Transformasi',
    description: 'Angka dengan periode dan sumber yang dapat diperiksa.',
    to: '/#dampak',
    cta: 'Lihat dampak',
    proof: [
      { value: '370 / 421', label: 'Portofolio otomatis · Semester Genap 2025/2026' },
      { value: '2.141', label: 'Dokumen digital · Data 2026' }
    ]
  },
  {
    id: 'publikasi',
    kicker: 'Dokumentasi',
    title: 'Publikasi',
    description: 'Catatan praktik, keputusan, dan pembelajaran dari perjalanan ini.',
    to: '/publikasi',
    cta: 'Baca publikasi',
    proof: [{ value: 'Catatan tim', label: 'Konteks, praktik, dan pelajaran' }]
  }
]
