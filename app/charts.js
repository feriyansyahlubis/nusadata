// Grafik canvas buatan tangan untuk NusaData — tanpa library apa pun.
// Mendukung grafik batang, garis, dan batang berkelompok, dengan skala
// HiDPI agar tajam di layar retina maupun ponsel.

const TEAL = '#0f766e';
const TEAL_LIGHT = '#5eead4';
const AMBER = '#d97706';
const INK = '#173f3a';
const GRID = '#e3ded0';
const MUTED = '#6b7280';

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = rect.width || canvas.clientWidth || 600;
  const height = canvas.getAttribute('height')
    ? Number(canvas.getAttribute('height'))
    : 260;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

function niceMax(values) {
  const max = Math.max(...values);
  if (max <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(max));
  const scaled = max / power;
  const nice = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10;
  return nice * power;
}

function drawAxes(ctx, width, height, max, unit, padT = 14) {
  const padL = 52;
  const padR = 14;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = (max / steps) * i;
    const y = padT + plotH - (plotH * i) / steps;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - padR, y);
    ctx.stroke();
    ctx.fillText(v.toLocaleString('id-ID', { maximumFractionDigits: 2 }), padL - 8, y);
  }
  ctx.fillStyle = MUTED;
  ctx.textAlign = 'left';
  ctx.fillText(unit, padL, 10);
  return { padL, padR, padT, padB, plotW, plotH };
}

function drawLabels(ctx, labels, x0, step, y) {
  ctx.fillStyle = INK;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  labels.forEach((label, i) => {
    ctx.fillText(label, x0 + step * (i + 0.5), y);
  });
}

export function drawBar(canvas, labels, values, unit) {
  const { ctx, width, height } = setupCanvas(canvas);
  const max = niceMax(values);
  const a = drawAxes(ctx, width, height, max, unit);
  const step = a.plotW / labels.length;
  const barW = Math.min(46, step * 0.55);
  values.forEach((v, i) => {
    const x = a.padL + step * i + (step - barW) / 2;
    const barH = (a.plotH * v) / max;
    const y = a.padT + a.plotH - barH;
    ctx.fillStyle = i === values.length - 1 ? AMBER : TEAL;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, barH, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(v.toLocaleString('id-ID', { maximumFractionDigits: 2 }), x + barW / 2, y - 4);
  });
  drawLabels(ctx, labels, a.padL, step, a.padT + a.plotH + 8);
}

export function drawLine(canvas, labels, values, unit) {
  const { ctx, width, height } = setupCanvas(canvas);
  const max = niceMax(values);
  const min = Math.min(0, ...values) < 0 ? Math.min(...values) * 1.1 : 0;
  const range = max - min || 1;
  const a = drawAxes(ctx, width, height, max, unit);
  const step = a.plotW / (labels.length - 1 || 1);
  const px = (i) => a.padL + step * i;
  const py = (v) => a.padT + a.plotH - ((v - min) / range) * a.plotH;
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  values.forEach((v, i) => {
    if (i === 0) ctx.moveTo(px(i), py(v));
    else ctx.lineTo(px(i), py(v));
  });
  ctx.stroke();
  ctx.lineTo(px(values.length - 1), a.padT + a.plotH);
  ctx.lineTo(px(0), a.padT + a.plotH);
  ctx.closePath();
  ctx.fillStyle = 'rgba(15, 118, 110, 0.08)';
  ctx.fill();
  values.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(px(i), py(v), 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fffdf8';
    ctx.fill();
    ctx.strokeStyle = TEAL;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(v.toLocaleString('id-ID', { maximumFractionDigits: 2 }), px(i), py(v) - 8);
  });
  drawLabels(ctx, labels, a.padL - step / 2, step, a.padT + a.plotH + 8);
}

export function drawGrouped(canvas, labels, series, unit) {
  const { ctx, width, height } = setupCanvas(canvas);
  const all = series.flatMap((s) => s.values);
  const max = niceMax(all);
  // padT 26 memberi ruang antara legenda (atas) dan garis grid teratas,
  // supaya label sumbu "500" tidak menempel pada legenda.
  const a = drawAxes(ctx, width, height, max, unit, 26);
  const step = a.plotW / labels.length;
  const groupW = Math.min(72, step * 0.62);
  const barW = groupW / series.length;
  const colors = [TEAL, AMBER];
  series.forEach((s, si) => {
    s.values.forEach((v, i) => {
      const x = a.padL + step * i + (step - groupW) / 2 + si * barW;
      const barH = (a.plotH * v) / max;
      const y = a.padT + a.plotH - barH;
      ctx.fillStyle = colors[si % colors.length];
      ctx.beginPath();
      ctx.roundRect(x, y, barW - 2, barH, [3, 3, 0, 0]);
      ctx.fill();
    });
  });
  // Label nilai bertumpuk di atas tiap kelompok tahun, satu baris per seri,
  // berwarna sesuai batangnya (teal = Ekspor, amber = Impor). Label di atas
  // tiap batang langsung tidak muat: jarak antar-pusat batang hanya ~25–36px
  // sementara "291,98" butuh ~38px, jadi label berpasangan bertabrakan.
  // Seri tertinggi dilabel paling dekat dengan batangnya.
  labels.forEach((_, i) => {
    const tops = series.map((s) => a.padT + a.plotH - (a.plotH * s.values[i]) / max);
    const yTop = Math.min(...tops);
    const cx = a.padL + step * i + step / 2;
    const order = series.map((s, si) => si).sort((x, y) => series[y].values[i] - series[x].values[i]);
    ctx.font = 'bold 10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    order.forEach((si, rank) => {
      ctx.fillStyle = colors[si % colors.length];
      ctx.fillText(
        series[si].values[i].toLocaleString('id-ID', { maximumFractionDigits: 2 }),
        cx,
        yTop - 3 - rank * 14,
      );
    });
  });
  drawLabels(ctx, labels, a.padL, step, a.padT + a.plotH + 8);
  // Legenda
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  let lx = a.padL;
  series.forEach((s, si) => {
    ctx.fillStyle = colors[si % colors.length];
    ctx.fillRect(lx, 2, 12, 12);
    ctx.fillStyle = INK;
    ctx.fillText(s.name, lx + 17, 8);
    lx += 17 + ctx.measureText(s.name).width + 22;
  });
}

export function drawChart(canvas, trend) {
  if (trend.kind === 'bar') drawBar(canvas, trend.labels, trend.values, trend.unit);
  else if (trend.kind === 'grouped') drawGrouped(canvas, trend.labels, trend.series, trend.unit);
  else drawLine(canvas, trend.labels, trend.values, trend.unit);
}
