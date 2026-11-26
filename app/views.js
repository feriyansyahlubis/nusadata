// Satu fungsi render per halaman NusaData. Semua teks berasal dari data.js;
// tidak ada placeholder — setiap bagian berisi angka nyata beserta sumbernya.
import {
  HERO,
  INDICATORS,
  TRENDS,
  PROVINCES,
  ISLANDS,
  TABLE_ROWS,
  TRADE_PRODUCTS,
  SOURCES,
  UPDATED,
} from './data.js';
import { drawChart, drawBar } from './charts.js';

const fmtNum = (n) => n.toLocaleString('id-ID');
const fmtShare = (s) => s.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%';

function sourceLine(source) {
  return `<p class="source">Sumber: ${source}</p>`;
}

function linkCard(href, title, text) {
  return `<a class="link-card" href="${href}"><strong>${title}</strong><span>${text}</span></a>`;
}

export function renderHome() {
  const cards = INDICATORS.map(
    (d) => `<article class="stat-card">
      <h3>${d.label}</h3>
      <p class="big">${d.value}</p>
      <p class="unit">${d.unit}</p>
      <p class="note">${d.note}</p>
      <p class="delta">${d.delta}</p>
      ${sourceLine(d.source)}
    </article>`,
  ).join('');
  const growth = TRENDS[0];
  const top = PROVINCES[0];
  return `
  <section class="hero">
    <p class="kicker">Statistik nasional · Indonesia</p>
    <h1>${HERO.title}</h1>
    <p class="lede">${HERO.lede}</p>
    <p class="updated">Terakhir diperbarui ${UPDATED}</p>
  </section>
  <section aria-label="Indikator utama">
    <h2>Enam angka utama</h2>
    <div class="grid stats">${cards}</div>
  </section>
  <section class="split">
    <article class="card">
      <h2>Pertumbuhan ekonomi 2021–2025</h2>
      <canvas class="chart" data-trend="tumbuh" height="240" role="img" aria-label="Grafik garis pertumbuhan ekonomi 2021 sampai 2025"></canvas>
      ${sourceLine(growth.source + ' — ' + growth.unit)}
      <p>${growth.insight}</p>
      <p><a class="btn" href="#/tren">Lihat semua tren →</a></p>
    </article>
    <article class="card">
      <h2>Provinsi terpadat</h2>
      <p class="big">${top.name}</p>
      <p><strong>${fmtNum(top.pop)} jiwa</strong> tinggal di ${top.name} — ${fmtShare(top.share)} dari seluruh penduduk Indonesia. Ibu kotanya ${top.capital}, dengan kepadatan ${fmtNum(top.density)} jiwa per km².</p>
      <p>Jawa Barat, Jawa Timur, dan Jawa Tengah bersama-sama menampung hampir separuh penduduk Indonesia.</p>
      <p><a class="btn" href="#/provinsi">Jelajahi 12 provinsi terpadat →</a></p>
    </article>
  </section>
  <section aria-label="Jelajahi situs">
    <h2>Jelajahi datanya</h2>
    <div class="grid links">
      ${linkCard('#/tren', 'Tren & Pertumbuhan', 'Tujuh grafik lima tahun: ekonomi, inflasi, pekerjaan, kemiskinan, IPM, penduduk, dan perdagangan.')}
      ${linkCard('#/provinsi', 'Provinsi', 'Dua belas provinsi terpadat, bisa diurutkan, plus sebaran penduduk per pulau.')}
      ${linkCard('#/data', 'Tabel Data', '35 indikator yang bisa dicari, disaring per kategori, dan diunduh sebagai CSV.')}
      ${linkCard('#/tentang', 'Tentang & Sumber', 'Sembilan penerbit resmi di balik setiap angka di situs ini.')}
    </div>
  </section>`;
}

function chartDataTable(t) {
  if (t.kind === 'grouped') {
    const head = `<tr><th>Tahun</th>${t.series.map((s) => `<th>${s.name}</th>`).join('')}</tr>`;
    const rows = t.labels
      .map((y, i) => `<tr><td>${y}</td>${t.series.map((s) => `<td class="num">${s.values[i].toLocaleString('id-ID', { maximumFractionDigits: 2 })}</td>`).join('')}</tr>`)
      .join('');
    return `<details class="chart-data"><summary>Lihat angka (${t.unit})</summary><table>${head}${rows}</table></details>`;
  }
  const rows = t.labels
    .map((y, i) => `<tr><td>${y}</td><td class="num">${t.values[i].toLocaleString('id-ID', { maximumFractionDigits: 2 })}</td></tr>`)
    .join('');
  return `<details class="chart-data"><summary>Lihat angka (${t.unit})</summary><table><tr><th>Tahun</th><th>Nilai</th></tr>${rows}</table></details>`;
}

export function renderTrends() {
  const cards = TRENDS.map(
    (t) => `<article class="card chart-card">
      <h2>${t.title}</h2>
      <p class="unit">${t.unit}</p>
      <canvas class="chart" data-trend="${t.id}" height="260" role="img" aria-label="Grafik ${t.title}"></canvas>
      ${sourceLine(t.source)}
      <p>${t.insight}</p>
      ${chartDataTable(t)}
    </article>`,
  ).join('');
  return `
  <section class="page-head">
    <p class="kicker">Tren & Pertumbuhan</p>
    <h1>Lima tahun dalam tujuh grafik</h1>
    <p class="lede">Dari pertumbuhan ekonomi sampai perdagangan barang — semuanya dari publikasi resmi, dengan tahun dan sumber yang jelas di setiap grafik.</p>
  </section>
  <div class="grid charts">${cards}</div>`;
}

export function provinceRows(list) {
  // Rata-rata pangsa dihitung dari angka yang sudah ada di data.js
  // (total pangsa 12 provinsi 76,07% / 12 = 6,34%) — dipakai sebagai
  // pembanding, bukan angka baru.
  const avgShare = PROVINCES.reduce((sum, p) => sum + p.share, 0) / PROVINCES.length;
  const maxShare = Math.max(...PROVINCES.map((p) => p.share));
  return list
    .map(
      (p, i) => `<tr>
        <td>${i + 1}</td>
        <td><strong>${p.name}</strong>${p.yearNote ? ` <span class="tag">${p.yearNote}</span>` : ''}${p.share > avgShare ? ' <span class="tag tag-above">di atas rata-rata</span>' : ''}</td>
        <td>${p.capital}</td>
        <td class="num">${fmtNum(p.pop)}</td>
        <td class="num">${fmtNum(p.area)}</td>
        <td class="num">${fmtNum(p.density)}</td>
        <td class="num share-cell"><span class="share-val">${fmtShare(p.share)}</span><span class="share-bar" role="img" aria-label="Pangsa ${fmtShare(p.share)} dari penduduk Indonesia"><span class="share-fill" style="width:${((p.share / maxShare) * 100).toFixed(1)}%"></span></span></td>
      </tr>`,
    )
    .join('');
}

export function renderProvinces(sortKey, sortDir) {
  const sorted = [...PROVINCES].sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    return sortDir === 'asc' ? av - bv : bv - av;
  });
  const avgShare = PROVINCES.reduce((sum, p) => sum + p.share, 0) / PROVINCES.length;
  const aboveAvg = PROVINCES.filter((p) => p.share > avgShare).map((p) => p.name).join(', ');
  const arrow = (key) => (sortKey === key ? (sortDir === 'desc' ? ' ↓' : ' ↑') : '');
  const islands = ISLANDS.map(
    (s) => `<li><span>${s.island}</span><span class="bar-track"><span class="bar-fill" style="width:${s.share}%"></span></span><strong>${fmtShare(s.share)}</strong></li>`,
  ).join('');
  return `
  <section class="page-head">
    <p class="kicker">Provinsi</p>
    <h1>Dua belas provinsi terpadat</h1>
    <p class="lede">Proyeksi BPS pertengahan 2025, kecuali Sulawesi Selatan yang memakai angka 2024. Klik judul kolom untuk mengurutkan tabel berdasarkan populasi, kepadatan, atau pangsa.</p>
  </section>
  <section class="card">
    <h2>Populasi 12 provinsi terpadat (juta jiwa)</h2>
    <canvas class="chart" id="province-chart" height="300" role="img" aria-label="Grafik batang populasi provinsi"></canvas>
    ${sourceLine('BPS — proyeksi penduduk pertengahan 2025')}
  </section>
  <section class="card">
    <h2>Tabel provinsi</h2>
    <div class="table-wrap">
    <table id="province-table">
      <thead><tr>
        <th>#</th><th>Provinsi</th><th>Ibu kota</th>
        <th><button class="sort" data-sort="pop" aria-label="Urutkan berdasarkan penduduk">Penduduk${arrow('pop')}</button></th>
        <th>Luas (km²)</th>
        <th><button class="sort" data-sort="density" aria-label="Urutkan berdasarkan kepadatan">Kepadatan (/km²)${arrow('density')}</button></th>
        <th><button class="sort" data-sort="share" aria-label="Urutkan berdasarkan pangsa penduduk">Pangsa${arrow('share')}</button></th>
      </tr></thead>
      <tbody>${provinceRows(sorted)}</tbody>
    </table>
    </div>
    ${sourceLine('BPS — proyeksi penduduk pertengahan 2025; Sulawesi Selatan memakai angka 2024.')}
    <p>Rata-rata pangsa kedua belas provinsi ini adalah ${fmtShare(avgShare)} dari penduduk Indonesia. Hanya ${aboveAvg} yang berada di atas rata-rata — ketiganya bersama-sama menampung ${fmtShare(PROVINCES.slice(0, 3).reduce((sum, p) => sum + p.share, 0))} penduduk.</p>
  </section>
  <section class="card">
    <h2>Sebaran penduduk per pulau</h2>
    <ul class="islands">${islands}</ul>
    ${sourceLine('Dukcapil — Semester II 2025')}
    <p>Lebih dari separuh penduduk Indonesia tinggal di Pulau Jawa (55,55%), sementara Papua dan Maluku bersama-sama menampung kurang dari 3,2% penduduk.</p>
  </section>`;
}

export function dataRows(rows) {
  if (rows.length === 0) {
    return '<tr><td colspan="5">Tidak ada indikator yang cocok dengan pencarian atau filter Anda.</td></tr>';
  }
  return rows
    .map(
      (r) => `<tr><td>${r[0]}</td><td><strong>${r[1]}</strong></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`,
    )
    .join('');
}

export function renderData(dataSort = { key: null, dir: 'desc' }) {
  const cats = [...new Set(TABLE_ROWS.map((r) => r[0]))];
  const options = cats.map((c) => `<option value="${c}">${c}</option>`).join('');
  const dataArrow = (key) => (dataSort.key === key ? (dataSort.dir === 'desc' ? ' ↓' : ' ↑') : '');
  const dataAriaSort = (key) => (dataSort.key === key ? ` aria-sort="${dataSort.dir === 'desc' ? 'descending' : 'ascending'}"` : '');
  const productList = (title, items) =>
    `<div><h3>${title}</h3><ul class="products">${items.map(([n, s]) => `<li><span>${n}</span><strong>${s}</strong></li>`).join('')}</ul></div>`;
  return `
  <section class="page-head">
    <p class="kicker">Tabel Data</p>
    <h1>35 indikator dalam satu tabel</h1>
    <p class="lede">Cari berdasarkan kata kunci, saring per kategori, urutkan berdasarkan indikator atau tahun, lalu unduh hasilnya sebagai CSV. File yang diunduh berisi persis baris yang sedang tampil.</p>
  </section>
  <section class="card">
    <div class="controls">
      <label>Cari indikator <input id="data-search" type="search" placeholder="Misalnya: inflasi" autocomplete="off"></label>
      <label>Kategori
        <select id="data-category">
          <option value="">Semua kategori</option>
          ${options}
        </select>
      </label>
      <button id="data-download" class="btn" type="button">Unduh CSV</button>
    </div>
    <p id="data-count" class="count" aria-live="polite">Menampilkan 35 dari 35 indikator.</p>
    <div class="table-wrap">
    <table id="data-table">
      <thead><tr><th>Kategori</th><th${dataAriaSort('indikator')}><button class="sort" data-data-sort="indikator" aria-label="Urutkan berdasarkan nama indikator">Indikator${dataArrow('indikator')}</button></th><th>Nilai</th><th${dataAriaSort('tahun')}><button class="sort" data-data-sort="tahun" aria-label="Urutkan berdasarkan tahun">Tahun${dataArrow('tahun')}</button></th><th>Sumber</th></tr></thead>
      <tbody>${dataRows(TABLE_ROWS)}</tbody>
    </table>
    </div>
    ${sourceLine('BPS, Bank Dunia (WDI), Bank Indonesia, Dukcapil, PBB, ILO, IMF, WTO')}
  </section>
  <section class="card">
    <h2>Produk perdagangan utama 2025</h2>
    <p class="unit">Pangsa terhadap total ekspor atau impor barang — UN Comtrade.</p>
    <div class="split">${productList('Ekspor', TRADE_PRODUCTS.ekspor)}${productList('Impor', TRADE_PRODUCTS.impor)}</div>
  </section>`;
}

export function renderAbout() {
  const items = SOURCES.map(
    (s) => `<li><strong>${s.name}</strong> — ${s.coverage}.</li>`,
  ).join('');
  return `
  <section class="page-head">
    <p class="kicker">Tentang & Sumber</p>
    <h1>Dari mana angka-angka ini berasal</h1>
    <p class="lede">NusaData adalah situs independen yang merangkum statistik nasional Indonesia dari publikasi resmi. Situs ini bukan situs resmi pemerintah.</p>
  </section>
  <section class="card">
    <h2>Sembilan sumber resmi</h2>
    <ul class="sources">${items}</ul>
  </section>
  <section class="card">
    <h2>Catatan metodologi</h2>
    <p>Setiap angka di situs ini berasal dari publikasi resmi dan ditulis lengkap dengan tahun serta nama penerbitnya. Nama sumber ditulis apa adanya, tanpa tautan eksternal, karena situs ini berjalan sepenuhnya offline dari file-nya sendiri.</p>
    <p>Angka yang memakai tahun berbeda — misalnya IPM 2020–2025 atau penduduk 2020, 2023, 2024, dan 2025 — memakai tahun sesuai publikasi aslinya. Estimasi dari lembaga yang berbeda untuk indikator yang sama (misalnya jumlah penduduk BPS dan PBB, atau pengangguran BPS dan ILO) ditampilkan berdampingan agar pembaca bisa membandingkannya.</p>
  </section>
  <section class="card">
    <h2>Disclaimer</h2>
    <p>NusaData adalah situs independen dan bukan situs resmi pemerintah. Angka-angka di sini dirangkum dari publikasi resmi untuk keperluan informasi; untuk keputusan resmi, rujuk langsung ke publikasi penerbitnya. Terakhir diperbarui ${UPDATED}.</p>
  </section>`;
}

export function mountCharts(root) {
  root.querySelectorAll('canvas[data-trend]').forEach((canvas) => {
    const trend = TRENDS.find((t) => t.id === canvas.dataset.trend);
    if (trend) drawChart(canvas, trend);
  });
  const provinceCanvas = root.querySelector('#province-chart');
  if (provinceCanvas) {
    drawBar(
      provinceCanvas,
      PROVINCES.map((p) => p.name.replace('Jawa ', 'J. ').replace('Sumatera ', 'S. ').replace('Sulawesi ', 'Sul. ')),
      PROVINCES.map((p) => +(p.pop / 1000000).toFixed(1)),
      'juta jiwa',
    );
  }
}
