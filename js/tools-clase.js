/* ===== Actividades de las prácticas alineadas con la clase ===== */

/* ---------- Calculadora genérica (misma lógica que la de métricas) ---------- */
function calcWidget(el, { cats, metrics, src, doneKey, title, intro }) {
  let cat = Object.keys(cats)[0], idx = metrics.findIndex(m => m.c === cat);
  const box = document.createElement('div');
  box.innerHTML = `<h2>${title}</h2><p class="small muted">${intro}</p>
  <div class="pill-tabs" data-cats>${Object.entries(cats).map(([k, v]) => `<button data-c="${k}">${v}</button>`).join('')}</div>
  <div class="grid calc2" style="align-items:start">
    <div class="card" data-list style="padding:8px"></div><div class="card" data-calc></div></div>`;
  el.appendChild(box);
  const list = () => metrics.map((m, i) => ({ m, i })).filter(x => x.m.c === cat);
  const drawList = () => {
    $$('[data-cats] button', box).forEach(b => b.classList.toggle('active', b.dataset.c === cat));
    $('[data-list]', box).innerHTML = list().map(x => `<button class="opt ${x.i === idx ? 'sel' : ''}" style="margin:4px 0" data-i="${x.i}">${x.m.n}</button>`).join('');
  };
  const compute = () => {
    const m = metrics[idx]; const v = {};
    $$('[data-k]', box).forEach(i => v[i.dataset.k] = parseFloat(i.value));
    const r = m.f(v); let meta = parseFloat($('[data-meta]', box).value); if (m.u === '%') meta /= 100;
    const s = semaforo(r, meta, $('[data-sent]', box).value, (parseFloat($('[data-tol]', box).value) || 0) / 100);
    $('[data-res]', box).innerHTML = `<div class="flex-between"><div><div class="small muted">Resultado</div><div class="kpi-big">${fmtU(r, m.u)}</div></div><div style="text-align:right">${semHTML(s)}<div class="small muted">Meta: ${fmtU(meta, m.u)}</div></div></div>`;
  };
  const drawCalc = () => {
    const m = metrics[idx]; const metaShow = m.u === '%' ? m.m * 100 : m.m;
    $('[data-calc]', box).innerHTML = `<h3>${m.n}</h3><span class="formula">${m.fx}</span>
      <div class="row">${m.i.map(([k, l, d]) => `<div><label>${l}</label><input type="number" data-k="${k}" value="${d}"></div>`).join('')}</div>
      <div class="row"><div><label>Meta ${m.u === '%' ? '(%)' : '(' + m.u + ')'}</label><input type="number" data-meta value="${+metaShow.toFixed(4)}"></div>
      <div><label>Sentido</label><select data-sent><option value="up" ${m.s === 'up' ? 'selected' : ''}>Creciente (más es mejor)</option><option value="down" ${m.s === 'down' ? 'selected' : ''}>Decreciente (menos es mejor)</option></select></div>
      <div><label>Tolerancia amarillo (%)</label><input type="number" data-tol value="10"></div></div>
      <div class="result" data-res></div>
      <p class="small"><strong>Interpretación:</strong> ${m.d}</p>${m.nota ? `<p class="small muted">${m.nota}</p>` : ''}<p class="cite">Fuente: ${src(m)}.</p>`;
    compute();
  };
  box.addEventListener('click', (e) => {
    const c = e.target.closest('[data-c]'); if (c) { cat = c.dataset.c; idx = list()[0].i; drawList(); drawCalc(); }
    const b = e.target.closest('[data-list] [data-i]'); if (b) { idx = +b.dataset.i; drawList(); drawCalc(); }
  });
  box.addEventListener('input', (e) => { if (e.target.closest('[data-calc]')) compute(); });
  box.addEventListener('change', (e) => { if (e.target.closest('[data-calc]')) compute(); });
  drawList(); drawCalc();
}

/* ---------- Práctica 1 · Productividad, valor agregado y desperdicios ---------- */
Tools.lean = (el) => {
  el.innerHTML = `
  <h2>Actividad 1 · ¿Agrega valor o no?</h2>
  <p class="small muted">Proceso de ejemplo: tostión y venta de café en Nubalia Tostadores S.A.S. (empresa ficticia).</p>
  <div id="sortVA"></div>
  <h2>Actividad 2 · Identifica el desperdicio</h2>
  <div id="sortMuda"></div>
  <h2>Actividad 3 · Calculadora de productividad y valor agregado</h2>
  <p class="small muted">Registra el estado actual del proceso y el estado después de eliminar desperdicios.</p>
  <div class="grid g2">
    <div class="card"><h3>Antes</h3><div class="row"><div><label>Unidades producidas</label><input type="number" data-p="u0" value="1200"></div><div><label>Horas-hombre</label><input type="number" data-p="h0" value="400"></div></div>
      <div class="row"><div><label>Tiempo total del proceso (h)</label><input type="number" data-p="t0" value="40"></div><div><label>Tiempo que agrega valor (h)</label><input type="number" data-p="v0" value="6"></div></div></div>
    <div class="card"><h3>Después</h3><div class="row"><div><label>Unidades producidas</label><input type="number" data-p="u1" value="1200"></div><div><label>Horas-hombre</label><input type="number" data-p="h1" value="340"></div></div>
      <div class="row"><div><label>Tiempo total del proceso (h)</label><input type="number" data-p="t1" value="30"></div><div><label>Tiempo que agrega valor (h)</label><input type="number" data-p="v1" value="6"></div></div></div>
  </div>
  <div class="result" id="leanRes"></div>
  ${doneBtn('lean:practica')}`;
  renderSorter($('#sortVA', el), {
    bins: [{ id: 'va', name: 'Agrega valor', desc: 'transforma el producto para el cliente' }, { id: 'nva', name: 'No agrega valor', desc: 'consume recursos sin transformar' }],
    items: [
      { t: 'Tostar el café verde según el perfil del cliente', c: 'va' },
      { t: 'Moler el café al grosor solicitado', c: 'va' },
      { t: 'Empacar en bolsa con válvula de desgasificación', c: 'va', why: 'La bolsa conserva el producto: el cliente la valora.' },
      { t: 'Esperar a que calidad libere el lote', c: 'nva', why: 'Espera: no transforma el producto.' },
      { t: 'Trasladar sacos entre dos bodegas', c: 'nva', why: 'Transporte innecesario.' },
      { t: 'Re-sellar bolsas mal cerradas', c: 'nva', why: 'Corrección de un defecto.' },
      { t: 'Contar dos veces el inventario de bolsas vacías', c: 'nva', why: 'Proceso innecesario.' },
      { t: 'Buscar la báscula en otra área para pesar', c: 'nva', why: 'Movimiento innecesario.' },
    ],
  });
  renderSorter($('#sortMuda', el), {
    bins: [
      { id: 'esp', name: 'Esperas' }, { id: 'tra', name: 'Transporte' }, { id: 'sob', name: 'Sobreproducción' }, { id: 'pro', name: 'Procesos innecesarios' },
      { id: 'mov', name: 'Movimientos' }, { id: 'inv', name: 'Inventarios' }, { id: 'def', name: 'Defectos' },
    ],
    items: [
      { t: 'La tostadora para 45 minutos mientras llega el café verde', c: 'esp' },
      { t: 'Un pedido aprobado espera dos días la firma del gerente', c: 'esp' },
      { t: 'Los pedidos se llevan al despacho dando la vuelta a la planta', c: 'tra' },
      { t: 'Se tuesta el doble de lo pedido “por si acaso”', c: 'sob' },
      { t: 'El informe semanal se imprime, se firma y se escanea', c: 'pro' },
      { t: 'El operario camina 30 metros por cada bolsa', c: 'mov' },
      { t: 'Hay material de empaque para seis meses en bodega', c: 'inv' },
      { t: 'Un lote se vuelve a tostar por quedar con sabor quemado', c: 'def' },
      { t: 'Se re-digitan facturas con errores', c: 'def' },
    ],
  });
  const calc = () => {
    const v = {}; $$('[data-p]', el).forEach(i => v[i.dataset.p] = parseFloat(i.value));
    const p0 = v.u0 / v.h0, p1 = v.u1 / v.h1, dp = (p1 - p0) / p0;
    const r0 = v.v0 / v.t0, r1 = v.v1 / v.t1;
    $('#leanRes', el).innerHTML = `<div class="grid g3">
      <div><div class="small muted">Productividad laboral</div><div class="kpi-big">${fmt(p0, 2)} → ${fmt(p1, 2)}</div><div class="small">unidades por hora-hombre</div></div>
      <div><div class="small muted">Variación de la productividad</div><div class="kpi-big">${isFinite(dp) ? (dp >= 0 ? '+' : '') + pct(dp) : '—'}</div></div>
      <div><div class="small muted">Proporción de valor agregado</div><div class="kpi-big">${pct(r0)} → ${pct(r1)}</div><div class="small">tiempo que agrega valor ÷ tiempo total</div></div></div>
      <p class="small">Eliminar tiempo que no agrega valor sube la productividad sin exigir más esfuerzo a las personas: se producen las mismas unidades con menos horas.</p>`;
  };
  el.addEventListener('input', (e) => { if (e.target.dataset.p) calc(); }); calc();
};

/* ---------- Práctica 2 · Pasos de la medición (se agrega a la práctica existente) ---------- */
const _toolsM1 = Tools.m1;
Tools.m1 = (el) => {
  _toolsM1(el);
  const pasos = ['Decidir qué proceso se quiere controlar', 'Determinar quién necesita la información', 'Determinar las mejoras que se quieren lograr', 'Definir el sistema de control visual', 'Determinar los indicadores', 'Recolectar los datos', 'Procesar los datos', 'Exhibir los datos', 'Analizar la información'];
  const sec = document.createElement('div');
  sec.innerHTML = `<h2>Actividad 3 · Ordena los pasos de la medición</h2><p class="small muted">Selecciona los pasos en el orden correcto.</p><div class="chips" data-pool></div><ol data-seq class="small"></ol><p class="sorter-msg" data-msg></p><div class="btns"><button class="btn ghost sm" data-r>Reiniciar</button></div>`;
  const tl = [...el.querySelectorAll('h2')].find(h => /Línea de tiempo/.test(h.textContent));
  el.insertBefore(sec, tl || el.querySelector('.btns.no-print'));
  if (tl) tl.innerHTML = tl.innerHTML.replace('Actividad 3', 'Actividad 4');
  let seq = [];
  const draw = () => {
    const rest = shuffle(pasos.map((t, i) => ({ t, i })).filter(x => !seq.includes(x.i)));
    $('[data-pool]', sec).innerHTML = rest.map(x => `<div class="chip" data-i="${x.i}">${x.t}</div>`).join('') || '<em>Secuencia completa.</em>';
    $('[data-seq]', sec).innerHTML = seq.map(i => `<li>${pasos[i]}</li>`).join('');
  };
  sec.addEventListener('click', (e) => {
    if (e.target.closest('[data-r]')) { seq = []; $('[data-msg]', sec).textContent = ''; draw(); return; }
    const c = e.target.closest('[data-i]'); if (!c) return;
    const i = +c.dataset.i;
    if (i === seq.length) { seq.push(i); $('[data-msg]', sec).textContent = seq.length === pasos.length ? 'Correcto: la medición va del propósito al análisis.' : ''; draw(); if (seq.length === pasos.length) el.dispatchEvent(new CustomEvent('activity-done', { bubbles: true })); }
    else { c.classList.add('shake'); setTimeout(() => c.classList.remove('shake'), 400); $('[data-msg]', sec).textContent = 'Ese paso va más adelante. Piensa qué se necesita decidir antes.'; }
  });
  draw();
};

/* ---------- Práctica 3 · Metas SMART ---------- */
Tools.smart = (el) => {
  el.innerHTML = `
  <h2>Actividad 1 · ¿Qué criterio SMART falta?</h2>
  <div id="sortSmart"></div>
  <h2>Actividad 2 · Constructor de metas SMART</h2>
  <p class="small muted">Completa los campos; la meta se redacta y se revisa en tiempo real.</p>
  <div class="card">
    <div class="row"><div><label>Verbo de acción</label><select data-s="verbo"><option>Aumentar</option><option>Reducir</option><option>Mantener</option><option>Alcanzar</option></select></div>
      <div style="flex:2"><label>Indicador (qué se mide)</label><input type="text" data-s="ind" placeholder="Ej.: las entregas a tiempo"></div></div>
    <div class="row"><div><label>Valor inicial</label><input type="number" data-s="ini" placeholder="88"></div><div><label>Valor objetivo</label><input type="number" data-s="obj" placeholder="95"></div><div><label>Unidad</label><input type="text" data-s="uni" placeholder="%"></div>
      <div><label>Mejor variación lograda antes (misma unidad)</label><input type="number" data-s="hist" placeholder="5"></div></div>
    <div class="row"><div style="flex:2"><label>Alcance (dónde, qué línea o segmento)</label><input type="text" data-s="alc" placeholder="Ej.: en los pedidos del canal en línea"></div><div><label>Responsable</label><input type="text" data-s="resp" placeholder="Ej.: jefe de logística"></div></div>
    <div class="row"><div style="flex:2"><label>Para qué (objetivo de la organización)</label><input type="text" data-s="para" placeholder="Ej.: fidelizar a los clientes recurrentes"></div><div><label>Fecha límite</label><input type="date" data-s="fecha"></div></div>
  </div>
  <div class="result" id="smartRes"></div>
  ${doneBtn('smart:practica')}`;
  renderSorter($('#sortSmart', el), {
    bins: [{ id: 's', name: 'S · Específica' }, { id: 'm', name: 'M · Medible' }, { id: 'a', name: 'A · Alcanzable' }, { id: 'r', name: 'R · Relevante' }, { id: 't', name: 'T · Con plazo' }],
    items: [
      { t: 'Mejorar las cosas en la empresa durante el año', c: 's', why: 'No dice qué, dónde ni quién.' },
      { t: 'Optimizar procesos antes del 30 de junio en un 10 %', c: 's', why: '¿Qué proceso y qué indicador?' },
      { t: 'Aumentar la satisfacción de los clientes premium antes de diciembre', c: 'm', why: 'No dice de cuánto a cuánto.' },
      { t: 'Reducir bastante las quejas del canal en línea este semestre', c: 'm', why: '“Bastante” no es una cifra.' },
      { t: 'Pasar de 200 a 2.000 clientes en un mes sin presupuesto adicional', c: 'a', why: 'Multiplicar por diez en un mes sin recursos no es realista.' },
      { t: 'Llevar los defectos del 8 % al 0 % la próxima semana', c: 'a', why: 'Cero defectos en una semana no es alcanzable.' },
      { t: 'Duplicar los seguidores personales del gerente cuando la estrategia es reducir costos logísticos', c: 'r', why: 'No aporta a la estrategia.' },
      { t: 'Pintar la fachada de azul para mejorar la rotación de inventario', c: 'r', why: 'La acción no se relaciona con el indicador ni con la estrategia.' },
      { t: 'Reducir los reprocesos de empaque del 6 % al 3 %', c: 't', why: 'No tiene fecha límite.' },
      { t: 'Aumentar las ventas de la línea de origen del 12 % al 18 % de participación', c: 't', why: 'Falta el plazo.' },
    ],
  });
  const check = () => {
    const v = {}; $$('[data-s]', el).forEach(i => v[i.dataset.s] = i.value.trim());
    const ini = parseFloat(v.ini), obj = parseFloat(v.obj), hist = parseFloat(v.hist);
    const delta = Math.abs(obj - ini);
    const crit = [
      { l: 'S · Específica', ok: !!(v.ind && v.alc && v.resp), h: 'Indicador, alcance y responsable.' },
      { l: 'M · Medible', ok: isFinite(ini) && isFinite(obj) && ini !== obj, h: 'Valor inicial y valor objetivo distintos.' },
      { l: 'A · Alcanzable', ok: isFinite(delta) && delta > 0 && (!isFinite(hist) || delta <= hist * 2), h: isFinite(hist) ? 'La mejora no supera el doble de la mejor variación lograda antes.' : 'Registra la mejor variación lograda antes para valorarla.' },
      { l: 'R · Relevante', ok: !!v.para, h: 'Conectada con un objetivo de la organización.' },
      { l: 'T · Con plazo', ok: !!v.fecha && new Date(v.fecha) > new Date(), h: 'Fecha límite futura.' },
    ];
    const f = v.fecha ? new Date(v.fecha + 'T00:00').toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' }) : '[fecha]';
    const txt = `${v.verbo} ${v.ind || '[indicador]'} ${v.alc || '[alcance]'} de ${isFinite(ini) ? fmt(ini, 2) : '[valor inicial]'} ${v.uni} a ${isFinite(obj) ? fmt(obj, 2) : '[valor objetivo]'} ${v.uni} antes del ${f}, para ${v.para || '[objetivo de la organización]'}. Responsable: ${v.resp || '[responsable]'}.`;
    const n = crit.filter(c => c.ok).length;
    $('#smartRes', el).innerHTML = `<p><strong>Meta redactada:</strong> ${esc(txt)}</p>
      <div class="grid crit5">${crit.map(c => `<div class="card ${c.ok ? 'ok' : ''}" style="padding:10px"><strong>${c.ok ? '✓' : '·'} ${c.l}</strong><div class="small muted">${c.ok ? 'Cumple' : 'Pendiente'}: ${c.h}</div></div>`).join('')}</div>
      <p class="small">Criterios cumplidos: <strong>${n} de 5</strong>.</p>`;
    if (n === 5) el.dispatchEvent(new CustomEvent('activity-done', { bubbles: true }));
  };
  el.addEventListener('input', (e) => { if (e.target.dataset.s) check(); });
  el.addEventListener('change', (e) => { if (e.target.dataset.s) check(); });
  check();
};

/* ---------- Práctica 5 · Familias Q-P-C-E-S-M ---------- */
const QCATS = { q: 'Calidad (Q)', p: 'Productividad (P)', c: 'Costo (C)', e: 'Entrega (E)', s: 'Seguridad (S)', m: 'Motivación (M)' };
const QMETRICS = [
  // Productividad
  { c: 'p', n: 'Reducción del tiempo sin valor agregado', i: [['ini', 'Tiempo sin valor agregado inicial (min)', 50], ['fin', 'Tiempo sin valor agregado final (min)', 35]], f: v => (v.ini - v.fin) / v.ini, u: '%', s: 'up', m: 0.2, fx: '(Tiempo inicial − Tiempo final) ÷ Tiempo inicial × 100', d: 'Porcentaje en que se redujo el tiempo que no transforma el producto.', nota: 'Fórmula corregida: la variación se divide entre el valor inicial, no entre 100.' },
  { c: 'p', n: 'Tiempo de ciclo productivo', i: [['t', 'Tiempo total de las órdenes, desde la orden hasta el producto final (h)', 960], ['o', 'Número de órdenes', 20]], f: v => v.t / v.o, u: 'h por orden', s: 'down', m: 40, fx: 'Tiempo total desde la orden hasta el producto final ÷ Número de órdenes', d: 'Tiempo promedio que tarda una orden en convertirse en producto terminado.' },
  { c: 'p', n: 'Ahorro en materias primas', i: [['mp', 'Materia prima ahorrada (t)', 3.5], ['cu', 'Costo unitario ($ por t)', 18000000]], f: v => v.mp * v.cu, u: '$', s: 'up', m: 50000000, fx: 'Materia prima ahorrada × Costo unitario', d: 'Valor monetario del ahorro por uso más eficiente de las materias primas.' },
  { c: 'p', n: 'Productividad total', i: [['v', 'Ventas ($)', 850000000], ['cp', 'Costos de producción, sin variación de inventarios ($)', 610000000]], f: v => v.v / v.cp, u: 'veces', s: 'up', m: 1.3, fx: 'Ventas ÷ Costos de producción', d: 'Pesos vendidos por cada peso de costo de producción.' },
  { c: 'p', n: 'Productividad de los activos', i: [['v', 'Ventas ($)', 850000000], ['a', 'Activo total ($)', 700000000]], f: v => v.v / v.a, u: 'veces', s: 'up', m: 1.2, fx: 'Ventas ÷ Activo total', d: 'Pesos vendidos por cada peso invertido en activos.' },
  // Calidad
  { c: 'q', n: 'Costo de no calidad', i: [['ud', 'Unidades defectuosas', 420], ['cud', 'Costo por unidad defectuosa ($)', 18000], ['hnv', 'Horas sin valor agregado por fallas', 120], ['cmo', 'Costo de la hora de mano de obra ($)', 15000], ['pinv', 'Pérdida de inventario ($)', 2500000]], f: v => v.ud * v.cud + v.hnv * v.cmo + v.pinv, u: '$', s: 'down', m: 8000000, fx: 'Unidades defectuosas × Costo unitario + Horas sin valor agregado × Costo hora + Pérdida de inventario', d: 'Valor de las pérdidas causadas por fallas del sistema de calidad.' },
  { c: 'q', n: 'Tasa de productos no conformes', i: [['nc', 'Productos no conformes', 96], ['tot', 'Productos fabricados', 4800]], f: v => v.nc / v.tot, u: '%', s: 'down', m: 0.02, fx: 'Productos no conformes ÷ Productos fabricados × 100', d: 'Proporción de productos que no cumplen las especificaciones.' },
  { c: 'q', n: 'Satisfacción del cliente (pedidos sin queja)', i: [['sq', 'Pedidos sin quejas', 1880], ['tp', 'Pedidos totales', 2000]], f: v => v.sq / v.tp, u: '%', s: 'up', m: 0.95, fx: 'Pedidos sin quejas ÷ Pedidos totales × 100', d: 'Proporción de pedidos que el cliente recibió sin reclamaciones.', nota: 'Se usa una sola fórmula: pedidos sin queja sobre pedidos totales.' },
  { c: 'q', n: 'Nivel de control de los procesos', i: [['pc', 'Procesos controlados', 18], ['tp', 'Total de procesos', 24]], f: v => v.pc / v.tp, u: '%', s: 'up', m: 0.9, fx: 'Procesos controlados ÷ Total de procesos × 100', d: 'Alcance del sistema de gestión sobre los procesos de la empresa.', nota: 'Fórmula corregida: el alcance se mide con los procesos controlados, no con los no controlados.' },
  // Costo
  { c: 'c', n: 'Costo de producción por empleado', i: [['cp', 'Costos de producción ($)', 610000000], ['ne', 'Número de empleados', 48]], f: v => v.cp / v.ne, u: '$', s: 'down', m: 12000000, fx: 'Costos de producción ÷ Número de empleados', d: 'Costo promedio de producción asociado a cada empleado.' },
  { c: 'c', n: 'Productividad laboral (unidades)', i: [['pr', 'Productos realizados', 48000], ['ne', 'Número de empleados', 48]], f: v => v.pr / v.ne, u: 'unidades por empleado', s: 'up', m: 1100, fx: 'Productos realizados ÷ Número de empleados', d: 'Unidades producidas por cada empleado en el período.' },
  { c: 'c', n: 'Costo de calidad interna', i: [['mp', 'Materia prima sobrante o desechada ($)', 3200000], ['rp', 'Reprocesos ($)', 2100000], ['rt', 'Retrabajos ($)', 1400000]], f: v => v.mp + v.rp + v.rt, u: '$', s: 'down', m: 5000000, fx: 'Desperdicio de materia prima + Reprocesos + Retrabajos', d: 'Costo de las fallas detectadas dentro de la empresa.' },
  { c: 'c', n: 'Costo de calidad externa', i: [['dev', 'Devoluciones ($)', 1800000], ['gar', 'Garantías ($)', 900000], ['pos', 'Servicio posventa por fallas ($)', 600000]], f: v => v.dev + v.gar + v.pos, u: '$', s: 'down', m: 2500000, fx: 'Devoluciones + Garantías + Servicio posventa por fallas', d: 'Costo de las fallas que llegan al cliente.' },
  // Entrega
  { c: 'e', n: 'Costo logístico sobre ventas', i: [['cl', 'Costo logístico ($)', 68000000], ['v', 'Ventas ($)', 850000000]], f: v => v.cl / v.v, u: '%', s: 'down', m: 0.07, fx: 'Costo logístico ÷ Ventas × 100', d: 'Peso de la logística (aprovisionamiento y distribución) en el valor de las ventas.' },
  { c: 'e', n: 'Entregas perfectas', i: [['uc', 'Unidades entregadas a tiempo, completas y sin defectos', 1940], ['ud', 'Unidades despachadas', 2000]], f: v => v.uc / v.ud, u: '%', s: 'up', m: 0.98, fx: 'Unidades conformes entregadas ÷ Unidades despachadas × 100', d: 'Proporción de lo despachado que llegó correctamente y a tiempo.' },
  { c: 'e', n: 'Plazo de aprovisionamiento', i: [['dias', 'Suma de días entre emisión y recepción de los pedidos', 168], ['ped', 'Pedidos recibidos', 24]], f: v => v.dias / v.ped, u: 'días', s: 'down', m: 6, fx: 'Σ (Fecha de recepción − Fecha de emisión) ÷ Pedidos recibidos', d: 'Días promedio que tarda un pedido a proveedor en llegar.' },
  { c: 'e', n: 'Entregas a tiempo', i: [['pt', 'Pedidos entregados a tiempo', 1820], ['tp', 'Total de pedidos entregados', 2000]], f: v => v.pt / v.tp, u: '%', s: 'up', m: 0.95, fx: 'Pedidos entregados a tiempo ÷ Total de pedidos entregados × 100', d: 'Cumplimiento de la fecha prometida al cliente.' },
  // Seguridad y salud en el trabajo
  { c: 's', n: 'Ausentismo', i: [['ha', 'Horas de ausentismo', 620], ['ht', 'Horas programadas en el período', 20000]], f: v => v.ha / v.ht, u: '%', s: 'down', m: 0.025, fx: 'Horas de ausentismo ÷ Horas programadas × 100', d: 'Proporción del tiempo programado que se perdió por ausencias.' },
  { c: 's', n: 'Reducción del ausentismo', i: [['a1', 'Horas de ausentismo este año', 620], ['a0', 'Horas de ausentismo año anterior', 700]], f: v => (v.a0 - v.a1) / v.a0, u: '%', s: 'up', m: 0.1, fx: '(Ausentismo del año anterior − Ausentismo del año) ÷ Ausentismo del año anterior × 100', d: 'Porcentaje en que bajó el ausentismo frente al año anterior; un valor negativo indica que aumentó.', nota: 'Se expresa como reducción para que la meta sea un valor positivo y el semáforo se lee sin ambigüedad.' },
  { c: 's', n: 'Accidentalidad', i: [['hp', 'Horas perdidas por accidentes', 64], ['ht', 'Horas trabajadas', 20000]], f: v => v.hp / v.ht, u: '%', s: 'down', m: 0.002, fx: 'Horas perdidas por accidentes ÷ Horas trabajadas × 100', d: 'Proporción del tiempo trabajado perdida por accidentes laborales.' },
  // Motivación
  { c: 'm', n: 'Ventas por empleado', i: [['v', 'Ventas ($)', 850000000], ['ne', 'Número promedio de empleados', 48]], f: v => v.v / v.ne, u: '$', s: 'up', m: 18000000, fx: 'Ventas ÷ Número promedio de empleados', d: 'Ventas generadas en promedio por cada empleado.' },
  { c: 'm', n: 'Productividad laboral en valor', i: [['v', 'Ventas ($)', 850000000], ['c', 'Costos no relacionados con empleados ($)', 520000000], ['ne', 'Número de empleados', 48]], f: v => (v.v - v.c) / v.ne, u: '$', s: 'up', m: 7000000, fx: '(Ventas − Costos no relacionados con empleados) ÷ Número de empleados', d: 'Valor generado por cada empleado.' },
  { c: 'm', n: 'Participación en la mejora', i: [['ip', 'Ideas y proyectos de mejora en el año', 72], ['tt', 'Total de trabajadores', 48]], f: v => v.ip / v.tt, u: 'ideas por persona', s: 'up', m: 2, fx: 'Ideas y proyectos de mejora ÷ Total de trabajadores', d: 'Nivel de participación del personal en la mejora continua.' },
  { c: 'm', n: 'Trabajo estandarizado', i: [['pc', 'Personal capacitado y entrenado en su puesto', 41], ['tt', 'Total de trabajadores', 48]], f: v => v.pc / v.tt, u: '%', s: 'up', m: 0.9, fx: 'Personal capacitado en su puesto ÷ Total de trabajadores × 100', d: 'Proporción del personal que domina el estándar de su puesto.' },
];
Tools.qpc = (el) => {
  el.innerHTML = `<h2>Actividad 1 · Clasifica el indicador en su familia</h2><div id="sortQ"></div>${doneBtn('qpc:practica')}`;
  renderSorter($('#sortQ', el), {
    bins: Object.entries(QCATS).map(([id, name]) => ({ id, name })),
    items: [
      { t: 'Productos no conformes', c: 'q' }, { t: 'Costo de no calidad', c: 'q' },
      { t: 'Tiempo de ciclo productivo', c: 'p' }, { t: 'Ventas ÷ costos de producción', c: 'p' },
      { t: 'Costo de calidad externa', c: 'c' }, { t: 'Costo de producción por empleado', c: 'c' },
      { t: 'Entregas perfectas', c: 'e' }, { t: 'Plazo de aprovisionamiento', c: 'e' },
      { t: 'Ausentismo', c: 's' }, { t: 'Accidentalidad', c: 's' },
      { t: 'Ideas de mejora por trabajador', c: 'm' }, { t: 'Personal capacitado en su puesto', c: 'm' },
    ],
  });
  const holder = document.createElement('div'); el.insertBefore(holder, el.querySelector('.btns.no-print'));
  calcWidget(holder, { cats: QCATS, metrics: QMETRICS, doneKey: 'qpc:practica', title: 'Actividad 2 · Calculadora de indicadores por familia',
    intro: 'Selecciona una familia y un indicador. Los valores de ejemplo son ilustrativos; reemplázalos por los de tu caso. Para metas en %, escribe el valor como porcentaje (ej. 95).',
    src: () => 'Escobar (s. f.), con fórmulas revisadas para este curso' });
};

/* ---------- Práctica 6 · Gestión visual ---------- */
Tools.visual = (el) => {
  const hoy = new Date();
  el.innerHTML = `
  <h2>Actividad 1 · Gráfico de intervalo corto</h2>
  <div class="card"><div class="row"><div style="flex:2"><label>Indicador</label><input type="text" data-v="n1" value="Defectos por turno"></div><div><label>Meta</label><input type="number" data-v="m1" value="5"></div>
    <div><label>Dirección deseada</label><select data-v="d1"><option value="down">Menos es mejor</option><option value="up">Más es mejor</option></select></div></div>
    <label>Resultados diarios o por turno (separados por coma)</label><input type="text" data-v="s1" value="7, 6, 6, 5, 8, 4, 5, 4, 3, 4, 5, 3, 3, 2"></div>
  <div id="visShort"></div>
  <h2>Actividad 2 · Gráfico de intervalo largo</h2>
  <div class="card"><div class="row"><div style="flex:2"><label>Indicador</label><input type="text" data-v="n2" value="Entregas a tiempo (%)"></div><div><label>Meta</label><input type="number" data-v="m2" value="95"></div>
    <div><label>Dirección deseada</label><select data-v="d2"><option value="up">Más es mejor</option><option value="down">Menos es mejor</option></select></div></div>
    <label>Resultados mensuales, de enero a diciembre (separados por coma)</label><input type="text" data-v="s2" value="86, 88, 87, 90, 89, 91, 93, 92, 94, 95, 94, 96"></div>
  <div id="visLong"></div>
  <h2>Actividad 3 · Hoja de recolección de datos</h2>
  <div class="card"><div class="row"><div style="flex:2"><label>Indicador</label><input type="text" data-h="ind" value="Defectos por turno"></div><div><label>Proceso</label><input type="text" data-h="pro" value="Empaque"></div><div><label>Responsable del registro</label><input type="text" data-h="resp" value="Líder de turno"></div></div>
    <div class="row"><div><label>Frecuencia</label><select data-h="frec"><option value="1">Diaria</option><option value="7">Semanal</option></select></div><div><label>Número de registros</label><input type="number" data-h="n" value="14"></div><div><label>Fecha de inicio</label><input type="date" data-h="ini" value="${hoy.toISOString().slice(0, 10)}"></div>
      <div style="flex:2"><label>Datos a registrar (separados por coma)</label><input type="text" data-h="vars" value="Unidades revisadas, Unidades defectuosas"></div></div>
    <div class="btns"><button class="btn sm" data-csv>Descargar hoja (CSV)</button></div></div>
  <div id="visHoja" class="table-wrap"></div>
  <h2>Actividad 4 · Lista de verificación del tablero visual</h2>
  <div class="card" id="visCheck">${['Diferencia el resultado de corto plazo de la tendencia de largo plazo', 'Muestra la meta y la dirección deseada en cada gráfico', 'Usa un formato estándar, colores claros y trazos que se leen a distancia', 'Está actualizado con los datos del último período', 'Incluye los problemas detectados y sus planes de acción', 'Incluye información del equipo: estándares, competencias o novedades', 'El equipo actualiza el tablero por sí mismo', 'Tiene al menos un indicador de cada familia relevante (Q, P, C, E, S, M)'].map((t, i) => `<label class="check"><input type="checkbox" data-c="${i}"> ${t}</label>`).join('')}
    <div class="result" id="visScore"></div></div>
  <p class="small">Para llevar tus KPI a un tablero con semáforos y tendencias, usa el <a href="#/tablero">Tablero automático</a>.</p>
  ${doneBtn('visual:practica')}`;
  const nums = (s) => s.split(/[;,\s]+/).map(x => parseFloat(x.replace(',', '.'))).filter(isFinite);
  const val = (k) => $(`[data-v="${k}"]`, el).value;
  const short = () => {
    const d = nums(val('s1')), meta = parseFloat(val('m1')), dir = val('d1');
    if (!d.length) { $('#visShort', el).innerHTML = ''; return; }
    const W = 760, H = 280, P = { l: 44, r: 16, t: 30, b: 34 }; const max = Math.max(...d, meta) * 1.15 || 1;
    const bw = (W - P.l - P.r) / d.length; const y = v => H - P.b - v / max * (H - P.t - P.b);
    const ok = v => dir === 'down' ? v <= meta : v >= meta;
    const bars = d.map((v, i) => `<rect x="${P.l + i * bw + bw * 0.15}" y="${y(v)}" width="${bw * 0.7}" height="${H - P.b - y(v)}" rx="3" fill="${ok(v) ? '#1fb46a' : '#e04848'}"><title>${i + 1}: ${v}</title></rect><text x="${P.l + i * bw + bw / 2}" y="${H - P.b + 18}" text-anchor="middle" font-size="12" fill="#5e6b82">${i + 1}</text><text x="${P.l + i * bw + bw / 2}" y="${y(v) - 5}" text-anchor="middle" font-size="12" fill="#14213d">${v}</text>`).join('');
    const n = d.filter(ok).length;
    $('#visShort', el).innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de intervalo corto de ${esc(val('n1'))}">
      <text x="${P.l}" y="18" font-size="14" font-weight="600" fill="#14213d">${esc(val('n1'))} · ${dir === 'down' ? 'menos es mejor ↓' : 'más es mejor ↑'}</text>${bars}
      <line x1="${P.l}" x2="${W - P.r}" y1="${y(meta)}" y2="${y(meta)}" stroke="#0b1a3a" stroke-width="2.5" stroke-dasharray="7 5"/><text x="${W - P.r}" y="${y(meta) - 6}" text-anchor="end" font-size="13" fill="#0b1a3a">Meta ${meta}</text></svg>
      <p class="small">${n} de ${d.length} registros cumplen la meta (verde = cumple; rojo = no cumple).</p>`;
  };
  const long = () => {
    const d = nums(val('s2')), meta = parseFloat(val('m2'));
    const labels = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'].slice(0, d.length);
    const ma = d.map((_, i) => i < 2 ? NaN : (d[i] + d[i - 1] + d[i - 2]) / 3);
    $('#visLong', el).innerHTML = d.length ? lineChart({ labels, series: [{ name: val('n2'), data: d, color: '#0a7690' }, { name: 'Promedio móvil de 3 meses', data: ma, color: '#e08a00', dash: '6 4' }], hlines: [{ y: meta, color: '#0b1a3a', label: 'Meta ' + meta, dash: '7 5' }] }) +
      `<p class="small">Dirección deseada: ${val('d2') === 'down' ? 'menos es mejor ↓' : 'más es mejor ↑'}. El promedio móvil suaviza la variación mensual y deja ver la tendencia.</p>` : '';
  };
  const hoja = () => {
    const g = k => $(`[data-h="${k}"]`, el).value; const vars = g('vars').split(',').map(x => x.trim()).filter(Boolean);
    const n = Math.min(60, Math.max(1, parseInt(g('n')) || 1)), step = +g('frec'); const d0 = new Date((g('ini') || hoy.toISOString().slice(0, 10)) + 'T00:00');
    const rows = Array.from({ length: n }, (_, i) => { const d = new Date(d0); d.setDate(d.getDate() + i * step); return d.toLocaleDateString('es-CO'); });
    const head = ['Fecha', ...vars, 'Resultado del indicador', 'Registró', 'Observaciones'];
    $('#visHoja', el).innerHTML = `<p class="small"><strong>${esc(g('ind'))}</strong> · Proceso: ${esc(g('pro'))} · Responsable: ${esc(g('resp'))}</p><table class="small"><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${rows.slice(0, 7).map(r => `<tr><td>${r}</td>${head.slice(1).map(() => '<td></td>').join('')}</tr>`).join('')}</table>${n > 7 ? `<p class="small muted">Vista previa de 7 de ${n} filas; el archivo descargado las incluye todas.</p>` : ''}`;
    return { head, rows, g };
  };
  const score = () => {
    const c = $$('#visCheck [data-c]', el); const n = c.filter(x => x.checked).length;
    $('#visScore', el).innerHTML = `<strong>${n} de ${c.length}</strong> características. ${n === c.length ? 'El tablero cumple todas las condiciones.' : n >= 6 ? 'Buen tablero; revisa lo pendiente.' : 'Faltan elementos importantes para que el tablero oriente la acción.'}`;
    if (n === c.length) el.dispatchEvent(new CustomEvent('activity-done', { bubbles: true }));
  };
  el.addEventListener('input', (e) => { if (e.target.dataset.v) { short(); long(); } if (e.target.dataset.h) hoja(); });
  el.addEventListener('change', (e) => { if (e.target.dataset.v) { short(); long(); } if (e.target.dataset.h) hoja(); if (e.target.dataset.c != null) score(); });
  el.addEventListener('click', (e) => {
    if (!e.target.closest('[data-csv]')) return;
    const { head, rows, g } = hoja();
    const lines = [`Indicador;${g('ind')}`, `Proceso;${g('pro')}`, `Responsable;${g('resp')}`, '', head.join(';'), ...rows.map(r => [r, ...head.slice(1).map(() => '')].join(';'))];
    download('hoja_recoleccion.csv', '﻿' + lines.join('\n'), 'text/csv');
  });
  short(); long(); hoja(); score();
};

/* ---------- Práctica 7 · Despliegue de metas ---------- */
Tools.desp = (el) => {
  const saved = Store.get('desp_cascade', {});
  el.innerHTML = `
  <h2>Actividad 1 · ¿En qué nivel se sigue?</h2><div id="sortD"></div>
  <h2>Actividad 2 · Constructor del despliegue</h2>
  <p class="small muted">Despliegue un objetivo estratégico hasta la acción de un puesto de trabajo. Cada nivel necesita un indicador con su meta.</p>
  <div class="grid g4" id="dCascade">${[
    ['est', 'Estrategia', 'Objetivo estratégico', 'Fidelizar a los clientes del canal en línea', 'Indicador y meta', 'Tasa de recompra: 35 % → 45 % en 2026'],
    ['ope', 'Operación (área)', 'Objetivo del área', 'Cumplir la promesa de entrega', 'Indicador y meta', 'Entregas perfectas: 92 % → 97 % este trimestre'],
    ['equ', 'Equipo', 'Meta del equipo', 'Despachos sin errores de alistamiento', 'Indicador y meta', 'Errores de alistamiento: 3 % → 1 % por semana'],
    ['pue', 'Puesto de trabajo', 'Acción del puesto', 'Verificar el pedido con lector antes de sellar', 'Indicador y meta', 'Pedidos verificados: 100 % por turno'],
  ].map(([k, n, l1, p1, l2, p2]) => `<div class="card"><span class="tag">${n}</span><label>${l1}</label><textarea rows="2" data-d="${k}1" placeholder="${p1}">${esc(saved[k + '1'] || '')}</textarea><label>${l2}</label><textarea rows="2" data-d="${k}2" placeholder="${p2}">${esc(saved[k + '2'] || '')}</textarea></div>`).join('')}</div>
  <div class="result" id="dRes"></div>
  <p class="small">Para construir el mapa estratégico completo, usa el <a href="#/taller">Taller integrador</a> (paso 2).</p>
  ${doneBtn('desp:practica')}`;
  renderSorter($('#sortD', el), {
    bins: [{ id: 'e', name: 'Estrategia', desc: 'CMI y mapa estratégico' }, { id: 'o', name: 'Operación', desc: 'planes de mejora y KPI de corto plazo' }, { id: 'p', name: 'Puesto de trabajo', desc: 'problemas del día a día' }],
    items: [
      { t: 'Mapa estratégico con objetivos por perspectiva', c: 'e' }, { t: 'Cuadro de seguimiento de hitos del plan estratégico', c: 'e' }, { t: 'Rentabilidad sobre el patrimonio del año', c: 'e' },
      { t: 'Meta trimestral de entregas a tiempo del área logística', c: 'o' }, { t: 'Plan de mejora para reducir reprocesos en empaque', c: 'o' }, { t: 'Costo logístico mensual sobre ventas', c: 'o' },
      { t: 'Tablero del turno con defectos por hora', c: 'p' }, { t: 'Registro de una espera de 20 minutos por falta de material', c: 'p' }, { t: 'Lista de verificación del operario al iniciar el turno', c: 'p' },
    ],
  });
  const check = () => {
    const v = {}; $$('[data-d]', el).forEach(t => v[t.dataset.d] = t.value.trim()); Store.set('desp_cascade', v);
    const lv = ['est', 'ope', 'equ', 'pue'], nm = { est: 'Estrategia', ope: 'Operación', equ: 'Equipo', pue: 'Puesto' };
    const st = lv.map(k => ({ k, obj: !!v[k + '1'], ind: !!v[k + '2'], num: /\d/.test(v[k + '2'] || '') }));
    const done = st.filter(s => s.obj && s.ind && s.num).length;
    $('#dRes', el).innerHTML = `<div class="flex-between" style="gap:8px;flex-wrap:wrap">${st.map((s, i) => `<span class="tag" style="${s.obj && s.ind && s.num ? '' : 'opacity:.55'}">${nm[s.k]} ${s.obj && s.ind && s.num ? '✓' : '· pendiente'}</span>${i < 3 ? '<span aria-hidden="true">→</span>' : ''}`).join('')}</div>
      <p class="small">${done} de 4 niveles completos (objetivo, indicador y meta con cifra). ${st.some(s => s.ind && !s.num) ? 'Cada meta debe incluir una cifra.' : ''}</p>`;
    if (done === 4) el.dispatchEvent(new CustomEvent('activity-done', { bubbles: true }));
  };
  el.addEventListener('input', (e) => { if (e.target.dataset.d) check(); }); check();
};

/* ---------- Fuentes por paso y guías "¿Cómo se desarrolla?" ---------- */
Object.assign(Learn.SRC, {
  lean: ['Krugman (1994); Escobar (s. f.)', 'Womack y Jones (1996)', 'Womack y Jones (1996); Escobar (s. f.)', 'Ohno (1988); Womack y Jones (1996)'],
  smart: ['Doran (1981)', 'Doran (1981); Escobar (s. f.)', 'Doran (1981); Escobar (s. f.)', 'Doran (1981); Escobar (s. f.)'],
  qpc: ['Escobar (s. f.); Liker (2004)', 'Escobar (s. f.)', 'Escobar (s. f.)', 'Escobar (s. f.); Parmenter (2019)'],
  visual: ['Greif (1991); Escobar (s. f.)', 'Escobar (s. f.); Greif (1991)', 'Escobar (s. f.)', 'Escobar (s. f.); Liker (2004)'],
  desp: ['Kaplan y Norton (1996; 2004); Escobar (s. f.)', 'Kaplan y Norton (2004); Escobar (s. f.)', 'Akao (1991); Womack y Jones (1996)'],
});
if (Learn.SRC.m1) Learn.SRC.m1.push('Escobar (s. f.)');
if (Learn.SRC.m4) Learn.SRC.m4.push('Escobar (s. f.)');

Learn.ACT.push(
  { re: /^Actividad \d · ¿Agrega valor o no\?/, t: '¿Agrega valor o no?', fin: 'Reconocer qué actividades transforman el producto para el cliente y cuáles solo consumen tiempo y recursos.', pasos: ['Selecciona una tarjeta.', 'Elige la categoría: agrega valor o no agrega valor.', 'Pregúntate: ¿el cliente pagaría por esta actividad?'], src: 'Womack y Jones (1996); Escobar (s. f.)' },
  { re: /^Actividad \d · Identifica el desperdicio/, t: 'Identifica el desperdicio', fin: 'Practicar la clasificación de los siete desperdicios para poder verlos en un proceso real.', pasos: ['Selecciona una situación.', 'Ubícala en el tipo de desperdicio que mejor la describe.', 'Piensa en un ejemplo equivalente en tu empresa.'], src: 'Ohno (1988); Womack y Jones (1996)' },
  { re: /^Actividad \d · Calculadora de productividad y valor agregado/, t: 'Calculadora de productividad y valor agregado', fin: 'Ver con números cómo eliminar tiempo sin valor agregado mejora la productividad.', pasos: ['Registra unidades, horas-hombre y tiempos del estado actual.', 'Registra los mismos datos después de la mejora.', 'Compara la productividad y la proporción de valor agregado.'], formulas: ['Productividad laboral = Unidades producidas ÷ Horas-hombre', 'Proporción de valor agregado = Tiempo que agrega valor ÷ Tiempo total del proceso'], ejemplo: 'Antes: 1.200 unidades con 400 horas-hombre = 3 unidades por hora. Después: 1.200 unidades con 340 horas = 3,53. La productividad sube 17,6 %.', src: 'Escobar (s. f.); Womack y Jones (1996)' },
  { re: /^Actividad \d · Ordena los pasos de la medición/, t: 'Pasos de la medición', fin: 'Reconocer que la medición empieza por el propósito y termina en el análisis, no en la recolección de datos.', pasos: ['Selecciona el primer paso: ¿qué se decide antes de medir?', 'Continúa en orden hasta el análisis.', 'Si te equivocas, la tarjeta vibra: piensa qué debe estar listo antes.'], src: 'Escobar (s. f.)' },
  { re: /^Actividad \d · ¿Qué criterio SMART falta\?/, t: '¿Qué criterio SMART falta?', fin: 'Identificar la debilidad principal de metas mal redactadas.', pasos: ['Lee cada meta.', 'Ubícala en el criterio que más claramente incumple.', 'Reescríbela mentalmente para que lo cumpla.'], src: 'Doran (1981)' },
  { re: /^Actividad \d · Constructor de metas SMART/, t: 'Constructor de metas SMART', fin: 'Redactar una meta de equipo completa y comprobar los cinco criterios.', pasos: ['Elige el verbo y escribe el indicador.', 'Registra el valor inicial, el valor objetivo y la mejor variación lograda antes.', 'Completa alcance, responsable, objetivo de la organización y fecha.', 'Revisa los criterios pendientes hasta cumplir los cinco.'], src: 'Doran (1981); Escobar (s. f.)' },
  { re: /^Actividad \d · Clasifica el indicador en su familia/, t: 'Familias de indicadores', fin: 'Ubicar cada indicador en su familia para construir tableros equilibrados.', pasos: ['Selecciona un indicador.', 'Ubícalo en Calidad, Productividad, Costo, Entrega, Seguridad o Motivación.'], src: 'Escobar (s. f.)' },
  { re: /^Actividad \d · Calculadora de indicadores por familia/, t: 'Calculadora de indicadores por familia', fin: 'Calcular los indicadores más usados de cada familia y valorarlos frente a su meta.', pasos: ['Elige una familia arriba y un indicador a la izquierda.', 'Reemplaza los valores de ejemplo por los de tu caso.', 'Ajusta la meta y el sentido, y lee el semáforo.'], formulas: ['Entregas perfectas = Unidades conformes entregadas ÷ Unidades despachadas × 100', 'Reducción del tiempo sin valor agregado = (Inicial − Final) ÷ Inicial × 100'], ejemplo: '1.940 unidades conformes de 2.000 despachadas = 97 %. Con meta de 98 %, el semáforo queda en alerta.', src: 'Escobar (s. f.)' },
  { re: /^Actividad \d · Gráfico de intervalo corto/, t: 'Gráfico de intervalo corto', fin: 'Construir el gráfico diario o por turno que el equipo usa para reaccionar rápido.', pasos: ['Escribe el indicador, la meta y la dirección deseada.', 'Registra los resultados separados por coma.', 'Observa qué barras cumplen (verde) y cuáles no (rojo).'], src: 'Escobar (s. f.); Greif (1991)' },
  { re: /^Actividad \d · Gráfico de intervalo largo/, t: 'Gráfico de intervalo largo', fin: 'Ver la tendencia mensual de un indicador frente a su meta.', pasos: ['Registra los resultados mensuales.', 'Compara la línea con la meta.', 'Usa el promedio móvil para distinguir la tendencia de la variación de cada mes.'], src: 'Escobar (s. f.)' },
  { re: /^Actividad \d · Hoja de recolección de datos/, t: 'Hoja de recolección de datos', fin: 'Diseñar el formato con el que el equipo registra cada medición.', pasos: ['Define indicador, proceso y responsable.', 'Elige la frecuencia, el número de registros y los datos que se anotarán.', 'Descarga la hoja y úsala en el tablero del área.'], src: 'Escobar (s. f.)' },
  { re: /^Actividad \d · Lista de verificación del tablero visual/, t: 'Lista de verificación del tablero visual', fin: 'Evaluar si un tablero real cumple las condiciones de la gestión visual.', pasos: ['Piensa en un tablero de tu empresa o en el que diseñaste.', 'Marca cada característica que cumple.', 'Define qué haría para completar las pendientes.'], src: 'Escobar (s. f.); Greif (1991)' },
  { re: /^Actividad \d · ¿En qué nivel se sigue\?/, t: '¿En qué nivel se sigue?', fin: 'Distinguir el seguimiento estratégico, operativo y del puesto de trabajo.', pasos: ['Selecciona un elemento.', 'Ubícalo en estrategia, operación o puesto de trabajo.'], src: 'Escobar (s. f.); Kaplan y Norton (2004)' },
  { re: /^Actividad \d · Constructor del despliegue/, t: 'Constructor del despliegue', fin: 'Conectar un objetivo estratégico con la acción concreta de un puesto, con indicador y meta en cada nivel.', pasos: ['Escribe el objetivo estratégico y su indicador con meta.', 'Despliégalo al área, al equipo y al puesto.', 'Verifica que cada meta tenga una cifra y aporte al nivel superior.'], src: 'Akao (1991); Escobar (s. f.)' },
);

/* ---------- Diseñador de KPI: familia, procesamiento y exhibición ---------- */
if (typeof KPI_STEPS !== 'undefined') {
  const def = KPI_STEPS.find(s => /Definici/.test(s.t)); if (def && !def.f.some(f => f[0] === 'familia')) def.f.splice(4, 0, ['familia', 'Familia del indicador', 'select', ['Calidad (Q)', 'Productividad (P)', 'Costo (C)', 'Entrega (E)', 'Seguridad (S)', 'Motivación (M)']]);
  const op = KPI_STEPS.find(s => /Operaci/.test(s.t));
  if (op && !op.f.some(f => f[0] === 'proc')) {
    const i = op.f.findIndex(f => f[0] === 'fuente') + 1;
    op.f.splice(i, 0, ['proc', 'Procesamiento de los datos', 'text', 'Ej.: Consolidación semanal en hoja de cálculo a partir del reporte del sistema'], ['exhib', 'Exhibición (dónde y cómo se muestra)', 'text', 'Ej.: Gráfico de intervalo corto en el tablero visual del área, actualizado cada lunes']);
  }
}
