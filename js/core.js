/* ===== Utilidades núcleo ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n, d = 2) => (isFinite(n) ? Number(n).toLocaleString('es-CO', { maximumFractionDigits: d, minimumFractionDigits: 0 }) : '—');
const pct = (n, d = 1) => (isFinite(n) ? fmt(n * 100, d) + ' %' : '—');
const money = (n) => (isFinite(n) ? '$ ' + Number(n).toLocaleString('es-CO', { maximumFractionDigits: 0 }) : '—');

const Store = {
  k: (key) => 'igp_v1_' + key,
  get(key, def) { try { const v = localStorage.getItem(this.k(key)); return v == null ? def : JSON.parse(v); } catch (e) { return def; } },
  set(key, val) { try { localStorage.setItem(this.k(key), JSON.stringify(val)); } catch (e) { /* almacenamiento no disponible */ } },
  del(key) { try { localStorage.removeItem(this.k(key)); } catch (e) { } },
  all() {
    const out = {};
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('igp_v1_')) out[k.slice(7)] = JSON.parse(localStorage.getItem(k)); } } catch (e) { }
    return out;
  }
};

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2400);
}

function download(filename, text, type = 'application/json') {
  const blob = new Blob([text], { type: type + ';charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 200);
}

/* ===== Progreso ===== */
const Progress = {
  get() { return Store.get('progress', {}); },
  mark(id) { const p = this.get(); if (!p[id]) { p[id] = Date.now(); Store.set('progress', p); updateGlobalProgress(); } },
  has(id) { return !!this.get()[id]; },
  items() {
    const ids = [];
    (typeof Practice !== 'undefined' ? Practice.ROUTE : ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7']).forEach(k => ids.push(`${k}:practica`, `${k}:quiz`));
    ids.push('disenador', 'taller', 'evaluacion');
    return ids;
  }
};
function updateGlobalProgress() {
  const ids = Progress.items(); const p = Progress.get();
  const done = ids.filter(i => p[i]).length; const v = Math.round(done / ids.length * 100);
  const bar = $('#globalBar'); if (bar) bar.style.width = v + '%';
  const t = $('#globalPct'); if (t) t.textContent = v + '%';
  $$('.sidebar a[data-route]').forEach(a => {
    const r = a.dataset.route;
    let d = false;
    if (typeof MODULES !== 'undefined' && MODULES[r]) d = ['practica', 'quiz'].every(s => p[`${r}:${s}`]);
    else d = !!p[r];
    a.classList.toggle('done', d);
  });
}

/* ===== Motor de quiz ===== */
function renderQuiz(container, quizId, questions, opts = {}) {
  const state = { answers: {} };
  container.innerHTML = questions.map((q, i) => `
    <div class="q" data-i="${i}">
      <h4>${i + 1}. ${q.q}</h4>
      ${q.o.map((o, j) => `<button class="opt" data-j="${j}">${o}</button>`).join('')}
      <div class="exp">${q.e || ''}</div>
    </div>`).join('') + `<div class="btns"><button class="btn accent" data-act="grade">Calificar</button><button class="btn ghost" data-act="reset">Reintentar</button></div><div class="score-holder"></div>`;
  container.onclick = (ev) => {
    const opt = ev.target.closest('.opt');
    if (opt) {
      const qd = opt.closest('.q'); if (qd.classList.contains('answered')) return;
      $$('.opt', qd).forEach(o => o.classList.remove('sel')); opt.classList.add('sel');
      state.answers[qd.dataset.i] = +opt.dataset.j; return;
    }
    const act = ev.target.closest('[data-act]'); if (!act) return;
    if (act.dataset.act === 'grade') {
      let ok = 0;
      questions.forEach((q, i) => {
        const qd = container.querySelector(`.q[data-i="${i}"]`); qd.classList.add('answered');
        const a = state.answers[i];
        $$('.opt', qd).forEach((o, j) => { if (j === q.a) o.classList.add('right'); else if (j === a) o.classList.add('wrong'); });
        if (a === q.a) ok++;
      });
      const score = ok / questions.length;
      const best = Math.max(Store.get('quiz_' + quizId, 0), score); Store.set('quiz_' + quizId, best);
      const pass = score >= (opts.pass ?? 0.7);
      if (pass && opts.progressId) Progress.mark(opts.progressId);
      if (pass && window.Learn) Learn.celebrate(); else if (!pass) document.dispatchEvent(new CustomEvent('learn-wrong'));
      container.querySelector('.score-holder').innerHTML = `<div class="score-box">Resultado: <strong>${ok}/${questions.length}</strong> (${Math.round(score * 100)} %) · ${pass ? '✅ ¡Aprobado! Revisa las explicaciones para afianzar.' : '🔁 Repasa la tarjeta clave de la práctica y reintenta (mínimo 70 %).'}</div>`;
      if (opts.onGrade) opts.onGrade(score, ok);
      container.querySelector('.score-holder').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    if (act.dataset.act === 'reset') renderQuiz(container, quizId, opts.reshuffle ? opts.reshuffle() : questions, opts);
  };
}

/* ===== Juego de clasificación (seleccionar tarjeta y luego categoría) ===== */
function renderSorter(container, cfg) {
  // cfg: {items:[{t, c, why}], bins:[{id, name, desc}], onDone}
  let items = shuffle(cfg.items.map((x, i) => ({ ...x, id: i })));
  let sel = null; let placed = {}; let errors = 0;
  function draw() {
    const pending = items.filter(i => placed[i.id] == null);
    container.innerHTML = `
      <p class="small muted">Haz clic en una tarjeta y luego en la categoría correcta. Errores: <strong>${errors}</strong> · Pendientes: <strong>${pending.length}</strong></p>
      <div class="chips">${pending.map(i => `<div class="chip ${sel === i.id ? 'sel' : ''}" data-id="${i.id}">${i.t}</div>`).join('') || '<em>¡Todas clasificadas! 🎉</em>'}</div>
      <div class="bins">${cfg.bins.map(b => `<div class="bin" data-bin="${b.id}"><h5>${b.name}</h5><div class="small muted">${b.desc || ''}</div>
        <div class="chips">${items.filter(i => placed[i.id] === b.id).map(i => `<div class="chip ok" title="${esc(i.why || '')}">${i.t}</div>`).join('')}</div></div>`).join('')}</div>
      <div class="sorter-msg"></div>
      <div class="btns"><button class="btn ghost sm" data-reset>Reiniciar</button></div>`;
  }
  container.onclick = (ev) => {
    if (ev.target.closest('[data-reset]')) { placed = {}; errors = 0; sel = null; items = shuffle(items); draw(); return; }
    const chip = ev.target.closest('.chip[data-id]');
    if (chip) { sel = +chip.dataset.id; draw(); return; }
    const bin = ev.target.closest('.bin');
    if (bin && sel != null) {
      const it = items.find(i => i.id === sel);
      if (it.c === bin.dataset.bin) {
        placed[sel] = it.c; sel = null; draw();
        if (it.why) container.querySelector('.sorter-msg').innerHTML = `<div class="callout"><strong>✔ Correcto</strong>${it.why}</div>`;
        if (Object.keys(placed).length === items.length) {
          container.querySelector('.sorter-msg').innerHTML += `<div class="callout amber"><strong>Completado</strong>Terminaste con ${errors} error(es).</div>`;
          cfg.onDone && cfg.onDone(errors);
          container.dispatchEvent(new CustomEvent('activity-done', { bubbles: true }));
        }
      } else {
        errors++; const id = sel; draw(); document.dispatchEvent(new CustomEvent('learn-wrong'));
        const c = container.querySelector(`.chip[data-id="${id}"]`); if (c) { c.classList.add('no', 'sel'); }
        sel = id;
        container.querySelector('.sorter-msg').innerHTML = `<div class="callout red"><strong>Revisa</strong>“${it.t}” no pertenece a esa categoría. Piensa de nuevo en la definición.</div>`;
      }
    }
  };
  draw();
}
function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[b[i], b[j]] = [b[j], b[i]]; } return b; }

/* ===== Gráfico de líneas SVG ===== */
function lineChart(opts) {
  // opts: {labels, series:[{name,data,color,dash}], bands:[{from,to,color}], hlines:[{y,color,label,dash}], w,h, yfmt}
  const W = opts.w || 760, H = opts.h || 300, P = { l: 56, r: 18, t: 18, b: 38 };
  const all = [];
  opts.series.forEach(s => s.data.forEach(v => isFinite(v) && all.push(v)));
  (opts.hlines || []).forEach(h => isFinite(h.y) && all.push(h.y));
  if (!all.length) return `<svg class="chart" viewBox="0 0 ${W} ${H}"><text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="#888">Sin datos</text></svg>`;
  let min = Math.min(...all), max = Math.max(...all);
  if (opts.yMin != null) min = Math.min(min, opts.yMin);
  if (min === max) { min -= 1; max += 1; }
  const pad = (max - min) * 0.08; min -= pad; max += pad;
  const n = opts.labels.length;
  const x = i => P.l + (n === 1 ? (W - P.l - P.r) / 2 : i * (W - P.l - P.r) / (n - 1));
  const y = v => P.t + (1 - (v - min) / (max - min)) * (H - P.t - P.b);
  const yf = opts.yfmt || (v => fmt(v, 1));
  let g = '';
  (opts.bands || []).forEach(b => { const y1 = y(Math.min(max, b.to)), y2 = y(Math.max(min, b.from)); if (y2 > y1) g += `<rect x="${P.l}" y="${y1}" width="${W - P.l - P.r}" height="${y2 - y1}" fill="${b.color}" />`; });
  for (let k = 0; k <= 4; k++) { const v = min + (max - min) * k / 4; g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}" stroke="#eee"/><text x="${P.l - 6}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="#5c677d">${yf(v)}</text>`; }
  const step = Math.ceil(n / 12);
  opts.labels.forEach((l, i) => { if (i % step === 0) g += `<text x="${x(i)}" y="${H - 14}" font-size="11" text-anchor="middle" fill="#5c677d">${esc(l)}</text>`; });
  (opts.hlines || []).forEach(h => { if (!isFinite(h.y)) return; g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(h.y)}" y2="${y(h.y)}" stroke="${h.color}" stroke-width="1.6" ${h.dash ? 'stroke-dasharray="6 4"' : ''}/><text x="${W - P.r - 4}" y="${y(h.y) - 5}" font-size="11" text-anchor="end" fill="${h.color}" font-weight="600">${esc(h.label || '')}</text>`; });
  opts.series.forEach(s => {
    const pts = s.data.map((v, i) => isFinite(v) ? `${x(i)},${y(v)}` : null).filter(Boolean);
    g += `<polyline fill="none" stroke="${s.color}" stroke-width="2.4" points="${pts.join(' ')}" ${s.dash ? 'stroke-dasharray="5 4"' : ''}/>`;
    if (!s.dash) s.data.forEach((v, i) => { if (isFinite(v)) g += `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${(s.pointColors && s.pointColors[i]) || s.color}" stroke="#fff" stroke-width="1.5"><title>${esc(opts.labels[i])}: ${yf(v)}</title></circle>`; });
  });
  const legend = opts.series.filter(s => s.name).map((s, i) => `<g transform="translate(${P.l + 10 + i * 150},${P.t + 4})"><rect width="12" height="4" y="4" fill="${s.color}"/><text x="18" y="10" font-size="11" fill="#33415c">${esc(s.name)}</text></g>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">${g}${legend}</svg>`;
}

/* Semáforo según sentido del indicador */
function semaforo(valor, meta, sentido = 'up', tolerancia = 0.1) {
  if (!isFinite(valor) || !isFinite(meta)) return { c: 'n', t: 'Sin datos' };
  let cumpl;
  if (sentido === 'up') cumpl = meta === 0 ? (valor >= 0 ? 1 : 0) : valor / meta;
  else cumpl = valor === 0 ? 1.5 : meta / valor;
  if (cumpl >= 1) return { c: 'g', t: 'En meta', cumpl };
  if (cumpl >= 1 - tolerancia) return { c: 'y', t: 'Alerta', cumpl };
  return { c: 'r', t: 'Crítico', cumpl };
}
const semHTML = (s) => `<span class="sem ${s.c}"><i></i>${s.t}</span>`;
