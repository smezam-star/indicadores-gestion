/* ===== Asistente virtual flotante "Indi" ===== */
const Asistente = (() => {
  const AVATAR = `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#0a2a6b" stroke="#2fe0f5" stroke-width="2"/><circle cx="24" cy="19" r="8" fill="#f3f5f8"/><path d="M10 40c2.5-7 8-10.5 14-10.5S35.5 33 38 40" fill="#f3f5f8"/><path d="M15 34l5-4 4 3 7-6" stroke="#2fe0f5" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21" cy="18.5" r="1.1" fill="#0b1f3a"/><circle cx="27" cy="18.5" r="1.1" fill="#0b1f3a"/><path d="M21 22c1.8 1.4 4.2 1.4 6 0" stroke="#0b1f3a" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>`;

  const HELP = {
    inicio: { t: 'la página de inicio', d: 'Aquí ves el propósito del curso, los resultados de aprendizaje y la ruta de 7 módulos.', s: ['Sigue el nodo dorado del mapa: es tu siguiente paso.', 'Tu tablero de aprendizaje muestra avance, dominio y KPI diseñados.', 'Los anillos de cada módulo marcan lectura, práctica y autoevaluación.'] },
    m1: { t: 'la Práctica 1 · Medir resultados y recursos', d: 'Aprendes qué es un indicador, de dónde viene la medición (Taylor → Industria 4.0) y la diferencia entre eficacia, eficiencia y efectividad.', s: ['Avanza por los pasos de <b>Aprende</b> y responde las comprobaciones rápidas.', 'En <b>Práctica</b> explora la línea de tiempo y usa la calculadora E/E/E.', 'Cierra con la <b>Autoevaluación</b> (mínimo 70 %).'] },
    m2: { t: 'la Práctica 2 · Redactar OKR', d: 'Objetivo cualitativo + 2 a 5 resultados clave medibles, con valor inicial, objetivo y fecha.', s: ['En <b>Práctica</b>, clasifica objetivos, KR y tareas.', 'Usa el constructor: revisa en vivo la redacción y calcula el avance.', 'Guarda tu OKR en el portafolio: la pide el taller.'] },
    m3: { t: 'la Práctica 3 · Conversar con datos (CFR)', d: 'Propósitos de la medición (Behn), factores críticos de éxito y las CFR: conversaciones, feedback y reconocimiento.', s: ['Prueba el planificador de conversaciones CFR e imprime la agenda.', 'Completa el árbol de alineación empresa → área → equipo.'] },
    m4: { t: 'la Práctica 4 · Diseñar un KPI', d: 'Tipos de Parmenter (KRI, RI, PI, KPI), adelantados vs. rezagados, criterios SMART y CREMA, y la ficha técnica.', s: ['Haz los clasificadores y el ejercicio “detecta el error”.', 'Luego ve al <a href="#/disenador">Diseñador de KPI</a> para crear tu primera ficha.'] },
    m5: { t: 'la Práctica 5 · Calcular métricas', d: 'Calculadora de 28 métricas financieras, operativas, comerciales, de marketing y TI, con semáforo.', s: ['Elige una familia arriba y una métrica a la izquierda.', 'Cambia los valores de ejemplo por los de tu empresa y define la meta.'] },
    m6: { t: 'la Práctica 6 · Evitar efectos no deseados', d: 'Ley de Goodhart, indicadores pareados y feedback basado en datos (modelo SCI).', s: ['En el cazador de efectos perversos, piensa antes de abrir la respuesta.', 'Redacta un feedback SCI: el sistema te avisa si usas juicios sobre la persona.'] },
    m7: { t: 'la Práctica 7 · Leer datos y decidir', d: 'Ruido vs. señal (carta XmR), sensibilidad y escenarios, mapa estratégico e índice de equipo.', s: ['Prueba los casos de ejemplo de la carta XmR.', 'Mueve los controles del simulador y mira el gráfico de tornado.', 'El índice de equipo puede importar tus KPI con su último valor.'] },
    disenador: { t: 'el Diseñador de KPI', d: 'Construyes un indicador en 7 pasos y obtienes su ficha técnica, evaluada con SMART y CREMA.', s: ['Puedes partir de una <b>plantilla</b>: elige una y ajústala.', 'El autocompletado sugiere código, umbrales y el indicador pareado.', 'En el paso 7 pega datos (incluso desde Excel) y guarda en tu portafolio.'] },
    tablero: { t: 'el Tablero automático', d: 'Se arma solo con tus KPI guardados y genera semáforos, tendencias y alertas.', s: ['Si aún no tienes KPI, pulsa “Generar KPI de demostración”.', 'Abre “Editar mediciones” en cada tarjeta para actualizar datos.', 'Lee las alertas: te dicen si la meta es alcanzable con el proceso actual.'] },
    taller: { t: 'el Taller integrador', d: 'Aplicas todo al caso Nubalia Tostadores S.A.S. y recibes una calificación estimada en tiempo real.', s: ['Sigue los 6 pasos en orden.', 'Pulsa “Verificar entregables” para ver qué te falta.', 'La tabla de resultado te da sugerencias para subir la nota.'] },
    portafolio: { t: 'tu Portafolio', d: 'Reúne tus KPI, OKR, mapa, notas del taller y resultados.', s: ['Escribe tu nombre e imprime el informe en PDF para entregarlo.', 'Exporta un respaldo JSON si vas a cambiar de computador.'] },
    evaluacion: { t: 'la Evaluación final', d: '15 preguntas al azar de todos los módulos; apruebas con 70 % y obtienes una constancia.', s: ['Escribe tu nombre completo antes de calificar.', 'Puedes reintentar: se guarda tu mejor resultado.'] },
    biblioteca: { t: 'la Literatura base', d: 'Referencias en APA con una nota de por qué leer cada una.', s: ['Las marcadas con ★ son lectura central.', 'Usa el buscador por autor o tema.'] },
    glosario: { t: 'el Glosario', d: 'Definiciones breves de los términos del curso.', s: ['También puedes preguntarme un término aquí mismo, por ejemplo “¿qué es OTIF?”.'] },
    docente: { t: 'la Guía docente', d: 'Secuencia sugerida de sesiones, rúbrica y cómo editar el contenido.', s: ['La rúbrica es la misma que usa la calificación automática del taller.'] },
  };
  HELP.inicio = { t: 'la página de inicio', d: 'Presenta las siete prácticas de la ruta, las herramientas y los complementos opcionales.', s: ['Inicia por la Práctica 1 o continúa donde quedaste con el botón principal.', 'Las herramientas (Diseñador de KPI, Tablero, Taller y Evaluación) están en el menú lateral.'] };
  Practice.ALL.forEach(k => { HELP[k] = { t: `la ${Practice.label(k)} · ${Practice.NAME[k]}`, d: Practice.TOPIC[k] + '.', s: ['Lee el objetivo y los conceptos clave al inicio de la página.', 'Resuelve las actividades; cada una tiene su guía en “¿Cómo se desarrolla?”.', 'Responde el cuestionario para completar la práctica.'] }; });
  const LABELS = { 'disenador': 'el Diseñador de KPI', 'taller': 'el Taller integrador', 'evaluacion': 'la Evaluación final' };
  const INTENTS = [
    [/lean|desperdicio|valor agregado|productividad y/i, 'lean', 'la Práctica 1 (Productividad y desperdicios)'],
    [/smart|metas? (del )?equipo/i, 'smart', 'la Práctica 3 (Metas SMART)'],
    [/familia|qpc|calidad.*productividad|ausentismo|entregas perfectas/i, 'qpc', 'la Práctica 5 (Familias de indicadores)'],
    [/gesti[oó]n visual|intervalo (corto|largo)|hoja de recolecci/i, 'visual', 'la Práctica 6 (Gestión visual)'],
    [/despliegue|hoshin|cascada/i, 'desp', 'la Práctica 7 (Despliegue de metas)'],
    [/okr|resultado(s)? clave|objetivos? y resultados/i, 'm2', 'el Complemento 1 (OKR)'],
    [/ficha|dise[ñn]a(r)? (un )?kpi|crear (un )?(kpi|indicador)|plantilla/i, 'disenador', 'el Diseñador de KPI'],
    [/tablero|dashboard|alerta|sem[aá]foro/i, 'tablero', 'el Tablero automático'],
    [/taller|caf[eé] andino|caso/i, 'taller', 'el Taller integrador'],
    [/evaluaci[oó]n final|examen|constancia|certificad/i, 'evaluacion', 'la Evaluación final'],
    [/literatura|bibliograf|libro|autor|referencia|leer/i, 'biblioteca', 'la Literatura base'],
    [/portafolio|exportar|respaldo|pdf|imprimir/i, 'portafolio', 'tu Portafolio'],
    [/xmr|carta de control|ruido|se[ñn]al|variaci[oó]n|sensibilidad|escenario|tornado|mapa estrat|cuadro de mando|balanced|equipo/i, 'm7', 'la Práctica 7 (Leer datos y decidir)'],
    [/goodhart|perverso|pareado|feedback|sci|retroaliment/i, 'm6', 'la Práctica 6 (Evitar efectos no deseados)'],
    [/cfr|conversaci|reconocimiento|para qu[eé] se mide|factor(es)? cr[ií]tico/i, 'm3', 'la Práctica 3'],
    [/calcul|m[eé]trica|margen|roe|roa|oee|otif|nps|cac|ltv|churn|liquidez|punto de equilibrio/i, 'm5', 'la Práctica 5 (Calcular métricas)'],
    [/kpi|kri|smart|crema|adelantado|rezagado|parmenter/i, 'm4', 'la Práctica 4 (Diseñar un KPI)'],
    [/taylor|historia|eficacia|eficiencia|efectividad|naturaleza/i, 'm1', 'la Práctica 1'],
    [/glosario|t[eé]rmino/i, 'glosario', 'el Glosario'],
  ];
  const STEP_NAMES = { lectura: 'la teoría', practica: 'las actividades', quiz: 'la comprobación' };

  let open = false, lastRoute = null;
  const seen = Store.get('asst_seen', {});
  const el = document.createElement('div');
  el.innerHTML = `
    <button class="asst-fab ping" id="asstFab" aria-label="Abrir asistente virtual" title="Asistente virtual">${AVATAR}<span class="dot"></span></button>
    <div class="asst-panel" id="asstPanel" role="dialog" aria-label="Asistente virtual">
      <div class="asst-head">${AVATAR}<div><strong>Indi · Asistente del curso</strong><small>Respondo con el curso y fuentes académicas, siempre citadas</small></div><button id="asstClose" aria-label="Cerrar">✕</button></div>
      <div class="asst-body" id="asstBody" aria-live="polite"></div>
      <div class="asst-chips" id="asstChips"></div>
      <form class="asst-form" id="asstForm"><input type="text" id="asstIn" placeholder="Pregunta lo que quieras del curso…" autocomplete="off"><button>Enviar</button></form>
    </div>`;
  document.body.append(...el.children);
  const $b = (s) => document.getElementById(s);
  const body = $b('asstBody');

  const route = () => (location.hash.replace(/^#\/?/, '') || 'inicio').split('/')[0];
  const help = () => HELP[route()] || HELP.inicio;
  const say = (html, who = 'bot', delay = 350) => new Promise(res => {
    if (who === 'bot') {
      const t = document.createElement('div'); t.className = 'asst-msg bot'; t.innerHTML = '<span class="asst-typing"><i></i><i></i><i></i></span>'; body.appendChild(t); body.scrollTop = body.scrollHeight;
      setTimeout(() => { t.innerHTML = html; body.scrollTop = body.scrollHeight; res(); }, delay);
    } else { const m = document.createElement('div'); m.className = 'asst-msg me'; m.textContent = html; body.appendChild(m); body.scrollTop = body.scrollHeight; res(); }
  });
  function nextStep() {
    const p = Progress.get();
    for (const k of Practice.ROUTE) for (const s of ['practica', 'quiz']) if (!p[`${k}:${s}`]) return { href: `#/${k}/${s}`, txt: `${STEP_NAMES[s]} de la <b>${Practice.label(k)}</b> (${Practice.NAME[k]})` };
    for (const r of ['disenador', 'taller', 'evaluacion']) if (!p[r]) return { href: '#/' + r, txt: LABELS[r] };
    return null;
  }
  function progressMsg() {
    const p = Progress.get(); const ids = Progress.items(); const done = ids.filter(i => p[i]).length;
    const kpis = Store.get('kpis', []).length, okrs = Store.get('okrs', []).length;
    const n = nextStep();
    return `Llevas <b>${done} de ${ids.length}</b> actividades (${Math.round(done / ids.length * 100)} %). Tienes <b>${kpis}</b> KPI y <b>${okrs}</b> OKR guardados.<br>${n ? `👉 Te sugiero continuar con ${n.txt}: <a href="${n.href}">ir ahora</a>.` : '🎉 ¡Completaste todo el laboratorio! Imprime tu <a href="#/portafolio">portafolio</a> para entregarlo.'}`;
  }
  function contextMsg() { const h = help(); return `Página actual: <b>${h.t}</b>. ${h.d}<ul>${h.s.map(x => `<li>${x}</li>`).join('')}</ul>`; }
  function chips() {
    $b('asstChips').innerHTML = [['ctx', '¿Qué hago aquí?'], ['next', 'Siguiente paso'], ['prog', 'Mi avance'], ['tour', 'Recorrido guiado'], ['kpi', 'Crear un KPI'], ['term', '¿Qué es un KPI?'], ['web', '¿Cómo respondo?']].map(([k, l]) => `<button data-a="${k}">${l}</button>`).join('');
  }
  /* Respuesta fundamentada: navegación → curso y bibliografía (búsqueda local) → artículos revisados por pares con DOI (resumen literal) → "no tengo información verificada" */
  const NAV_VERB = /^(ir|ll[eé]vame|abre|abrir|mu[eé]strame|quiero ir|navegar|ve a|vamos a)\b/;
  let lastQ = '';
  function courseLink(d) { return d.kind === 'curso' ? `<a href="#/${d.mod}" data-step-go="${d.mod}:${d.step}">Abrir ${esc(d.title)} →</a>` : d.href ? `<a href="${d.href}">Ver ${esc(d.kind === 'glos' ? 'glosario' : 'más')} →</a>` : ''; }
  function courseAnswer(r) {
    const d = r.d;
    if (d.kind === 'bib') return `<div class="src-badge course">📚 Bibliografía del curso · ${esc(d.title)}</div><blockquote class="asst-quote">${esc(d.why)}</blockquote><div class="asst-src">Referencia: ${esc(d.ref)}${d.url ? ` <a href="${d.url}" target="_blank" rel="noopener">Abrir fuente original ↗</a>` : ''}</div><a href="#/biblioteca">Ver literatura base →</a>`;
    const label = d.kind === 'glos' ? 'Glosario del curso' : d.kind === 'act' ? 'Guía de actividades' : `Del curso · ${esc(d.title)}`;
    return `<div class="src-badge course">📘 ${label}</div><blockquote class="asst-quote">${esc(Know.cut(d.text))}</blockquote>${d.src ? `<div class="asst-src">Fuente: ${esc(d.src)}</div>` : ''}${courseLink(d)}`;
  }
  async function webAnswer(q, prefix = '') {
    const r = await Know.academic(q);
    if (!r) return say(prefix + 'No encontré un artículo académico publicado que trate claramente tu pregunta, así que prefiero no responder algo que no pueda verificar. Prueba con otras palabras clave (también en inglés) o revisa la <a href="#/biblioteca">literatura base</a>.');
    if (r.error) return say(prefix + 'No pude conectarme a la base académica en este momento (¿estás sin conexión?). Puedo responderte solo con el contenido y la bibliografía del curso.');
    const m = r.main;
    const cite = (x) => `${esc(x.authors || 'Autores no indicados')} (${x.year}). ${esc(x.title)}. <em>${esc(x.journal)}</em>. <a href="${x.doi}" target="_blank" rel="noopener">${esc(x.doi.replace('https://doi.org/', 'doi:'))}</a>`;
    return say(`${prefix}<div class="src-badge web">🎓 Artículo académico publicado · consulta en vivo</div>` +
      `<div class="asst-src">${cite(m)} · citado ${m.cites} veces</div>` +
      (m.abstract ? `<blockquote class="asst-quote">${esc(Know.cut(m.abstract, 480))}</blockquote><div class="asst-src">Resumen publicado por los autores (texto literal, puede estar en inglés). Lee el artículo completo en la fuente antes de citarlo.</div>` : '') +
      (r.more.length ? `<div class="asst-more">Otras publicaciones: ${r.more.map(x => `<a href="${x.doi}" target="_blank" rel="noopener">${esc(x.title)} (${x.year})</a>`).join(' · ')}</div>` : ''), 'bot', 200);
  }
  async function answer(q) {
    const t = q.toLowerCase().trim();
    if (!t) return;
    lastQ = q;
    if (/^(hola|buen(os|as)( d[ií]as| tardes| noches)?)\b/.test(t) && t.length < 25) return say('Buen día. Soy Indi, asistente de consulta. Puedo explicar la página actual, indicar el siguiente paso, abrir una herramienta o buscar respuestas en el contenido del curso y en literatura académica publicada, siempre con su fuente.');
    if (/avance|progreso|c[oó]mo voy|qu[eé] me falta/.test(t)) return say(progressMsg());
    if (/siguiente paso|qu[eé] sigue|por d[oó]nde (empiezo|sigo)/.test(t)) { const n = nextStep(); return say(n ? `Te recomiendo ${n.txt}. <a href="${n.href}">Ir ahora →</a>` : progressMsg()); }
    if (/recorrido|tour/.test(t)) { tour(); return say('Iniciemos el recorrido guiado.'); }
    if (/qu[eé] hago aqu[ií]|esta p[aá]gina/.test(t)) return say(contextMsg());
    const intent = INTENTS.find(([re]) => re.test(t));
    if (intent && (NAV_VERB.test(t) || t.split(/\s+/).length <= 2)) return say(`Te llevo ${intent[2].startsWith('el ') ? 'al ' + intent[2].slice(3) : 'a ' + intent[2]}. <a href="#/${intent[1]}">Abrir →</a>`);
    if (/^(busca|buscar|en la web|art[ií]culos?)\b/.test(t)) return webAnswer(q.replace(/^(busca(r)?( en la web| art[ií]culos?( sobre)?)?|en la web|art[ií]culos?( sobre)?)\s*:?/i, ''));
    const res = Know.search(q, 3);
    const best = res[0];
    if (best && best.s > 2.2 && best.cover >= .5) {
      const more = res.slice(1).filter(r => r.s > best.s * .7 && r.d.kind === 'curso');
      await say(courseAnswer(best) + (more.length ? `<div class="asst-more">También relacionado: ${more.map(r => courseLink(r.d)).join(' · ')}</div>` : ''));
      showWebChip(); return;
    }
    // Sin respaldo suficiente en el curso: consulta la web
    await say('<span class="small muted">No encontré esto en el curso. Busco en la literatura académica publicada…</span>', 'bot', 150);
    return webAnswer(q);
  }
  function showWebChip() {
    const c = document.createElement('div'); c.className = 'asst-msg bot'; c.innerHTML = `<button class="asst-webbtn">🎓 Ampliar con artículos académicos</button>`;
    c.querySelector('button').onclick = () => { c.remove(); say('Ampliar con artículos académicos', 'me'); webAnswer(lastQ); };
    body.appendChild(c); body.scrollTop = body.scrollHeight;
  }

  /* ---- Recorrido guiado ---- */
  const TOUR = [
    { sel: '.sidebar', txt: 'Este es el <b>menú del curso</b>: 7 módulos, el laboratorio (diseñador, tablero, taller, portafolio, evaluación) y material de consulta. El ✓ verde marca lo completado.' },
    { sel: '.quick-tools', txt: 'Las <b>herramientas de práctica</b>: diseña KPI, conviértelos en un tablero, resuelve el taller y presenta la evaluación final.' },
    { sel: '.progress-pill', txt: 'Tu <b>avance general</b>. Sube automáticamente al completar lecturas, prácticas y autoevaluaciones.' },
    { sel: '.hero, .mod-head, main h1', txt: 'Cada práctica empieza con un <b>reto</b> y una tarjeta con lo esencial. Tiene tres pestañas: <b>Practica</b>, <b>Comprueba</b> y <b>Teoría completa</b> (opcional).' },
    { sel: '#asstFab', txt: 'Y aquí estoy yo. Pregúntame lo que necesites en cualquier momento.' },
  ];
  let tstep = -1, ring = null, card = null;
  function tour() { if (open) toggle(false); document.querySelector('.asst-bubble')?.remove(); tstep = 0; showStep(); }
  function endTour() { tstep = -1; ring && ring.remove(); card && card.remove(); ring = card = null; }
  function showStep() {
    const st = TOUR[tstep]; if (!st) return endTour();
    let target = null; for (const s of st.sel.split(',')) { const e = document.querySelector(s.trim()); if (e && e.getBoundingClientRect().width) { target = e; break; } }
    if (!target) { tstep++; return showStep(); }
    if (window.innerWidth <= 860 && st.sel === '.sidebar') $b('sidebar').classList.add('open');
    target.scrollIntoView && target.scrollIntoView({ block: 'nearest' });
    const r = target.getBoundingClientRect();
    ring = ring || Object.assign(document.createElement('div'), { className: 'tour-ring' }); document.body.appendChild(ring);
    Object.assign(ring.style, { left: r.left - 6 + 'px', top: r.top - 6 + 'px', width: r.width + 12 + 'px', height: Math.min(r.height, window.innerHeight - 20) + 12 + 'px' });
    card = card || Object.assign(document.createElement('div'), { className: 'tour-card' }); document.body.appendChild(card);
    card.innerHTML = `<div class="small muted">Paso ${tstep + 1} de ${TOUR.length}</div><div>${st.txt}</div><div class="btns"><button class="btn sm" data-t="next">${tstep === TOUR.length - 1 ? 'Terminar' : 'Siguiente →'}</button><button class="btn ghost sm" data-t="end">Salir</button></div>`;
    const cw = 290, below = r.bottom + 16 + 170 < window.innerHeight;
    let left = r.right + 16 + cw < window.innerWidth ? r.right + 16 : Math.max(12, Math.min(window.innerWidth - cw - 12, r.left));
    let top = r.right + 16 + cw < window.innerWidth ? Math.max(12, Math.min(r.top, window.innerHeight - 200)) : (below ? r.bottom + 16 : Math.max(12, r.top - 190));
    Object.assign(card.style, { left: left + 'px', top: top + 'px' });
    card.onclick = (e) => { const b = e.target.closest('[data-t]'); if (!b) return; if (b.dataset.t === 'next') { tstep++; if (window.innerWidth <= 860) $b('sidebar').classList.remove('open'); showStep(); } else endTour(); };
    Store.set('asst_toured', 1);
  }

  /* ---- Burbuja contextual ---- */
  let bubbleT = null;
  function bubble(html) {
    document.querySelector('.asst-bubble')?.remove(); if (open) return;
    const b = document.createElement('div'); b.className = 'asst-bubble'; b.innerHTML = html + '<button class="x" aria-label="Cerrar">✕</button>';
    b.onclick = (e) => { b.remove(); if (!e.target.classList.contains('x')) toggle(true); };
    document.body.appendChild(b); $b('asstFab').classList.add('ping');
    clearTimeout(bubbleT); bubbleT = setTimeout(() => b.remove(), 9000);
  }
  function toggle(v) {
    open = v ?? !open; $b('asstPanel').classList.toggle('open', open); document.querySelector('.asst-bubble')?.remove();
    $b('asstFab').classList.remove('ping');
    if (open && !body.children.length) { say(`<b>Indi</b> · asistente de consulta. ${contextMsg()}`, 'bot', 200); chips(); }
    if (open) setTimeout(() => $b('asstIn').focus(), 50);
  }
  function onRoute() {
    const r = route(); if (r === lastRoute) return; lastRoute = r;
    endTour();
    if (open) { say(contextMsg(), 'bot', 250); return; }
    // Indi discreto: solo saluda una vez; luego aparece si hay inactividad o errores repetidos
    if (r === 'inicio' && !seen.inicio && !Store.get('asst_toured', 0)) { seen.inicio = 1; Store.set('asst_seen', seen); setTimeout(() => bubble('¿Desea un <b>recorrido guiado</b> por el sitio? Selecciona aquí.'), 1200); }
    wrong = 0; armIdle();
  }
  let wrong = 0, idleT = null; const tipped = {};
  function armIdle() { clearTimeout(idleT); idleT = setTimeout(() => { const r = route(); if (open || tipped[r] || tstep >= 0) return; tipped[r] = 1; const h = help(); bubble(`💡 ¿Te ayudo? Estás en <b>${h.t}</b>. ${h.s[0]}`); }, 90000); }
  ['click', 'keydown', 'scroll', 'mousemove'].forEach(ev => window.addEventListener(ev, () => { if (idleT) armIdle(); }, { passive: true }));
  document.addEventListener('learn-wrong', () => { wrong++; if (wrong >= 2 && !open) { wrong = 0; bubble('🤝 Parece que esto cuesta un poco. ¿Quieres que te explique un concepto? Haz clic y pregúntame, por ejemplo: <i>“¿qué es un KR?”</i>'); } });
  $b('asstFab').onclick = () => toggle();
  $b('asstClose').onclick = () => toggle(false);
  $b('asstForm').onsubmit = (e) => { e.preventDefault(); const v = $b('asstIn').value.trim(); if (!v) return; $b('asstIn').value = ''; say(v, 'me'); answer(v); };
  $b('asstChips').onclick = (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    const lab = e.target.textContent; say(lab, 'me');
    if (a === 'ctx') say(contextMsg());
    if (a === 'next') answer('siguiente');
    if (a === 'prog') say(progressMsg());
    if (a === 'tour') { say('¡Vamos! 👇'); setTimeout(tour, 600); }
    if (a === 'kpi') say('Para crear un KPI: 1) elige una plantilla o empieza de cero, 2) vincúlalo a un objetivo y factor crítico, 3) define fórmula, línea base, meta y umbrales, 4) guárdalo. <a href="#/disenador">Abrir el Diseñador →</a>');
    if (a === 'term') answer('qué es un KPI');
    if (a === 'web') say('Busco primero en las lecturas, el glosario y las guías del curso y te muestro el fragmento exacto con su fuente y un enlace al paso. También busco en la bibliografía oficial del curso. Si nada de eso lo cubre, consulto artículos académicos publicados y revisados por pares (con DOI, revista y año) y te muestro su resumen literal con el enlace a la fuente. No uso Wikipedia ni blogs. No redacto respuestas propias: si no encuentro una fuente pertinente, te lo digo.');
  };
  body.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#/"]'); if (!a) return; if (a.dataset.stepGo) { const [m, st] = a.dataset.stepGo.split(':'); Store.set('step_' + m, +st); if ((location.hash.replace(/^#\/?/, '').split('/')[0]) === m) { e.preventDefault(); window.route(); } } if (window.innerWidth < 700) toggle(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (tstep >= 0) endTour(); else if (open) toggle(false); } });
  window.addEventListener('hashchange', onRoute);
  window.addEventListener('resize', () => { if (tstep >= 0) showStep(); });
  setTimeout(onRoute, 400);
  return { toggle, tour, say };
})();
