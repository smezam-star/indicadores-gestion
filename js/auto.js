/* ===== Automatización e integración entre herramientas ===== */
const Auto = {};

/* ---------- Plantillas de KPI (autocompletan el diseñador) ---------- */
const KPI_TEMPLATES = [
  { nombre: 'Porcentaje de pedidos entregados a tiempo y completos (OTIF)', persp: 'Procesos internos', dim: 'Calidad', temp: 'Rezagado (resultado)', num: 'Pedidos entregados a tiempo y completos en el período', den: 'Pedidos despachados en el período', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Creciente (más es mejor)', frecm: 'Semanal', frecr: 'Mensual', pareado: 'Tiempo de entrega prometido promedio (días)', efectos: 'Ampliar la fecha prometida para cumplir más fácil.' },
  { nombre: 'Margen bruto', persp: 'Financiera', dim: 'Economía', temp: 'Rezagado (resultado)', num: 'Ventas netas − costo de ventas del período', den: 'Ventas netas del período', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Creciente (más es mejor)', frecm: 'Mensual', frecr: 'Mensual', pareado: 'Volumen de ventas (unidades)', efectos: 'Subir precios o recortar calidad a costa del volumen y la satisfacción.' },
  { nombre: 'Crecimiento de ventas frente al mismo período del año anterior', persp: 'Financiera', dim: 'Eficacia', temp: 'Rezagado (resultado)', num: 'Ventas del período − ventas del mismo período del año anterior', den: 'Ventas del mismo período del año anterior', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Creciente (más es mejor)', frecm: 'Mensual', frecr: 'Mensual', pareado: 'Margen bruto (%)', efectos: 'Descuentos excesivos o adelantar pedidos del período siguiente.' },
  { nombre: 'Días de cartera (rotación de cuentas por cobrar)', persp: 'Financiera', dim: 'Eficiencia', temp: 'Rezagado (resultado)', num: 'Cuentas por cobrar al cierre × días del período', den: 'Ventas a crédito del período', mult: '× 1 (razón / valor)', unidad: 'días', sentido: 'Decreciente (menos es mejor)', frecm: 'Mensual', frecr: 'Mensual', pareado: 'Ventas a crédito (crecimiento %)', efectos: 'Restringir el crédito a clientes buenos y perder ventas.' },
  { nombre: 'Tasa de recompra a 90 días', persp: 'Clientes', dim: 'Efectividad', temp: 'Rezagado (resultado)', num: 'Clientes que compraron de nuevo dentro de los 90 días siguientes a su primera compra', den: 'Clientes con primera compra en la cohorte', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Creciente (más es mejor)', frecm: 'Mensual', frecr: 'Mensual', pareado: 'Descuento promedio otorgado (%)', efectos: 'Regalar descuentos agresivos que destruyen margen.' },
  { nombre: 'Net Promoter Score (NPS)', persp: 'Clientes', dim: 'Calidad', temp: 'Rezagado (resultado)', num: '% de promotores (9–10) − % de detractores (0–6)', den: '', mult: '× 1 (razón / valor)', unidad: 'puntos', sentido: 'Creciente (más es mejor)', frecm: 'Mensual', frecr: 'Trimestral', pareado: 'Tasa de respuesta de la encuesta (%)', efectos: 'Pedir calificaciones altas o encuestar solo a clientes satisfechos.' },
  { nombre: 'Tasa de abandono de clientes (churn)', persp: 'Clientes', dim: 'Efectividad', temp: 'Rezagado (resultado)', num: 'Clientes perdidos en el período', den: 'Clientes activos al inicio del período', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Decreciente (menos es mejor)', frecm: 'Mensual', frecr: 'Mensual', pareado: 'Costo de retención por cliente', efectos: 'Dificultar la cancelación en lugar de mejorar el servicio.' },
  { nombre: 'Costo de adquisición de clientes (CAC)', persp: 'Clientes', dim: 'Eficiencia', temp: 'Rezagado (resultado)', num: 'Gasto total de marketing y ventas del período', den: 'Clientes nuevos adquiridos en el período', mult: '× 1 (razón / valor)', unidad: '$', sentido: 'Decreciente (menos es mejor)', frecm: 'Mensual', frecr: 'Mensual', pareado: 'Recompra a 90 días de clientes nuevos (%)', efectos: 'Atraer clientes baratos pero de bajo valor.' },
  { nombre: 'Oportunidades comerciales calificadas por semana', persp: 'Clientes', dim: 'Eficacia', temp: 'Adelantado (impulsor)', num: 'Oportunidades que cumplen criterios de calificación registradas en el CRM', den: '', mult: '× 1 (razón / valor)', unidad: 'oportunidades', sentido: 'Creciente (más es mejor)', frecm: 'Semanal', frecr: 'Semanal', pareado: 'Tasa de conversión de oportunidades a venta (%)', efectos: 'Registrar oportunidades de baja calidad para inflar la cifra.' },
  { nombre: 'Eficiencia global de equipos (OEE)', persp: 'Procesos internos', dim: 'Productividad', temp: 'Rezagado (resultado)', num: 'Tiempo productivo efectivo (disponibilidad × rendimiento × calidad)', den: 'Tiempo planificado de producción', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Creciente (más es mejor)', frecm: 'Diaria', frecr: 'Semanal', pareado: '% de mantenimiento preventivo cumplido', efectos: 'Omitir mantenimiento o paradas de calidad para sumar tiempo productivo.' },
  { nombre: 'Tasa de producto no conforme', persp: 'Procesos internos', dim: 'Calidad', temp: 'Rezagado (resultado)', num: 'Unidades no conformes detectadas', den: 'Unidades producidas', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Decreciente (menos es mejor)', frecm: 'Diaria', frecr: 'Semanal', pareado: 'Reclamos de clientes por calidad', efectos: 'Relajar la inspección para reportar menos defectos.' },
  { nombre: 'Merma de producto en punto de venta', persp: 'Procesos internos', dim: 'Economía', temp: 'Rezagado (resultado)', num: 'Valor del producto dado de baja (vencido, dañado, perdido)', den: 'Valor del producto disponible para la venta', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Decreciente (menos es mejor)', frecm: 'Semanal', frecr: 'Mensual', pareado: 'Quiebres de stock (% de referencias agotadas)', efectos: 'Pedir menos producto y generar agotados.' },
  { nombre: '% de mantenimiento preventivo ejecutado', persp: 'Procesos internos', dim: 'Eficacia', temp: 'Adelantado (impulsor)', num: 'Órdenes de mantenimiento preventivo ejecutadas a tiempo', den: 'Órdenes de mantenimiento preventivo programadas', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Creciente (más es mejor)', frecm: 'Semanal', frecr: 'Mensual', pareado: 'MTBF (horas entre fallas)', efectos: 'Cerrar órdenes sin ejecutarlas completamente.' },
  { nombre: 'Disponibilidad de la plataforma de comercio electrónico', persp: 'Procesos internos', dim: 'Calidad', temp: 'Rezagado (resultado)', num: 'Horas del período − horas de caída no planificada', den: 'Horas del período', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Creciente (más es mejor)', frecm: 'Diaria', frecr: 'Mensual', pareado: 'Tiempo medio de restauración (MTTR)', efectos: 'Reclasificar caídas como “mantenimiento planificado”.' },
  { nombre: 'Rotación voluntaria de personal', persp: 'Aprendizaje y crecimiento', dim: 'Efectividad', temp: 'Rezagado (resultado)', num: 'Retiros voluntarios en el período', den: 'Promedio de colaboradores en el período', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Decreciente (menos es mejor)', frecm: 'Mensual', frecr: 'Trimestral', pareado: 'Índice de clima laboral', efectos: 'Retener con aumentos puntuales sin atender causas de fondo.' },
  { nombre: 'Horas de formación por colaborador', persp: 'Aprendizaje y crecimiento', dim: 'Eficacia', temp: 'Adelantado (impulsor)', num: 'Horas de formación efectivamente cursadas', den: 'Número de colaboradores', mult: '× 1 (razón / valor)', unidad: 'horas', sentido: 'Creciente (más es mejor)', frecm: 'Mensual', frecr: 'Trimestral', pareado: '% de colaboradores que aplican lo aprendido (evaluación del jefe)', efectos: 'Sumar horas de cursos poco pertinentes.' },
  { nombre: '% de conversaciones 1:1 realizadas', persp: 'Aprendizaje y crecimiento', dim: 'Eficacia', temp: 'Adelantado (impulsor)', num: 'Conversaciones 1:1 realizadas y registradas', den: 'Conversaciones 1:1 programadas', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Creciente (más es mejor)', frecm: 'Quincenal', frecr: 'Mensual', pareado: 'Percepción de utilidad del 1:1 (encuesta 1–5)', efectos: 'Reuniones de trámite de 5 minutos para cumplir el número.' },
  { nombre: '% de KPI estratégicos con cálculo automatizado', persp: 'Aprendizaje y crecimiento', dim: 'Eficiencia', temp: 'Adelantado (impulsor)', num: 'KPI estratégicos calculados automáticamente desde la fuente', den: 'Total de KPI estratégicos', mult: '× 100 (porcentaje)', unidad: '%', sentido: 'Creciente (más es mejor)', frecm: 'Mensual', frecr: 'Trimestral', pareado: 'Errores de dato detectados en el tablero', efectos: 'Automatizar indicadores irrelevantes porque son fáciles.' },
];
const PAIR_RULES = [
  [/venta|ingres|crecim/i, 'Margen bruto (%) y días de cartera'], [/tiempo|rapidez|velocidad|respuesta/i, 'Tasa de resolución en primer contacto (%)'],
  [/costo|gasto|ahorro/i, 'Tasa de producto no conforme o satisfacción del cliente'], [/inventario|stock/i, 'Quiebres de stock (% de referencias agotadas)'],
  [/produc|unidades|oee/i, 'Tasa de defectos y % de mantenimiento preventivo'], [/ticket|cerrad|resuelt/i, 'Tasa de reapertura y satisfacción del usuario'],
  [/otif|entrega|despacho/i, 'Tiempo de entrega prometido promedio (días)'], [/nps|satisf/i, 'Tasa de respuesta de la encuesta (%)'],
  [/rotaci|retiro/i, 'Índice de clima laboral'], [/recompra|fideli|retenc/i, 'Descuento promedio otorgado (%)'],
];
const PERSP_CODE = { 'Financiera': 'FIN', 'Clientes': 'CLI', 'Procesos internos': 'PRO', 'Aprendizaje y crecimiento': 'APR' };

/* Autocompleta solo los campos vacíos; devuelve la lista de campos autocompletados */
Auto.fillKPI = (k) => {
  const done = []; const empty = (f) => k[f] == null || String(k[f]).trim() === '';
  const set = (f, v) => { if (empty(f) && v != null && v !== '') { k[f] = v; done.push(f); } };
  if (k.persp) { const pre = PERSP_CODE[k.persp]; const n = Store.get('kpis', []).filter(x => (x.codigo || '').startsWith(pre)).length + 1; set('codigo', `${pre}-${String(n).padStart(2, '0')}`); }
  if (k.mult) set('unidad', /100 \(/.test(k.mult) ? '%' : /1\.000\.000/.test(k.mult) ? 'PPM' : '');
  if (k.nombre) { const r = PAIR_RULES.find(([re]) => re.test(k.nombre)); if (r) set('pareado', r[1]); }
  const base = parseFloat(k.base), meta = parseFloat(k.meta);
  if (isFinite(meta) && k.sentido) {
    const up = !/Decrec/.test(k.sentido);
    set('verde', String(meta));
    const r = isFinite(base) && (up ? base < meta : base > meta) ? base : meta * (up ? 0.9 : 1.1);
    set('rojo', String(+r.toFixed(2)));
  }
  if (k.frecm) set('frecr', { Diaria: 'Semanal', Semanal: 'Mensual', Quincenal: 'Mensual' }[k.frecm] || k.frecm);
  if (k.fuente) set('verif', 'Sí');
  if (k.fuente && /sistema|erp|crm|plataforma|software|base de datos|pos|e-commerce/i.test(k.fuente)) set('costo', 'Bajo (sistemas existentes)');
  if (k.nombre && k.persp && k.objetivo) set('desc', `Mide ${k.nombre.charAt(0).toLowerCase() + k.nombre.slice(1)} para hacer seguimiento al objetivo “${k.objetivo}”.`);
  return done;
};

/* Serie de valores de un KPI a partir de sus datos (numerador, denominador por línea) */
Auto.series = (k) => {
  const m = multVal(k.mult);
  const rows = (k.test || '').split(/\n+/).map(l => l.trim()).filter(Boolean).map(l => {
    let label = null; let parts = l.split(/[;\t]+|,(?=\s*-?\d)/).map(s => s.trim());
    if (parts.length && !isFinite(parseFloat(parts[0].replace(',', '.')))) label = parts.shift();
    const nums = parts.map(x => parseFloat(x.replace(/\s/g, '').replace(',', '.'))).filter(isFinite);
    return { label, nums };
  }).filter(r => r.nums.length);
  return { labels: rows.map((r, i) => r.label || 'P' + (i + 1)), values: rows.map(r => r.nums.length >= 2 && r.nums[1] !== 0 ? r.nums[0] / r.nums[1] * m : r.nums[0]) };
};
Auto.status = (k, v) => {
  const up = !/Decrec/.test(k.sentido || ''); const verde = parseFloat(k.verde), rojo = parseFloat(k.rojo), meta = parseFloat(k.meta);
  if (!isFinite(v)) return { c: 'n', t: 'Sin datos' };
  if (isFinite(verde) && isFinite(rojo)) {
    if (up) return v >= verde ? { c: 'g', t: 'En meta' } : v < rojo ? { c: 'r', t: 'Crítico' } : { c: 'y', t: 'Alerta' };
    return v <= verde ? { c: 'g', t: 'En meta' } : v > rojo ? { c: 'r', t: 'Crítico' } : { c: 'y', t: 'Alerta' };
  }
  return semaforo(v, meta, up ? 'up' : 'down', 0.1);
};
/* Análisis automático de un KPI: estado, tendencia, señales XmR, capacidad frente a la meta */
Auto.analyze = (k) => {
  const s = Auto.series(k); const v = s.values; const last = v[v.length - 1];
  const st = Auto.status(k, last); const up = !/Decrec/.test(k.sentido || ''); const meta = parseFloat(k.meta);
  const alerts = [];
  let x = null;
  if (v.length >= 4) {
    x = xmr(v);
    if (x.sig[v.length - 1] === 'out') alerts.push({ lvl: 'r', m: 'El último valor está fuera de los límites naturales: algo cambió (causa especial). Investígalo ya.' });
    else if (x.msgs.length) alerts.push({ lvl: 'y', m: 'Señales estadísticas en la serie: ' + x.msgs.map(m => m.split(':')[0]).join(', ') + '.' });
    if (isFinite(meta)) {
      if (up && x.U < meta) alerts.push({ lvl: 'r', m: `Con el proceso actual la meta (${fmt(meta, 1)}) es inalcanzable: el límite superior natural es ${fmt(x.U, 1)}. Se requiere rediseñar el proceso.` });
      if (!up && x.L > meta) alerts.push({ lvl: 'r', m: `Con el proceso actual la meta (${fmt(meta, 1)}) es inalcanzable: el límite inferior natural es ${fmt(x.L, 1)}. Se requiere rediseñar el proceso.` });
    }
  }
  if (v.length >= 3) {
    const a = v.slice(-3); const worse = up ? (a[2] < a[1] && a[1] < a[0]) : (a[2] > a[1] && a[1] > a[0]);
    const better = up ? (a[2] > a[1] && a[1] > a[0]) : (a[2] < a[1] && a[1] < a[0]);
    if (worse) alerts.push({ lvl: 'y', m: 'Tres períodos seguidos empeorando. Revisa en el próximo check-in.' });
    if (better && st.c === 'g') alerts.push({ lvl: 'g', m: 'Tres períodos seguidos mejorando y en meta: buen momento para reconocer al equipo.' });
  }
  if (st.c === 'r') alerts.unshift({ lvl: 'r', m: `Último valor (${fmt(last, 1)} ${k.unidad || ''}) en zona crítica.` });
  if (!v.length) alerts.push({ lvl: 'n', m: 'Sin datos: agrega mediciones para activar el análisis automático.' });
  const prev = v[v.length - 2];
  const delta = isFinite(prev) ? last - prev : NaN;
  const cumpl = isFinite(meta) && isFinite(last) ? (up ? last / meta : (last === 0 ? 1 : meta / last)) : NaN;
  return { s, last, st, alerts, x, delta, cumpl, up };
};

/* ---------- Tablero automático ---------- */
Auto.dashboard = (el) => {
  let filtro = 'Todas';
  const draw = () => {
    const kpis = Store.get('kpis', []);
    const list = kpis.map((k, i) => ({ k, i, a: Auto.analyze(k) })).filter(o => filtro === 'Todas' || o.k.persp === filtro);
    const cnt = { g: 0, y: 0, r: 0, n: 0 }; list.forEach(o => cnt[o.a.st.c]++);
    const allAlerts = list.flatMap(o => o.a.alerts.filter(a => a.lvl === 'r' || a.lvl === 'y').map(a => ({ ...a, k: o.k })));
    el.innerHTML = `<div class="kicker">Laboratorio</div><h1>📊 Tablero automático de KPI</h1>
    <p>Se construye solo a partir de los KPI que guardas en el <a href="#/disenador">Diseñador</a>. Pega o importa las mediciones de cada KPI y el tablero calcula el valor, el semáforo, la tendencia, las señales estadísticas (XmR) y las alertas.</p>
    <div class="btns no-print"><button class="btn ghost sm" id="dDemo">✨ Generar KPI de demostración (caso Café Andino)</button><label class="btn ghost sm" style="margin:0">⬆️ Importar mediciones (CSV)<input type="file" id="dCsv" accept=".csv,.txt" hidden></label><button class="btn ghost sm" id="dExp">⬇️ Exportar tablero (CSV)</button><button class="btn ghost sm" onclick="window.print()">🖨️ Imprimir</button></div>
    <div class="pill-tabs no-print">${['Todas', ...Object.keys(PERSP_CODE)].map(p => `<button data-f="${p}" class="${p === filtro ? 'active' : ''}">${p}</button>`).join('')}</div>
    ${kpis.length ? `<div class="grid g4">
      <div class="card"><div class="small muted">KPI en tablero</div><div class="kpi-big">${list.length}</div></div>
      <div class="card"><span class="sem g"><i></i>En meta</span><div class="kpi-big">${cnt.g}</div></div>
      <div class="card"><span class="sem y"><i></i>Alerta</span><div class="kpi-big">${cnt.y}</div></div>
      <div class="card"><span class="sem r"><i></i>Crítico</span><div class="kpi-big">${cnt.r}</div></div></div>
    <h2>🔔 Alertas automáticas</h2>
    ${allAlerts.length ? allAlerts.map(a => `<div class="callout ${a.lvl === 'r' ? 'red' : 'amber'} small"><strong>${esc(a.k.codigo || '')} ${esc(a.k.nombre)}</strong>${a.m}</div>`).join('') : '<p class="muted">Sin alertas. ✅</p>'}
    <h2>Indicadores</h2>
    <div class="grid g2">${list.map(o => card(o)).join('')}</div>` :
      `<div class="callout amber"><strong>Aún no tienes KPI guardados</strong>Diseña uno en el <a href="#/disenador">Diseñador de KPI</a> o pulsa “Generar KPI de demostración” para ver el tablero en acción.</div>`}
    <details class="acc small no-print"><summary>Formato para importar CSV</summary><p>Una fila por medición: <code>código;período;numerador;denominador</code> (el denominador es opcional). Ejemplo:<br><code>PRO-01;Ene;1650;1820</code><br><code>PRO-01;Feb;1590;1760</code><br>Puedes exportarlo desde Excel como “CSV (delimitado por punto y coma)”. Las filas se agregan a los datos existentes del KPI con ese código.</p></details>`;
  };
  const card = (o) => {
    const { k, i, a } = o; const up = a.up;
    const chart = a.s.values.length ? lineChart({ labels: a.s.labels, series: [{ data: a.s.values, color: '#1f5f8b', pointColors: a.s.values.map(v => ({ g: '#2e7d4f', y: '#c08a12', r: '#b33a3a', n: '#999' }[Auto.status(k, v).c])) }], hlines: [...(isFinite(parseFloat(k.meta)) ? [{ y: parseFloat(k.meta), color: '#b8912f', label: 'Meta' }] : []), ...(a.x ? [{ y: a.x.U, color: '#b33a3a', label: '', dash: true }, { y: a.x.L, color: '#b33a3a', label: '', dash: true }] : [])], h: 200, w: 560 }) : '';
    const arrow = isFinite(a.delta) ? (a.delta === 0 ? '→' : `<span style="color:${(a.delta > 0) === up ? 'var(--ok)' : 'var(--bad)'}" title="${(a.delta > 0) === up ? 'Mejoró' : 'Empeoró'} frente al período anterior">${a.delta > 0 ? '▲' : '▼'}</span>`) : '';
    return `<div class="card"><div class="flex-between"><div><span class="tag">${esc(k.persp || 'Sin perspectiva')}</span><span class="tag ${/Adelant/.test(k.temp || '') ? 'amber' : ''}">${/Adelant/.test(k.temp || '') ? 'Adelantado' : 'Rezagado'}</span></div>${semHTML(a.st)}</div>
      <h3 style="margin:8px 0 2px">${esc(k.codigo || '')} · ${esc(k.nombre)}</h3>
      <div class="flex-between"><div class="kpi-big">${isFinite(a.last) ? fmt(a.last, 1) : '—'} <span style="font-size:1rem">${esc(k.unidad || '')}</span> ${arrow}</div><div class="small muted" style="text-align:right">Meta: ${esc(k.meta ?? '—')} ${esc(k.unidad || '')}<br>Cumplimiento: ${isFinite(a.cumpl) ? pct(a.cumpl, 0) : '—'}</div></div>
      ${chart}
      ${a.alerts.filter(x => x.lvl !== 'n').map(x => `<div class="small" style="margin-top:4px">${{ r: '🔴', y: '🟡', g: '🟢' }[x.lvl]} ${x.m}</div>`).join('')}
      <details class="acc small no-print"><summary>✏️ Editar mediciones</summary><p class="muted">Una línea por período: <code>período, numerador, denominador</code> (o solo valores). Puedes pegar columnas desde Excel.</p><textarea data-data="${i}" style="min-height:120px">${esc(k.test || '')}</textarea><div class="btns"><button class="btn sm" data-savedata="${i}">Guardar y recalcular</button><button class="btn ghost sm" data-editk="${i}">Abrir ficha</button></div></details></div>`;
  };
  el.onclick = (e) => {
    const f = e.target.closest('[data-f]'); if (f) { filtro = f.dataset.f; draw(); return; }
    if (e.target.dataset.savedata != null) { const i = +e.target.dataset.savedata; const kp = Store.get('kpis', []); kp[i].test = $(`[data-data="${i}"]`, el).value; Store.set('kpis', kp); toast('Mediciones guardadas, tablero recalculado'); draw(); }
    if (e.target.dataset.editk != null) { Store.set('kpi_edit', Store.get('kpis', [])[+e.target.dataset.editk]); location.hash = '#/disenador'; }
    if (e.target.id === 'dDemo') { Auto.demo(); toast('Se agregaron 5 KPI de demostración'); draw(); }
    if (e.target.id === 'dExp') {
      const kp = Store.get('kpis', []); const rows = [['codigo', 'nombre', 'perspectiva', 'ultimo_valor', 'unidad', 'meta', 'cumplimiento', 'estado', 'alertas']];
      kp.forEach(k => { const a = Auto.analyze(k); rows.push([k.codigo, k.nombre, k.persp, isFinite(a.last) ? a.last.toFixed(2) : '', k.unidad, k.meta, isFinite(a.cumpl) ? (a.cumpl * 100).toFixed(0) + '%' : '', a.st.t, a.alerts.map(x => x.m).join(' | ')]); });
      download('tablero_kpi.csv', '﻿' + rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(';')).join('\n'), 'text/csv');
    }
  };
  el.onchange = (e) => {
    if (e.target.id === 'dCsv' && e.target.files[0]) {
      const r = new FileReader(); r.onload = () => { const n = Auto.importCSV(r.result); toast(n ? `${n} mediciones importadas` : 'No se encontraron filas válidas (revisa los códigos)'); draw(); }; r.readAsText(e.target.files[0]);
    }
  };
  draw();
};
Auto.importCSV = (txt) => {
  const kp = Store.get('kpis', []); let n = 0;
  txt.split(/\r?\n/).forEach(l => {
    const p = l.split(/[;\t]/).map(s => s.trim().replace(/^"|"$/g, '')); if (p.length < 3) return;
    const k = kp.find(x => (x.codigo || '').toLowerCase() === p[0].toLowerCase()); if (!k) return;
    k.test = ((k.test || '').trim() + '\n' + p.slice(1).join(';')).trim(); n++;
  });
  Store.set('kpis', kp); return n;
};
Auto.demo = () => {
  const kp = Store.get('kpis', []); const M = CASE.meses;
  const mk = (tpl, extra, data) => ({ ...KPI_TEMPLATES.find(t => t.nombre.startsWith(tpl)), empresa: 'Café Andino S.A.S.', fuente: 'Sistema POS y plataforma e-commerce', respm: 'Analista de datos', respa: 'Gerente del área', usuarios: 'Comité de gerencia', costo: 'Bajo (sistemas existentes)', verif: 'Sí', metaf: '31/12/2026', basef: 'Promedio 2025', nivel: 'Táctico', _id: 'demo' + Math.random().toString(36).slice(2, 8), ...extra, test: data.map((d, i) => `${M[i]}; ${Array.isArray(d) ? d.join('; ') : d}`).join('\n') });
  const s = CASE.series;
  const add = [
    mk('Porcentaje de pedidos', { codigo: 'PRO-D1', objetivo: 'Experiencia en línea confiable', fce: 'Cumplir la promesa de entrega', base: 88, meta: 96, verde: 96, rojo: 90 }, s['OTIF en línea (%)'].map((v, i) => [Math.round(s['Pedidos en línea'][i] * v / 100), s['Pedidos en línea'][i]])),
    mk('Tasa de recompra', { codigo: 'CLI-D1', objetivo: 'Clientes que vuelven y recomiendan', fce: 'Experiencia memorable y fidelización', base: 22, meta: 35, verde: 35, rojo: 25 }, s['Recompra a 90 días (%)'].map(v => [v, 100])),
    mk('Net Promoter', { codigo: 'CLI-D2', objetivo: 'Clientes que vuelven y recomiendan', fce: 'Servicio cálido y consistente en tiendas', base: 42, meta: 55, verde: 55, rojo: 40 }, s['NPS tiendas']),
    mk('Margen bruto', { codigo: 'FIN-D1', objetivo: 'Proteger el margen', fce: 'Compras inteligentes y precios adecuados', base: 39.5, meta: 41, verde: 41, rojo: 38.5 }, s['Margen bruto (%)'].map(v => [v, 100])),
    mk('Merma de producto', { codigo: 'PRO-D2', objetivo: 'Proteger el margen', fce: 'Operación de tiendas sin desperdicio', base: 3.2, meta: 2, verde: 2, rojo: 3 }, s['Merma en tiendas (%)'].map(v => [v, 100])),
  ];
  add.forEach(k => { k.desc = k.desc || `Mide ${k.nombre.toLowerCase()} para el objetivo “${k.objetivo}”.`; k.obs = 'KPI de demostración generado automáticamente a partir de los datos del caso.'; k._score = kpiChecks(k).score; k._fecha = new Date().toISOString(); });
  Store.set('kpis', kp.filter(k => !String(k._id || '').startsWith('demo')).concat(add));
};

/* ---------- Calificación automática del taller ---------- */
Auto.gradeTaller = () => {
  const notes = Store.get('taller', {}), kpis = Store.get('kpis', []).filter(k => !String(k._id || '').startsWith('demo')), smap = Store.get('smap', { objs: [], links: [] }), okrs = Store.get('okrs', []);
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const kw = (t, arr) => arr.filter(w => (t || '').toLowerCase().includes(w)).length;
  const fce = (notes.fce || '').split('\n').filter(x => x.trim()).length;
  const objsK = smap.objs.length ? smap.objs.filter(o => o.k).length / smap.objs.length : 0;
  const conn = smap.objs.length ? smap.objs.filter(o => smap.links.some(l => l[0] === o.id || l[1] === o.id)).length / smap.objs.length : 0;
  const c1 = clamp(fce / 3) * .3 + clamp(smap.objs.length / 8) * .25 + conn * .25 + objsK * .1 + (okrs.length ? .1 : 0);
  const top = kpis.map(k => k._score || 0).sort((a, b) => b - a).slice(0, 3); while (top.length < 3) top.push(0);
  const c2 = top.reduce((a, b) => a + b, 0) / 3;
  const c3 = clamp((notes.xmr || '').length / 300) * .4 + clamp(kw(notes.xmr, ['señal', 'causa', 'límite', 'limite', 'meta', 'tendencia', 'variación', 'variacion', 'proceso', 'promedio']) / 4) * .6;
  const persp = new Set(kpis.map(k => k.persp).filter(Boolean)).size;
  const lead = kpis.some(k => /Adelant/.test(k.temp || '')), lag = kpis.some(k => /Rezag/.test(k.temp || ''));
  const pair = kpis.length ? kpis.filter(k => k.pareado && k.efectos).length / kpis.length : 0;
  const c4 = clamp(persp / 3) * .4 + (lead && lag ? .3 : lead || lag ? .1 : 0) + pair * .3;
  const c5 = clamp((notes.cfr || '').length / 300) * .4 + clamp(kw(notes.cfr, ['semanal', 'mensual', 'quincenal', '1:1', 'check-in', 'feedback', 'retroaliment', 'reconoc', 'conversaci', 'goodhart', 'pareado']) / 4) * .6;
  const rows = [
    { n: 'Alineación estratégica', w: 25, v: c1, tip: fce < 3 ? 'Escribe al menos 3 FCE.' : conn < 1 ? 'Conecta todos los objetivos del mapa.' : objsK < 1 ? 'Asigna KPI a todos los objetivos.' : !okrs.length ? 'Guarda una OKR.' : '¡Bien!' },
    { n: 'Calidad técnica de las fichas', w: 25, v: c2, tip: kpis.length < 3 ? `Guarda al menos 3 KPI propios (tienes ${kpis.length}).` : c2 < .8 ? 'Completa los criterios SMART/CREMA que faltan en tus fichas.' : '¡Bien!' },
    { n: 'Interpretación de datos', w: 20, v: c3, tip: c3 < .7 ? 'Profundiza: menciona señales, causas, límites naturales y si el proceso puede cumplir la meta.' : '¡Bien!' },
    { n: 'Equilibrio y pareo', w: 15, v: c4, tip: persp < 3 ? 'Cubre al menos 3 perspectivas.' : !(lead && lag) ? 'Combina indicadores adelantados y rezagados.' : pair < 1 ? 'Define indicador pareado y efectos no deseados en todos tus KPI.' : '¡Bien!' },
    { n: 'Plan CFR', w: 15, v: c5, tip: c5 < .7 ? 'Precisa frecuencias, participantes, feedback y reconocimiento.' : '¡Bien!' },
  ];
  const total = rows.reduce((a, r) => a + r.v * r.w, 0);
  return { rows, total, nota: +(total / 100 * 5).toFixed(1) };
};
Auto.gradeHTML = () => {
  const g = Auto.gradeTaller();
  return `<div class="card"><div class="flex-between"><h3 style="margin:0">🤖 Calificación automática estimada</h3><div style="text-align:right"><span class="kpi-big">${fmt(g.total, 0)}/100</span><div class="small muted">Nota estimada: <strong>${fmt(g.nota, 1)} / 5,0</strong></div></div></div>
  <div class="table-wrap"><table class="small"><tr><th>Criterio</th><th>Peso</th><th>Logro</th><th>Puntos</th><th>Sugerencia</th></tr>${g.rows.map(r => `<tr><td>${r.n}</td><td>${r.w} %</td><td><div class="meter" style="width:90px"><span style="width:${r.v * 100}%;background:${r.v >= .8 ? 'var(--ok)' : r.v >= .5 ? 'var(--warn)' : 'var(--bad)'}"></span></div></td><td>${fmt(r.v * r.w, 1)}</td><td>${r.tip}</td></tr>`).join('')}</table></div>
  <p class="small muted">Estimación automática basada en la rúbrica (completitud, calidad de fichas y palabras clave). Los KPI de demostración no cuentan. La nota definitiva la asigna el docente.</p></div>`;
};

/* ---------- Avance automático de las prácticas ---------- */
Auto.trackPractice = (body, id) => {
  let n = 0; const key = id + ':practica';
  const bump = () => { if (Progress.has(key)) return; n++; if (n >= 12) { Progress.mark(key); toast('✔ Práctica registrada automáticamente'); } };
  body.addEventListener('input', bump); body.addEventListener('click', (e) => { if (e.target.closest('button,.chip,.bin,.tl-item,.obj')) bump(); });
  body.addEventListener('activity-done', () => { if (!Progress.has(key)) { Progress.mark(key); toast('✔ Práctica registrada automáticamente'); } });
};
