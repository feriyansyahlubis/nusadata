// Router hash + interaktivitas NusaData: lima rute, sortir provinsi,
// pencarian dan filter tabel data, serta unduh CSV dari baris yang tampil.
import { TABLE_ROWS, PROVINCES } from './data.js';
import { renderHome, renderTrends, renderProvinces, renderData, renderAbout, mountCharts, provinceRows, dataRows } from './views.js';

const view = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.site-nav a')];

const TITLES = {
  '/': 'NusaData — Indonesia dalam angka',
  '/tren': 'Tren & Pertumbuhan — NusaData',
  '/provinsi': 'Provinsi — NusaData',
  '/data': 'Tabel Data — NusaData',
  '/tentang': 'Tentang & Sumber — NusaData',
};

let provinceSort = { key: 'pop', dir: 'desc' };
let dataSort = { key: null, dir: 'desc' };

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const path = hash.startsWith('/') ? hash : '/' + hash;
  document.title = TITLES[path] || TITLES['/'];
  navLinks.forEach((a) => {
    const target = a.getAttribute('href').slice(1) || '/';
    a.setAttribute('aria-current', target === path ? 'page' : 'false');
  });
  if (path === '/tren') view.innerHTML = renderTrends();
  else if (path === '/provinsi') view.innerHTML = renderProvinces(provinceSort.key, provinceSort.dir);
  else if (path === '/data') {
    view.innerHTML = renderData(dataSort);
    wireDataPage();
  } else if (path === '/tentang') view.innerHTML = renderAbout();
  else view.innerHTML = renderHome();
  mountCharts(view);
  window.scrollTo(0, 0);
}

function visibleRows() {
  const q = (document.getElementById('data-search').value || '').trim().toLowerCase();
  const cat = document.getElementById('data-category').value;
  const rows = TABLE_ROWS.filter((r) => {
    const matchesQuery = !q || r.join(' ').toLowerCase().includes(q);
    const matchesCat = !cat || r[0] === cat;
    return matchesQuery && matchesCat;
  });
  // Sortir diterapkan di atas hasil cari/filter yang sedang tampil.
  // Kolom Nilai tidak diurutkan: satuannya campur (%, Rp, US$), jadi
  // pengurutan angka antar-baris tidak bermakna.
  if (dataSort.key === 'tahun') {
    rows.sort((a, b) => (dataSort.dir === 'asc' ? +a[3] - +b[3] : +b[3] - +a[3]));
  } else if (dataSort.key === 'indikator') {
    rows.sort((a, b) =>
      dataSort.dir === 'asc' ? a[1].localeCompare(b[1], 'id') : b[1].localeCompare(a[1], 'id'),
    );
  }
  return rows;
}

function refreshDataTable() {
  const rows = visibleRows();
  document.querySelector('#data-table tbody').innerHTML = dataRows(rows);
  document.getElementById('data-count').textContent =
    `Menampilkan ${rows.length} dari ${TABLE_ROWS.length} indikator.`;
}

function csvEscape(cell) {
  const text = String(cell);
  return /[",\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
}

function downloadCsv() {
  const header = ['Kategori', 'Indikator', 'Nilai', 'Tahun', 'Sumber'];
  const lines = [header, ...visibleRows()].map((r) => r.map(csvEscape).join(','));
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'nusadata-indikator.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function wireDataPage() {
  document.getElementById('data-search').addEventListener('input', refreshDataTable);
  document.getElementById('data-category').addEventListener('change', refreshDataTable);
  document.getElementById('data-download').addEventListener('click', downloadCsv);
}

view.addEventListener('click', (event) => {
  const button = event.target.closest('button.sort');
  if (!button) return;
  // Sortir tabel Data (Tahun / Indikator) — terpisah dari sortir provinsi.
  if (button.dataset.dataSort) {
    const key = button.dataset.dataSort;
    if (dataSort.key === key) {
      dataSort.dir = dataSort.dir === 'desc' ? 'asc' : 'desc';
    } else {
      dataSort = { key, dir: key === 'tahun' ? 'desc' : 'asc' };
    }
    refreshDataTable();
    document.querySelectorAll('#data-table button.sort').forEach((h) => {
      const label = h.textContent.replace(/ [↑↓]$/, '');
      h.textContent = label + (h.dataset.dataSort === key ? (dataSort.dir === 'desc' ? ' ↓' : ' ↑') : '');
      const th = h.closest('th');
      if (th) {
        if (h.dataset.dataSort === key) th.setAttribute('aria-sort', dataSort.dir === 'desc' ? 'descending' : 'ascending');
        else th.removeAttribute('aria-sort');
      }
    });
    return;
  }
  const key = button.dataset.sort;
  if (provinceSort.key === key) {
    provinceSort.dir = provinceSort.dir === 'desc' ? 'asc' : 'desc';
  } else {
    provinceSort = { key, dir: 'desc' };
  }
  const sorted = [...PROVINCES].sort((a, b) =>
    provinceSort.dir === 'asc' ? a[key] - b[key] : b[key] - a[key],
  );
  document.querySelector('#province-table tbody').innerHTML = provinceRows(sorted);
  const headers = document.querySelectorAll('#province-table button.sort');
  headers.forEach((h) => {
    const label = h.textContent.replace(/ [↑↓]$/, '');
    h.textContent = label + (h.dataset.sort === key ? (provinceSort.dir === 'desc' ? ' ↓' : ' ↑') : '');
  });
});

window.addEventListener('hashchange', route);
route();
