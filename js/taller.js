/* ===== Taller integrador simplificado: 5 pasos con ejemplo resuelto ===== */
const TALLER_PROCESOS = ['Despacho de pedidos en línea', 'Tostión y empaque en planta', 'Atención en tiendas', 'Compra de café verde a caficultores'];
const TALLER_MUDAS = ['Esperas', 'Transporte', 'Sobreproducción', 'Procesos innecesarios', 'Movimientos', 'Inventarios', 'Defectos'];
const TALLER_FAM = ['Calidad (Q)', 'Productividad (P)', 'Costo (C)', 'Entrega (E)', 'Seguridad (S)', 'Motivación (M)'];
const TALLER_NIV = [['est', 'Estrategia', 'Junta directiva'], ['area', 'Área', 'Jefe del área'], ['equipo', 'Equipo', 'Líder del equipo'], ['puesto', 'Puesto de trabajo', 'Persona del puesto']];

const TALLER_EJEMPLO = {
  s1: { proceso: 'Despacho de pedidos en línea', mudas: [
    { tipo: 'Esperas', desc: 'Los pedidos esperan hasta 6 horas la liberación de calidad antes de alistarse.' },
    { tipo: 'Movimientos', desc: 'El alistador recorre la bodega dos veces porque el café y los accesorios están en zonas separadas.' },
    { tipo: 'Defectos', desc: 'El 4 % de los pedidos sale incompleto y hay que reenviarlo.' },
  ] },
  s2: { ind: [
    { nombre: 'Entregas a tiempo y completas (OTIF)', fam: 'Entrega (E)', formula: 'Pedidos entregados a tiempo y completos ÷ Pedidos despachados × 100', base: '83.9', meta: '95', sent: 'up' },
    { nombre: 'Pedidos con error de alistamiento', fam: 'Calidad (Q)', formula: 'Pedidos con error ÷ Pedidos alistados × 100', base: '4', meta: '1', sent: 'down' },
    { nombre: 'Tiempo de ciclo del pedido', fam: 'Productividad (P)', formula: 'Horas desde el pago hasta el despacho ÷ Número de pedidos', base: '30', meta: '18', sent: 'down' },
  ] },
  s3: { i: '0', alcance: 'en los pedidos de la tienda en línea', resp: 'Jefe de logística', fecha: '2026-06-30', para: 'recuperar la confianza de los clientes y elevar la recompra' },
  s4: { serie: 'OTIF en línea (%)', meta: '95', veo: 'El OTIF bajó de 91 % a 84 % durante 2025 y nunca alcanzó la meta; la caída es mayor en los meses con más pedidos (noviembre y diciembre).', accion: 'Revisar el gráfico cada lunes con el equipo de despacho y eliminar primero la espera por liberación de calidad.' },
  s5: { est: { obj: 'Crecer en el canal en línea con suscripciones', meta: 'Suscriptores activos: 0 → 1.500 en 2026' },
    area: { obj: 'Logística: cumplir la promesa de entrega', meta: 'OTIF: 84 % → 95 % a junio de 2026' },
    equipo: { obj: 'Despacho: alistar pedidos sin errores', meta: 'Errores de alistamiento: 4 % → 1 % cada semana' },
    puesto: { obj: 'Alistador: verificar cada pedido con lector antes de sellar', meta: 'Pedidos verificados: 100 % por turno' } },
};
const TALLER_VACIO = () => ({
  s1: { proceso: '', mudas: [{ tipo: '', desc: '' }, { tipo: '', desc: '' }, { tipo: '', desc: '' }] },
  s2: { ind: [0, 1, 2].map(() => ({ nombre: '', fam: '', formula: '', base: '', meta: '', sent: 'up' })) },
  s3: { i: '0', alcance: '', resp: '', fecha: '', para: '' },
  s4: { serie: 'OTIF en línea (%)', meta: '95', veo: '', accion: '' },
  s5: { est: { obj: '', meta: '' }, area: { obj: '', meta: '' }, equipo: { obj: '', meta: '' }, puesto: { obj: '', meta: '' } },
});
const tClone = (o) => JSON.parse(JSON.stringify(o));
const tGet = () => { const d = TALLER_VACIO(), s = Store.get('taller2', {}); for (const k in d) if (s[k]) d[k] = s[k]; return d; };
const tNum = (v) => parseFloat(String(v ?? '').replace(',', '.'));
const tPath = (o, p) => p.split('.').reduce((a, k) => a?.[k], o);
const tSet = (o, p, v) => { const ks = p.split('.'); const last = ks.pop(); ks.reduce((a, k) => a[k], o)[last] = v; };

/* Estado de cada paso: 0 a 1 */
const tStatus = (T) => {
  const s1 = (T.s1.proceso ? .25 : 0) + T.s1.mudas.filter(m => m.tipo && m.desc.trim().length >= 10).length * .25;
  const okInd = (r) => r.nombre.trim() && r.fam && r.formula.trim() && isFinite(tNum(r.base)) && isFinite(tNum(r.meta));
  const s2 = T.s2.ind.filter(okInd).length / 3;
  const s3 = ['alcance', 'resp', 'fecha', 'para'].filter(k => String(T.s3[k] || '').trim()).length / 4 * (okInd(T.s2.ind[+T.s3.i] || {}) ? 1 : .5);
  const s4 = (T.s4.veo.trim().length >= 30 ? .5 : 0) + (T.s4.accion.trim().length >= 20 ? .5 : 0);
  const s5 = TALLER_NIV.filter(([k]) => T.s5[k].obj.trim() && /\d/.test(T.s5[k].meta)).length / 4;
  return [s1, s2, s3, s4, s5];
};

/* Calificación del taller (reemplaza la anterior) */
Auto.gradeTaller = () => {
  const T = tGet(), st = tStatus(T);
  const fams = new Set(T.s2.ind.map(r => r.fam).filter(Boolean)).size;
  const words = (t, arr) => arr.filter(w => (t || '').toLowerCase().includes(w)).length;
  const c4 = st[3] * .7 + Math.min(1, words(T.s4.veo + ' ' + T.s4.accion, ['meta', 'tendencia', 'baj', 'sub', 'mes', 'caus', 'revis', 'equipo', 'acción', 'eliminar', 'reducir']) / 3) * .3;
  const rows = [
    { n: '1 · Desperdicios del proceso', w: 15, v: st[0], tip: st[0] < 1 ? 'Elige el proceso y describe 3 desperdicios con su tipo.' : 'Completo.' },
    { n: '2 · Indicadores Q-P-C-E-S-M', w: 30, v: st[1] * .8 + Math.min(1, fams / 3) * .2, tip: st[1] < 1 ? 'Completa los 3 indicadores: nombre, familia, fórmula, línea base y meta.' : fams < 3 ? 'Usa al menos 3 familias distintas.' : 'Completo.' },
    { n: '3 · Meta SMART', w: 20, v: st[2], tip: st[2] < 1 ? 'Completa alcance, responsable, fecha y propósito.' : 'Completo.' },
    { n: '4 · Lectura del gráfico', w: 15, v: c4, tip: st[3] < 1 ? 'Escribe qué muestra el gráfico y qué acción propones.' : 'Completo.' },
    { n: '5 · Despliegue de la meta', w: 20, v: st[4], tip: st[4] < 1 ? 'Completa los 4 niveles; cada meta debe tener una cifra.' : 'Completo.' },
  ];
  rows.forEach((r, i) => { const k = 's' + (i + 1); if (JSON.stringify(T[k]) === JSON.stringify(TALLER_EJEMPLO[k])) { r.v *= .5; r.tip = 'Es igual al ejemplo: ajústalo a tu proceso.'; } });
  const total = rows.reduce((a, r) => a + r.v * r.w, 0);
  return { rows, total, nota: +(total / 100 * 5).toFixed(1) };
};

/* Resumen imprimible (taller y portafolio) */
Lab.tallerResumen = () => {
  const T = tGet(); const i = T.s2.ind; const p = T.s3, r = i[+p.i] || {};
  const v = (x) => esc(x || '—');
  return `<div class="card t-sum">
  <h3>Proceso analizado: ${v(T.s1.proceso)}</h3>
  <p class="small"><strong>Desperdicios:</strong> ${T.s1.mudas.filter(m => m.tipo || m.desc).map(m => `${v(m.tipo)}: ${v(m.desc)}`).join(' · ') || '—'}</p>
  <div class="table-wrap"><table class="small"><tr><th>Indicador</th><th>Familia</th><th>Fórmula</th><th>Línea base</th><th>Meta</th></tr>${i.map(x => `<tr><td>${v(x.nombre)}</td><td>${v(x.fam)}</td><td>${v(x.formula)}</td><td>${v(x.base)}</td><td>${v(x.meta)} ${x.sent === 'down' ? '↓' : '↑'}</td></tr>`).join('')}</table></div>
  <p class="small"><strong>Meta SMART:</strong> ${esc(tSmart(T))}</p>
  <p class="small"><strong>Lectura del gráfico (${v(T.s4.serie)}):</strong> ${v(T.s4.veo)} <strong>Acción:</strong> ${v(T.s4.accion)}</p>
  <p class="small"><strong>Despliegue:</strong> ${TALLER_NIV.map(([k, n]) => `${n}: ${v(T.s5[k].obj)} (${v(T.s5[k].meta)})`).join(' → ')}</p></div>`;
};
const tSmart = (T) => {
  const r = T.s2.ind[+T.s3.i] || {}; const p = T.s3;
  const verbo = r.sent === 'down' ? 'Reducir' : 'Aumentar';
  const f = p.fecha ? new Date(p.fecha + 'T00:00').toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' }) : '[fecha]';
  return `${verbo} ${r.nombre ? r.nombre.charAt(0).toLowerCase() + r.nombre.slice(1) : '[indicador]'} ${p.alcance || '[alcance]'} de ${r.base || '[línea base]'} a ${r.meta || '[meta]'} antes del ${f}, para ${p.para || '[propósito]'}. Responsable: ${p.resp || '[responsable]'}.`;
};

/* ---------- Página del taller ---------- */
Lab.taller = (el) => {
  const T = tGet(); const EX = TALLER_EJEMPLO;
  const save = () => Store.set('taller2', T);
  const opt = (arr, cur, ph) => `<option value="">${ph}</option>` + arr.map(x => `<option ${x === cur ? 'selected' : ''}>${x}</option>`).join('');
  const inp = (k, ph, type = 'text') => `<input type="${type}" data-t="${k}" value="${esc(tPath(T, k) ?? '')}" placeholder="${esc(ph)}">`;
  const exBox = (step, html) => `<aside class="t-ex"><div class="flex-between"><span class="t-ex-h">Ejemplo resuelto</span><button class="btn ghost sm" data-use="${step}">Usar este ejemplo</button></div>${html}</aside>`;
  const step = (n, title, task, form, ex) => `<section class="t-step" id="tStep${n}"><div class="t-step-h"><span class="t-n">${n}</span><div><h2>${title}</h2><p class="t-task">${task}</p></div><span class="t-st" data-st="${n}"></span></div>
    <div class="t-grid"><div class="t-form">${form}</div>${ex}</div></section>`;
  const exI = EX.s2.ind;

  el.innerHTML = `<div class="kicker">Herramienta</div><h1>Taller integrador</h1>
  <div class="card t-case"><div><strong>Caso: Nubalia Tostadores S.A.S.</strong> <span class="tag">empresa ficticia</span>
    <p class="small" style="margin:.4em 0 0">Tostadora de café de Medellín con tiendas propias, tienda en línea y clientes corporativos. Problema principal: el canal en línea crece, pero las entregas a tiempo caen y los clientes no vuelven a comprar.</p></div>
    <details class="small"><summary>Ver el caso completo y los datos 2025</summary>${CASE_HTML}
    <div class="table-wrap"><table class="small"><tr><th>Indicador</th>${CASE.meses.map(m => `<th>${m}</th>`).join('')}</tr>${Object.entries(CASE.series).map(([n, d]) => `<tr><td><strong>${n}</strong></td>${d.map(v => `<td>${fmt(v, 1)}</td>`).join('')}</tr>`).join('')}</table></div></details></div>

  <div class="t-howto"><strong>Cómo se hace:</strong> son 5 pasos cortos. En cada paso completa los campos; junto a ellos hay un ejemplo resuelto (despacho de pedidos en línea) que sirve de modelo; si lo necesitas, pulsa “Usar este ejemplo” y ajústalo a tu proceso. Todo se guarda automáticamente.</div>
  <div class="t-prog" id="tProg"></div>

  ${step(1, 'Elegir un proceso y ver sus desperdicios', 'Selecciona un proceso de Nubalia y escribe 3 desperdicios que observas en él.',
    `<label>Proceso</label><select data-t="s1.proceso">${opt(TALLER_PROCESOS, T.s1.proceso, 'Selecciona un proceso…')}</select>
     ${T.s1.mudas.map((m, i) => `<div class="t-row"><div style="flex:0 0 190px"><label>Desperdicio ${i + 1}</label><select data-t="s1.mudas.${i}.tipo">${opt(TALLER_MUDAS, m.tipo, 'Tipo…')}</select></div><div style="flex:1"><label>¿Qué pasa?</label>${inp(`s1.mudas.${i}.desc`, 'Describe lo que observas')}</div></div>`).join('')}`,
    exBox(1, `<p class="small"><strong>Proceso:</strong> ${EX.s1.proceso}</p><ul class="small">${EX.s1.mudas.map(m => `<li><strong>${m.tipo}:</strong> ${m.desc}</li>`).join('')}</ul>`))}

  ${step(2, 'Definir 3 indicadores', 'Para el proceso elegido, define 3 indicadores de familias distintas, con su fórmula, la situación actual (línea base) y la meta.',
    T.s2.ind.map((r, i) => `<div class="t-ind"><div class="t-row"><div style="flex:2"><label>Indicador ${i + 1}</label>${inp(`s2.ind.${i}.nombre`, 'Nombre del indicador')}</div><div><label>Familia</label><select data-t="s2.ind.${i}.fam">${opt(TALLER_FAM, r.fam, 'Familia…')}</select></div></div>
      <label>Fórmula</label>${inp(`s2.ind.${i}.formula`, 'Ej.: A ÷ B × 100')}
      <div class="t-row"><div><label>Línea base</label>${inp(`s2.ind.${i}.base`, 'Hoy', 'number')}</div><div><label>Meta</label>${inp(`s2.ind.${i}.meta`, 'Objetivo', 'number')}</div><div><label>Sentido</label><select data-t="s2.ind.${i}.sent"><option value="up" ${r.sent !== 'down' ? 'selected' : ''}>↑ Subir</option><option value="down" ${r.sent === 'down' ? 'selected' : ''}>↓ Bajar</option></select></div><div class="t-gap" data-gap="${i}"></div></div></div>`).join(''),
    exBox(2, exI.map(r => `<p class="small"><strong>${r.nombre}</strong> <span class="tag">${r.fam}</span><br>${r.formula}<br>Hoy ${fmt(tNum(r.base), 1)} → meta ${r.meta} ${r.sent === 'down' ? '↓' : '↑'}</p>`).join('')))}

  ${step(3, 'Redactar la meta SMART', 'Elige el indicador más importante y completa los datos; la meta se redacta sola.',
    `<div class="t-row"><div style="flex:2"><label>Indicador principal</label><select data-t="s3.i">${T.s2.ind.map((r, i) => `<option value="${i}" ${String(i) === String(T.s3.i) ? 'selected' : ''}>${esc(r.nombre || 'Indicador ' + (i + 1))}</option>`).join('')}</select></div><div><label>Fecha límite</label>${inp('s3.fecha', '', 'date')}</div></div>
     <div class="t-row"><div style="flex:1"><label>Alcance (dónde)</label>${inp('s3.alcance', 'Ej.: en los pedidos de la tienda en línea')}</div><div style="flex:1"><label>Responsable</label>${inp('s3.resp', 'Ej.: Jefe de logística')}</div></div>
     <label>Para qué</label>${inp('s3.para', 'Ej.: recuperar la confianza de los clientes')}
     <div class="t-out" id="tSmart"></div>`,
    exBox(3, `<p class="small">${esc(tSmart(EX))}</p><p class="small muted">Específica (qué, dónde, quién), medible (de 83,9 a 95), alcanzable, relevante (para qué) y con plazo (fecha).</p>`))}

  ${step(4, 'Leer el gráfico del indicador', 'Selecciona la serie del caso más relacionada con tu proceso, revisa el gráfico frente a la meta y responde dos preguntas.',
    `<div class="t-row"><div style="flex:2"><label>Serie del caso (datos 2025)</label><select data-t="s4.serie">${Object.keys(CASE.series).map(s => `<option ${s === T.s4.serie ? 'selected' : ''}>${s}</option>`).join('')}</select></div><div><label>Meta</label>${inp('s4.meta', 'Meta', 'number')}</div></div>
     <div id="tChart"></div>
     <label>¿Qué muestra el gráfico?</label><textarea data-t="s4.veo" rows="2" placeholder="Tendencia, cumplimiento de la meta, meses críticos…">${esc(T.s4.veo)}</textarea>
     <label>¿Qué acción propones?</label><textarea data-t="s4.accion" rows="2" placeholder="Una acción concreta y quién la hace">${esc(T.s4.accion)}</textarea>`,
    exBox(4, `<p class="small"><strong>Serie:</strong> ${EX.s4.serie} · meta ${EX.s4.meta} %</p><p class="small"><strong>Qué muestra:</strong> ${EX.s4.veo}</p><p class="small"><strong>Acción:</strong> ${EX.s4.accion}</p>`))}

  ${step(5, 'Desplegar la meta hasta el puesto de trabajo', 'Conecta la estrategia con la acción diaria: en cada nivel escribe qué se busca y su indicador con meta (con cifra).',
    `<div class="t-casc">${TALLER_NIV.map(([k, n, who], j) => `<div class="t-lvl"><div class="t-lvl-h">${n} <span class="muted small">· ${who}</span></div>${inp(`s5.${k}.obj`, '¿Qué se busca?')}${inp(`s5.${k}.meta`, 'Indicador y meta (con cifra)')}</div>${j < 3 ? '<div class="t-arrow" aria-hidden="true">↓</div>' : ''}`).join('')}</div>`,
    exBox(5, `<ol class="small t-exl">${TALLER_NIV.map(([k, n]) => `<li><strong>${n}:</strong> ${EX.s5[k].obj}<br><span class="muted">${EX.s5[k].meta}</span></li>`).join('')}</ol>`))}

  <section class="t-step t-final"><div class="t-step-h"><span class="t-n">✓</span><div><h2>Ficha final del taller</h2><p class="t-task">Se arma automáticamente con tus respuestas. Imprímela o guárdala en PDF para entregarla; también queda en <a href="#/portafolio">Mi portafolio</a>.</p></div></div>
    <div id="tSum"></div>
    <div class="btns no-print"><button class="btn" id="tPrint">Imprimir / guardar PDF</button><button class="btn ghost" data-use="all">Cargar el ejemplo completo</button><button class="btn danger" id="tClear">Borrar mis respuestas</button></div>
    <div id="tGrade"></div></section>`;

  const refresh = () => {
    const st = tStatus(T);
    $('#tProg', el).innerHTML = ['Desperdicios', 'Indicadores', 'Meta SMART', 'Gráfico', 'Despliegue'].map((n, i) => `<a href="#/taller" data-go="${i + 1}" class="${st[i] >= 1 ? 'ok' : st[i] > 0 ? 'mid' : ''}"><b>${st[i] >= 1 ? '✓' : i + 1}</b> ${n}</a>`).join('');
    $$('[data-st]', el).forEach(s => { const v = st[+s.dataset.st - 1]; s.textContent = v >= 1 ? 'Completo' : v > 0 ? 'En curso' : 'Pendiente'; s.className = 't-st ' + (v >= 1 ? 'ok' : v > 0 ? 'mid' : ''); });
    T.s2.ind.forEach((r, i) => { const b = tNum(r.base), m = tNum(r.meta); const g = $(`[data-gap="${i}"]`, el); if (g) g.innerHTML = isFinite(b) && isFinite(m) && b !== 0 ? `<span class="small muted">Brecha</span><br><strong>${fmt(Math.abs(m - b), 1)}</strong> <span class="small">(${pct(Math.abs(m - b) / Math.abs(b), 0)})</span>` : ''; });
    $('#tSmart', el).innerHTML = `<strong>Meta redactada:</strong> ${esc(tSmart(T))}`;
    const d = CASE.series[T.s4.serie] || []; const meta = tNum(T.s4.meta);
    $('#tChart', el).innerHTML = lineChart({ labels: CASE.meses, series: [{ name: T.s4.serie, data: d, color: '#0a7690' }], hlines: isFinite(meta) ? [{ y: meta, color: '#b8912f', label: 'Meta ' + T.s4.meta, dash: true }] : [], h: 230 });
    $('#tSum', el).innerHTML = Lab.tallerResumen();
    $('#tGrade', el).innerHTML = Auto.gradeHTML();
    if (st.every(v => v >= 1) && Auto.gradeTaller().total >= 70 && !Progress.has('taller')) { Progress.mark('taller'); toast('Taller completo'); }
  };
  const update = (e) => {
    const k = e.target.dataset.t; if (!k) return;
    tSet(T, k, e.target.value);
    if (k === 's4.serie') { const m = { 'OTIF en línea (%)': 95, 'Recompra a 90 días (%)': 35, 'NPS tiendas': 50, 'Merma en tiendas (%)': 2, 'Margen bruto (%)': 41 }[e.target.value]; T.s4.meta = m != null ? String(m) : ''; $('[data-t="s4.meta"]', el).value = T.s4.meta; }
    if (/^s2\.ind\.\d\.nombre$/.test(k)) $('[data-t="s3.i"]', el).innerHTML = T.s2.ind.map((r, i) => `<option value="${i}" ${String(i) === String(T.s3.i) ? 'selected' : ''}>${esc(r.nombre || 'Indicador ' + (i + 1))}</option>`).join('');
    save(); refresh();
  };
  el.addEventListener('input', update); el.addEventListener('change', update);
  el.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]'); if (go) { e.preventDefault(); $('#tStep' + go.dataset.go, el).scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const u = e.target.closest('[data-use]');
    if (u) { const s = u.dataset.use; if (s === 'all') Object.assign(T, tClone(EX)); else T['s' + s] = tClone(EX['s' + s]); save(); const y = window.scrollY; const n = el.cloneNode(false); el.replaceWith(n); Lab.taller(n); window.scrollTo(0, y); toast('Ejemplo cargado: ajústalo a tu análisis'); return; }
    if (e.target.id === 'tPrint') window.print();
    if (e.target.id === 'tClear' && confirm('¿Borrar todas las respuestas del taller?')) { Object.assign(T, TALLER_VACIO()); save(); const n = el.cloneNode(false); el.replaceWith(n); Lab.taller(n); }
  });
  refresh();
};
