/* ===== Laboratorio: diseñador de KPI, mapa estratégico, taller, portafolio, evaluación ===== */
const Lab = {};

/* ---------- Caso Nubalia ---------- */
const CASE = {
  meses: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  series: {
    'Ventas totales ($ millones)': [612, 598, 655, 640, 702, 688, 671, 705, 690, 735, 768, 936],
    'Pedidos en línea': [1820, 1760, 1990, 2050, 2240, 2180, 2210, 2390, 2350, 2520, 2780, 3610],
    'OTIF en línea (%)': [91.2, 90.5, 89.8, 90.6, 88.1, 87.4, 88.0, 86.9, 87.5, 86.2, 85.8, 83.9],
    'Recompra a 90 días (%)': [23, 22, 24, 21, 22, 23, 22, 21, 23, 22, 24, 22],
    'NPS tiendas': [44, 41, 46, 43, 40, 42, 45, 39, 41, 43, 40, 42],
    'Merma en tiendas (%)': [3.1, 3.4, 2.9, 3.3, 3.0, 3.6, 3.2, 3.5, 3.1, 3.4, 3.3, 3.0],
    'Margen bruto (%)': [41.5, 40.8, 41.2, 40.1, 39.6, 39.9, 38.7, 38.9, 38.2, 38.5, 37.9, 38.8],
  }
};
const CASE_HTML = `
<div class="grid g2">
<div>
<div class="callout small" style="margin-top:0"><strong>Caso ficticio con fines académicos</strong>Nubalia Tostadores S.A.S., sus cifras y su estrategia fueron creados para este curso. No representan a ninguna empresa real; cualquier parecido es coincidencia. Los datos mensuales son simulados.</div>
<p><strong>Nubalia Tostadores S.A.S.</strong> es una empresa familiar fundada en 2012 en Medellín. Compra café verde a 140 caficultores del suroeste antioqueño, lo tuesta en su planta de Itagüí y lo vende por tres canales: <strong>6 tiendas propias</strong> (bebidas y café empacado), <strong>tienda en línea</strong> con despachos a todo el país y <strong>clientes corporativos</strong> (oficinas y hoteles). Tiene 118 empleados y vendió cerca de $8.400 millones en 2025.</p>
<p>La junta directiva aprobó para 2026 una estrategia de tres frentes: crecer en el canal en línea con un modelo de suscripción, fortalecer la experiencia en tiendas y proteger la rentabilidad, mientras se mantiene la relación de comercio justo con los caficultores.</p>
</div>
<div class="card" style="background:var(--hl-l);border-color:#f3d69a">
<h3>Situación que preocupa a la gerencia</h3>
<ul class="small">
<li>El canal en línea crece rápido, pero el <strong>OTIF</strong> cae y aumentan los reclamos.</li>
<li>La <strong>recompra a 90 días</strong> está estancada cerca del 22 %.</li>
<li>El <strong>margen bruto</strong> baja por el alza del café verde y los descuentos.</li>
<li>La rotación de baristas fue de 45 % en 2025.</li>
<li>Cada área reporta “sus” 15–20 indicadores en Excel; nadie sabe cuáles son clave.</li>
<li>La evaluación de desempeño es anual y se percibe como un trámite.</li>
</ul>
</div>
</div>`;

/* ---------- Diseñador de KPI ---------- */
const KPI_STEPS = [
  { t: '1. Contexto', f: [
    ['empresa', 'Empresa / unidad de negocio', 'text', 'Nubalia Tostadores S.A.S.'],
    ['objetivo', 'Objetivo estratégico al que responde', 'text', 'Ej.: Garantizar una entrega confiable en el canal en línea'],
    ['persp', 'Perspectiva (CMI)', 'select', ['Financiera', 'Clientes', 'Procesos internos', 'Aprendizaje y crecimiento']],
    ['fce', 'Factor crítico de éxito', 'text', 'Ej.: Cumplir la promesa de entrega'],
    ['proceso', 'Proceso / área responsable', 'text', 'Ej.: Logística y despachos'],
  ]},
  { t: '2. Definición', f: [
    ['nombre', 'Nombre del indicador', 'text', 'Ej.: Porcentaje de pedidos en línea entregados a tiempo y completos (OTIF)'],
    ['codigo', 'Código', 'text', 'Ej.: LOG-01'],
    ['desc', 'Descripción: qué mide y para qué', 'textarea', 'Ej.: Mide la proporción de pedidos que llegan en la fecha prometida y con todos los productos, para mejorar la experiencia y la recompra.'],
    ['dim', 'Dimensión del desempeño', 'select', ['Eficacia', 'Eficiencia', 'Efectividad', 'Calidad', 'Productividad', 'Economía']],
    ['temp', 'Temporalidad', 'select', ['Rezagado (resultado)', 'Adelantado (impulsor)']],
    ['nivel', 'Nivel', 'select', ['Estratégico', 'Táctico', 'Operativo']],
  ]},
  { t: '3. Cálculo', f: [
    ['num', 'Numerador (variable 1)', 'text', 'Ej.: Pedidos entregados a tiempo y completos en el mes'],
    ['den', 'Denominador (variable 2) — vacío si es valor absoluto', 'text', 'Ej.: Pedidos totales despachados en el mes'],
    ['mult', 'Factor', 'select', ['× 100 (porcentaje)', '× 1 (razón / valor)', '× 1.000', '× 1.000.000 (PPM)']],
    ['unidad', 'Unidad de medida', 'text', 'Ej.: %'],
    ['sentido', 'Sentido', 'select', ['Creciente (más es mejor)', 'Decreciente (menos es mejor)', 'De rango (entre mínimo y máximo)']],
  ]},
  { t: '4. Referentes', f: [
    ['base', 'Línea base (valor)', 'number', ''],
    ['basef', 'Fecha / período de la línea base', 'text', 'Ej.: Promedio 2025'],
    ['meta', 'Meta (valor)', 'number', ''],
    ['metaf', 'Fecha de la meta', 'text', 'Ej.: 31/12/2026'],
    ['verde', 'Umbral verde (desde)', 'number', ''],
    ['rojo', 'Umbral rojo (por debajo/encima de)', 'number', ''],
  ]},
  { t: '5. Operación', f: [
    ['frecm', 'Frecuencia de medición', 'select', ['Diaria', 'Semanal', 'Quincenal', 'Mensual', 'Trimestral', 'Semestral', 'Anual']],
    ['frecr', 'Frecuencia de reporte / análisis', 'select', ['Diaria', 'Semanal', 'Quincenal', 'Mensual', 'Trimestral', 'Semestral', 'Anual']],
    ['fuente', 'Fuente de los datos', 'text', 'Ej.: Plataforma e-commerce + reporte de la transportadora'],
    ['respm', 'Responsable de medir', 'text', 'Ej.: Analista de logística'],
    ['respa', 'Responsable de analizar y actuar', 'text', 'Ej.: Jefe de logística'],
    ['usuarios', 'Usuarios del indicador', 'text', 'Ej.: Gerencia general, comercial, servicio al cliente'],
  ]},
  { t: '6. Análisis', f: [
    ['efectos', 'Posibles efectos no deseados (Goodhart)', 'textarea', 'Ej.: Prometer fechas de entrega más largas para cumplir más fácil.'],
    ['pareado', 'Indicador pareado', 'text', 'Ej.: Tiempo de entrega prometido promedio (días)'],
    ['costo', 'Costo de obtener el dato', 'select', ['Bajo (sistemas existentes)', 'Medio (requiere consolidación manual)', 'Alto (requiere estudio o encuesta especial)']],
    ['verif', '¿Un tercero puede reproducir el cálculo con la fuente?', 'select', ['Sí', 'No / parcialmente']],
    ['obs', 'Interpretación y observaciones', 'textarea', 'Ej.: Un valor bajo exige revisar inventario disponible y desempeño de transportadoras por ciudad.'],
  ]},
  { t: '7. Prueba', f: [] },
];
const KPI_EXAMPLE = { empresa: 'Nubalia Tostadores S.A.S.', objetivo: 'Garantizar una entrega confiable en el canal en línea', persp: 'Procesos internos', fce: 'Cumplir la promesa de entrega al cliente', proceso: 'Logística y despachos', nombre: 'Porcentaje de pedidos en línea entregados a tiempo y completos (OTIF)', codigo: 'LOG-01', desc: 'Mide la proporción de pedidos del canal en línea que llegan en la fecha prometida y con la totalidad de los productos, para mejorar la experiencia del cliente y la recompra.', dim: 'Calidad', temp: 'Rezagado (resultado)', nivel: 'Táctico', num: 'Pedidos en línea entregados a tiempo y completos en el mes', den: 'Pedidos en línea despachados en el mes', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Creciente (más es mejor)', base: 88, basef: 'Promedio 2025', meta: 96, metaf: '31/12/2026', verde: 96, rojo: 90, frecm: 'Semanal', frecr: 'Mensual', fuente: 'Plataforma e-commerce (pedidos) + reporte de entregas de la transportadora', respm: 'Analista de logística', respa: 'Jefe de logística', usuarios: 'Gerencia general, comercial, servicio al cliente', efectos: 'Ampliar la fecha prometida para cumplir más fácil; enviar pedidos incompletos como “completos” fraccionando.', pareado: 'Tiempo de entrega prometido promedio (días) y tasa de reclamos por entrega', costo: 'Bajo (sistemas existentes)', verif: 'Sí', obs: 'Analizar por ciudad y transportadora. Revisar en el check-in semanal de logística.', test: '1650,1820\n1590,1760\n1787,1990\n1857,2050\n1973,2240\n1905,2180' };

function kpiChecks(k) {
  const filled = (x) => x != null && String(x).trim() !== '';
  const base = parseFloat(k.base), meta = parseFloat(k.meta);
  const change = isFinite(base) && isFinite(meta) && base !== 0 ? Math.abs(meta - base) / Math.abs(base) : NaN;
  const vague = /\b(mejor(ar)?|adecuad|optimiz|buen[oa]?|eficiente)\b/i.test((k.num || '') + ' ' + (k.den || ''));
  const smart = [
    { l: 'S · Específico', ok: filled(k.nombre) && k.nombre.trim().split(/\s+/).length >= 3 && filled(k.desc), h: 'Nombre descriptivo (≥ 3 palabras) y descripción de qué mide y para qué.' },
    { l: 'M · Medible', ok: filled(k.num) && filled(k.unidad) && !vague, h: 'Variables definidas sin términos ambiguos y unidad de medida.' },
    { l: 'A · Alcanzable', ok: isFinite(change) && change <= 0.5, warn: isFinite(change) && change > 0.5, h: isFinite(change) ? `La meta implica un cambio de ${fmt(change * 100, 0)} % frente a la línea base${change > 0.5 ? ': revisa si es realista o si es aspiracional' : ''}.` : 'Registra línea base y meta.' },
    { l: 'R · Relevante', ok: filled(k.objetivo) && filled(k.fce), h: 'Vinculado a un objetivo estratégico y a un factor crítico de éxito.' },
    { l: 'T · Con plazo', ok: filled(k.metaf) && filled(k.frecm), h: 'Fecha de meta y frecuencia de medición.' },
  ];
  const crema = [
    { l: 'C · Claro', ok: filled(k.nombre) && filled(k.num) && (filled(k.den) || /absolut|total|número|numero|cantidad/i.test(k.num || '')) && !vague, h: 'Fórmula inequívoca: numerador y denominador precisos.' },
    { l: 'R · Relevante', ok: filled(k.objetivo) && filled(k.fce), h: 'Responde a la estrategia.' },
    { l: 'E · Económico', ok: filled(k.costo) && !/^Alto/.test(k.costo), h: 'El costo de obtener el dato es razonable.' },
    { l: 'M · Monitoreable', ok: filled(k.fuente) && k.verif === 'Sí', h: 'Fuente identificada y verificable por terceros.' },
    { l: 'A · Adecuado', ok: filled(k.verde) && filled(k.rojo) && filled(k.pareado), h: 'Umbrales definidos e indicador pareado para valorar el desempeño sin sesgos.' },
  ];
  const ops = [
    { l: 'Responsables definidos', ok: filled(k.respm) && filled(k.respa), h: 'Quién mide y quién analiza/actúa.' },
    { l: 'Usuarios identificados', ok: filled(k.usuarios), h: 'Quién toma decisiones con el indicador.' },
    { l: 'Efectos no deseados analizados', ok: filled(k.efectos), h: 'Anticipa la Ley de Goodhart.' },
  ];
  const all = [...smart, ...crema, ...ops];
  return { smart, crema, ops, score: all.filter(x => x.ok).length / all.length };
}
function multVal(m) { return /100 \(/.test(m || '') ? 100 : /1\.000\.000/.test(m || '') ? 1e6 : /1\.000/.test(m || '') ? 1000 : 1; }
function fichaHTML(k) {
  const r = (a, b) => `<tr><th>${a}</th><td>${esc(b) || '<span class="muted">—</span>'}</td></tr>`;
  const formula = k.den ? `(${k.num || 'Numerador'} / ${k.den}) ${(k.mult || '').split(' (')[0]}` : `${k.num || 'Numerador'} ${(k.mult || '').split(' (')[0]}`;
  return `<div class="ficha"><div class="fh">Ficha técnica · ${esc(k.codigo || 'SIN-COD')} — ${esc(k.nombre || 'Nombre del indicador')}</div><table>
  ${r('Empresa / unidad', k.empresa)}${r('Objetivo estratégico', k.objetivo)}${r('Perspectiva', k.persp)}${r('Factor crítico de éxito', k.fce)}${r('Proceso', k.proceso)}
  ${r('Descripción', k.desc)}${r('Dimensión · Temporalidad · Nivel', [k.dim, k.temp, k.nivel].filter(Boolean).join(' · '))}
  <tr><th>Fórmula</th><td class="mono">${esc(formula)}</td></tr>${r('Unidad · Sentido', [k.unidad, k.sentido].filter(Boolean).join(' · '))}
  ${r('Línea base', [k.base, k.unidad, k.basef && '(' + k.basef + ')'].filter(x => x !== '' && x != null).join(' '))}${r('Meta', [k.meta, k.unidad, k.metaf && '(' + k.metaf + ')'].filter(x => x !== '' && x != null).join(' '))}
  <tr><th>Semáforo</th><td>${k.verde !== '' && k.verde != null ? semHTML({ c: 'g', t: (/Decrec/.test(k.sentido || '') ? '≤ ' : '≥ ') + k.verde }) + ' ' + semHTML({ c: 'y', t: 'entre umbrales' }) + ' ' + semHTML({ c: 'r', t: (/Decrec/.test(k.sentido || '') ? '> ' : '< ') + (k.rojo ?? '') }) : '<span class="muted">—</span>'}</td></tr>
  ${r('Frecuencia de medición / reporte', [k.frecm, k.frecr].filter(Boolean).join(' / '))}${r('Fuente', k.fuente)}${r('Responsable de medir', k.respm)}${r('Responsable de analizar', k.respa)}${r('Usuarios', k.usuarios)}
  ${r('Efectos no deseados', k.efectos)}${r('Indicador pareado', k.pareado)}${r('Costo del dato · Verificable', [k.costo, k.verif].filter(Boolean).join(' · '))}${r('Interpretación', k.obs)}
  </table></div>`;
}
Lab.designer = (el) => {
  let k = Store.get('kpi_draft', {}); let step = 0;
  el.innerHTML = `<div class="kicker">Laboratorio</div><h1>🧪 Diseñador de KPI</h1>
  <p>Construye un indicador paso a paso. A la derecha verás, en tiempo real, la evaluación de calidad (SMART, CREMA y operación) y la ficha técnica generada. Al final, prueba el indicador con datos y guárdalo en tu portafolio.</p>
  <div class="card no-print" style="margin-bottom:12px"><div class="row"><div style="flex:3"><label>Partir de una plantilla <span class="hint">(${KPI_TEMPLATES.length} KPI frecuentes del sector privado; luego ajústala a tu caso)</span></label><select id="kTpl"><option value="">— Elegir plantilla —</option>${KPI_TEMPLATES.map((t, i) => `<option value="${i}">${t.persp} · ${t.nombre}</option>`).join('')}</select></div>
  <div><label>Autocompletado</label><select id="kAuto"><option value="on">Activado</option><option value="off">Desactivado</option></select></div></div>
  <p class="small muted" id="kAutoMsg" style="margin:6px 0 0">El autocompletado sugiere código, unidad, umbrales del semáforo, frecuencia de reporte, indicador pareado y descripción a partir de lo que escribes (solo llena campos vacíos).</p></div>
  <div class="btns no-print"><button class="btn ghost sm" id="kEx">Cargar ejemplo (Nubalia · OTIF)</button><button class="btn ghost sm" id="kNew">Nuevo indicador</button><a class="btn ghost sm" href="#/portafolio">Ver mis KPI guardados</a></div>
  <div class="steps no-print" id="kSteps"></div>
  <div class="wiz"><div class="card no-print" id="kForm"></div><div><div class="card" id="kEval"></div></div></div>
  <h2>Vista previa de la ficha técnica</h2><div id="kFicha"></div>
  <div class="btns no-print"><button class="btn accent" id="kSave">💾 Guardar en mi portafolio</button><button class="btn ghost" id="kPrint">🖨️ Imprimir / PDF</button><button class="btn ghost" id="kJson">⬇️ Descargar JSON</button></div>`;
  const drawSteps = () => {
    $('#kSteps', el).innerHTML = KPI_STEPS.map((s, i) => { const f = s.f.length ? s.f.every(([n]) => k[n] != null && String(k[n]).trim() !== '') : !!k.test; return `<button data-s="${i}" class="${i === step ? 'active' : ''} ${f ? 'filled' : ''}">${s.t}</button>`; }).join('');
  };
  const drawForm = () => {
    const s = KPI_STEPS[step];
    if (!s.f.length) {
      $('#kForm', el).innerHTML = `<h3>${s.t}: pon a prueba tu indicador</h3><p class="small muted">Una línea por período: <em>período; numerador; denominador</em> (el período es opcional). Puedes pegar columnas directamente desde Excel. Si es valor absoluto, escribe solo el valor. Estos datos alimentan el <a href="#/tablero">tablero automático</a>.</p>
      <textarea id="kTest" style="min-height:140px">${esc(k.test || '')}</textarea><div id="kTestOut"></div>
      <div class="btns"><button class="btn ghost" data-nav="-1">← Anterior</button></div>`;
      testRun(); return;
    }
    $('#kForm', el).innerHTML = `<h3>${s.t}</h3>` + s.f.map(([n, l, t, ph]) => {
      const v = k[n] ?? '';
      if (t === 'select') return `<label>${l}</label><select data-n="${n}"><option value="">— Selecciona —</option>${ph.map(o => `<option ${v === o ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
      if (t === 'textarea') return `<label>${l}</label><textarea data-n="${n}" placeholder="${esc(ph)}">${esc(v)}</textarea>`;
      return `<label>${l}</label><input type="${t}" data-n="${n}" value="${esc(v)}" placeholder="${esc(ph)}">`;
    }).join('') + (step === 3 ? `<p class="small muted">💡 Para un indicador creciente: verde ≥ meta, rojo &lt; un valor inferior (p. ej., línea base). Para uno decreciente es al revés.</p>` : '') +
      `<div class="btns">${step > 0 ? '<button class="btn ghost" data-nav="-1">← Anterior</button>' : ''}<button class="btn" data-nav="1">Siguiente →</button></div>`;
  };
  const testRun = () => {
    const out = $('#kTestOut', el); if (!out) return;
    const ser = Auto.series(k); const vals = ser.values;
    if (!vals.length) { out.innerHTML = ''; return; }
    const up = !/Decrec/.test(k.sentido || ''); const meta = parseFloat(k.meta), verde = parseFloat(k.verde), rojo = parseFloat(k.rojo);
    const col = (v) => { if (!isFinite(verde) || !isFinite(rojo)) return '#1f5f8b'; if (up) return v >= verde ? '#2e7d4f' : v < rojo ? '#b33a3a' : '#c08a12'; return v <= verde ? '#2e7d4f' : v > rojo ? '#b33a3a' : '#c08a12'; };
    out.innerHTML = lineChart({ labels: ser.labels, series: [{ name: k.codigo || 'Indicador', data: vals, color: '#1f5f8b', pointColors: vals.map(col) }], hlines: [...(isFinite(meta) ? [{ y: meta, color: '#b8912f', label: 'Meta' }] : []), ...(isFinite(rojo) ? [{ y: rojo, color: '#b33a3a', label: 'Umbral rojo', dash: true }] : [])], h: 240 })
      + `<table class="small"><tr><th>Período</th>${ser.labels.map(l => `<th>${esc(l)}</th>`).join('')}</tr><tr><td>Valor</td>${vals.map(v => `<td style="color:${col(v)};font-weight:600">${fmt(v, 1)}</td>`).join('')}</tr></table>`;
  };
  const drawEval = () => {
    const c = kpiChecks(k); const sc = c.score;
    const li = (x) => `<li class="${x.ok ? 'ok' : 'bad'}" title="${esc(x.h)}">${x.l}<div class="hint">${x.h}</div></li>`;
    $('#kEval', el).innerHTML = `<div class="flex-between"><h3 style="margin:0">Calidad del indicador</h3><span class="kpi-big" style="font-size:1.6rem">${Math.round(sc * 100)}%</span></div>
      <div class="meter"><span style="width:${sc * 100}%;background:${sc >= .8 ? 'var(--ok)' : sc >= .5 ? 'var(--warn)' : 'var(--bad)'}"></span></div>
      <h4 style="margin:12px 0 0">SMART</h4><ul class="checks">${c.smart.map(li).join('')}</ul>
      <h4 style="margin:8px 0 0">CREMA</h4><ul class="checks">${c.crema.map(li).join('')}</ul>
      <h4 style="margin:8px 0 0">Operación</h4><ul class="checks">${c.ops.map(li).join('')}</ul>`;
    $('#kFicha', el).innerHTML = fichaHTML(k);
  };
  const all = () => { drawSteps(); drawForm(); drawEval(); };
  el.oninput = (e) => {
    if (e.target.dataset.n) { k[e.target.dataset.n] = e.target.value; Store.set('kpi_draft', k); drawEval(); drawSteps(); }
    if (e.target.dataset.n && autoOn && /^(persp|mult|nombre|base|meta|sentido|frecm|fuente|objetivo)$/.test(e.target.dataset.n)) scheduleAuto();
    if (e.target.id === 'kTest') { k.test = e.target.value; Store.set('kpi_draft', k); testRun(); drawSteps(); }
  };
  let autoOn = Store.get('kpi_auto', 'on') === 'on', autoT = null;
  const runAuto = () => { const f = Auto.fillKPI(k); if (f.length) { Store.set('kpi_draft', k); const keep = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.n : null; drawForm(); drawEval(); drawSteps(); if (keep) { const n = el.querySelector(`[data-n="${keep}"]`); if (n) { n.focus(); if (n.setSelectionRange && n.type === 'text') n.setSelectionRange(n.value.length, n.value.length); } } const lab = { codigo: 'código', unidad: 'unidad', pareado: 'indicador pareado', verde: 'umbral verde', rojo: 'umbral rojo', frecr: 'frecuencia de reporte', verif: 'verificabilidad', costo: 'costo del dato', desc: 'descripción' }; $('#kAutoMsg', el).innerHTML = 'Autocompletado: ' + f.map(x => lab[x] || x).join(', ') + '. Revisa y ajusta si es necesario.'; } };
  const scheduleAuto = () => { clearTimeout(autoT); autoT = setTimeout(runAuto, 900); };
  el.onchange = (e) => {
    if (e.target.id === 'kAuto') { autoOn = e.target.value === 'on'; Store.set('kpi_auto', e.target.value); return; }
    if (e.target.id === 'kTpl' && e.target.value !== '') { const t = KPI_TEMPLATES[+e.target.value]; const keep = { empresa: k.empresa, objetivo: k.objetivo, fce: k.fce, proceso: k.proceso, _id: k._id }; k = { ...keep, ...JSON.parse(JSON.stringify(t)) }; Object.keys(k).forEach(x => k[x] == null && delete k[x]); if (autoOn) Auto.fillKPI(k); Store.set('kpi_draft', k); step = 0; all(); toast('Plantilla cargada: completa contexto, línea base y meta'); return; }
    if (e.target.tagName === 'SELECT' && e.target.dataset.n) { k[e.target.dataset.n] = e.target.value; Store.set('kpi_draft', k); drawEval(); drawSteps(); if (autoOn) runAuto(); }
  };
  el.onclick = (e) => {
    const s = e.target.closest('[data-s]'); if (s) { step = +s.dataset.s; all(); return; }
    const n = e.target.closest('[data-nav]'); if (n) { step = Math.max(0, Math.min(KPI_STEPS.length - 1, step + +n.dataset.nav)); all(); $('#kSteps', el).scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (e.target.id === 'kEx') { k = { ...KPI_EXAMPLE }; Store.set('kpi_draft', k); all(); toast('Ejemplo cargado'); }
    if (e.target.id === 'kNew') { if (confirmLite('¿Empezar un indicador nuevo? Se limpiará el borrador actual.')) { k = {}; step = 0; Store.set('kpi_draft', k); all(); } }
    if (e.target.id === 'kSave') {
      if (!k.nombre) { toast('Escribe al menos el nombre del indicador'); return; }
      const list = Store.get('kpis', []); const i = list.findIndex(x => x._id && x._id === k._id);
      if (!k._id) k._id = 'k' + Date.now();
      const rec = { ...k, _score: kpiChecks(k).score, _fecha: new Date().toISOString() };
      if (i >= 0) list[i] = rec; else list.push(rec);
      Store.set('kpis', list); Store.set('kpi_draft', k); Progress.mark('disenador'); toast('KPI guardado en tu portafolio ✔');
    }
    if (e.target.id === 'kPrint') window.print();
    if (e.target.id === 'kJson') download((k.codigo || 'kpi') + '.json', JSON.stringify(k, null, 2));
  };
  $('#kAuto', el).value = autoOn ? 'on' : 'off';
  const edit = Store.get('kpi_edit', null); if (edit) { k = edit; Store.del('kpi_edit'); Store.set('kpi_draft', k); }
  all();
};
function confirmLite(msg) { return window.confirm(msg); }

/* ---------- Mapa estratégico ---------- */
const PERSPS = [['fin', 'Financiera'], ['cli', 'Clientes'], ['pro', 'Procesos internos'], ['apr', 'Aprendizaje y crecimiento']];
const SMAP_DEFAULT = {
  objs: [
    { id: 'o1', p: 'fin', t: 'Crecer ingresos rentablemente', k: 'Crecimiento ventas ≥ 18 %' },
    { id: 'o2', p: 'fin', t: 'Proteger el margen', k: 'Margen bruto ≥ 41 %' },
    { id: 'o3', p: 'cli', t: 'Clientes que vuelven y recomiendan', k: 'Recompra 90 d ≥ 35 %' },
    { id: 'o4', p: 'cli', t: 'Experiencia en línea confiable', k: 'OTIF en línea ≥ 96 %' },
    { id: 'o5', p: 'pro', t: 'Logística de última milla eficiente', k: 'Costo por pedido ≤ $9.800' },
    { id: 'o6', p: 'pro', t: 'Suscripción y fidelización', k: 'Suscriptores activos 2.500' },
    { id: 'o7', p: 'pro', t: 'Compras de café verde inteligentes', k: 'Costo kg verde vs. índice' },
    { id: 'o8', p: 'apr', t: 'Baristas comprometidos y formados', k: 'Rotación ≤ 25 %' },
    { id: 'o9', p: 'apr', t: 'Datos integrados en un solo tablero', k: '% KPI automatizados ≥ 80 %' },
  ],
  links: [['o8', 'o3'], ['o9', 'o5'], ['o9', 'o6'], ['o5', 'o4'], ['o6', 'o3'], ['o4', 'o3'], ['o3', 'o1'], ['o7', 'o2'], ['o5', 'o2']]
};
Lab.strategyMap = (el) => {
  let st = Store.get('smap', JSON.parse(JSON.stringify(SMAP_DEFAULT)));
  let sel = null, mode = 'sel';
  el.innerHTML = `<h2>Constructor de mapa estratégico</h2>
  <p class="small muted">Precargado con el caso Nubalia. Agrega objetivos, asígnales un KPI y conéctalos con relaciones causa-efecto (de abajo hacia arriba). Activa “Conectar”, haz clic en el objetivo causa y luego en el objetivo efecto.</p>
  <div class="card no-print"><div class="row">
    <div><label>Perspectiva</label><select id="smP">${PERSPS.map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></div>
    <div style="flex:2"><label>Objetivo estratégico</label><input type="text" id="smT" placeholder="Verbo + resultado"></div>
    <div style="flex:2"><label>KPI y meta</label><input type="text" id="smK" placeholder="Ej.: NPS ≥ 50" list="smKlist"><datalist id="smKlist">${Store.get('kpis', []).map(k => `<option value="${esc((k.codigo ? k.codigo + ' · ' : '') + k.nombre + (k.meta !== '' && k.meta != null ? ' ' + (/Decrec/.test(k.sentido || '') ? '≤' : '≥') + ' ' + k.meta + (k.unidad || '') : ''))}">`).join('')}</datalist></div>
    <div style="flex:0"><button class="btn" id="smAdd">Agregar</button></div></div>
    <div class="btns"><button class="btn ghost sm" id="smMode">🔗 Conectar: apagado</button><button class="btn ghost sm" id="smClr">Borrar conexiones del seleccionado</button><button class="btn ghost sm" id="smReset">Restaurar ejemplo</button><button class="btn ghost sm" id="smEmpty">Mapa vacío</button></div></div>
  <p class="small muted no-print">💡 El campo KPI sugiere automáticamente los indicadores que has guardado en el Diseñador. Doble clic sobre un objetivo para editar su KPI.</p>
  <div class="smap" id="smap"></div><div id="smInfo" class="result small"></div>`;
  const draw = () => {
    const box = $('#smap', el);
    box.innerHTML = `<svg class="links"><defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f5f8b"/></marker></defs></svg>` +
      PERSPS.map(([p, n]) => `<div class="lane" data-p="${p}"><div class="ln">${n}</div><div class="objs">${st.objs.filter(o => o.p === p).map(o => `<div class="obj ${sel === o.id ? 'sel' : ''}" data-id="${o.id}">${esc(o.t)}<span class="k">${esc(o.k || '')}</span><span class="x" data-delobj="${o.id}">✕</span></div>`).join('') || '<span class="small muted">Sin objetivos</span>'}</div></div>`).join('');
    requestAnimationFrame(lines);
    const o = st.objs.find(x => x.id === sel);
    const orphan = st.objs.filter(x => !st.links.some(l => l[0] === x.id || l[1] === x.id));
    $('#smInfo', el).innerHTML = (o ? `<strong>Seleccionado:</strong> ${esc(o.t)} · KPI: ${esc(o.k || '—')}<br>Causas: ${st.links.filter(l => l[1] === o.id).map(l => esc(st.objs.find(x => x.id === l[0])?.t)).join('; ') || '—'} · Efectos: ${st.links.filter(l => l[0] === o.id).map(l => esc(st.objs.find(x => x.id === l[1])?.t)).join('; ') || '—'}<br>` : '') +
      `${st.objs.length} objetivos · ${st.links.length} relaciones. ${orphan.length ? `⚠️ Objetivos sin conexión: ${orphan.map(x => esc(x.t)).join(', ')}.` : '✔ Todos los objetivos están conectados.'} ${st.objs.filter(x => !x.k).length ? ' ⚠️ Hay objetivos sin KPI.' : ''}`;
    Store.set('smap', st);
  };
  const lines = () => {
    const box = $('#smap', el); if (!box) return; const svg = box.querySelector('svg.links'); const br = box.getBoundingClientRect();
    let paths = '';
    st.links.forEach(([a, b]) => {
      const A = box.querySelector(`[data-id="${a}"]`), B = box.querySelector(`[data-id="${b}"]`); if (!A || !B) return;
      const ra = A.getBoundingClientRect(), rb = B.getBoundingClientRect();
      const x1 = ra.left + ra.width / 2 - br.left, y1 = ra.top - br.top, x2 = rb.left + rb.width / 2 - br.left, y2 = rb.bottom - br.top;
      const up = y1 > y2; const sy = up ? y1 : ra.bottom - br.top; const ey = up ? y2 : rb.top - br.top;
      const my = (sy + ey) / 2;
      paths += `<path d="M${x1},${sy} C${x1},${my} ${x2},${my} ${x2},${ey}" fill="none" stroke="#1f5f8b" stroke-width="1.8" stroke-opacity=".75" marker-end="url(#arr)"/>`;
    });
    svg.innerHTML = svg.querySelector('defs').outerHTML + paths;
  };
  el.ondblclick = (e) => { const ob = e.target.closest('.obj'); if (!ob) return; const o = st.objs.find(x => x.id === ob.dataset.id); const v = window.prompt('KPI y meta para: ' + o.t, o.k || ''); if (v != null) { o.k = v; draw(); } };
  el.onclick = (e) => {
    const del = e.target.closest('[data-delobj]'); if (del) { const id = del.dataset.delobj; st.objs = st.objs.filter(o => o.id !== id); st.links = st.links.filter(l => l[0] !== id && l[1] !== id); if (sel === id) sel = null; draw(); e.stopPropagation(); return; }
    const ob = e.target.closest('.obj'); if (ob) {
      const id = ob.dataset.id;
      if (mode === 'link' && sel && sel !== id) {
        if (!st.links.some(l => l[0] === sel && l[1] === id)) st.links.push([sel, id]);
        toast('Relación causa → efecto creada'); sel = null; draw(); return;
      }
      sel = sel === id ? null : id; draw(); return;
    }
    if (e.target.id === 'smAdd') { const t = $('#smT', el).value.trim(); if (!t) { toast('Escribe el objetivo'); return; } st.objs.push({ id: 'o' + Date.now(), p: $('#smP', el).value, t, k: $('#smK', el).value.trim() }); $('#smT', el).value = ''; $('#smK', el).value = ''; draw(); }
    if (e.target.id === 'smMode') { mode = mode === 'link' ? 'sel' : 'link'; e.target.textContent = mode === 'link' ? '🔗 Conectar: ENCENDIDO (clic causa → clic efecto)' : '🔗 Conectar: apagado'; e.target.classList.toggle('accent', mode === 'link'); }
    if (e.target.id === 'smClr' && sel) { st.links = st.links.filter(l => l[0] !== sel && l[1] !== sel); draw(); }
    if (e.target.id === 'smReset') { st = JSON.parse(JSON.stringify(SMAP_DEFAULT)); sel = null; draw(); }
    if (e.target.id === 'smEmpty') { st = { objs: [], links: [] }; sel = null; draw(); }
  };
  window._smapLines = lines;
  if (!window._smapResize) { window._smapResize = true; window.addEventListener('resize', () => window._smapLines && window._smapLines()); }
  draw();
};

/* ---------- Taller integrador ---------- */
Lab.taller = (el) => {
  const notes = Store.get('taller', {});
  const kpis = Store.get('kpis', []), okrs = Store.get('okrs', []), smap = Store.get('smap', null);
  const checks = [
    { t: 'Factores críticos de éxito identificados', ok: (notes.fce || '').split('\n').filter(x => x.trim()).length >= 3 },
    { t: 'Mapa estratégico con ≥ 6 objetivos conectados', ok: !!smap && smap.objs.length >= 6 && smap.links.length >= 5 },
    { t: 'Al menos 1 OKR guardada', ok: okrs.length >= 1 },
    { t: 'Al menos 3 KPI con ficha técnica (calidad ≥ 70 %)', ok: kpis.filter(k => k._score >= 0.7).length >= 3 },
    { t: 'Análisis de datos del caso (XmR) redactado', ok: (notes.xmr || '').length > 60 },
    { t: 'Plan de conversaciones CFR redactado', ok: (notes.cfr || '').length > 60 },
  ];
  el.innerHTML = `<div class="kicker">Laboratorio</div><h1>☕ Taller integrador: Nubalia Tostadores S.A.S.</h1>
  <p>Aplica todo lo aprendido en un caso del sector privado colombiano. Tus avances se guardan automáticamente en este navegador y alimentan tu <a href="#/portafolio">portafolio</a>.</p>
  <div class="card">${CASE_HTML}</div>
  <h2>Datos 2025 del caso <span class="tag">simulados</span></h2>
  <div class="table-wrap"><table class="small"><tr><th>Indicador</th>${CASE.meses.map(m => `<th>${m}</th>`).join('')}</tr>${Object.entries(CASE.series).map(([n, d]) => `<tr><td><strong>${n}</strong></td>${d.map(v => `<td>${fmt(v, 1)}</td>`).join('')}</tr>`).join('')}</table></div>
  <div class="btns no-print"><button class="btn ghost sm" id="tCsv">⬇️ Descargar datos (CSV)</button></div>

  <h2>Entregables</h2>
  <div class="card"><ul class="checks" id="tChecks">${checks.map(c => `<li class="${c.ok ? 'ok' : ''}">${c.t}</li>`).join('')}</ul>
  <div class="btns no-print"><button class="btn accent" id="tVerify">Verificar entregables</button></div></div>

  <h3>Paso 1 · Factores críticos de éxito</h3>
  <p class="small muted">A partir de la estrategia, escribe al menos 3 factores críticos de éxito (uno por línea).</p>
  <textarea data-note="fce" style="min-height:110px" placeholder="Ej.: Cumplir la promesa de entrega en línea">${esc(notes.fce || '')}</textarea>

  <h3>Paso 2 · Mapa estratégico</h3>
  <p class="small muted">Ajusta el mapa precargado: ¿falta algún objetivo? ¿Las relaciones causa-efecto tienen sentido? ¿Cada objetivo tiene KPI?</p>
  <div id="tMap"></div>

  <h3>Paso 3 · OKR del trimestre</h3>
  <p>Formula una OKR para el primer trimestre de 2026 con el <a href="#/m2">constructor de OKR (Práctica 2)</a> y guárdala. OKR guardadas: <strong>${okrs.length}</strong>.</p>

  <h3>Paso 4 · Fichas técnicas de KPI</h3>
  <p>Diseña al menos 3 KPI (uno de clientes, uno de procesos y uno de aprendizaje) en el <a href="#/disenador">Diseñador de KPI</a>. KPI guardados: <strong>${kpis.length}</strong> (con calidad ≥ 70 %: ${kpis.filter(k => k._score >= 0.7).length}).</p>

  <h3>Paso 5 · Ruido o señal</h3>
  <p class="small muted">Analiza una serie del caso con la carta XmR y escribe tu interpretación: ¿hay señales? ¿El proceso actual puede cumplir la meta? ¿Qué harías?</p>
  <div class="row"><div><label>Serie del caso</label><select id="tSerie">${Object.keys(CASE.series).map(s => `<option>${s}</option>`).join('')}</select></div><div><label>Meta</label><input type="number" id="tMeta" value="96"></div></div>
  <div id="tXmr" style="margin-top:10px"></div>
  <textarea data-note="xmr" style="min-height:100px" placeholder="Mi interpretación…">${esc(notes.xmr || '')}</textarea>

  <h3>Paso 6 · Plan de conversaciones (CFR)</h3>
  <p class="small muted">¿Con qué frecuencia y con quién se revisarán los indicadores? ¿Cómo se dará feedback y reconocimiento? Considera la Ley de Goodhart.</p>
  <textarea data-note="cfr" style="min-height:100px" placeholder="Ej.: Check-in semanal de 30 min entre jefe de logística y analistas…">${esc(notes.cfr || '')}</textarea>
  <h2>Resultado</h2><div id="tGrade">${Auto.gradeHTML()}</div>`;
  Lab.strategyMap($('#tMap', el));
  const runX = () => {
    const name = $('#tSerie', el).value; const d = CASE.series[name]; const r = xmr(d); const meta = parseFloat($('#tMeta', el).value);
    $('#tXmr', el).innerHTML = lineChart({ labels: CASE.meses, series: [{ name, data: d, color: '#1f5f8b', pointColors: r.sig.map(s => s === 'out' ? '#b33a3a' : s ? '#c08a12' : '#1f5f8b') }], hlines: [{ y: r.U, color: '#b33a3a', label: 'LSN', dash: true }, { y: r.L, color: '#b33a3a', label: 'LIN', dash: true }, { y: r.mean, color: '#33415c', label: 'Prom.' }, ...(isFinite(meta) ? [{ y: meta, color: '#b8912f', label: 'Meta' }] : [])], h: 260 }) +
      `<p class="small">${r.msgs.length ? '🚨 ' + r.msgs.join(' ') : '✅ Sin señales: variación común.'} Límites naturales: ${fmt(r.L, 1)} – ${fmt(r.U, 1)}.</p>`;
  };
  $('#tSerie', el).onchange = () => { const n = $('#tSerie', el).value; const m = { 'OTIF en línea (%)': 96, 'Recompra a 90 días (%)': 35, 'NPS tiendas': 50, 'Merma en tiendas (%)': 2, 'Margen bruto (%)': 41 }[n]; $('#tMeta', el).value = m ?? ''; runX(); };
  $('#tSerie', el).value = 'OTIF en línea (%)'; $('#tMeta', el).oninput = runX; runX();
  let gT = null;
  el.addEventListener('input', (e) => { const n = e.target.dataset.note; if (n) { notes[n] = e.target.value; Store.set('taller', notes); clearTimeout(gT); gT = setTimeout(() => { $('#tGrade', el).innerHTML = Auto.gradeHTML(); }, 700); } });
  el.addEventListener('click', (e) => { if (e.target.closest('#tMap')) setTimeout(() => { $('#tGrade', el).innerHTML = Auto.gradeHTML(); }, 100); });
  el.addEventListener('click', (e) => {
    if (e.target.id === 'tCsv') { const rows = [['Indicador', ...CASE.meses], ...Object.entries(CASE.series).map(([n, d]) => [n, ...d])]; download('nubalia_2025.csv', '﻿' + rows.map(r => r.map(c => `"${String(c).replace('.', ',')}"`).join(';')).join('\n'), 'text/csv'); }
    if (e.target.id === 'tVerify') { const n = el.cloneNode(false); el.replaceWith(n); Lab.taller(n); el = n; const done = $$('#tChecks li.ok', el).length; if (done === 6) { Progress.mark('taller'); toast('¡Taller completo! 🎉'); } else toast(`Entregables completos: ${done}/6`); }
  });
};

/* ---------- Portafolio ---------- */
Lab.portfolio = (el) => {
  const kpis = Store.get('kpis', []), okrs = Store.get('okrs', []), smap = Store.get('smap', null), notes = Store.get('taller', {}), name = Store.get('nombre', '');
  el.innerHTML = `<div class="kicker">Laboratorio</div><h1>📁 Mi portafolio</h1>
  <p>Todo lo que has construido se guarda <strong>solo en este navegador</strong>. Descarga un respaldo o imprime el informe para entregarlo a tu docente.</p>
  <div class="card no-print"><div class="row"><div style="flex:2"><label>Nombre del estudiante</label><input type="text" id="pName" value="${esc(name)}"></div></div>
  <div class="btns"><button class="btn" id="pPrint">🖨️ Imprimir informe / PDF</button><button class="btn ghost" id="pExp">⬇️ Exportar respaldo (JSON)</button><label class="btn ghost" style="margin:0">⬆️ Importar respaldo<input type="file" id="pImp" accept=".json" hidden></label><button class="btn ghost" id="pCsv">⬇️ KPI a CSV</button><button class="btn danger" id="pReset">Borrar todo</button></div></div>
  <h2>KPI diseñados (${kpis.length})</h2>
  ${kpis.length ? kpis.map((k, i) => `<details class="acc"><summary>${esc(k.codigo || '')} ${esc(k.nombre)} <span class="tag ${k._score >= .8 ? 'green' : k._score >= .5 ? 'amber' : 'red'}">Calidad ${Math.round((k._score || 0) * 100)} %</span></summary>${fichaHTML(k)}<div class="btns no-print"><button class="btn ghost sm" data-edit="${i}">Editar en el diseñador</button><button class="btn ghost sm" data-delk="${i}">Eliminar</button></div></details>`).join('') : '<p class="muted">Aún no has guardado KPI. Ve al <a href="#/disenador">Diseñador de KPI</a>.</p>'}
  <h2>OKR (${okrs.length})</h2>
  ${okrs.length ? okrs.map((o, i) => `<div class="card" style="margin:8px 0"><div class="flex-between"><strong>🎯 ${esc(o.o)}</strong><span><span class="tag">${esc(o.tipo)}</span> <button class="btn ghost sm no-print" data-delo="${i}">Eliminar</button></span></div><ol class="small">${o.krs.map(k => `<li>${esc(k.t)} <span class="muted">(${esc(k.ini)} → ${esc(k.obj)}; actual ${esc(k.act)})</span></li>`).join('')}</ol></div>`).join('') : '<p class="muted">Aún no has guardado OKR. Ve al <a href="#/m2">Módulo 2</a>.</p>'}
  <h2>Mapa estratégico</h2>
  ${smap ? `<div class="table-wrap"><table class="small"><tr><th>Perspectiva</th><th>Objetivos y KPI</th></tr>${PERSPS.map(([p, n]) => `<tr><td>${n}</td><td>${smap.objs.filter(o => o.p === p).map(o => `${esc(o.t)} <span class="muted">— ${esc(o.k || 'sin KPI')}</span>`).join('<br>') || '—'}</td></tr>`).join('')}</table></div><p class="small muted">${smap.links.length} relaciones causa-efecto.</p>` : '<p class="muted">Sin mapa. Constrúyelo en la Práctica 7 o en el taller.</p>'}
  <h2>Notas del taller</h2>
  <div class="grid g3"><div class="card"><h3>FCE</h3><p class="small" style="white-space:pre-wrap">${esc(notes.fce || '—')}</p></div><div class="card"><h3>Análisis XmR</h3><p class="small" style="white-space:pre-wrap">${esc(notes.xmr || '—')}</p></div><div class="card"><h3>Plan CFR</h3><p class="small" style="white-space:pre-wrap">${esc(notes.cfr || '—')}</p></div></div>
  <h2>Taller: calificación automática</h2>${Auto.gradeHTML()}
  <h2>Avance y resultados</h2>
  <div class="table-wrap"><table class="small"><tr><th>Práctica</th><th>Actividades</th><th>Teoría (opcional)</th><th>Comprueba (mejor)</th></tr>${Practice.ROUTE.map((k, i) => `<tr><td>${i + 1}. ${Practice.NAME[k]}</td><td>${Progress.has(`${k}:practica`) ? '✔' : '—'}</td><td>${Progress.has(`${k}:lectura`) ? '✔' : '—'}</td><td>${Math.round(Store.get('quiz_' + k, 0) * 100)} %</td></tr>`).join('')}<tr><td>Evaluación final</td><td colspan="3">${Math.round(Store.get('quiz_final', 0) * 100)} %</td></tr></table></div>`;
  el.oninput = (e) => { if (e.target.id === 'pName') Store.set('nombre', e.target.value); };
  el.onchange = (e) => {
    if (e.target.id === 'pImp' && e.target.files[0]) {
      const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if (!d || typeof d !== 'object' || !d.__igp) throw new Error('formato'); Object.entries(d.data).forEach(([k, v]) => Store.set(k, v)); toast('Respaldo importado'); Lab.portfolio(el); updateGlobalProgress(); } catch (err) { toast('Archivo no válido'); } }; r.readAsText(e.target.files[0]);
    }
  };
  el.onclick = (e) => {
    if (e.target.id === 'pPrint') { $$('details', el).forEach(d => d.open = true); setTimeout(() => window.print(), 100); }
    if (e.target.id === 'pExp') download(`portafolio_indicadores_${(Store.get('nombre', '') || 'estudiante').replace(/\s+/g, '_')}.json`, JSON.stringify({ __igp: 1, fecha: new Date().toISOString(), data: Store.all() }, null, 2));
    if (e.target.id === 'pCsv') { const cols = ['codigo', 'nombre', 'objetivo', 'persp', 'fce', 'desc', 'num', 'den', 'mult', 'unidad', 'sentido', 'base', 'meta', 'metaf', 'verde', 'rojo', 'frecm', 'fuente', 'respa', 'pareado', 'familia', 'proc', 'exhib']; download('mis_kpi.csv', '﻿' + [cols.join(';'), ...kpis.map(k => cols.map(c => `"${String(k[c] ?? '').replace(/"/g, '""')}"`).join(';'))].join('\n'), 'text/csv'); }
    if (e.target.id === 'pReset' && confirmLite('¿Borrar TODO tu avance, KPI, OKR y notas de este navegador? Esta acción no se puede deshacer.')) { Object.keys(Store.all()).forEach(k => Store.del(k)); toast('Datos borrados'); Lab.portfolio(el); updateGlobalProgress(); }
    if (e.target.dataset.delk != null && confirmLite('¿Eliminar este KPI?')) { kpis.splice(+e.target.dataset.delk, 1); Store.set('kpis', kpis); Lab.portfolio(el); }
    if (e.target.dataset.delo != null && confirmLite('¿Eliminar esta OKR?')) { okrs.splice(+e.target.dataset.delo, 1); Store.set('okrs', okrs); Lab.portfolio(el); }
    if (e.target.dataset.edit != null) { Store.set('kpi_edit', kpis[+e.target.dataset.edit]); location.hash = '#/disenador'; }
  };
};

/* ---------- Evaluación final ---------- */
const EXTRA_Q = [
  { q: 'Nubalia quiere aumentar la recompra. ¿Cuál es un indicador ADELANTADO útil?', o: ['Recompra a 90 días del trimestre', '% de clientes nuevos que se inscriben al programa de fidelización en su primera compra', 'Ventas anuales', 'Utilidad neta'], a: 1, e: 'La inscripción temprana anticipa la recompra y el equipo puede influirla hoy.' },
  { q: 'El OTIF en línea de Nubalia cae mes a mes durante todo 2025. En una carta XmR esto aparecería como:', o: ['Variación común', 'Una tendencia / cambio de nivel: señal de causa especial', 'Un error de captura', 'Un proceso estable'], a: 1, e: 'Una caída sostenida activa las reglas de tendencia o de puntos del mismo lado del promedio.' },
  { q: 'Una gerente pide 45 indicadores “clave” para su área. Según Parmenter, lo más recomendable es:', o: ['Aceptar, más es mejor', 'Seleccionar pocos KPI realmente críticos y dejar el resto como indicadores de desempeño o resultado', 'Eliminar todos los indicadores', 'Reportarlos solo una vez al año'], a: 1, e: 'Lo “clave” exige escasez: unos 10 KPI para toda la organización.' },
  { q: 'Al elaborar la ficha técnica, el “sentido” del indicador permite:', o: ['Definir el responsable', 'Saber si un valor más alto o más bajo es mejor, y configurar el semáforo', 'Calcular el costo del dato', 'Elegir el color del tablero'], a: 1, e: 'Sin sentido definido, el semáforo puede interpretarse al revés.' },
];
Lab.evaluacion = (el) => {
  const pool = () => { const all = []; Object.values(MODULES).forEach(m => all.push(...m.quiz)); all.push(...EXTRA_Q); return shuffle(all).slice(0, 15); };
  const name = Store.get('nombre', '');
  el.innerHTML = `<div class="kicker">Evaluación</div><h1>🎓 Evaluación final</h1>
  <p>15 preguntas aleatorias de todos los módulos y del caso. Se aprueba con 70 %. Puedes intentarlo las veces que quieras; se guarda tu mejor resultado.</p>
  <div class="card no-print"><label>Nombre completo (para la constancia)</label><input type="text" id="evName" value="${esc(name)}"></div>
  <div id="evQ"></div><div id="evCert"></div>`;
  $('#evName', el).oninput = (e) => Store.set('nombre', e.target.value);
  const cert = () => {
    const best = Store.get('quiz_final', 0); if (best < 0.7) return;
    const p = Progress.get(); const done = Progress.items().filter(i => p[i]).length;
    $('#evCert', el).innerHTML = `<div class="card" style="margin-top:24px;border:3px double var(--ink);text-align:center;padding:36px">
      <div class="kicker">Constancia de participación</div><h2 style="margin-top:8px">Indicadores de Gestión Empresarial · Sector privado</h2>
      <p>Se deja constancia de que</p><h1 style="font-size:2rem">${esc(Store.get('nombre', '') || '(escribe tu nombre arriba)')}</h1>
      <p>aprobó la evaluación final con un resultado de <strong>${Math.round(best * 100)} %</strong> y completó ${done} de ${Progress.items().length} actividades del laboratorio.</p>
      <p class="small muted">${new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })} · Constancia de autoevaluación.</p>
      <div class="btns no-print" style="justify-content:center"><button class="btn" onclick="window.print()">🖨️ Imprimir constancia</button></div></div>`;
  };
  renderQuiz($('#evQ', el), 'final', pool(), { progressId: 'evaluacion', reshuffle: pool, onGrade: cert });
  cert();
};
