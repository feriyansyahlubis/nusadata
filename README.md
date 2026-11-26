# NusaData — Indonesia dalam angka

[![make.fun badge](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![make.fun rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/feriyansyahlubis/nusadata/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![make.fun reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/feriyansyahlubis/nusadata/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

Situs statistik nasional Indonesia yang berjalan sepenuhnya offline dari file statis — tanpa satu pun permintaan jaringan, tanpa CDN, tanpa webfont. Lima halaman: Beranda, Tren & Pertumbuhan, Provinsi, Tabel Data, serta Tentang & Sumber.

## Angka kunci (2025)

- **Penduduk:** 284,4 juta jiwa (proyeksi BPS, pertengahan 2025)
- **PDB nominal:** Rp23.821 triliun, tumbuh 5,11%
- **Inflasi:** 2,92% (Desember, y-on-y)
- **Pengangguran terbuka:** 4,85% (7,46 juta orang, Agustus 2025)
- **Ekspor barang:** US$282,9 miliar — rekor tertinggi

Setiap angka di situs ini ditulis lengkap dengan tahun dan sumbernya (BPS, Bank Dunia, Bank Indonesia, Dukcapil, PBB, ILO, IMF, WTO, UN Comtrade). NusaData adalah situs independen, bukan situs resmi pemerintah.

## Yang bisa dilakukan pengunjung

- **Beranda** — enam kartu indikator utama, grafik pratinjau pertumbuhan ekonomi, sorotan provinsi terpadat.
- **Tren & Pertumbuhan** — tujuh grafik canvas lima tahun (ekonomi, inflasi, pengangguran, kemiskinan, IPM, penduduk, perdagangan), masing-masing dengan insight.
- **Provinsi** — grafik batang dan tabel 12 provinsi terpadat yang bisa diurutkan berdasarkan populasi, kepadatan, atau pangsa; kolom Pangsa dilengkapi bilah visual dan penanda provinsi di atas rata-rata (6,34%); plus sebaran penduduk per pulau.
- **Tabel Data** — 35 indikator yang bisa dicari, disaring per kategori, diurutkan berdasarkan nama indikator atau tahun, dan diunduh sebagai CSV berisi persis baris yang sedang tampil; plus produk perdagangan utama 2025.
- **Tentang & Sumber** — sembilan penerbit resmi, catatan metodologi, dan disclaimer independensi.

## Menjalankan secara lokal

```sh
node serve.ts
# buka http://localhost:8080
```

Tidak ada langkah build. Situs ini memakai ES module, CSS, dan grafik canvas buatan tangan — tanpa library dan tanpa jaringan.

## Struktur file

```
app/
  index.html    kerangka: header, nav, footer
  main.js       router hash + interaktivitas (sortir, cari, filter, CSV)
  views.js      satu fungsi render per halaman
  data.js       semua angka, lengkap dengan tahun dan sumber
  charts.js     grafik canvas (batang, garis, batang berkelompok)
  style.css     desain orisinal, responsif untuk ponsel
  favicon.svg   ikon tiga batang grafik
main.ts         hand-in: salin app/ + screenshots/ ke output, tulis dossier.json
serve.ts        server statis kecil untuk pengujian lokal
screenshots/    4 render situs (3 desktop + 1 ponsel)
shots.json      daftar screenshot dan rutenya
vendor/         makefun-frontend.ts dari kit (tanpa diubah)
```

## Hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Lisensi

MIT — lihat [LICENSE](LICENSE).
