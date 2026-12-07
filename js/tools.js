/* ===== Prácticas interactivas por módulo ===== */
const Tools = {};
const doneBtn = (id) => `<div class="btns no-print"><button class="btn ghost" onclick="Progress.mark('${id}');toast('Práctica marcada como completada ✔');this.textContent='✔ Práctica completada'">Marcar práctica como completada</button></div>`;

/* ---------- MÓDULO 1 ---------- */
const TIMELINE = [
  { y: '1911', n: 'Taylor', t: 'Administración científica', d: 'Frederick W. Taylor publica <em>The Principles of Scientific Management</em>: estudio de tiempos y movimientos, estándares de trabajo y pago por productividad. Primera medición sistemática del desempeño operativo.', k: 'Unidades por hora · tiempo estándar' },
  { y: '1916–20', n: 'Fayol · DuPont', t: 'Control y rentabilidad', d: 'Henri Fayol incluye el <strong>control</strong> como función administrativa. En DuPont se desarrolla la descomposición del retorno sobre la inversión (ROI) que hoy llamamos modelo DuPont.', k: 'ROI = margen × rotación' },
  { y: '1931', n: 'Shewhart', t: 'Control estadístico', d: 'Walter Shewhart formaliza las cartas de control y la distinción entre variación común y especial, base del pensamiento estadístico en gestión.', k: 'Límites de control' },
  { y: '1950s', n: 'Deming · Juran', t: 'Calidad total', d: 'Deming y Juran difunden en Japón el ciclo PHVA y la gestión por procesos. Se mide la calidad para mejorar el sistema, no para culpar a las personas.', k: '% defectos · costo de no calidad' },
  { y: '1954', n: 'Drucker', t: 'Dirección por objetivos', d: 'Peter Drucker populariza la APO (MBO): los objetivos se acuerdan entre jefe y colaborador y orientan la autogestión. En Francia se difunde el <em>tableau de bord</em>.', k: 'Cumplimiento de objetivos' },
  { y: '1970s', n: 'Grove (Intel)', t: 'Nacen las OKR', d: 'Andy Grove adapta la APO en Intel: objetivos ambiciosos con resultados clave medibles, ciclos cortos y transparencia. Lo documenta en <em>High Output Management</em> (1983).', k: 'Objetivo + resultados clave' },
  { y: '1992', n: 'Kaplan · Norton', t: 'Cuadro de Mando Integral', d: 'El Balanced Scorecard equilibra indicadores financieros con clientes, procesos internos y aprendizaje. En 2000–2004 se añaden los mapas estratégicos.', k: '4 perspectivas · mapa estratégico' },
  { y: '1999', n: 'Doerr (Google)', t: 'OKR en Silicon Valley', d: 'John Doerr presenta las OKR a los fundadores de Google; en 2018 publica <em>Measure What Matters</em> e incorpora las CFR (conversaciones, feedback, reconocimiento).', k: 'OKR + CFR' },
  { y: '2011–hoy', n: 'Industria 4.0', t: 'Datos en tiempo real e IA', d: 'IoT, nube, inteligencia de negocios, analítica predictiva e IA permiten tableros en tiempo real y alertas automáticas. Surgen reportes ESG. El reto es seleccionar lo relevante y evitar la “infoxicación”.', k: 'Tableros en vivo · ESG · analítica predictiva' },
];
Tools.m1 = (el) => {
  el.innerHTML = `
  <h2>Actividad 1 · Calculadora de eficacia, eficiencia y efectividad</h2>
  <p class="small muted">Compara lo programado con lo logrado. Usa el botón “¿Cómo se desarrolla?” para ver el propósito, las fórmulas y un ejemplo resuelto.</p>
  <div class="grid g2">
  <div class="card">
    <div class="row"><div><label>Resultado programado</label><input type="number" id="e_p" value="1000"></div><div><label>Resultado logrado</label><input type="number" id="e_l" value="920"></div></div>
    <div class="row"><div><label>Costo programado ($)</label><input type="number" id="e_cp" value="50000000"></div><div><label>Costo real ($)</label><input type="number" id="e_cr" value="47000000"></div></div>
    <div class="row"><div><label>Tiempo programado</label><input type="number" id="e_tp" value="6"></div><div><label>Tiempo real <span class="hint">misma unidad</span></label><input type="number" id="e_tr" value="6"></div></div>
  </div>
  <div class="card" id="eOut"></div>
  </div>
  ${doneBtn('m1:practica')}

  <h2>Actividad 2 · Del dato a la decisión</h2>
  <p>Clasifica cada elemento según su naturaleza.</p>
  <div id="sort1"></div>

  <h2>Actividad 3 · Línea de tiempo: de Taylor a la Industria 4.0 <small class="muted">(opcional)</small></h2>
  <p class="muted small">Haz clic en cada hito para explorarlo.</p>
  <div class="timeline">${TIMELINE.map((t, i) => `<div class="tl-item" data-i="${i}"><span class="dot"></span><div class="yr">${t.y}</div><div class="nm">${t.n}</div></div>`).join('')}</div>
  <div class="card tl-detail" id="tlDetail"></div>
`;
  const det = $('#tlDetail', el);
  const show = (i) => { $$('.tl-item', el).forEach((x, j) => x.classList.toggle('active', i === j)); const t = TIMELINE[i]; det.innerHTML = `<div class="kicker">${t.y}</div><h3>${t.t}</h3><p>${t.d}</p><span class="tag">Medición típica: ${t.k}</span>`; };
  $('.timeline', el).onclick = (e) => { const it = e.target.closest('.tl-item'); if (it) show(+it.dataset.i); };
  show(0);
  renderSorter($('#sort1', el), {
    bins: [{ id: 'dato', name: 'Dato', desc: 'hecho aislado' }, { id: 'ind', name: 'Indicador', desc: 'relación comparada con referente' }, { id: 'meta', name: 'Meta', desc: 'valor esperado con plazo' }, { id: 'base', name: 'Línea base', desc: 'punto de partida' }],
    items: [
      { t: 'Se vendieron 320 cafés el lunes', c: 'dato' },
      { t: 'El cliente Ruiz pagó la factura 1234', c: 'dato' },
      { t: '% de pedidos entregados a tiempo y completos', c: 'ind', why: 'Relaciona pedidos OK con pedidos totales y se compara con una meta.' },
      { t: 'Margen bruto = (Ventas − Costo) / Ventas', c: 'ind' },
      { t: 'Rotación de personal anual (%)', c: 'ind' },
      { t: 'NPS ≥ 45 al cierre de 2026', c: 'meta', why: 'Valor esperado + plazo = meta.' },
      { t: 'Reducir devoluciones a 2 % en el 2.º semestre', c: 'meta' },
      { t: 'OTIF promedio de 2025: 91 %', c: 'base', why: 'Es el punto de partida contra el cual se medirá el avance.' },
      { t: 'Costo por kilo medido en enero (antes del proyecto): $8.400', c: 'base' },
    ]
  });
  const calc = () => {
    const P = +$('#e_p', el).value, L = +$('#e_l', el).value, CP = +$('#e_cp', el).value, CR = +$('#e_cr', el).value, TP = +$('#e_tp', el).value || 1, TR = +$('#e_tr', el).value || 1;
    const eficacia = L / P; const eficiencia = (L / (CR * TR)) / (P / (CP * TP));
    const efect = (Math.min(eficacia, 1) + Math.min(eficiencia, 1)) / 2;
    const lab = (v) => v >= 1 ? semHTML({ c: 'g', t: 'Satisfactorio' }) : v >= .9 ? semHTML({ c: 'y', t: 'Aceptable' }) : semHTML({ c: 'r', t: 'Deficiente' });
    const labE = (v) => v >= .95 ? semHTML({ c: 'g', t: 'Alta' }) : v >= .85 ? semHTML({ c: 'y', t: 'Media' }) : semHTML({ c: 'r', t: 'Baja' });
    $('#eOut', el).innerHTML = `
      <div class="grid g3">
      <div><div class="small muted">Eficacia</div><div class="kpi-big">${pct(eficacia)}</div>${lab(eficacia)}</div>
      <div><div class="small muted">Eficiencia</div><div class="kpi-big">${fmt(eficiencia, 2)}</div>${lab(eficiencia)}</div>
      <div><div class="small muted">Efectividad</div><div class="kpi-big">${pct(efect)}</div>${labE(efect)}</div></div>
      <div class="result small"><strong>Lectura:</strong> se logró el ${pct(eficacia, 0)} de lo programado. Los recursos (dinero y tiempo) rindieron ${fmt(eficiencia, 2)} veces lo previsto: ${eficiencia >= 1 ? 'mejor' : 'peor'} uso de recursos que el plan. ${eficacia < 1 && eficiencia >= 1 ? 'Ojo: ahorrar costos sin lograr la meta puede ser una falsa eficiencia.' : ''}
      <br><span class="muted">Fórmulas según Función Pública (2018) y Beltrán Jaramillo (2000). La efectividad se presenta como promedio de eficacia y eficiencia (tope 100 %), una simplificación con fines de práctica.</span></div>`;
  };
  $$('input', el).forEach(i => i.addEventListener('input', calc)); calc();
};

/* ---------- MÓDULO 2 ---------- */
const TASK_VERBS = ['lanzar', 'hacer', 'realizar', 'implementar', 'crear', 'desarrollar', 'diseñar', 'contratar', 'organizar', 'capacitar', 'reunir', 'ejecutar', 'elaborar', 'publicar', 'enviar', 'comprar', 'instalar', 'definir', 'terminar', 'iniciar', 'migrar', 'construir', 'apoyar'];
const RESULT_VERBS = ['aumentar', 'incrementar', 'reducir', 'disminuir', 'alcanzar', 'lograr', 'mantener', 'subir', 'bajar', 'elevar', 'duplicar', 'llegar', 'conseguir', 'pasar', 'crecer', 'obtener'];
function checkKR(txt, ini, obj) {
  const t = (txt || '').toLowerCase().trim(); const first = t.split(/\s+/)[0] || '';
  const hasNum = /\d/.test(t) || (ini !== '' && obj !== '' && ini != null && obj != null);
  const task = TASK_VERBS.some(v => first.startsWith(v));
  const res = RESULT_VERBS.some(v => first.startsWith(v));
  const date = /(al|a|para|antes del?|hasta)\s+(el\s+)?(\d|ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic|cierre|final|fin|q\d|trimestre|semestre)/i.test(t) || /20\d\d/.test(t);
  return [
    { ok: t.length > 10, m: 'Está redactado' },
    { ok: res && !task, bad: task, m: task ? `Empieza con “${first}”: parece una tarea/iniciativa, no un resultado` : 'Usa un verbo de resultado (aumentar, reducir, alcanzar…)' },
    { ok: hasNum, m: 'Tiene métrica con valor de partida y objetivo' },
    { ok: date, m: 'Indica fecha o plazo' },
    { ok: !/mejorar|optimizar|fortalecer|potenciar/.test(t) || /\d/.test(t), m: 'Evita verbos vagos (mejorar, optimizar) sin cifra' },
  ];
}
Tools.m2 = (el) => {
  el.innerHTML = `
  <h2>Actividad 1 · ¿Objetivo, resultado clave o tarea?</h2>
  <div id="sort2"></div>
  <h2>Actividad 2 · Constructor y calificador de OKR</h2>
  <p class="muted small">Escribe tu OKR. El sistema revisa la calidad de la redacción en tiempo real y calcula el avance de cada KR. Puedes guardarla en tu portafolio.</p>
  <div id="okrBuilder"></div>
  ${doneBtn('m2:practica')}`;
  renderSorter($('#sort2', el), {
    bins: [{ id: 'o', name: '🎯 Objetivo', desc: 'qué, cualitativo, inspirador' }, { id: 'kr', name: '📏 Resultado clave', desc: 'medible, con cifra y plazo' }, { id: 't', name: '🛠️ Tarea / iniciativa', desc: 'actividad que hacemos' }],
    items: [
      { t: 'Deleitar a nuestros clientes corporativos', c: 'o' },
      { t: 'Ser la tienda en línea más confiable del sector hogar', c: 'o' },
      { t: 'Construir un equipo comercial de alto desempeño', c: 'o' },
      { t: 'Aumentar el NPS corporativo de 32 a 50 al 30 de junio', c: 'kr', why: 'Cifra inicial, cifra objetivo y fecha.' },
      { t: 'Reducir el tiempo de despacho de 48 h a 24 h en Q2', c: 'kr' },
      { t: 'Alcanzar 1.500 suscriptores pagos antes de septiembre', c: 'kr' },
      { t: 'Lanzar la nueva app móvil', c: 't', why: 'Es un entregable. El KR sería el efecto: p. ej., % de pedidos hechos desde la app.' },
      { t: 'Hacer 3 talleres de servicio al cliente', c: 't' },
      { t: 'Contratar un analista de datos', c: 't' },
    ]
  });
  const st = Store.get('okr_draft', { o: 'Convertirnos en la opción favorita de café de especialidad en Medellín', tipo: 'aspiracional', krs: [
    { t: 'Aumentar la tasa de recompra a 90 días de 22 % a 35 % al 31 de marzo', ini: 22, obj: 35, act: 30 },
    { t: 'Alcanzar un NPS de 60 en tiendas propias para el cierre del trimestre', ini: 41, obj: 60, act: 47 },
    { t: 'Lanzar el programa de fidelización', ini: '', obj: '', act: '' },
  ] });
  const ob = $('#okrBuilder', el);
  const draw = () => {
    ob.innerHTML = `<div class="card">
      <div class="row"><div style="flex:3"><label>🎯 Objetivo</label><input type="text" id="okO" value="${esc(st.o)}"></div>
      <div><label>Tipo</label><select id="okT"><option value="aspiracional" ${st.tipo === 'aspiracional' ? 'selected' : ''}>Aspiracional</option><option value="comprometida" ${st.tipo === 'comprometida' ? 'selected' : ''}>Comprometida</option></select></div></div>
      <ul class="checks" id="okOChk"></ul>
      ${st.krs.map((k, i) => `<div class="card" style="margin-top:12px" data-kr="${i}">
        <div class="flex-between"><strong>KR ${i + 1}</strong><button class="btn ghost sm" data-del="${i}">Eliminar</button></div>
        <input type="text" data-f="t" value="${esc(k.t)}" placeholder="Verbo de resultado + métrica + de X a Y + fecha">
        <div class="row"><div><label>Valor inicial</label><input type="number" data-f="ini" value="${k.ini}"></div><div><label>Valor objetivo</label><input type="number" data-f="obj" value="${k.obj}"></div><div><label>Valor actual</label><input type="number" data-f="act" value="${k.act}"></div><div><label>Avance</label><div class="kr-score kpi-big" style="font-size:1.4rem">—</div></div></div>
        <ul class="checks kr-chk"></ul></div>`).join('')}
      <div class="btns"><button class="btn ghost" id="okAdd" ${st.krs.length >= 5 ? 'disabled' : ''}>+ Agregar KR</button><button class="btn accent" id="okSave">Guardar en mi portafolio</button></div>
      <div class="result" id="okTot"></div></div>`;
    upd();
  };
  const upd = () => {
    const o = st.o.trim(); const wc = o.split(/\s+/).filter(Boolean).length;
    $('#okOChk', ob).innerHTML = [
      { ok: wc >= 3 && wc <= 16, m: 'Es breve y memorable (3–16 palabras)' },
      { ok: !/\d/.test(o), m: 'Es cualitativo (las cifras van en los KR)' },
      { ok: !TASK_VERBS.some(v => o.toLowerCase().startsWith(v)), m: 'Expresa un destino, no una tarea' },
    ].map(c => `<li class="${c.ok ? 'ok' : 'bad'}">${c.m}</li>`).join('');
    let sum = 0, n = 0;
    st.krs.forEach((k, i) => {
      const box = ob.querySelector(`[data-kr="${i}"]`);
      $('.kr-chk', box).innerHTML = checkKR(k.t, k.ini, k.obj).map(c => `<li class="${c.ok ? 'ok' : (c.bad ? 'bad' : '')}">${c.m}</li>`).join('');
      const ini = parseFloat(k.ini), obj = parseFloat(k.obj), act = parseFloat(k.act);
      let s = NaN; if (isFinite(ini) && isFinite(obj) && isFinite(act) && obj !== ini) s = Math.max(0, Math.min(1, (act - ini) / (obj - ini)));
      const c = !isFinite(s) ? 'n' : s >= .7 ? 'g' : s >= .4 ? 'y' : 'r';
      $('.kr-score', box).innerHTML = isFinite(s) ? `<span class="sem ${c}"><i></i>${fmt(s, 2)}</span>` : '<span class="small muted">sin datos</span>';
      if (isFinite(s)) { sum += s; n++; }
    });
    const avg = n ? sum / n : NaN;
    const nkr = st.krs.length;
    $('#okTot', ob).innerHTML = `<strong>Calificación del objetivo:</strong> ${isFinite(avg) ? fmt(avg, 2) : '—'} ${isFinite(avg) ? semHTML({ c: avg >= .7 ? 'g' : avg >= .4 ? 'y' : 'r', t: avg >= .7 ? 'Logrado' : avg >= .4 ? 'Avance parcial' : 'Sin avance suficiente' }) : ''}
      <div class="small" style="margin-top:6px">${nkr < 2 ? '⚠️ Se recomiendan al menos 2 KR.' : nkr > 5 ? '⚠️ Más de 5 KR diluye el foco.' : '✔ Número de KR adecuado.'}
      ${st.tipo === 'aspiracional' ? ' En una OKR aspiracional, 0,6–0,7 al cierre es un buen resultado.' : ' En una OKR comprometida se espera 1,0; cualquier valor menor requiere plan de recuperación.'}</div>`;
    Store.set('okr_draft', st);
  };
  ob.oninput = (e) => {
    if (e.target.id === 'okO') st.o = e.target.value;
    const kr = e.target.closest('[data-kr]'); if (kr && e.target.dataset.f) st.krs[+kr.dataset.kr][e.target.dataset.f] = e.target.value;
    upd();
  };
  ob.onchange = (e) => { if (e.target.id === 'okT') { st.tipo = e.target.value; upd(); } };
  ob.onclick = (e) => {
    if (e.target.id === 'okAdd') { st.krs.push({ t: '', ini: '', obj: '', act: '' }); draw(); }
    if (e.target.dataset.del != null) { st.krs.splice(+e.target.dataset.del, 1); draw(); }
    if (e.target.id === 'okSave') { const list = Store.get('okrs', []); list.push({ ...JSON.parse(JSON.stringify(st)), fecha: new Date().toISOString() }); Store.set('okrs', list); Progress.mark('m2:practica'); toast('OKR guardada en tu portafolio'); }
  };
  draw();
};

/* ---------- MÓDULO 3 ---------- */
const CFR_TYPES = {
  plan: { n: 'Planificación del ciclo (inicio de trimestre)', q: ['¿Qué es lo más importante que debemos lograr en los próximos 90 días y por qué?', '¿Cómo se conecta tu OKR con la OKR del área y de la empresa?', '¿Qué KR muestran el resultado y cuáles podrían generar efectos no deseados? ¿Qué indicador los parea?', '¿Esta OKR es comprometida o aspiracional?', '¿Qué recursos, apoyos o decisiones necesitas de mí?'] },
  checkin: { n: 'Check-in semanal o quincenal (1:1)', q: ['¿Cuál es tu nivel de confianza (1–10) de lograr cada KR? ¿Cambió desde la última vez?', '¿Qué dicen los indicadores esta semana? ¿Es una señal o variación normal?', '¿Qué funcionó y qué te bloqueó?', '¿Cuáles son tus 3 prioridades para la próxima semana?', '¿En qué te puedo ayudar?'] },
  mitad: { n: 'Revisión de mitad de ciclo', q: ['¿Qué KR están en verde, amarillo y rojo? ¿Por qué?', '¿Siguen siendo relevantes los objetivos o cambió el contexto?', '¿Debemos ajustar alguna meta, abandonar un KR o reasignar recursos?', '¿Qué aprendimos sobre qué acciones mueven realmente el indicador?'] },
  desarrollo: { n: 'Conversación de desarrollo / carrera', q: ['¿Qué habilidades quieres desarrollar este año?', '¿En qué tipo de proyectos o indicadores te gustaría tener más responsabilidad?', '¿Qué feedback has recibido que te parezca valioso?', '¿Cómo puedo apoyar tu crecimiento?'] },
  cierre: { n: 'Cierre y retrospectiva del ciclo', q: ['¿Qué calificación (0–1) obtuvo cada KR y qué explica el resultado?', '¿Qué logro merece reconocimiento y de quién?', '¿Qué haríamos diferente el próximo ciclo?', '¿Qué OKR continúa, cuál se cierra y cuál se convierte en KPI de seguimiento permanente?'] },
};
Tools.m3 = (el) => {
  el.innerHTML = `
  <h2>Actividad 1 · ¿Para qué se mide?</h2>
  <p>Relaciona cada situación con el propósito principal de la medición (Behn, 2003).</p>
  <div id="sort3"></div>
  <h2>Actividad 2 · Planificador de conversaciones CFR</h2>
  <div class="grid g2">
    <div class="card">
      <label>Tipo de conversación</label>
      <select id="cfrT">${Object.entries(CFR_TYPES).map(([k, v]) => `<option value="${k}">${v.n}</option>`).join('')}</select>
      <label>Colaborador / equipo</label><input type="text" id="cfrW" placeholder="Ej.: Laura – Jefe de tienda El Poblado">
      <label>Indicador o KR a conversar</label><input type="text" id="cfrK" placeholder="Ej.: Tasa de recompra 90 días: 28 % (meta 35 %)">
      <label>Reconocimiento específico que darás</label><textarea id="cfrR" placeholder="Ej.: El rediseño del turno de la mañana redujo la fila de 9 a 4 minutos."></textarea>
    </div>
    <div class="card" id="cfrOut"></div>
  </div>
  <h2>Actividad 3 · Árbol de alineación de OKR</h2>
  <p class="small muted">Escribe una OKR de empresa y despliégala en un área y un equipo. Verifica que cada nivel contribuya al superior.</p>
  <div class="grid g3" id="align">
    ${['Empresa', 'Área', 'Equipo'].map((n, i) => `<div class="card" style="border-top:4px solid ${['#0b1f3a', '#1f5f8b', '#b8912f'][i]}"><h3>${n}</h3><label>Objetivo</label><input type="text" data-a="${i}o"><label>KR principal</label><input type="text" data-a="${i}k"></div>`).join('')}
  </div>
  <div class="callout small" id="alignMsg">Completa los tres niveles.</div>
  ${doneBtn('m3:practica')}`;
  renderSorter($('#sort3', el), {
    bins: [{ id: 'ctl', name: 'Controlar' }, { id: 'apr', name: 'Aprender / mejorar' }, { id: 'mot', name: 'Motivar / celebrar' }, { id: 'pre', name: 'Presupuestar / decidir inversión' }],
    items: [
      { t: 'Verificar que la temperatura de la cadena de frío esté entre 2 y 6 °C', c: 'ctl' },
      { t: 'Revisar diariamente que las facturas se emitan sin errores', c: 'ctl' },
      { t: 'Probar dos precios en tiendas distintas y comparar margen', c: 'apr', why: 'Es un experimento: se mide para aprender.' },
      { t: 'Analizar en qué etapa del proceso se pierde más tiempo', c: 'apr' },
      { t: 'Mostrar en cartelera el récord de 120 días sin accidentes', c: 'mot' },
      { t: 'Plantear un reto trimestral de recompra para todas las tiendas', c: 'mot' },
      { t: 'Comparar el ROI de pauta digital vs. eventos para el plan del próximo año', c: 'pre', why: 'Guía la asignación de recursos.' },
      { t: 'Decidir si abrir una nueva sede según la rentabilidad por m² de las actuales', c: 'pre' },
    ]
  });
  const upd = () => {
    const t = CFR_TYPES[$('#cfrT', el).value]; const w = $('#cfrW', el).value || 'el colaborador'; const k = $('#cfrK', el).value; const r = $('#cfrR', el).value;
    $('#cfrOut', el).innerHTML = `<h3>Agenda: ${t.n}</h3><p class="small muted">Con ${esc(w)} · 30–45 min</p>
    ${k ? `<div class="callout small"><strong>Dato de partida</strong>${esc(k)}</div>` : ''}
    <ol>${t.q.map(q => `<li>${q}</li>`).join('')}</ol>
    ${r ? `<div class="callout amber small"><strong>🏅 Reconocimiento</strong>${esc(r)}</div>` : '<p class="small muted">💡 Incluye siempre un reconocimiento específico.</p>'}
    <p class="small"><strong>Cierre:</strong> acuerdos, responsables y fecha del próximo check-in.</p>
    <div class="btns no-print"><button class="btn ghost sm" onclick="window.print()">Imprimir agenda</button></div>`;
  };
  ['cfrT', 'cfrW', 'cfrK', 'cfrR'].forEach(id => $('#' + id, el).addEventListener('input', upd)); upd();
  const al = Store.get('align', {});
  $$('[data-a]', el).forEach(i => { i.value = al[i.dataset.a] || ''; });
  const alc = () => {
    $$('[data-a]', el).forEach(i => al[i.dataset.a] = i.value); Store.set('align', al);
    const filled = Object.values(al).filter(v => v && v.trim()).length;
    const issues = [];
    ['0k', '1k', '2k'].forEach((k, i) => { if (al[k] && !/\d/.test(al[k])) issues.push(`El KR de ${['empresa', 'área', 'equipo'][i]} no tiene cifra.`); });
    ['0o', '1o', '2o'].forEach((k, i) => { if (al[k] && /\d/.test(al[k])) issues.push(`El objetivo de ${['empresa', 'área', 'equipo'][i]} contiene cifras: llévalas al KR.`); });
    $('#alignMsg', el).innerHTML = filled < 6 ? `Completa los tres niveles (${filled}/6).` : issues.length ? '⚠️ ' + issues.join(' ') : '✔ Estructura completa. Pregúntate: si el equipo logra su KR, ¿mueve el KR del área? ¿Y este el de la empresa? Si la respuesta es “no necesariamente”, falta alineación.';
  };
  $('#align', el).addEventListener('input', alc); alc();
};

/* ---------- MÓDULO 4 ---------- */
Tools.m4 = (el) => {
  el.innerHTML = `
  <h2>Actividad 1 · ¿Adelantado o rezagado?</h2>
  <div id="sort4a"></div>
  <h2>Actividad 2 · Tipos de Parmenter: KRI, RI, PI y KPI</h2>
  <div id="sort4b"></div>
  <h2>Actividad 3 · Detecta el error de diseño</h2>
  <p class="small muted">Cada indicador tiene un problema. Elige cuál criterio SMART/CREMA incumple principalmente.</p>
  <div id="err4"></div>
  <div class="callout amber"><strong>Siguiente paso</strong>Diseña tu propio KPI con ficha técnica completa en el <a href="#/disenador">🧪 Diseñador de KPI</a>.</div>
  ${doneBtn('m4:practica')}`;
  renderSorter($('#sort4a', el), {
    bins: [{ id: 'lead', name: '⏩ Adelantado (leading)', desc: 'impulsor, anticipa' }, { id: 'lag', name: '⏪ Rezagado (lagging)', desc: 'resultado ya ocurrido' }],
    items: [
      { t: 'Utilidad neta trimestral', c: 'lag' }, { t: 'Rotación anual de personal', c: 'lag' }, { t: 'Ventas del mes', c: 'lag' }, { t: 'NPS del semestre', c: 'lag' },
      { t: 'Cotizaciones enviadas por semana', c: 'lead', why: 'Anticipa ventas futuras y el equipo puede influirlo hoy.' }, { t: '% mantenimiento preventivo ejecutado', c: 'lead' }, { t: 'Horas de formación por empleado', c: 'lead' }, { t: 'Visitas de seguimiento a clientes clave', c: 'lead' },
    ]
  });
  renderSorter($('#sort4b', el), {
    bins: [{ id: 'kri', name: 'KRI', desc: 'resultado global, para junta' }, { id: 'ri', name: 'RI', desc: 'resultado (a menudo financiero)' }, { id: 'pi', name: 'PI', desc: 'actividad de un equipo' }, { id: 'kpi', name: 'KPI', desc: 'crítico, frecuente, accionable' }],
    items: [
      { t: 'Rentabilidad sobre el capital empleado (anual)', c: 'kri' }, { t: 'Satisfacción general de clientes', c: 'kri' },
      { t: 'Ventas de ayer en el canal e-commerce', c: 'ri' }, { t: 'Margen bruto de la línea premium del mes', c: 'ri' },
      { t: '% de llamadas contestadas en < 30 s', c: 'pi' }, { t: 'Número de sugerencias implementadas por equipo', c: 'pi' },
      { t: 'Pedidos de clientes clave con retraso > 24 h (reporte diario a gerencia)', c: 'kpi', why: 'No financiero, diario, atribuible a un equipo y con acción clara: estilo Parmenter.' },
    ]
  });
  const ERR = [
    { i: '“Mejorar la satisfacción del cliente”', o: ['No es medible / no tiene fórmula', 'No es económico', 'No es relevante'], a: 0, e: 'No define cómo se calcula ni con qué meta. Mejor: NPS trimestral ≥ 45.' },
    { i: 'Encuesta presencial a 100 % de los clientes cada día para medir satisfacción', o: ['No es claro', 'No es económico', 'No tiene plazo'], a: 1, e: 'El costo de obtener el dato supera su utilidad. Una muestra mensual sería suficiente.' },
    { i: '“Número de correos enviados por el equipo comercial” para medir crecimiento de ventas', o: ['No es relevante / adecuado al objetivo', 'No es medible', 'No es monitoreable'], a: 0, e: 'Mide actividad, no se relaciona de forma suficiente con el resultado buscado.' },
    { i: '“Reducir los costos” (sin valor de partida ni fecha)', o: ['No tiene plazo ni meta cuantificada', 'No es relevante', 'No es económico'], a: 0, e: 'Falta línea base, meta y fecha: “reducir el costo por pedido de $12.000 a $10.500 a diciembre”.' },
    { i: 'Índice de “calidad percibida” calculado por el gerente según su criterio personal', o: ['No es monitoreable por terceros', 'No es económico', 'No tiene plazo'], a: 0, e: 'Un tercero no puede verificarlo ni replicarlo.' },
  ];
  $('#err4', el).innerHTML = ERR.map((x, i) => `<div class="q" data-i="${i}"><h4>${x.i}</h4>${x.o.map((o, j) => `<button class="opt" data-j="${j}">${o}</button>`).join('')}<div class="exp">${x.e}</div></div>`).join('');
  $('#err4', el).onclick = (e) => {
    const b = e.target.closest('.opt'); if (!b) return; const q = b.closest('.q'); if (q.classList.contains('answered')) return;
    const x = ERR[+q.dataset.i]; q.classList.add('answered');
    $$('.opt', q).forEach((o, j) => { if (j === x.a) o.classList.add('right'); else if (o === b) o.classList.add('wrong'); });
  };
};

/* ---------- MÓDULO 5 ---------- */
const METRICS = [
  // Financieras
  { c: 'fin', n: 'Margen bruto', i: [['ventas', 'Ventas netas ($)', 850000000], ['costo', 'Costo de ventas ($)', 510000000]], f: v => (v.ventas - v.costo) / v.ventas, u: '%', s: 'up', m: 0.4, fx: '(Ventas − Costo de ventas) / Ventas', d: 'Cuánto queda de cada peso vendido después de pagar el costo directo del producto. Depende del precio y del costo de producción o compra.' },
  { c: 'fin', n: 'Margen EBITDA', i: [['ebitda', 'EBITDA ($)', 127500000], ['ventas', 'Ventas netas ($)', 850000000]], f: v => v.ebitda / v.ventas, u: '%', s: 'up', m: 0.15, fx: 'EBITDA / Ventas', d: 'Capacidad operativa de generar caja antes de intereses, impuestos, depreciaciones y amortizaciones.' },
  { c: 'fin', n: 'Margen neto', i: [['un', 'Utilidad neta ($)', 59500000], ['ventas', 'Ventas netas ($)', 850000000]], f: v => v.un / v.ventas, u: '%', s: 'up', m: 0.08, fx: 'Utilidad neta / Ventas', d: 'Porción de las ventas que se convierte en utilidad para los socios.' },
  { c: 'fin', n: 'ROA', i: [['un', 'Utilidad neta ($)', 59500000], ['act', 'Activos totales ($)', 700000000]], f: v => v.un / v.act, u: '%', s: 'up', m: 0.08, fx: 'Utilidad neta / Activos totales', d: 'Rentabilidad generada por cada peso invertido en activos.' },
  { c: 'fin', n: 'ROE', i: [['un', 'Utilidad neta ($)', 59500000], ['pat', 'Patrimonio ($)', 380000000]], f: v => v.un / v.pat, u: '%', s: 'up', m: 0.15, fx: 'Utilidad neta / Patrimonio', d: 'Rentabilidad para los accionistas. Compárala con el costo de oportunidad del capital.' },
  { c: 'fin', n: 'Razón corriente', i: [['ac', 'Activo corriente ($)', 260000000], ['pc', 'Pasivo corriente ($)', 170000000]], f: v => v.ac / v.pc, u: 'x', s: 'up', m: 1.5, fx: 'Activo corriente / Pasivo corriente', d: 'Liquidez de corto plazo: cuántos pesos de activo corriente respaldan cada peso de deuda corriente.' },
  { c: 'fin', n: 'Prueba ácida', i: [['ac', 'Activo corriente ($)', 260000000], ['inv', 'Inventarios ($)', 95000000], ['pc', 'Pasivo corriente ($)', 170000000]], f: v => (v.ac - v.inv) / v.pc, u: 'x', s: 'up', m: 1, fx: '(Activo corriente − Inventarios) / Pasivo corriente', d: 'Liquidez sin depender de vender el inventario.' },
  { c: 'fin', n: 'Nivel de endeudamiento', i: [['pas', 'Pasivo total ($)', 320000000], ['act', 'Activo total ($)', 700000000]], f: v => v.pas / v.act, u: '%', s: 'down', m: 0.6, fx: 'Pasivo total / Activo total', d: 'Proporción de los activos financiada por terceros. Muy alto aumenta el riesgo financiero.' },
  { c: 'fin', n: 'Días de cartera', i: [['cxc', 'Cuentas por cobrar ($)', 110000000], ['vc', 'Ventas a crédito del año ($)', 600000000]], f: v => v.cxc / v.vc * 365, u: 'días', s: 'down', m: 45, fx: '(Cuentas por cobrar / Ventas a crédito) × 365', d: 'Días promedio que tardan los clientes en pagar. Impacta directamente la caja.' },
  { c: 'fin', n: 'Punto de equilibrio (unidades)', i: [['cf', 'Costos fijos del período ($)', 180000000], ['p', 'Precio unitario ($)', 25000], ['cv', 'Costo variable unitario ($)', 14000]], f: v => v.cf / (v.p - v.cv), u: 'und', s: 'down', m: 18000, fx: 'Costos fijos / (Precio − Costo variable unitario)', d: 'Unidades que hay que vender para no ganar ni perder. Compáralo con la venta real o esperada.' },
  // Operación
  { c: 'op', n: 'OEE (eficiencia global de equipos)', i: [['d', 'Disponibilidad (%)', 90], ['r', 'Rendimiento (%)', 88], ['q', 'Calidad (%)', 97]], f: v => v.d / 100 * v.r / 100 * v.q / 100, u: '%', s: 'up', m: 0.85, fx: 'Disponibilidad × Rendimiento × Calidad', d: '85 % suele citarse como referencia de clase mundial; muchas plantas operan entre 40 % y 65 %.' },
  { c: 'op', n: 'OTIF', i: [['ok', 'Pedidos a tiempo y completos', 1178], ['tot', 'Pedidos totales', 1240]], f: v => v.ok / v.tot, u: '%', s: 'up', m: 0.97, fx: 'Pedidos a tiempo y completos / Pedidos totales', d: 'Mide la promesa de servicio logístico desde la óptica del cliente.' },
  { c: 'op', n: 'Rotación de inventario', i: [['cv', 'Costo de ventas anual ($)', 510000000], ['inv', 'Inventario promedio ($)', 95000000]], f: v => v.cv / v.inv, u: 'veces', s: 'up', m: 8, fx: 'Costo de ventas / Inventario promedio  (Días = 365 / rotación)', d: 'Cuántas veces se renueva el inventario al año. Indicador de rango: demasiado alto puede causar quiebres.' },
  { c: 'op', n: 'Tasa de defectos', i: [['def', 'Unidades defectuosas', 420], ['prod', 'Unidades producidas', 36000]], f: v => v.def / v.prod, u: '%', s: 'down', m: 0.01, fx: 'Unidades defectuosas / Unidades producidas', d: 'Calidad del proceso. Puede expresarse también en partes por millón (PPM).' },
  { c: 'op', n: 'Productividad laboral', i: [['u', 'Unidades producidas', 36000], ['h', 'Horas-hombre trabajadas', 4800]], f: v => v.u / v.h, u: 'und/h', s: 'up', m: 8, fx: 'Unidades producidas / Horas-hombre', d: 'Salida por unidad de trabajo. Compárala en el tiempo, no entre procesos distintos.' },
  // Comerciales
  { c: 'com', n: 'Cumplimiento de cuota', i: [['v', 'Ventas reales ($)', 212000000], ['q', 'Cuota / presupuesto ($)', 230000000]], f: v => v.v / v.q, u: '%', s: 'up', m: 1, fx: 'Ventas reales / Cuota', d: 'Eficacia comercial frente a lo presupuestado.' },
  { c: 'com', n: 'Crecimiento de ventas', i: [['a', 'Ventas período actual ($)', 850000000], ['b', 'Ventas período anterior ($)', 760000000]], f: v => (v.a - v.b) / v.b, u: '%', s: 'up', m: 0.1, fx: '(Ventas actuales − Ventas anteriores) / Ventas anteriores', d: 'Compáralo con la inflación y con el crecimiento del mercado para saber si se gana participación.' },
  { c: 'com', n: 'Ticket promedio', i: [['v', 'Ventas ($)', 98000000], ['t', 'Número de transacciones', 5600]], f: v => v.v / v.t, u: '$', s: 'up', m: 18000, fx: 'Ventas / Número de transacciones', d: 'Valor promedio de cada compra; se mueve con venta cruzada y venta adicional.' },
  { c: 'com', n: 'Tasa de conversión', i: [['c', 'Ventas cerradas', 46], ['o', 'Oportunidades / visitas calificadas', 380]], f: v => v.c / v.o, u: '%', s: 'up', m: 0.15, fx: 'Ventas cerradas / Oportunidades', d: 'Eficacia del embudo comercial. Analízala por etapa.' },
  // Marketing
  { c: 'mkt', n: 'CAC (costo de adquisición)', i: [['g', 'Gasto en marketing + ventas ($)', 36000000], ['n', 'Nuevos clientes', 480]], f: v => v.g / v.n, u: '$', s: 'down', m: 70000, fx: '(Gasto en marketing + ventas) / Nuevos clientes', d: 'Cuánto cuesta conseguir un cliente nuevo.' },
  { c: 'mkt', n: 'LTV (valor del ciclo de vida)', i: [['t', 'Ticket promedio ($)', 17500], ['f', 'Compras por año', 14], ['m', 'Margen bruto (%)', 40], ['y', 'Años promedio de relación', 2.5]], f: v => v.t * v.f * v.m / 100 * v.y, u: '$', s: 'up', m: 200000, fx: 'Ticket × Frecuencia anual × Margen × Años de relación', d: 'Margen que deja un cliente durante su relación con la empresa (versión simplificada, sin descuento financiero).' },
  { c: 'mkt', n: 'Relación LTV / CAC', i: [['ltv', 'LTV ($)', 245000], ['cac', 'CAC ($)', 75000]], f: v => v.ltv / v.cac, u: 'x', s: 'up', m: 3, fx: 'LTV / CAC', d: 'Referencia frecuente: ≥ 3. Menor a 1 significa que se destruye valor con cada cliente nuevo.' },
  { c: 'mkt', n: 'Churn (tasa de abandono)', i: [['p', 'Clientes perdidos en el período', 85], ['i', 'Clientes al inicio del período', 1700]], f: v => v.p / v.i, u: '%', s: 'down', m: 0.04, fx: 'Clientes perdidos / Clientes al inicio', d: 'Clave en modelos de suscripción. Reducir el churn suele ser más barato que adquirir.' },
  { c: 'mkt', n: 'NPS (Net Promoter Score)', i: [['pr', 'Promotores (9–10)', 230], ['pa', 'Pasivos (7–8)', 110], ['de', 'Detractores (0–6)', 60]], f: v => { const t = v.pr + v.pa + v.de; return (v.pr - v.de) / t * 100; }, u: 'pts', s: 'up', m: 40, fx: '% Promotores − % Detractores  (rango −100 a +100)', d: 'Probabilidad de recomendación. Compáralo con el sector y analiza los comentarios de los detractores.' },
  { c: 'mkt', n: 'ROMI (retorno de inversión en marketing)', i: [['mg', 'Margen bruto atribuible a la campaña ($)', 42000000], ['inv', 'Inversión de la campaña ($)', 15000000]], f: v => (v.mg - v.inv) / v.inv, u: '%', s: 'up', m: 1, fx: '(Margen atribuible − Inversión) / Inversión', d: 'Usa margen, no ventas, para no sobreestimar el retorno.' },
  // TI
  { c: 'ti', n: 'Disponibilidad del servicio', i: [['t', 'Tiempo total del período (h)', 720], ['c', 'Tiempo de caída no planificada (h)', 2.5]], f: v => (v.t - v.c) / v.t, u: '%', s: 'up', m: 0.995, fx: '(Tiempo total − Tiempo de caída) / Tiempo total', d: '99,5 % mensual ≈ 3,6 h de caída; 99,9 % ≈ 43 min.' },
  { c: 'ti', n: 'MTTR (tiempo medio de reparación)', i: [['h', 'Horas totales de reparación', 18], ['n', 'Número de incidentes', 12]], f: v => v.h / v.n, u: 'h', s: 'down', m: 2, fx: 'Tiempo total de reparación / Número de incidentes', d: 'Capacidad de respuesta y recuperación del equipo de soporte.' },
  { c: 'ti', n: 'MTBF (tiempo medio entre fallas)', i: [['h', 'Horas de operación', 720], ['n', 'Número de fallas', 4]], f: v => v.h / v.n, u: 'h', s: 'up', m: 200, fx: 'Horas de operación / Número de fallas', d: 'Confiabilidad del sistema o equipo.' },
  { c: 'ti', n: 'Cumplimiento de ANS (SLA)', i: [['ok', 'Tickets resueltos dentro del ANS', 412], ['t', 'Tickets totales', 450]], f: v => v.ok / v.t, u: '%', s: 'up', m: 0.95, fx: 'Tickets dentro del ANS / Tickets totales', d: 'Párealo con la satisfacción del usuario para evitar cierres apresurados.' },
];
const CATS = { fin: '💰 Financieras', op: '⚙️ Operación', com: '🤝 Comerciales', mkt: '📣 Marketing y clientes', ti: '💻 TI' };
function fmtU(v, u) { if (!isFinite(v)) return '—'; if (u === '%') return pct(v); if (u === '$') return money(v); return fmt(v, 2) + ' ' + u; }
Tools.m5 = (el) => {
  let cat = 'fin', idx = 0;
  el.innerHTML = `<h2>Calculadora de métricas de gestión</h2>
  <p class="small muted">Elige una familia y una métrica. Los valores de ejemplo son ilustrativos (no corresponden a una empresa real); reemplázalos por los de tu caso. Para metas en %, escribe el valor como porcentaje (ej. 40).</p>
  <div class="pill-tabs" id="mCats">${Object.entries(CATS).map(([k, v]) => `<button data-c="${k}">${v}</button>`).join('')}</div>
  <div class="grid" style="grid-template-columns:280px 1fr;align-items:start" id="mGrid">
    <div class="card" id="mList" style="padding:8px"></div>
    <div class="card" id="mCalc"></div>
  </div>
  ${doneBtn('m5:practica')}`;
  const list = () => METRICS.map((m, i) => ({ m, i })).filter(x => x.m.c === cat);
  const drawList = () => {
    $$('#mCats button', el).forEach(b => b.classList.toggle('active', b.dataset.c === cat));
    $('#mList', el).innerHTML = list().map(x => `<button class="opt ${x.i === idx ? 'sel' : ''}" style="margin:4px 0" data-i="${x.i}">${x.m.n}</button>`).join('');
  };
  const drawCalc = () => {
    const m = METRICS[idx]; const metaShow = m.u === '%' ? m.m * 100 : m.m;
    const src = m.c === 'fin' ? 'Gitman y Zutter (2016); Marr (2012)' : /OEE/.test(m.n) ? 'Nakajima (1988)' : /NPS/.test(m.n) ? 'Reichheld (2003)' : m.c === 'ti' ? 'Forsgren, Humble y Kim (2018); Marr (2012)' : 'Marr (2012)';
    $('#mCalc', el).innerHTML = `<h3>${m.n}</h3><span class="formula">${m.fx}</span>
      <div class="row">${m.i.map(([k, l, d]) => `<div><label>${l}</label><input type="number" data-k="${k}" value="${d}"></div>`).join('')}</div>
      <div class="row"><div><label>Meta ${m.u === '%' ? '(%)' : '(' + m.u + ')'}</label><input type="number" id="mMeta" value="${+metaShow.toFixed(4)}"></div>
      <div><label>Sentido</label><select id="mSent"><option value="up" ${m.s === 'up' ? 'selected' : ''}>Creciente (más es mejor)</option><option value="down" ${m.s === 'down' ? 'selected' : ''}>Decreciente (menos es mejor)</option></select></div>
      <div><label>Tolerancia amarillo (%)</label><input type="number" id="mTol" value="10"></div></div>
      <div class="result" id="mRes"></div>
      <p class="small"><strong>Interpretación:</strong> ${m.d}</p><p class="cite">Fuente: ${src}.</p>`;
    compute();
  };
  const compute = () => {
    const m = METRICS[idx]; const v = {};
    $$('[data-k]', el).forEach(i => v[i.dataset.k] = parseFloat(i.value));
    const r = m.f(v); let meta = parseFloat($('#mMeta', el).value); if (m.u === '%') meta /= 100;
    const s = semaforo(r, meta, $('#mSent', el).value, (parseFloat($('#mTol', el).value) || 0) / 100);
    $('#mRes', el).innerHTML = `<div class="flex-between"><div><div class="small muted">Resultado</div><div class="kpi-big">${fmtU(r, m.u)}</div></div><div style="text-align:right">${semHTML(s)}<div class="small muted">Meta: ${fmtU(meta, m.u)} · Cumplimiento: ${isFinite(s.cumpl) ? pct(s.cumpl, 0) : '—'}</div></div></div>`;
  };
  el.addEventListener('click', (e) => {
    const c = e.target.closest('[data-c]'); if (c) { cat = c.dataset.c; idx = list()[0].i; drawList(); drawCalc(); }
    const b = e.target.closest('#mList [data-i]'); if (b) { idx = +b.dataset.i; drawList(); drawCalc(); }
  });
  el.addEventListener('input', (e) => { if (e.target.closest('#mCalc')) compute(); });
  el.addEventListener('change', (e) => { if (e.target.closest('#mCalc')) compute(); });
  drawList(); drawCalc();
  if (window.matchMedia('(max-width: 860px)').matches) $('#mGrid', el).style.gridTemplateColumns = '1fr';
};

/* ---------- MÓDULO 6 ---------- */
const GOODHART = [
  { k: 'Tiempo promedio de atención por llamada (call center)', p: 'Los agentes cortan llamadas o transfieren casos complejos para bajar el promedio. El cliente debe llamar varias veces.', o: ['Número de llamadas atendidas', 'Tasa de resolución en el primer contacto', 'Horas conectadas del agente'], a: 1 },
  { k: 'Cumplimiento de ventas mensual con comisión', p: 'Se adelantan pedidos del mes siguiente, se otorgan descuentos excesivos o se vende a clientes con mal historial de pago.', o: ['Margen bruto de las ventas y días de cartera', 'Número de visitas comerciales', 'Ventas en unidades'], a: 0 },
  { k: 'Número de tickets de TI cerrados por semana', p: 'Se cierran tickets sin resolver de fondo y se priorizan los más fáciles; los problemas complejos se acumulan.', o: ['Tickets abiertos', 'Tasa de reapertura de tickets y satisfacción del usuario', 'Horas extra del equipo'], a: 1 },
  { k: 'Reducción del inventario (días)', p: 'Se dejan de comprar insumos críticos; aparecen quiebres de stock y ventas perdidas.', o: ['Nivel de servicio / quiebres de stock', 'Número de proveedores', 'Costo de bodega'], a: 0 },
  { k: 'Unidades producidas por turno', p: 'Se sacrifica la calidad y se omite el mantenimiento para producir más; aumentan reprocesos y fallas.', o: ['Horas trabajadas', 'Tasa de defectos y % mantenimiento preventivo cumplido', 'Número de operarios'], a: 1 },
];
const JUDGE = ['siempre', 'nunca', 'flojo', 'perezos', 'irresponsable', 'incompetente', 'desordenad', 'mala actitud', 'descuidad', 'no te importa', 'eres '];
Tools.m6 = (el) => {
  el.innerHTML = `
  <h2>Actividad 1 · Cazador de efectos perversos (Ley de Goodhart)</h2>
  <p class="small muted">Para cada indicador, anticipa el comportamiento indeseado y elige el mejor indicador pareado.</p>
  <div id="gh"></div>
  <h2>Actividad 2 · Constructor de feedback SCI basado en indicadores</h2>
  <div class="grid g2">
    <div class="card">
      <div class="row"><div><label>Indicador</label><input type="text" id="sbK" value="OTIF zona norte"></div><div><label>Valor anterior</label><input type="text" id="sbA" value="96 %"></div><div><label>Valor actual</label><input type="text" id="sbB" value="89 %"></div><div><label>Meta</label><input type="text" id="sbM" value="97 %"></div></div>
      <label>S · Situación <span class="hint">cuándo y dónde</span></label><input type="text" id="sbS" value="En la revisión semanal del martes">
      <label>C · Comportamiento observable</label><textarea id="sbC">los despachos se programaron sin confirmar el inventario disponible en bodega</textarea>
      <label>I · Impacto</label><textarea id="sbI">se generaron 14 pedidos incompletos y 3 reclamos de clientes clave</textarea>
      <label>Pregunta abierta y propuesta de acuerdo</label><textarea id="sbQ">¿Qué ves tú que esté causando esto y qué podríamos ajustar esta semana?</textarea>
    </div>
    <div class="card"><h3>Tu mensaje</h3><div id="sbOut" class="result"></div><ul class="checks" id="sbChk"></ul></div>
  </div>
  ${doneBtn('m6:practica')}`;
  $('#gh', el).innerHTML = GOODHART.map((g, i) => `<div class="q" data-i="${i}"><h4>📌 ${g.k}</h4>
    <details class="acc"><summary>¿Qué podría salir mal? (piénsalo antes de abrir)</summary><p class="small">${g.p}</p></details>
    <p class="small"><strong>¿Qué indicador pareado lo equilibra mejor?</strong></p>
    ${g.o.map((o, j) => `<button class="opt" data-j="${j}">${o}</button>`).join('')}
    <div class="exp">${g.a === -1 ? '' : 'El indicador pareado mide el contraefecto: así el equipo no puede “ganar” el número sacrificando el resultado real.'}</div></div>`).join('');
  $('#gh', el).onclick = (e) => {
    const b = e.target.closest('.opt'); if (!b) return; const q = b.closest('.q'); if (q.classList.contains('answered')) return;
    const g = GOODHART[+q.dataset.i]; q.classList.add('answered');
    $$('.opt', q).forEach((o, j) => { if (j === g.a) o.classList.add('right'); else if (o === b) o.classList.add('wrong'); });
  };
  const ids = ['sbK', 'sbA', 'sbB', 'sbM', 'sbS', 'sbC', 'sbI', 'sbQ'];
  const upd = () => {
    const v = {}; ids.forEach(i => v[i] = $('#' + i, el).value.trim());
    $('#sbOut', el).innerHTML = `“${esc(v.sbS)}, vi que <strong>${esc(v.sbK)}</strong> pasó de ${esc(v.sbA)} a ${esc(v.sbB)} (meta: ${esc(v.sbM)}) y que ${esc(v.sbC)}. Esto tuvo como efecto que ${esc(v.sbI)}. ${esc(v.sbQ)}”`;
    const all = (v.sbC + ' ' + v.sbI).toLowerCase();
    const judged = JUDGE.filter(w => all.includes(w));
    $('#sbChk', el).innerHTML = [
      { ok: !!v.sbS, m: 'Describe la situación (cuándo/dónde)' },
      { ok: /\d/.test(v.sbA + v.sbB), m: 'Incluye el dato del indicador' },
      { ok: judged.length === 0, m: judged.length ? `Evita juicios o generalizaciones: “${judged.join('”, “')}”` : 'Describe conductas, no juicios sobre la persona' },
      { ok: v.sbI.length > 10, m: 'Explica el impacto' },
      { ok: /\?/.test(v.sbQ), m: 'Abre la conversación con una pregunta' },
    ].map(c => `<li class="${c.ok ? 'ok' : 'bad'}">${c.m}</li>`).join('');
  };
  ids.forEach(i => $('#' + i, el).addEventListener('input', upd)); upd();
};

/* ---------- MÓDULO 7 ---------- */
const XMR_SETS = {
  estable: { n: 'Proceso estable', d: [93, 95, 92, 94, 96, 93, 91, 95, 94, 92, 96, 93, 94, 95, 92, 94] },
  nivel: { n: 'Cambio de nivel', d: [93, 95, 92, 94, 96, 93, 94, 95, 89, 88, 90, 87, 89, 88, 90, 89] },
  tendencia: { n: 'Tendencia', d: [90, 91, 90, 92, 91, 92, 93, 94, 95, 96, 97, 96, 97, 98, 97, 98] },
  pico: { n: 'Punto atípico', d: [94, 95, 93, 94, 96, 93, 94, 82, 95, 94, 93, 95, 94, 96, 93, 94] },
};
function xmr(data) {
  const mean = data.reduce((a, b) => a + b, 0) / data.length;
  const mr = data.slice(1).map((v, i) => Math.abs(v - data[i]));
  const mrb = mr.reduce((a, b) => a + b, 0) / (mr.length || 1);
  const U = mean + 2.66 * mrb, L = mean - 2.66 * mrb;
  const sig = new Array(data.length).fill(null); const msgs = [];
  data.forEach((v, i) => { if (v > U || v < L) { sig[i] = 'out'; } });
  if (sig.includes('out')) msgs.push(`Regla 1: ${sig.filter(s => s === 'out').length} punto(s) fuera de los límites naturales.`);
  let run = 0, side = 0, flagged = false;
  data.forEach((v, i) => { const s = v > mean ? 1 : v < mean ? -1 : 0; if (s !== 0 && s === side) run++; else { side = s; run = s ? 1 : 0; } if (run >= 8) { for (let k = i - run + 1; k <= i; k++) sig[k] = sig[k] || 'run'; flagged = true; } });
  if (flagged) msgs.push('Regla 2: 8 o más puntos seguidos del mismo lado del promedio (cambio de nivel).');
  let up = 1, dn = 1, tr = false;
  for (let i = 1; i < data.length; i++) { up = data[i] > data[i - 1] ? up + 1 : 1; dn = data[i] < data[i - 1] ? dn + 1 : 1; if (up >= 6 || dn >= 6) { const r = Math.max(up, dn); for (let k = i - r + 1; k <= i; k++) sig[k] = sig[k] || 'trend'; tr = true; } }
  if (tr) msgs.push('Regla 3: 6 o más puntos seguidos subiendo o bajando (tendencia).');
  return { mean, mrb, U, L, sig, msgs };
}
Tools.m7 = (el) => {
  el.innerHTML = `
  <div class="pill-tabs" id="m7tabs"><button data-t="xmr" class="active">📈 Ruido vs. señal (XmR)</button><button data-t="sens">🎚️ Sensibilidad y escenarios</button><button data-t="map">🗺️ Mapa estratégico</button><button data-t="team">👥 Índice de equipo</button></div>
  <div id="m7body"></div>
  ${doneBtn('m7:practica')}`;
  const body = $('#m7body', el);
  const tabs = { xmr: drawXmr, sens: drawSens, map: (b) => Lab.strategyMap(b), team: drawTeam };
  $('#m7tabs', el).onclick = (e) => { const b = e.target.closest('[data-t]'); if (!b) return; $$('#m7tabs button', el).forEach(x => x.classList.toggle('active', x === b)); tabs[b.dataset.t](body); };
  drawXmr(body);
};
function drawXmr(b) {
  b.innerHTML = `<h2>Analizador de carta XmR</h2>
  <p class="small muted">Pega los valores del indicador (uno por período, separados por coma o salto de línea) o elige un caso de ejemplo. El sistema calcula los límites naturales y detecta señales.</p>
  <div class="pill-tabs">${Object.entries(XMR_SETS).map(([k, v]) => `<button data-set="${k}">${v.n}</button>`).join('')}</div>
  <div class="row"><div style="flex:3"><label>Valores</label><textarea id="xData"></textarea></div><div><label>Meta (opcional)</label><input type="number" id="xMeta" value="95"></div></div>
  <div id="xChart" style="margin-top:12px"></div><div id="xRes" class="result"></div>`;
  const run = () => {
    const d = $('#xData', b).value.split(/[\s,;]+/).map(s => parseFloat(s.replace(',', '.'))).filter(isFinite);
    if (d.length < 4) { $('#xRes', b).textContent = 'Ingresa al menos 4 valores.'; $('#xChart', b).innerHTML = ''; return; }
    const r = xmr(d); const meta = parseFloat($('#xMeta', b).value);
    const colors = r.sig.map(s => s === 'out' ? '#b33a3a' : s ? '#c08a12' : '#1f5f8b');
    $('#xChart', b).innerHTML = lineChart({ labels: d.map((_, i) => 'P' + (i + 1)), series: [{ name: 'Indicador', data: d, color: '#1f5f8b', pointColors: colors }],
      hlines: [{ y: r.U, color: '#b33a3a', label: 'LSN ' + fmt(r.U, 1), dash: true }, { y: r.L, color: '#b33a3a', label: 'LIN ' + fmt(r.L, 1), dash: true }, { y: r.mean, color: '#33415c', label: 'Promedio ' + fmt(r.mean, 1) }, ...(isFinite(meta) ? [{ y: meta, color: '#b8912f', label: 'Meta ' + fmt(meta, 1) }] : [])] });
    const capaz = isFinite(meta) ? (r.L >= meta ? 'El proceso, tal como está, cumple la meta de forma consistente.' : r.U < meta ? 'Ni siquiera el límite superior alcanza la meta: el sistema actual <strong>no puede</strong> cumplirla. Se requiere rediseñar el proceso, no presionar a las personas.' : 'La meta está dentro de los límites: a veces se cumplirá y a veces no, solo por variación común. No celebres ni castigues cada punto.') : '';
    $('#xRes', b).innerHTML = `<div class="grid g4"><div><span class="small muted">Promedio</span><div class="kpi-big" style="font-size:1.5rem">${fmt(r.mean, 2)}</div></div><div><span class="small muted">Rango móvil promedio</span><div class="kpi-big" style="font-size:1.5rem">${fmt(r.mrb, 2)}</div></div><div><span class="small muted">Límite superior</span><div class="kpi-big" style="font-size:1.5rem">${fmt(r.U, 2)}</div></div><div><span class="small muted">Límite inferior</span><div class="kpi-big" style="font-size:1.5rem">${fmt(r.L, 2)}</div></div></div>
    <p>${r.msgs.length ? '🚨 <strong>Señales detectadas:</strong><br>' + r.msgs.join('<br>') + '<br>Investiga qué cambió en esos períodos (causa especial).' : '✅ <strong>Sin señales:</strong> la variación es propia del sistema (causa común). Reaccionar a cada subida o bajada solo agrega ruido.'}</p><p>${capaz}</p>`;
  };
  b.querySelector('.pill-tabs').onclick = (e) => { const s = e.target.closest('[data-set]'); if (!s) return; $('#xData', b).value = XMR_SETS[s.dataset.set].d.join(', '); run(); };
  $('#xData', b).value = XMR_SETS.nivel.d.join(', ');
  $('#xData', b).addEventListener('input', run); $('#xMeta', b).addEventListener('input', run); run();
}
function drawSens(b) {
  const v = { p: 18000, q: 9000, cv: 9500, cf: 52000000 };
  const names = { p: 'Precio unitario ($)', q: 'Volumen (unidades/mes)', cv: 'Costo variable unitario ($)', cf: 'Costos fijos mensuales ($)' };
  b.innerHTML = `<h2>Simulador de sensibilidad y escenarios</h2>
  <p class="small muted">Caso: línea de café empacado de Nubalia. Mueve las variables y observa cómo cambia la utilidad operativa. El tornado muestra el impacto de una variación de ±10 % en cada variable.</p>
  <div class="grid g2"><div class="card" id="sIn"></div><div class="card" id="sOut"></div></div>
  <div class="card" style="margin-top:16px"><h3>Gráfico de tornado (±10 %)</h3><div id="sTor"></div></div>
  <div class="card" style="margin-top:16px"><h3>Escenarios</h3><div class="table-wrap" id="sEsc"></div></div>`;
  const base = { ...v };
  const util = (x) => x.q * (x.p - x.cv) - x.cf;
  const draw = () => {
    $('#sIn', b).innerHTML = Object.keys(v).map(k => `<label>${names[k]}: <span class="mono">${fmt(v[k], 0)}</span> <span class="hint">(${v[k] >= base[k] ? '+' : ''}${fmt((v[k] / base[k] - 1) * 100, 0)} % vs. base)</span></label><input type="range" data-k="${k}" min="${base[k] * 0.5}" max="${base[k] * 1.5}" step="${base[k] / 100}" value="${v[k]}">`).join('') + `<div class="btns"><button class="btn ghost sm" id="sReset">Restablecer base</button></div>`;
    out();
  };
  const out = () => {
    const u = util(v), ing = v.p * v.q, mg = u / ing, pe = v.cf / (v.p - v.cv);
    $('#sOut', b).innerHTML = `<div class="small muted">Utilidad operativa mensual</div><div class="kpi-big" style="color:${u >= 0 ? 'var(--ok)' : 'var(--bad)'}">${money(u)}</div>
      <p class="small">Variación vs. base: <strong>${fmt((u / util(base) - 1) * 100, 1)} %</strong></p>
      <table><tr><td>Ingresos</td><td>${money(ing)}</td></tr><tr><td>Margen de contribución unitario</td><td>${money(v.p - v.cv)}</td></tr><tr><td>Margen operativo</td><td>${pct(mg)}</td></tr><tr><td>Punto de equilibrio</td><td>${fmt(pe, 0)} und ${v.q >= pe ? semHTML({ c: 'g', t: 'Cubierto' }) : semHTML({ c: 'r', t: 'No cubierto' })}</td></tr><tr><td>Margen de seguridad</td><td>${pct((v.q - pe) / v.q)}</td></tr></table>`;
    const u0 = util(v); const rows = Object.keys(v).map(k => { const hi = { ...v, [k]: v[k] * 1.1 }, lo = { ...v, [k]: v[k] * 0.9 }; return { k, hi: util(hi) - u0, lo: util(lo) - u0 }; }).sort((a, c) => Math.max(Math.abs(c.hi), Math.abs(c.lo)) - Math.max(Math.abs(a.hi), Math.abs(a.lo)));
    const mx = Math.max(...rows.map(r => Math.max(Math.abs(r.hi), Math.abs(r.lo)))) || 1;
    $('#sTor', b).innerHTML = rows.map(r => { const seg = (d, c) => { const w = Math.abs(d) / mx * 50; return `<span style="${d >= 0 ? 'left:50%' : 'right:50%'};width:${w}%;background:${c}" title="${money(d)}"></span>`; }; return `<div class="tornado-row"><div>${names[r.k]}</div><div class="tornado-bar">${seg(r.hi, 'rgba(31,95,139,.8)')}${seg(r.lo, 'rgba(184,145,47,.85)')}<i class="c"></i></div></div>`; }).join('') +
      `<p class="small muted">Azul: variable +10 % · Ámbar: variable −10 %. La primera fila es tu palanca más poderosa: allí deberías concentrar indicadores y seguimiento. Mayor impacto: <strong>${names[rows[0].k]}</strong> (${money(Math.max(Math.abs(rows[0].hi), Math.abs(rows[0].lo)))} por cada 10 %).</p>`;
    const esc_ = [['Pesimista', { p: .95, q: .85, cv: 1.08, cf: 1.03 }], ['Base', { p: 1, q: 1, cv: 1, cf: 1 }], ['Optimista', { p: 1.04, q: 1.12, cv: .97, cf: 1 }]];
    $('#sEsc', b).innerHTML = `<table><tr><th>Escenario</th><th>Precio</th><th>Volumen</th><th>CV unit.</th><th>CF</th><th>Utilidad</th><th>Margen</th></tr>${esc_.map(([n, f]) => { const x = { p: v.p * f.p, q: v.q * f.q, cv: v.cv * f.cv, cf: v.cf * f.cf }; const u = util(x); return `<tr><td><strong>${n}</strong></td><td>${money(x.p)}</td><td>${fmt(x.q, 0)}</td><td>${money(x.cv)}</td><td>${money(x.cf)}</td><td style="color:${u >= 0 ? 'var(--ok)' : 'var(--bad)'}">${money(u)}</td><td>${pct(u / (x.p * x.q))}</td></tr>`; }).join('')}</table>
    <p class="small muted">Supuestos: pesimista (precio −5 %, volumen −15 %, CV +8 %, CF +3 %); optimista (precio +4 %, volumen +12 %, CV −3 %). Se aplican sobre los valores actuales de los controles.</p>`;
  };
  b.oninput = (e) => { if (e.target.dataset.k) { v[e.target.dataset.k] = +e.target.value; const lbl = e.target.previousElementSibling; lbl.innerHTML = `${names[e.target.dataset.k]}: <span class="mono">${fmt(v[e.target.dataset.k], 0)}</span> <span class="hint">(${v[e.target.dataset.k] >= base[e.target.dataset.k] ? '+' : ''}${fmt((v[e.target.dataset.k] / base[e.target.dataset.k] - 1) * 100, 0)} % vs. base)</span>`; out(); } };
  b.onclick = (e) => { if (e.target.id === 'sReset') { Object.assign(v, base); draw(); } };
  draw();
}
function drawTeam(b) {
  const st = Store.get('team', [
    { n: 'Ventas de la tienda vs. presupuesto', w: 35, m: 100, r: 96, s: 'up' },
    { n: 'Tasa de recompra 90 días (%)', w: 25, m: 35, r: 31, s: 'up' },
    { n: 'Merma de producto (%)', w: 15, m: 2, r: 2.6, s: 'down' },
    { n: 'NPS de la tienda', w: 15, m: 55, r: 58, s: 'up' },
    { n: '1:1 realizados (%)', w: 10, m: 100, r: 90, s: 'up' },
  ]);
  const draw = () => {
    let tot = 0, wsum = 0;
    const rows = st.map((x, i) => {
      const c = x.s === 'up' ? x.r / x.m : (x.r === 0 ? 1.2 : x.m / x.r); const cc = Math.max(0, Math.min(1.2, c)); tot += cc * x.w; wsum += +x.w;
      const sm = semaforo(x.r, x.m, x.s, 0.1);
      return `<tr data-i="${i}"><td><input type="text" data-f="n" value="${esc(x.n)}"></td><td><input type="number" data-f="w" value="${x.w}" style="width:70px"></td><td><input type="number" data-f="m" value="${x.m}" style="width:90px"></td><td><input type="number" data-f="r" value="${x.r}" style="width:90px"></td><td><select data-f="s"><option value="up" ${x.s === 'up' ? 'selected' : ''}>↑</option><option value="down" ${x.s === 'down' ? 'selected' : ''}>↓</option></select></td><td>${pct(cc, 0)}</td><td>${semHTML(sm)}</td><td><button class="btn ghost sm" data-del="${i}">✕</button></td></tr>`;
    }).join('');
    const idx = wsum ? tot / wsum : NaN;
    b.innerHTML = `<h2>Índice compuesto de desempeño del equipo</h2>
    <p class="small muted">Cada indicador se normaliza como % de cumplimiento (tope 120 %) y se pondera. Edita la tabla con los indicadores de tu equipo.</p>
    <div class="table-wrap"><table><tr><th>Indicador</th><th>Peso</th><th>Meta</th><th>Real</th><th>Sentido</th><th>Cumpl.</th><th>Estado</th><th></th></tr>${rows}</table></div>
    <div class="btns"><button class="btn ghost sm" id="tAdd">+ Indicador</button><button class="btn ghost sm" id="tImp">Importar desde mis KPI (último valor automático)</button><button class="btn ghost sm" id="tEq">⚖️ Repartir pesos por igual</button></div>
    <div class="result flex-between"><div><div class="small muted">Índice del equipo</div><div class="kpi-big">${pct(idx, 1)}</div></div><div>${semHTML(idx >= 1 ? { c: 'g', t: 'En meta' } : idx >= .9 ? { c: 'y', t: 'Alerta' } : { c: 'r', t: 'Crítico' })}<div class="small ${wsum === 100 ? 'muted' : ''}" style="color:${wsum === 100 ? '' : 'var(--bad)'}">Suma de pesos: ${wsum} ${wsum === 100 ? '✔' : '(debería ser 100)'}</div></div></div>
    <div class="callout small"><strong>Reflexión</strong>¿El índice esconde un indicador en rojo detrás de otros en verde? Los índices resumen, pero la conversación debe revisar cada componente. Incluye al menos un indicador de salud del equipo (clima, 1:1, rotación).</div>`;
  };
  b.oninput = b.onchange = (e) => { const tr = e.target.closest('tr[data-i]'); if (!tr || !e.target.dataset.f) return; const f = e.target.dataset.f; st[+tr.dataset.i][f] = f === 'n' || f === 's' ? e.target.value : parseFloat(e.target.value) || 0; Store.set('team', st); if (e.type === 'change' || f !== 'n') { const a = document.activeElement; const sel = a && a.dataset ? [a.closest('tr') && a.closest('tr').dataset.i, a.dataset.f] : null; draw(); if (sel && sel[0] != null) { const n = b.querySelector(`tr[data-i="${sel[0]}"] [data-f="${sel[1]}"]`); if (n) { n.focus(); } } } };
  b.onclick = (e) => {
    if (e.target.id === 'tImp') { const kp = Store.get('kpis', []); if (!kp.length) { toast('No tienes KPI guardados'); return; } st.length = 0; kp.forEach(k => { const a = Auto.analyze(k); st.push({ n: (k.codigo ? k.codigo + ' · ' : '') + k.nombre, w: Math.round(100 / kp.length), m: parseFloat(k.meta) || 0, r: isFinite(a.last) ? +a.last.toFixed(2) : 0, s: /Decrec/.test(k.sentido || '') ? 'down' : 'up' }); }); const diff = 100 - st.reduce((s, x) => s + x.w, 0); st[0].w += diff; Store.set('team', st); draw(); toast(`${kp.length} KPI importados`); return; }
    if (e.target.id === 'tEq') { const n = st.length; st.forEach(x => x.w = Math.floor(100 / n)); st[0].w += 100 - st.reduce((s, x) => s + x.w, 0); Store.set('team', st); draw(); return; }
    if (e.target.id === 'tAdd') { st.push({ n: 'Nuevo indicador', w: 0, m: 100, r: 0, s: 'up' }); Store.set('team', st); draw(); } if (e.target.dataset.del != null) { st.splice(+e.target.dataset.del, 1); Store.set('team', st); draw(); } };
  draw();
}
