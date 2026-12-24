import type { IconName } from "@/components/Icons";

export interface StatItem {
  value: string;
  label: string;
  note: string;
  icon: IconName;
}

export const VILLAGE_STATS: StatItem[] = [
  {
    value: "12.450 Jiwa",
    label: "Penduduk Terdaftar",
    note: "Pemutakhiran Semester II 2026",
    icon: "users",
  },
  {
    value: "3.680 KK",
    label: "Kepala Keluarga",
    note: "Tersebar di 4 dusun aktif",
    icon: "home",
  },
  {
    value: "14,8 km²",
    label: "Luas Wilayah",
    note: "Kawasan agraris & permukiman asri",
    icon: "map",
  },
  {
    value: "24 Jam",
    label: "Akses Informasi",
    note: "Portal digital ramah warga",
    icon: "globe",
  },
];

export interface CitizenService {
  title: string;
  eta: string;
  description: string;
  requirements: string[];
  icon: IconName;
  featured?: boolean;
}

export const CITIZEN_SERVICES: CitizenService[] = [
  {
    title: "Surat Keterangan Domisili",
    eta: "Selesai 1 hari kerja",
    description:
      "Penerbitan surat keterangan tempat tinggal resmi untuk keperluan administrasi pendidikan, pekerjaan, maupun perbankan.",
    requirements: ["KTP asli / fotokopi", "Kartu Keluarga", "Pengantar RT/RW"],
    icon: "fileText",
  },
  {
    title: "Pengantar KTP & KK",
    eta: "Layanan terpadu",
    description:
      "Surat pengantar resmi kependudukan untuk perekaman KTP-el baru, perubahan data, atau pembaruan Kartu Keluarga.",
    requirements: ["Dokumen kependudukan lama", "Akta terkait (bila perubahan)"],
    icon: "idCard",
  },
  {
    title: "Surat Keterangan Usaha",
    eta: "Mendukung UMKM lokal",
    description:
      "Legalitas usaha mikro dan menengah bagi warga Desa Purwodadi secara mudah, cepat, dan transparan.",
    requirements: ["KTP pemohon", "Foto lokasi usaha", "Pengantar RT/RW"],
    icon: "store",
  },
  {
    title: "Layanan Pengaduan Warga",
    eta: "Respon cepat perangkat desa",
    description:
      "Sampaikan aspirasi, saran program pembangunan, atau laporan infrastruktur lingkungan secara langsung.",
    requirements: ["Identitas pelapor", "Lokasi & uraian singkat"],
    icon: "megaphone",
    featured: true,
  },
];

export interface HighlightItem {
  category: string;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  visual: "agriculture" | "tourism" | "umkm";
  imageAlt: string;
  href: string;
  icon: IconName;
  featured?: boolean;
}

export const POTENTIAL_HIGHLIGHTS: HighlightItem[] = [
  {
    category: "Potensi Desa",
    title: "Sentra Pertanian Organik",
    subtitle: "Ketahanan Pangan Berkelanjutan",
    description:
      "Lahan subur seluas 620 hektare yang dikelola kelompok tani dengan sistem irigasi terpadu dan metode ramah lingkungan.",
    metric: "620 Ha lahan produktif",
    visual: "agriculture",
    imageAlt: "Hamparan sawah organik berundak di Desa Purwodadi",
    href: "/potensi-desa",
    icon: "leaf",
  },
  {
    category: "Wisata Unggulan",
    title: "Agrowisata Lembah Hijau",
    subtitle: "Wisata Alam & Edukasi Keluarga",
    description:
      "Kawasan kebun organik dan jalur jalan kaki kayu perbukitan dengan udara sejuk dan taman edukasi keluarga.",
    metric: "18.000+ pengunjung/tahun",
    visual: "tourism",
    imageAlt: "Jalur kayu Agrowisata Lembah Hijau di perbukitan desa",
    href: "/wisata",
    icon: "mountain",
    featured: true,
  },
  {
    category: "UMKM Desa",
    title: "Kerajinan & Kuliner Lokal",
    subtitle: "Ekonomi Kreatif Warga",
    description:
      "Produk unggulan anyaman bambu, kopi sangrai pegunungan, dan olahan pangan kemasan siap dipasarkan ke tingkat regional.",
    metric: "145+ unit usaha aktif",
    visual: "umkm",
    imageAlt: "Produk kerajinan bambu, kopi, dan olahan UMKM lokal",
    href: "/potensi-desa",
    icon: "store",
  },
];

export interface NewsItem {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  readTime: string;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "jadwal-pelayanan-akhir-tahun",
    category: "Pengumuman",
    date: "15 Desember 2026",
    title: "Jadwal Pelayanan Administrasi Desa Menjelang Akhir Tahun",
    excerpt:
      "Informasi jam operasional loket Balai Desa Purwodadi dan layanan pengajuan surat daring bagi seluruh warga.",
    readTime: "2 mnt baca",
  },
  {
    id: "pemeliharaan-infrastruktur-dusun",
    category: "Kegiatan",
    date: "10 Desember 2026",
    title: "Gotong Royong Pembersihan Lingkungan & Drainase Dusun",
    excerpt:
      "Warga dari seluruh dusun berpartisipasi menjaga kebersihan drainase, jalan desa, dan ruang terbuka hijau.",
    readTime: "3 mnt baca",
  },
  {
    id: "akses-jalan-lembah-hijau",
    category: "Pembangunan",
    date: "4 Desember 2026",
    title: "Pembaruan Akses Jalan Menuju Agrowisata Lembah Hijau",
    excerpt:
      "Perbaikan infrastruktur jalan desa untuk memudahkan mobilitas warga sekaligus kenyamanan wisatawan.",
    readTime: "3 mnt baca",
  },
];

export const TRANSPARENCY_SNAPSHOT = [
  { label: "Pembangunan Infrastruktur", percentage: 44, amount: "Rp 880 Juta" },
  { label: "Pelayanan Publik & Digitalisasi", percentage: 22, amount: "Rp 440 Juta" },
  { label: "Pemberdayaan Ekonomi & UMKM", percentage: 20, amount: "Rp 400 Juta" },
  { label: "Pendidikan, Kesehatan & Sosial", percentage: 14, amount: "Rp 280 Juta" },
];

export const PROFILE_MILESTONES = [
  {
    year: "1984",
    title: "Pembentukan Administratif Desa",
    description:
      "Desa Purwodadi resmi berdiri sebagai wilayah administratif mandiri dengan fokus awal pada pertanian dan pemukiman warga.",
  },
  {
    year: "2006",
    title: "Pengembangan Jaringan Irigasi & Jalan",
    description:
      "Pembangunan jalan penghubung antardusun dan penguatan saluran irigasi untuk meningkatkan produktivitas pangan lokal.",
  },
  {
    year: "2018",
    title: "Peluncuran Sentra UMKM & Ekowisata",
    description:
      "Perintisan kawasan Agrowisata Lembah Hijau serta koperasi desa sebagai wadah pemasaran produk unggulan warga.",
  },
  {
    year: "2025–2026",
    title: "Transformasi Portal Layanan Digital",
    description:
      "Modernisasi tata kelola melalui layanan administrasi satu pintu, transparansi anggaran daring, dan sistem pengaduan terintegrasi.",
  },
];

export const VILLAGE_DIVISIONS = [
  { name: "Dusun Harapan", households: "1.020 KK", area: "4,1 km²", focus: "Pusat pemerintahan & perdagangan" },
  { name: "Dusun Sari Indah", households: "940 KK", area: "3,8 km²", focus: "Pertanian organik & irigasi" },
  { name: "Dusun Bukit Asri", households: "890 KK", area: "3,6 km²", focus: "Agrowisata & perkebunan" },
  { name: "Dusun Karya Maju", households: "830 KK", area: "3,3 km²", focus: "Sentra UMKM & kerajinan" },
];

export const VILLAGE_FACILITIES = [
  { name: "Kantor Balai Desa", count: "1 Unit", icon: "landmark" as IconName },
  { name: "Sekolah Dasar & Menengah", count: "6 Unit", icon: "award" as IconName },
  { name: "Puskesmas Pembantu & Posyandu", count: "5 Unit", icon: "shieldCheck" as IconName },
  { name: "Ruang Terbuka & Taman Desa", count: "3 Lokasi", icon: "leaf" as IconName },
  { name: "Sentra Pasar & Kios UMKM", count: "2 Kawasan", icon: "store" as IconName },
  { name: "Sarana Ibadah Masyarakat", count: "Lengkap & Inklusif", icon: "users" as IconName },
];

export const POTENTIAL_SECTORS = [
  {
    badge: "Sektor Utama",
    title: "Pertanian Pangan & Organik",
    summary: "Lumbung pangan lokal dengan pola tanam terjadwal dan pendampingan teknis kelompok tani.",
    metrics: [
      { label: "Luas Lahan", value: "620 Ha" },
      { label: "Kelompok Tani", value: "12 Kelompok" },
      { label: "Komoditas", value: "Padi, Sayur, Palawija" },
    ],
    visual: "agriculture" as const,
    imageAlt: "Hamparan pertanian organik Desa Purwodadi",
  },
  {
    badge: "Ekonomi Kreatif",
    title: "UMKM, Kriya & Kopi Lokal",
    summary: "Produk rumah tangga berstandar kemasan modern yang menjangkau pasar kabupaten hingga kota besar.",
    metrics: [
      { label: "Pelaku UMKM", value: "145 Unit" },
      { label: "Produk Unggulan", value: "Bambu, Kopi, Olahan" },
      { label: "Penyerapan Kerja", value: "420+ Warga" },
    ],
    visual: "umkm" as const,
    imageAlt: "Produk kerajinan bambu dan kopi lokal",
  },
  {
    badge: "Pariwisata",
    title: "Ekowisata & Ruang Edukasi",
    summary: "Destinasi alam terkelola BUMDes yang memadukan rekreasi keluarga dan edukasi lingkungan.",
    metrics: [
      { label: "Kunjungan", value: "18.000+/thn" },
      { label: "Akomodasi", value: "8 Homestay" },
      { label: "Pengelola", value: "BUMDes Purwodadi" },
    ],
    visual: "tourism" as const,
    imageAlt: "Kawasan ekowisata Lembah Hijau",
  },
];

export const TOURISM_DESTINATIONS = [
  {
    name: "Agrowisata Lembah Hijau",
    tag: "Destinasi Utama",
    location: "Dusun Bukit Asri",
    hours: "07.30 – 17.30 WIB",
    ticket: "Rp 15.000 / orang",
    description:
      "Taman edukasi perbukitan dengan jalur jalan kaki kayu, panorama lembah terbuka, kebun bibit, serta area piknik ramah keluarga.",
    facilities: ["Area parkir luas", "Toilet & ruang laktasi", "Kafe produk lokal", "Pemandu wisata"],
    visual: "tourism" as const,
    imageAlt: "Jalur kayu Agrowisata Lembah Hijau",
    featured: true,
  },
  {
    name: "Jalur Panorama Sawah Berundak",
    tag: "Alam & Fotografi",
    location: "Dusun Sari Indah",
    hours: "06.00 – 18.00 WIB",
    ticket: "Gratis",
    description:
      "Rute bersepeda dan jalan santai sepanjang pematang sawah hijau yang ideal dinikmati pada pagi hari dan menjelang senja.",
    facilities: ["Gazebo istirahat", "Jalur sepeda", "Penunjuk arah"],
    visual: "agriculture" as const,
    imageAlt: "Panorama sawah berundak Dusun Sari Indah",
    featured: false,
  },
  {
    name: "Galeri Kriya & Kedai Kopi Desa",
    tag: "Belanja & Kuliner",
    location: "Dusun Karya Maju",
    hours: "09.00 – 20.00 WIB",
    ticket: "Gratis masuk",
    description:
      "Ruang pamer resmi hasil kerajinan warga yang dilengkapi kedai kopi sangrai lokal dengan suasana arsitektur modern.",
    facilities: ["Ruang workshop", "Area duduk indoor & outdoor", "Pembayaran QRIS"],
    visual: "umkm" as const,
    imageAlt: "Produk galeri kriya dan kopi Desa Purwodadi",
    featured: false,
  },
];

export interface OfficialMember {
  name: string;
  role: string;
  unit: string;
  tenure: string;
  initials: string;
  level: "lead" | "executive" | "section";
}

export const OFFICIALS: OfficialMember[] = [
  {
    name: "Hendra Wijaya, S.Sos.",
    role: "Kepala Desa",
    unit: "Pimpinan Pemerintah Desa",
    tenure: "2024 – 2030",
    initials: "HW",
    level: "lead",
  },
  {
    name: "Rina Kusuma, S.AP.",
    role: "Sekretaris Desa",
    unit: "Koordinator Administrasi & Perencanaan",
    tenure: "Tetap",
    initials: "RK",
    level: "executive",
  },
  {
    name: "Dedi Pratama, S.E.",
    role: "Kepala Urusan Keuangan",
    unit: "Pengelolaan APBDes & Pelaporan",
    tenure: "Tetap",
    initials: "DP",
    level: "executive",
  },
  {
    name: "Siti Rahmawati",
    role: "Kepala Urusan Umum & TU",
    unit: "Arsip, Aset & Layanan Surat",
    tenure: "Tetap",
    initials: "SR",
    level: "executive",
  },
  {
    name: "Budi Santoso",
    role: "Kasi Pemerintahan",
    unit: "Kependudukan & Ketertiban Wilayah",
    tenure: "Tetap",
    initials: "BS",
    level: "section",
  },
  {
    name: "Nadia Putri, S.T.",
    role: "Kasi Kesejahteraan",
    unit: "Pembangunan Infrastruktur & Sosial",
    tenure: "Tetap",
    initials: "NP",
    level: "section",
  },
  {
    name: "Arif Hidayat",
    role: "Kasi Pelayanan",
    unit: "Pelayanan Publik Terpadu & Aduan",
    tenure: "Tetap",
    initials: "AH",
    level: "section",
  },
  {
    name: "Wawan Setiawan",
    role: "Ketua BPD",
    unit: "Badan Permusyawaratan Desa",
    tenure: "2024 – 2030",
    initials: "WS",
    level: "section",
  },
];
