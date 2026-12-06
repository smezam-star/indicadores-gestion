/* ===== Aprendizaje guiado: micro-lecciones, comprobaciones, términos, mapa de ruta y tablero de avance ===== */
const Learn = {};

Learn.TIME = { m1: 30, m2: 35, m3: 35, m4: 45, m5: 40, m6: 35, m7: 50 };
Learn.SHORT = { m1: 'Naturaleza', m2: 'OKR', m3: '¿Qué y para qué?', m4: 'KPI', m5: 'Calcular', m6: 'Contexto relacional', m7: 'Medir para liderar' };

/* Comprobaciones rápidas por paso: CHECKS[módulo][índice de paso] = {q, o, a, e} */
Learn.CHECKS = {
  m1: [
    { q: 'Verdadero o falso: un número sin meta ni línea base ya permite valorar el desempeño.', o: ['Verdadero', 'Falso'], a: 1, e: 'Sin un referente no sabemos si el valor es bueno o malo: sería una medida, no un indicador.' },
    { q: '“OTIF promedio de 2025: 91 %” es…', o: ['Una meta', 'Una línea base', 'Un dato aislado'], a: 1, e: 'Es el punto de partida contra el que se medirá el avance.' },
    { q: '¿Qué aporte asocias con Shewhart?', o: ['Cartas de control y variación', 'Cuadro de Mando Integral', 'OKR'], a: 0, e: 'Shewhart distinguió la variación común de la especial con cartas de control.' },
    { q: 'Se cumplió el 100 % de la meta, pero gastando 30 % más de lo previsto. El proceso fue…', o: ['Eficaz pero poco eficiente', 'Eficiente pero no eficaz', 'Ni eficaz ni eficiente'], a: 0, e: 'Logró el resultado (eficacia) con más recursos de los planeados (baja eficiencia).' },
  ],
  m2: [
    { q: '¿“Lanzar la app móvil” es un buen resultado clave?', o: ['Sí', 'No, es una tarea'], a: 1, e: 'Es un entregable. El KR sería su efecto, por ejemplo: % de pedidos hechos desde la app.' },
    null,
    { q: 'En una OKR aspiracional, cerrar el trimestre en 0,65 es…', o: ['Un fracaso', 'Un buen resultado', 'Imposible'], a: 1, e: 'En OKR aspiracionales se espera un logro parcial: 0,6–0,7 es éxito.' },
    { q: 'Inicial 10, objetivo 30, actual 25. ¿Avance del KR?', o: ['0,75', '0,83', '0,25'], a: 0, e: '(25 − 10) / (30 − 10) = 15 / 20 = 0,75.' },
    { q: 'Un indicador que vigila de forma permanente que el negocio siga sano es más bien un…', o: ['KPI', 'OKR'], a: 0, e: 'El KPI monitorea la salud; la OKR impulsa un cambio en un ciclo.' },
  ],
  m3: [
    { q: 'Comparar el ROI de dos canales para decidir dónde invertir es medir para…', o: ['Presupuestar', 'Celebrar', 'Controlar'], a: 0, e: 'La medición orienta la asignación de recursos.' },
    { q: 'Según Beltrán, antes de definir indicadores se identifican…', o: ['Los factores críticos de éxito', 'El software del tablero', 'Los colores del semáforo'], a: 0, e: 'Objetivos → factores críticos de éxito → indicadores.' },
    { q: '¿Qué proporción de las OKR de equipos suele surgir de abajo hacia arriba?', o: ['Cerca del 50–60 %', 'Ninguna', 'Todas'], a: 0, e: 'Combinar despliegue y propuestas de los equipos aumenta el compromiso.' },
    { q: 'En CFR, la “R” significa…', o: ['Reconocimiento', 'Resultado', 'Riesgo'], a: 0, e: 'Conversaciones, Feedback y Reconocimiento.' },
  ],
  m4: [
    { q: 'Una empresa reporta 60 “KPI”. Lo más probable es que…', o: ['Confunda indicadores con KPI', 'Esté midiendo muy bien', 'Le falten indicadores'], a: 0, e: 'Lo “clave” exige pocos: los demás son indicadores de resultado o de desempeño.' },
    { q: '“% de llamadas contestadas en menos de 30 s” es, según Parmenter, un…', o: ['PI (indicador de desempeño)', 'KRI', 'RI'], a: 0, e: 'Es una actividad no financiera de un equipo.' },
    { q: '“Horas de formación por colaborador” es un indicador…', o: ['Adelantado', 'Rezagado'], a: 0, e: 'Es un impulsor que anticipa resultados futuros.' },
    { q: '“Inventario en días” suele tener sentido…', o: ['De rango', 'Creciente', 'Decreciente'], a: 0, e: 'Ni mucho (capital inmovilizado) ni poco (quiebres de stock).' },
    { q: 'En CREMA, la “M” significa…', o: ['Monitoreable', 'Medible', 'Meta'], a: 0, e: 'Que un tercero pueda verificarlo con la fuente.' },
  ],
  m5: [
    { q: 'Si nadie va a decidir nada distinto según un número…', o: ['No vale la pena calcularlo', 'Igual hay que medirlo'], a: 0, e: 'Medir tiene un costo: cada indicador debe apoyar una decisión.' },
    { q: 'Margen neto 5 %, rotación de activos 2 y apalancamiento 1,5. El ROE es…', o: ['15 %', '8,5 %', '10 %'], a: 0, e: 'DuPont: 5 % × 2 × 1,5 = 15 %.' },
    { q: 'Disponibilidad 90 %, rendimiento 80 %, calidad 100 %. El OEE es…', o: ['72 %', '90 %', '85 %'], a: 0, e: '0,9 × 0,8 × 1,0 = 0,72.' },
    null,
    { q: 'Una relación LTV/CAC de 0,8 significa que…', o: ['Se destruye valor con cada cliente nuevo', 'Es un modelo excelente', 'No dice nada'], a: 0, e: 'Cada cliente cuesta más de lo que deja.' },
    { q: '99,9 % de disponibilidad mensual equivale a cerca de…', o: ['43 minutos de caída', '7 horas de caída', '1 día de caída'], a: 0, e: '0,1 % de ~720 h ≈ 0,72 h ≈ 43 min.' },
  ],
  m6: [
    { q: 'Medir el trabajo híbrido por horas de conexión…', o: ['Mide actividad, no resultados', 'Es la mejor práctica'], a: 0, e: 'Conviene medir resultados y su calidad.' },
    { q: 'Sin seguridad psicológica, los equipos tienden a…', o: ['Ocultar o maquillar malas noticias', 'Reportar más problemas'], a: 0, e: 'El miedo distorsiona los datos.' },
    { q: 'El antídoto principal contra la Ley de Goodhart es…', o: ['Usar indicadores pareados', 'Subir los bonos', 'Medir con menos frecuencia'], a: 0, e: 'Medir el efecto y su contraefecto evita “ganar” el número sin el resultado.' },
    { q: '¿“Eres desordenado con los despachos” es feedback SCI?', o: ['No, es un juicio sobre la persona', 'Sí'], a: 0, e: 'SCI describe situación, conducta observable e impacto, no rasgos personales.' },
  ],
  m7: [
    { q: 'Promedio 90 y rango móvil promedio 3. ¿Límite superior natural?', o: ['≈ 98', '93', '99'], a: 0, e: '90 + 2,66 × 3 = 97,98.' },
    { q: '“Hoshin kanri” se refiere a…', o: ['Desplegar objetivos e indicadores en cascada', 'Control estadístico de procesos'], a: 0, e: 'Conecta la estrategia con áreas y equipos.' },
    { q: 'En un gráfico de tornado, la primera barra muestra…', o: ['La variable de mayor impacto', 'La de menor impacto'], a: 0, e: 'Se ordenan de mayor a menor efecto.' },
    { q: 'Orden causa-efecto del mapa estratégico, de abajo hacia arriba:', o: ['Aprendizaje → Procesos → Clientes → Financiera', 'Financiera → Clientes → Procesos → Aprendizaje'], a: 0, e: 'Las capacidades habilitan procesos que generan valor al cliente y resultados.' },
    { q: 'Antes de ponderar un índice compuesto se debe…', o: ['Normalizar cada indicador', 'Sumar los valores brutos'], a: 0, e: 'Sin normalizar se mezclan %, días y pesos.' },
  ],
};

/* Términos con explicación al pasar el mouse (término en texto → clave del glosario) */
Learn.TERMS = [
  ['KPI', 'KPI', true], ['OKR', 'OKR', true], ['KRI', 'KRI', true], ['OTIF', 'OTIF', true], ['NPS', 'NPS', true], ['OEE', 'OEE', true],
  ['CFR', 'CFR', true], ['CREMA', 'CREMA', true], ['SMART', 'SMART', true], ['CAC', 'CAC', true], ['LTV', 'LTV / CLV', true], ['XmR', 'Carta XmR', true],
  ['PHVA', 'PHVA', true], ['ROE', 'ROE / ROA', true], ['MTTR', 'MTTR / MTBF', true], ['churn', 'Churn'], ['línea base', 'Línea base'],
  ['Ley de Goodhart', 'Ley de Goodhart'], ['indicadores pareados', 'Indicadores pareados'], ['factores críticos de éxito', 'Factor crítico de éxito'],
  ['factor crítico de éxito', 'Factor crítico de éxito'], ['mapa estratégico', 'Mapa estratégico'], ['ficha técnica', 'Ficha técnica'],
  ['eficacia', 'Eficacia'], ['eficiencia', 'Eficiencia'], ['efectividad', 'Efectividad'], ['umbral', 'Umbral'], ['Cuadro de Mando Integral', 'CMI / Balanced Scorecard'],
];
Learn.annotate = (root) => {
  const def = Object.fromEntries(GLOSARIO.map(([k, d]) => [k, d]));
  const used = new Set();
  const W = 'A-Za-z0-9ÁÉÍÓÚáéíóúÑñÜü';
  const pats = Learn.TERMS.filter(([, k]) => def[k]).map(([t, k, cs]) => ({ k, re: new RegExp(`(^|[^${W}])(${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=[^${W}]|$)`, cs ? '' : 'i') }));
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest('h1,h2,h3,h4,a,code,.formula,.term,button,summary,.cite,th,td,.chk-box') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    for (const p of pats) {
      if (used.has(p.k)) continue;
      const m = p.re.exec(node.nodeValue); if (!m) continue;
      used.add(p.k);
      const start = m.index + m[1].length; const after = node.splitText(start); after.splitText(m[2].length);
      const ab = document.createElement('span'); ab.className = 'term'; ab.tabIndex = 0; ab.dataset.def = def[p.k]; ab.textContent = after.nodeValue;
      after.replaceWith(ab); node = ab.nextSibling || node; if (!node || node.nodeType !== 3) break;
    }
  });
};

/* Divide la lectura en pasos por cada <h2> */
Learn.steps = (id) => {
  const tpl = document.createElement('template'); tpl.innerHTML = MODULES[id].lectura;
  const steps = []; let cur = null; let cite = '';
  [...tpl.content.children].forEach(n => {
    if (n.tagName === 'H2') { cur = { title: n.textContent.replace(/^\d+\.\d+\s*/, ''), nodes: [] }; steps.push(cur); }
    else if (n.classList && n.classList.contains('cite')) cite = n.outerHTML;
    else if (cur) cur.nodes.push(n.outerHTML);
  });
  return { steps, cite };
};

Learn.lesson = (el, id) => {
  const m = MODULES[id]; const { steps, cite } = Learn.steps(id);
  let i = Math.min(Store.get('step_' + id, 0), steps.length - 1);
  const checks = Learn.CHECKS[id] || [];
  const answered = Store.get('chk_' + id, {});
  const draw = (dir = 1) => {
    const st = steps[i]; const words = st.nodes.join(' ').replace(/<[^>]+>/g, ' ').split(/\s+/).length; const mins = Math.max(1, Math.round(words / 180));
    const ck = checks[i];
    const pct = Math.round((i + 1) / steps.length * 100);
    el.innerHTML = `
      <div class="stepper" role="tablist">${steps.map((s, j) => `<button class="sp ${j === i ? 'on' : ''} ${j < i || (Progress.has(id + ':lectura')) ? 'ok' : ''}" data-step="${j}" title="${esc(s.title)}"><b>${j + 1}</b><span>${esc(s.title)}</span></button>`).join('')}</div>
      <div class="step-bar"><span style="width:${pct}%"></span></div>
      <article class="reading step-card ${dir > 0 ? 'in-r' : 'in-l'}">
        <div class="step-meta">Paso ${i + 1} de ${steps.length} · ⏱ ${mins} min de lectura</div>
        <h2>${esc(st.title)}</h2>
        <div class="step-body">${st.nodes.join('')}</div>
        ${ck ? `<div class="chk-box" id="chk"><div class="chk-h">⚡ Comprobación rápida</div><p>${ck.q}</p><div class="chk-opts">${ck.o.map((o, j) => `<button data-o="${j}">${o}</button>`).join('')}</div><div class="chk-fb"></div></div>` : ''}
        ${i === steps.length - 1 ? `${cite}<div class="callout amber"><strong>¡Terminaste los conceptos del módulo! 🎯</strong>Ahora ponlos en práctica: las actividades usan exactamente lo que acabas de leer.</div>` : ''}
      </article>
      <div class="btns step-nav">${i > 0 ? '<button class="btn ghost" data-nav="-1">← Anterior</button>' : '<span></span>'}
        ${i < steps.length - 1 ? `<button class="btn" data-nav="1">Continuar →</button>` : `<button class="btn accent" data-finish>Ir a la práctica →</button>`}</div>`;
    // Profundizar: tablas y bloques largos plegables
    const body = el.querySelector('.step-body'); const pCount = body.querySelectorAll(':scope > p').length;
    body.querySelectorAll(':scope > .table-wrap, :scope > .grid').forEach(b => {
      const d = document.createElement('details'); d.className = 'deep'; if (pCount < 2) d.open = true;
      const isTable = b.classList.contains('table-wrap'); const th = isTable ? [...b.querySelectorAll('tr:first-child th')].map(x => x.textContent).filter(Boolean).slice(0, 3).join(' · ') : '';
      d.innerHTML = `<summary>${isTable ? '📊 Tabla' : '🧩 Detalle'}: ${esc(th || 'ver más')}<span class="deep-h">${d.open ? '' : 'Profundizar'}</span></summary>`;
      b.replaceWith(d); d.appendChild(b);
    });
    Learn.annotate(el.querySelector('.step-card'));
    if (ck && answered[i] != null) showFb(answered[i], false);
    Store.set('step_' + id, i);
  };
  const showFb = (j, fresh) => {
    const ck = checks[i]; const box = el.querySelector('#chk'); if (!box) return;
    box.querySelectorAll('[data-o]').forEach((b, k) => { b.disabled = true; if (k === ck.a) b.classList.add('right'); else if (k === j) b.classList.add('wrong'); });
    const ok = j === ck.a;
    box.querySelector('.chk-fb').innerHTML = `<b>${ok ? '✔ ¡Bien!' : '✖ No exactamente.'}</b> ${ck.e}`;
    box.classList.add(ok ? 'good' : 'bad');
    if (fresh && !ok) document.dispatchEvent(new CustomEvent('learn-wrong'));
  };
  el.onclick = (e) => {
    const o = e.target.closest('[data-o]'); if (o) { const j = +o.dataset.o; answered[i] = j; Store.set('chk_' + id, answered); showFb(j, true); return; }
    const g = e.target.closest('[data-step]'); if (g) { const n = +g.dataset.step; const d = n >= i ? 1 : -1; i = n; draw(d); el.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    const nv = e.target.closest('[data-nav]'); if (nv) { i = Math.max(0, Math.min(steps.length - 1, i + +nv.dataset.nav)); draw(+nv.dataset.nav); el.scrollIntoView({ block: 'start', behavior: 'smooth' }); if (i === steps.length - 1) { Progress.mark(id + ':lectura'); } return; }
    if (e.target.closest('[data-finish]')) { Progress.mark(id + ':lectura'); location.hash = `#/${id}/practica`; }
  };
  el.addEventListener('keydown', (e) => { if (e.target.closest('input,textarea')) return; });
  draw();
};

/* ===== Mapa de ruta (inicio) ===== */
Learn.state = (id) => { const p = Progress.get(); const n = ['lectura', 'practica', 'quiz'].filter(s => p[`${id}:${s}`]).length; return n; };
Learn.nextRoute = () => {
  const p = Progress.get();
  for (let i = 1; i <= 7; i++) if (!['lectura', 'practica', 'quiz'].every(s => p[`m${i}:${s}`])) return 'm' + i;
  for (const r of ['disenador', 'taller', 'evaluacion']) if (!p[r]) return r;
  return null;
};
Learn.map = (el) => {
  const mobile = el.clientWidth < 640;
  const next = Learn.nextRoute();
  const ids = Object.keys(MODULES);
  let pos, W, H, layers;
  if (!mobile) {
    W = 1000; H = 700;
    pos = { m1: [500, 620], m2: [330, 490], m3: [670, 490], m4: [330, 360], m5: [670, 360], m6: [330, 230], m7: [670, 230], taller: [500, 90] };
    layers = [['Fundamentos', 620], ['Dirección', 490], ['Medición', 360], ['Liderazgo', 230], ['Aplicación', 90]];
  } else {
    W = 360; H = 1080;
    pos = { m1: [180, 1000], m2: [95, 870], m3: [265, 740], m4: [95, 610], m5: [265, 480], m6: [95, 350], m7: [265, 220], taller: [180, 90] };
    layers = [];
  }
  const order = [...ids, 'taller'];
  const done = (r) => r === 'taller' ? Progress.has('taller') : Learn.state(r) === 3;
  let g = '';
  layers.forEach(([n, y]) => { g += `<line x1="40" x2="${W - 40}" y1="${y}" y2="${y}" class="lane-l"/><text x="44" y="${y - 10}" class="lane-t">${n}</text>`; });
  for (let k = 0; k < order.length - 1; k++) {
    const [x1, y1] = pos[order[k]], [x2, y2] = pos[order[k + 1]];
    const lit = done(order[k]);
    const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, r1 = 46, r2 = 50;
    g += `<line x1="${x1 + ux * r1}" y1="${y1 + uy * r1}" x2="${x2 - ux * r2}" y2="${y2 - uy * r2}" class="edge ${lit ? 'lit' : ''}" marker-end="url(#arrM${lit ? 'L' : ''})"/>`;
  }
  const ring = (cx, cy, n) => { const R = 40, C = 2 * Math.PI * R; let s = ''; for (let k = 0; k < 3; k++) { const seg = C / 3 - 6; s += `<circle cx="${cx}" cy="${cy}" r="${R}" class="seg ${k < n ? 'on' : ''}" stroke-dasharray="${seg} ${C - seg}" transform="rotate(${-90 + k * 120 + 3} ${cx} ${cy})"/>`; } return s; };
  order.forEach(r => {
    const [x, y] = pos[r]; const isT = r === 'taller';
    const n = isT ? (Progress.has('taller') ? 3 : 0) : Learn.state(r);
    const cls = done(r) ? 'done' : r === next ? 'next' : n ? 'prog' : '';
    const label = isT ? 'Taller integrador' : Learn.SHORT[r];
    const sub = isT ? 'Caso Café Andino' : `${n}/3 · ${Learn.TIME[r]} min`;
    g += `<a href="#/${r}" class="mnode ${cls}" tabindex="0" aria-label="${esc(label)}">
      ${r === next ? `<circle cx="${x}" cy="${y}" r="48" class="pulse"/>` : ''}
      <circle cx="${x}" cy="${y}" r="34" class="core"/>${ring(x, y, n)}
      <text x="${x}" y="${y + 8}" class="num">${isT ? '☕' : MODULES[r].num}</text>
      <text x="${x + (mobile ? 0 : 0)}" y="${y + 62}" class="lbl">${esc(label)}</text>
      <text x="${x}" y="${y + 78}" class="sub">${sub}</text></a>`;
  });
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="route-map" role="img" aria-label="Mapa de ruta del curso">
    <defs><marker id="arrM" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="#9aa6b8"/></marker>
    <marker id="arrML" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="#b8912f"/></marker></defs>${g}</svg>`;
};

/* ===== Tablero de avance con medidores ===== */
Learn.gauge = (v, color, label, big, sub) => {
  const R = 52, L = Math.PI * R; const val = Math.max(0, Math.min(1, isFinite(v) ? v : 0));
  return `<div class="gauge"><svg viewBox="0 0 140 84"><path d="M18,74 A${R},${R} 0 0 1 122,74" class="g-bg"/><path d="M18,74 A${R},${R} 0 0 1 122,74" class="g-fg" style="stroke:${color};stroke-dasharray:${L};stroke-dashoffset:${L}" data-off="${L * (1 - val)}"/></svg>
    <div class="g-val" data-count="${big.n}" data-suffix="${big.s || ''}">0${big.s || ''}</div><div class="g-lbl">${label}</div><div class="g-sub">${sub}</div></div>`;
};
Learn.dashboard = (el) => {
  const p = Progress.get(); const ids = Progress.items(); const done = ids.filter(i => p[i]).length; const plan = done / ids.length;
  const qs = Object.keys(MODULES).map(k => Store.get('quiz_' + k, null)).filter(x => x != null);
  const dom = qs.length ? qs.reduce((a, b) => a + b, 0) / qs.length : NaN;
  const kpis = Store.get('kpis', []).filter(k => !String(k._id || '').startsWith('demo'));
  const kq = kpis.length ? kpis.reduce((a, k) => a + (k._score || 0), 0) / kpis.length : NaN;
  const day = 864e5, now = Date.now();
  const days = Array.from({ length: 14 }, (_, i) => Object.values(p).filter(t => t > now - (14 - i) * day && t <= now - (13 - i) * day).length);
  const week = days.slice(7).reduce((a, b) => a + b, 0);
  const sem = (v, m) => !isFinite(v) ? { c: 'n', t: 'Sin datos' } : v >= m ? { c: 'g', t: 'En meta' } : v >= m * .85 ? { c: 'y', t: 'Cerca' } : { c: 'r', t: 'Por mejorar' };
  const mx = Math.max(1, ...days);
  const spark = `<svg viewBox="0 0 140 40" class="spark">${days.map((d, i) => `<rect x="${i * 10 + 1}" y="${38 - d / mx * 34}" width="7" height="${Math.max(1, d / mx * 34)}" rx="1.5" class="${i >= 7 ? 'cur' : ''}"/>`).join('')}</svg>`;
  el.innerHTML = `
    <div class="dash-head"><div><div class="kicker" style="color:var(--accent-d)">Tu tablero de aprendizaje</div><h2 style="margin:.1em 0 0">Así vas, medido con indicadores</h2></div>
    <p class="small muted" style="max-width:420px;margin:0">Cada tarjeta muestra lo que debe tener un buen KPI: valor, meta, estado y fuente. Tu propio avance es el primer tablero que aprendes a leer.</p></div>
    <div class="dash-grid">
      <div class="dash-card">${Learn.gauge(plan, '#b8912f', 'Avance del plan', { n: Math.round(plan * 100), s: ' %' }, `${done} de ${ids.length} actividades`)}<div class="dash-foot">${semHTML(plan >= 1 ? { c: 'g', t: 'Completo' } : { c: 'n', t: 'En curso' })}<span>Meta: 100 %</span></div></div>
      <div class="dash-card">${Learn.gauge(dom, '#1f5f8b', 'Dominio en autoevaluaciones', { n: isFinite(dom) ? Math.round(dom * 100) : 0, s: ' %' }, `${qs.length} de 7 módulos evaluados`)}<div class="dash-foot">${semHTML(sem(dom, .7))}<span>Meta: ≥ 70 %</span></div></div>
      <div class="dash-card">${Learn.gauge(Math.min(1, kpis.length / 3), '#3d5a80', 'KPI diseñados', { n: kpis.length, s: ' / 3' }, isFinite(kq) ? `Calidad promedio ${Math.round(kq * 100)} %` : 'Aún sin fichas')}<div class="dash-foot">${semHTML(sem(kpis.length / 3, 1))}<span>Meta: 3 fichas</span></div></div>
      <div class="dash-card"><div class="gauge"><div style="height:84px;display:flex;align-items:flex-end;justify-content:center">${spark}</div><div class="g-val" data-count="${week}">0</div><div class="g-lbl">Actividades esta semana</div><div class="g-sub">Últimos 14 días (dorado = esta semana)</div></div><div class="dash-foot">${semHTML(week >= 3 ? { c: 'g', t: 'Constante' } : week ? { c: 'y', t: 'Retomar' } : { c: 'n', t: 'Empieza hoy' })}<span>Meta: 3 / semana</span></div></div>
    </div>`;
  Learn.animate(el);
};
Learn.animate = (el) => {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  requestAnimationFrame(() => requestAnimationFrame(() => el.querySelectorAll('.g-fg').forEach(p => { p.style.strokeDashoffset = p.dataset.off; })));
  el.querySelectorAll('[data-count]').forEach(n => {
    const to = +n.dataset.count, suf = n.dataset.suffix || ''; if (reduce || !to) { n.textContent = to + suf; return; }
    const t0 = performance.now(); const dur = 900;
    const tick = (t) => { const k = Math.min(1, (t - t0) / dur); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
};

/* ===== Celebración discreta ===== */
Learn.celebrate = () => {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const W = c.width = innerWidth, H = c.height = innerHeight; const x = c.getContext('2d');
  const cols = ['#b8912f', '#e0c271', '#0b1f3a', '#3d5a80', '#ffffff'];
  const ps = Array.from({ length: 90 }, () => ({ x: W / 2 + (Math.random() - .5) * 200, y: H * .35, vx: (Math.random() - .5) * 9, vy: -Math.random() * 9 - 3, r: Math.random() * 5 + 3, c: cols[Math.floor(Math.random() * cols.length)], a: Math.random() * 6 }));
  const t0 = performance.now();
  const f = (t) => { x.clearRect(0, 0, W, H); ps.forEach(p => { p.vy += .28; p.x += p.vx; p.y += p.vy; p.a += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); }); if (t - t0 < 1600) requestAnimationFrame(f); else c.remove(); };
  requestAnimationFrame(f);
};

/* ===== Menú: recomendado ahora ===== */
Learn.markRec = () => {
  const n = Learn.nextRoute();
  document.querySelectorAll('.sidebar a[data-route]').forEach(a => a.classList.toggle('rec', a.dataset.route === n));
};
{
  const _ugp = updateGlobalProgress;
  updateGlobalProgress = function () { _ugp(); Learn.markRec(); };
}
