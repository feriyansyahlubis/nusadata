// NusaData — seluruh angka situs, lengkap dengan tahun dan sumber.
// Angka diambil dari publikasi resmi (BPS, Bank Dunia, Bank Indonesia,
// Dukcapil, PBB, ILO, IMF, WTO, UN Comtrade). Tidak ada angka karangan.

export const UPDATED = '26 November 2026';

export const HERO = {
  title: 'Indonesia dalam angka.',
  lede: 'NusaData merangkum angka-angka utama Indonesia — penduduk, ekonomi, pekerjaan, kemiskinan, dan perdagangan — dari publikasi resmi, disajikan rapi agar mudah dibaca siapa pun.',
};

export const INDICATORS = [
  {
    id: 'penduduk',
    label: 'Penduduk',
    value: '284,4 jt',
    unit: 'jiwa',
    note: 'Pertengahan 2025',
    delta: '+0,8% dari 2024',
    source: 'BPS, proyeksi penduduk 2025',
  },
  {
    id: 'pdb',
    label: 'PDB nominal',
    value: 'Rp23.821 T',
    unit: 'harga berlaku',
    note: 'Tahun 2025',
    delta: '+7,6% dari 2024',
    source: 'BPS, PDB 2025',
  },
  {
    id: 'tumbuh',
    label: 'Pertumbuhan ekonomi',
    value: '5,11%',
    unit: 'tahun 2025 (y-on-y)',
    note: 'Naik dari 5,03% pada 2024',
    delta: 'Di atas 5% empat tahun berturut-turut',
    source: 'BPS, PDB 2025',
  },
  {
    id: 'inflasi',
    label: 'Inflasi',
    value: '2,92%',
    unit: 'Desember 2025 (y-on-y)',
    note: 'Rata-rata tahunan 1,91%',
    delta: 'Dalam sasaran Bank Indonesia',
    source: 'BPS; Bank Dunia (WDI)',
  },
  {
    id: 'pengangguran',
    label: 'Pengangguran terbuka',
    value: '4,85%',
    unit: 'Agustus 2025 · 7,46 jt orang',
    note: 'Turun dari 4,91% pada 2024',
    delta: 'Terendah sejak 2021',
    source: 'BPS, Sakernas Agustus 2025',
  },
  {
    id: 'ekspor',
    label: 'Ekspor barang',
    value: 'US$282,9 M',
    unit: 'tahun 2025',
    note: '+6,15% dari 2024',
    delta: 'Rekor tertinggi sepanjang masa',
    source: 'BPS, statistik perdagangan 2025',
  },
];

export const TRENDS = [
  {
    id: 'tumbuh',
    title: 'Pertumbuhan ekonomi',
    unit: '% per tahun',
    kind: 'line',
    labels: ['2021', '2022', '2023', '2024', '2025'],
    values: [3.69, 5.31, 5.05, 5.03, 5.11],
    source: 'BPS — PDB tahunan',
    insight:
      'Ekonomi tumbuh di atas 5% empat tahun berturut-turut. Tahun 2025 menjadi yang tercepat sejak 2022, didorong konsumsi rumah tangga dan investasi.',
  },
  {
    id: 'inflasi',
    title: 'Inflasi Desember (y-on-y)',
    unit: '% per tahun',
    kind: 'bar',
    labels: ['2021', '2022', '2023', '2024', '2025'],
    values: [1.87, 5.51, 2.61, 1.57, 2.92],
    source: 'BPS — IHK',
    insight:
      'Inflasi melonjak ke 5,51% pada 2022 saat harga energi naik, lalu kembali ke dalam sasaran Bank Indonesia (2,5% ± 1%). Rata-rata tahunan 2025 tercatat 1,91% (Bank Dunia).',
  },
  {
    id: 'pengangguran',
    title: 'Pengangguran terbuka',
    unit: '% angkatan kerja',
    kind: 'line',
    labels: ['2021', '2022', '2023', '2024', '2025'],
    values: [6.49, 5.86, 5.32, 4.91, 4.85],
    source: 'BPS — Sakernas Agustus',
    insight:
      'Pengangguran turun tiap tahun sejak 2021 ke 4,85% pada Agustus 2025 (7,46 juta orang). Estimasi model ILO untuk 2025 lebih rendah, yaitu 3,2%.',
  },
  {
    id: 'miskin',
    title: 'Penduduk miskin',
    unit: '% penduduk',
    kind: 'line',
    labels: ['2021', '2022', '2023', '2024', '2025'],
    values: [9.71, 9.57, 9.36, 8.57, 8.47],
    source: 'BPS — kemiskinan Maret',
    insight:
      'Tingkat kemiskinan turun ke 8,47% pada Maret 2025 (23,85 juta jiwa) dan 8,25% pada September 2025 — terendah dalam dua dekade. Garis kemiskinan Maret 2025 adalah Rp609.160 per kapita per bulan.',
  },
  {
    id: 'ipm',
    title: 'Indeks Pembangunan Manusia',
    unit: 'skor 0–100',
    kind: 'line',
    labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
    values: [72.81, 73.16, 73.77, 74.39, 75.02, 75.9],
    source: 'BPS — IPM',
    insight:
      'IPM naik enam tahun berturut-turut ke 75,90 pada 2025 (kategori tinggi). Tertinggi DKI Jakarta 83,08 (2024), terendah Papua Pegunungan 53,42.',
  },
  {
    id: 'penduduk',
    title: 'Jumlah penduduk',
    unit: 'juta jiwa',
    kind: 'bar',
    labels: ['2020', '2023', '2024', '2025'],
    values: [270.2, 281.19, 283.49, 285.72],
    source: 'BPS Sensus 2020; PBB (WDI)',
    insight:
      'Penduduk bertambah sekitar 2,2 juta jiwa per tahun. Usia median 31,4 tahun (2025); 69,03% penduduk berada pada usia kerja 15–64 tahun.',
  },
  {
    id: 'dagang',
    title: 'Perdagangan barang',
    unit: 'miliar US$',
    kind: 'grouped',
    labels: ['2021', '2022', '2023', '2024', '2025'],
    series: [
      { name: 'Ekspor', values: [231.51, 291.98, 258.86, 264.71, 282.91] },
      { name: 'Impor', values: [196.19, 237.45, 221.89, 233.66, 241.86] },
    ],
    source: 'BPS; WTO',
    insight:
      'Ekspor 2025 mencetak rekor US$282,9 miliar dengan surplus US$41,05 miliar — surplus bulanan ke-68 berturut-turut sejak Mei 2020. Ekspor terbesar adalah batu bara dan minyak sawit, masing-masing 8,7%.',
  },
];

export const PROVINCES = [
  { name: 'Jawa Barat', capital: 'Bandung', pop: 50759000, area: 37053, density: 1370, share: 17.85 },
  { name: 'Jawa Timur', capital: 'Surabaya', pop: 42089300, area: 48056, density: 876, share: 14.8 },
  { name: 'Jawa Tengah', capital: 'Semarang', pop: 38233900, area: 34347, density: 1113, share: 13.44 },
  { name: 'Sumatera Utara', capital: 'Medan', pop: 15785800, area: 72438, density: 218, share: 5.55 },
  { name: 'Banten', capital: 'Serang', pop: 12537400, area: 9356, density: 1341, share: 4.41 },
  { name: 'DKI Jakarta', capital: 'Jakarta', pop: 10678000, area: 662, density: 16155, share: 3.75 },
  { name: 'Lampung', capital: 'Bandar Lampung', pop: 9522900, area: 33571, density: 284, share: 3.35 },
  { name: 'Sulawesi Selatan', capital: 'Makassar', pop: 9463400, area: 46717, density: 203, share: 3.33, yearNote: 'angka 2024' },
  { name: 'Sumatera Selatan', capital: 'Palembang', pop: 8928500, area: 86772, density: 103, share: 3.14 },
  { name: 'Riau', capital: 'Pekanbaru', pop: 6811200, area: 89901, density: 76, share: 2.39 },
  { name: 'Sumatera Barat', capital: 'Padang', pop: 5914300, area: 42108, density: 140, share: 2.08 },
  { name: 'Aceh', capital: 'Banda Aceh', pop: 5626000, area: 56835, density: 99, share: 1.98 },
];

export const ISLANDS = [
  { island: 'Jawa', share: 55.55 },
  { island: 'Sumatera', share: 21.88 },
  { island: 'Sulawesi', share: 7.35 },
  { island: 'Kalimantan', share: 6.21 },
  { island: 'Bali & Nusa Tenggara', share: 5.55 },
  { island: 'Papua', share: 2.01 },
  { island: 'Maluku', share: 1.18 },
];

export const TABLE_ROWS = [
  ['Ekonomi', 'PDB nominal', 'Rp23.821,1 triliun', '2025', 'BPS'],
  ['Ekonomi', 'PDB per kapita', 'Rp83,7 juta (US$5.083)', '2025', 'BPS'],
  ['Ekonomi', 'Pertumbuhan ekonomi', '5,11%', '2025', 'BPS'],
  ['Ekonomi', 'PDB (PPP)', 'US$4,67 triliun', '2024', 'Bank Dunia (WDI)'],
  ['Ekonomi', 'PDB per kapita (PPP)', 'US$14.470', '2024', 'Bank Dunia (WDI)'],
  ['Ekonomi', 'Inflasi (Desember, y-on-y)', '2,92%', '2025', 'BPS'],
  ['Ekonomi', 'Inflasi rata-rata tahunan', '1,91%', '2025', 'Bank Dunia (WDI)'],
  ['Kependudukan', 'Jumlah penduduk', '284,4 juta jiwa', '2025', 'BPS (proyeksi)'],
  ['Kependudukan', 'Jumlah penduduk (estimasi PBB)', '285,7 juta jiwa', '2025', 'PBB (WDI)'],
  ['Kependudukan', 'Usia median', '31,4 tahun', '2025', 'PBB'],
  ['Kependudukan', 'Penduduk usia kerja (15–64 tahun)', '199,0 juta jiwa (69,03%)', '2025', 'Dukcapil'],
  ['Kependudukan', 'Penduduk perkotaan', '59,4%', '2025', 'Bank Dunia (WDI)'],
  ['Kependudukan', 'Angka kelahiran total', '2,12 anak per perempuan', '2024', 'Bank Dunia (WDI)'],
  ['Kependudukan', 'Penduduk usia 65 tahun ke atas', '7,5%', '2025', 'Bank Dunia (WDI)'],
  ['Ketenagakerjaan', 'Tingkat pengangguran terbuka', '4,85% (7,46 jt orang)', '2025', 'BPS (Sakernas, Agustus)'],
  ['Ketenagakerjaan', 'Pengangguran (estimasi model ILO)', '3,2%', '2025', 'ILO'],
  ['Ketenagakerjaan', 'Tingkat partisipasi angkatan kerja', '68,0%', '2025', 'Bank Dunia (WDI)'],
  ['Ketenagakerjaan', 'Pekerja informal', '57,80% pekerja', '2025', 'BPS (Sakernas, Agustus)'],
  ['Ketenagakerjaan', 'Pekerja paruh waktu', '24,77% pekerja', '2025', 'BPS (Sakernas, Agustus)'],
  ['Sosial', 'Indeks Pembangunan Manusia', '75,90', '2025', 'BPS'],
  ['Sosial', 'Harapan hidup saat lahir', '71,3 tahun', '2024', 'Bank Dunia (WDI)'],
  ['Sosial', 'Tingkat kemiskinan', '8,47% (23,85 jt jiwa)', '2025', 'BPS (Maret)'],
  ['Sosial', 'Tingkat kemiskinan', '8,25% (23,36 jt jiwa)', '2025', 'BPS (September)'],
  ['Sosial', 'Garis kemiskinan', 'Rp609.160 per kapita/bulan', '2025', 'BPS (Maret)'],
  ['Sosial', 'Rasio Gini', '34,4', '2025', 'Bank Dunia (WDI)'],
  ['Perdagangan', 'Ekspor barang', 'US$282,91 miliar', '2025', 'BPS'],
  ['Perdagangan', 'Impor barang', 'US$241,86 miliar', '2025', 'BPS'],
  ['Perdagangan', 'Surplus neraca perdagangan', 'US$41,05 miliar', '2025', 'BPS'],
  ['Perdagangan', 'Ekspor jasa', 'US$42,52 miliar', '2025', 'WTO'],
  ['Perdagangan', 'Impor jasa', 'US$62,99 miliar', '2025', 'WTO'],
  ['Perdagangan', 'Perdagangan terhadap PDB', '43,4%', '2025', 'Bank Dunia'],
  ['Keuangan', 'Utang pemerintah', '40,9% dari PDB', '2025', 'IMF'],
  ['Keuangan', 'Suku bunga acuan Bank Indonesia', '5,75%', '2026', 'Bank Indonesia (September 2026)'],
  ['Keuangan', 'Kurs rata-rata', 'Rp16.480 per US$', '2025', 'Bank Dunia (WDI)'],
  ['Keuangan', 'Defisit transaksi berjalan', 'US$8,47 miliar', '2024', 'Bank Indonesia'],
];

export const TRADE_PRODUCTS = {
  ekspor: [
    ['Batu bara', '8,7%'],
    ['Minyak sawit', '8,7%'],
    ['Ferro-alloy', '5,9%'],
    ['Nikel', '3,0%'],
    ['Perhiasan', '2,8%'],
    ['Gas petroleum', '2,6%'],
  ],
  impor: [
    ['BBM olahan', '7,9%'],
    ['Minyak mentah', '3,8%'],
    ['Telepon', '3,8%'],
    ['Komputer', '2,3%'],
    ['Emas', '2,0%'],
  ],
};

export const SOURCES = [
  { name: 'BPS', coverage: 'PDB, pertumbuhan, inflasi, pengangguran (Sakernas), kemiskinan, IPM, perdagangan, proyeksi penduduk' },
  { name: 'Bank Dunia (WDI)', coverage: 'Populasi, PDB (PPP), inflasi rata-rata, harapan hidup, angka kelahiran, penduduk perkotaan, rasio Gini' },
  { name: 'Bank Indonesia', coverage: 'Suku bunga acuan, inflasi dan sasaran inflasi, transaksi berjalan' },
  { name: 'Dukcapil (Kemendagri)', coverage: 'Penduduk Semester II 2025, sebaran per pulau, penduduk usia kerja' },
  { name: 'PBB (Divisi Kependudukan)', coverage: 'Estimasi penduduk, usia median' },
  { name: 'ILO', coverage: 'Estimasi pengangguran model ILO' },
  { name: 'IMF', coverage: 'Utang pemerintah terhadap PDB' },
  { name: 'WTO', coverage: 'Ekspor dan impor jasa' },
  { name: 'UN Comtrade', coverage: 'Komposisi produk ekspor dan impor' },
];
