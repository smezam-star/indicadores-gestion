/* ===== Aplicación: enrutador y páginas ===== */
const Pages = {};

Pages.inicio = (el) => {
  const p = Progress.get();
  const modState = (i) => ['lectura', 'practica', 'quiz'].filter(s => p[`m${i}:${s}`]).length;
  el.innerHTML = `
  <section class="hero">
    <svg class="layer l1 hero-art" data-depth="22" viewBox="0 0 560 360" aria-hidden="true">
      <defs><linearGradient id="hgS" x1="0" x2="1"><stop offset="0" stop-color="#2fe0f5"/><stop offset="1" stop-color="#b06cff"/></linearGradient>
      <filter id="hgG" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <g fill="none" stroke="#5cc8ff" stroke-opacity=".55" stroke-dasharray="2 5" stroke-width="1.5"><path d="M160 92 H210 V60 H300"/><path d="M396 96 H440 V70"/><path d="M420 214 H470 V250"/><path d="M150 230 H110 V290"/><path d="M300 300 V330 H200"/></g>
      <g transform="translate(170 110)"><rect width="250" height="160" rx="12" fill="#0a1d4d" stroke="#2fe0f5" stroke-opacity=".6"/>
        <rect x="14" y="14" width="222" height="58" rx="6" fill="#071840"/>
        <g stroke="#2fe0f5" stroke-width="3" stroke-linecap="round"><path d="M24 28h40M70 28h60"/><path d="M24 40h70M100 40h30" stroke="#b06cff"/><path d="M34 52h56M96 52h80"/><path d="M24 64h30"/></g>
        <g fill="#13306f">${[0,1,2,3,4,5,6,7,8,9].map(i=>[0,1,2].map(j=>`<rect x="${18+i*22}" y="${84+j*18}" width="18" height="13" rx="3"/>`).join('')).join('')}</g>
        <g fill="#2fe0f5" filter="url(#hgG)"><rect x="40" y="84" width="18" height="13" rx="3"/><rect x="150" y="102" width="18" height="13" rx="3"/><rect x="84" y="120" width="18" height="13" rx="3"/><rect x="194" y="120" width="18" height="13" rx="3"/></g></g>
      <g transform="translate(60 40)"><rect width="110" height="78" rx="10" fill="#0a1d4d" stroke="#5cc8ff" stroke-opacity=".6"/><text x="55" y="36" text-anchor="middle" font-family="IBM Plex Sans" font-size="20" font-weight="700" fill="url(#hgS)">KPI</text><rect x="20" y="50" width="70" height="6" rx="3" fill="#13306f"/><rect x="20" y="50" width="48" height="6" rx="3" fill="#2fe0f5"/></g>
      <g transform="translate(410 120)"><rect width="56" height="96" rx="10" fill="#0a1d4d" stroke="#5cc8ff" stroke-opacity=".6"/><circle cx="28" cy="30" r="12" fill="none" stroke="#13306f" stroke-width="5"/><circle cx="28" cy="30" r="12" fill="none" stroke="#b06cff" stroke-width="5" stroke-dasharray="52 76" transform="rotate(-90 28 30)"/><path d="M10 74l8-10 8 6 8-14 10 8" stroke="#2fe0f5" stroke-width="2.5" fill="none"/></g>
      <g transform="translate(430 30)"><circle cx="20" cy="20" r="18" fill="none" stroke="#13306f" stroke-width="5"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2fe0f5" stroke-width="5" stroke-dasharray="80 113" transform="rotate(-90 20 20)" filter="url(#hgG)"/><text x="50" y="26" font-family="IBM Plex Sans" font-size="16" font-weight="700" fill="#3ddc97">OKR</text></g>
      <text x="300" y="52" font-family="IBM Plex Sans" font-size="18" font-weight="700" fill="#d58bff">&lt; CFR &gt;</text>
      <g transform="translate(60 250)"><rect width="60" height="40" rx="6" fill="#0a1d4d" stroke="#5cc8ff" stroke-opacity=".5"/><path d="M10 14h40M10 22h30M10 30h36" stroke="#5cc8ff" stroke-width="2"/></g>
      <g transform="translate(190 312)" fill="#2fe0f5" opacity=".8">${Array.from({length:28},(_, i)=>`<rect x="${i*6}" y="${-Math.round(4+Math.abs(Math.sin(i*1.3))*20)}" width="3" height="${Math.round(4+Math.abs(Math.sin(i*1.3))*20)}"/>`).join('')}</g>
      <g transform="translate(470 250)"><path d="M0 30 C10 0 20 40 30 18 S50 10 60 26 V40 H0Z" fill="#b06cff" opacity=".75"/></g>
    </svg><span class="layer l2" data-depth="14"></span><span class="layer l3" data-depth="-18"></span><span class="layer l4" data-depth="10"></span>
    <div class="kicker">Indicadores de gestión · Sector privado</div>
    <h1>Aprende indicadores haciéndolos</h1>
    <p>Siete prácticas y cuatro herramientas para <strong>diseñar</strong>, <strong>calcular</strong> e <strong>interpretar</strong> indicadores de gestión: OKR, KPI, fichas técnicas, métricas y tableros. Cada práctica empieza con un reto y una tarjeta con lo esencial; la teoría completa queda como consulta opcional.</p>
    <div class="btns"><a class="btn accent" href="#/m1">Comenzar la Práctica 1 →</a><a class="btn ghost" href="#/disenador">Ir directo al Diseñador de KPI</a><button class="btn ghost" id="playIntro" type="button">▶ Ver resumen en video (0:42)</button></div>
  </section>

  <h2>Las 7 prácticas</h2>
  <div class="grid g4 practice-list">${Object.keys(MODULES).map((k, i) => `<a class="card link" href="#/${k}"><span class="tag">Práctica ${i + 1}${['practica', 'quiz'].every(s => p[k + ':' + s]) ? ' · ✓' : ''}</span><h3 style="margin-top:8px">${Practice.NAME[k]}</h3><p class="small muted">${Practice.KEY[k].reto}</p></a>`).join('')}</div>

  <h2>Herramientas de práctica</h2>
  <div class="grid g4 quick-tools">
    <a class="card link" href="#/disenador"><span class="mod-num">🧪</span><h3 style="margin-top:8px">Diseñador de KPI</h3><p class="small muted">18 plantillas, autocompletado y ficha técnica evaluada con SMART y CREMA.</p></a>
    <a class="card link" href="#/tablero"><span class="mod-num">📊</span><h3 style="margin-top:8px">Tablero automático</h3><p class="small muted">Tus KPI se convierten en un tablero con semáforos, tendencias y alertas.</p></a>
    <a class="card link" href="#/taller"><span class="mod-num">☕</span><h3 style="margin-top:8px">Taller integrador</h3><p class="small muted">Aplica todo el curso al caso ficticio Nubalia Tostadores S.A.S.</p></a>
    <a class="card link" href="#/evaluacion"><span class="mod-num">🎓</span><h3 style="margin-top:8px">Evaluación final</h3><p class="small muted">Comprueba lo aprendido y obtén tu constancia.</p></a>
  </div>

  <details class="acc" style="margin-top:22px"><summary>🎯 Propósito y resultados de aprendizaje</summary>
  <p class="reading">Este curso busca que construyas indicadores útiles para decidir: que nazcan de la estrategia, estén bien documentados, se calculen igual siempre y se lean con criterio estadístico. Un tablero por sí solo no mejora nada; el valor aparece cuando los datos alimentan conversaciones de seguimiento, retroalimentación y reconocimiento dentro de los equipos.</p>
  <ol class="small">${Object.values(MODULES).map(m => `<li>${m.outcomes[0]}</li>`).join('')}</ol></details>

  <h2>¿Cómo funciona cada práctica?</h2>
  <div class="grid g3">
    <div class="card"><h3>🎯 Reto y tarjeta clave</h3><p class="small">Qué vas a producir y lo esencial para hacerlo: ideas, fórmulas y fuentes en una sola tarjeta.</p></div>
    <div class="card"><h3>🖱️ Manos a la obra</h3><p class="small">Calculadoras, clasificadores, constructores de OKR, fichas técnicas, simuladores y tableros. Cada actividad tiene su botón “¿Cómo se desarrolla?”.</p></div>
    <div class="card"><h3>✅ Comprueba</h3><p class="small">Un cuestionario corto con retroalimentación inmediata. La teoría completa está disponible si la necesitas.</p></div>
  </div>
  <div class="callout small"><strong>Privacidad</strong>Esta página no tiene servidor ni recolecta datos: todo lo que escribes se guarda solo en tu navegador (localStorage). Si cambias de equipo, usa “Exportar respaldo” en tu portafolio.</div>`;
  $('#playIntro', el).onclick = () => openIntroVideo();
  const nx = Learn.nextRoute(); const cta = $('.hero .btn.accent', el);
  if (nx && cta) { cta.href = '#/' + nx; cta.textContent = (Object.keys(p).length ? 'Continuar: ' : 'Comenzar: ') + (MODULES[nx] ? 'Práctica ' + MODULES[nx].num + ' · ' + Practice.NAME[nx] : { disenador: 'Diseñador de KPI', taller: 'Taller integrador', evaluacion: 'Evaluación final' }[nx]) + ' →'; }
};

Pages.module = (el, id, tab) => {
  const m = MODULES[id]; tab = tab || 'practica';
  const keys = Object.keys(MODULES); const i = keys.indexOf(id);
  const chk = (s) => Progress.has(`${id}:${s}`) ? '<span class="chk">✓</span>' : '';
  el.innerHTML = `
  <section class="hero mod-hero"><span class="layer l2" data-depth="14"></span><span class="layer l3" data-depth="-18"></span><span class="layer l4" data-depth="10"></span>
  <div class="mod-head"><span class="mod-num" style="color:var(--accent)">${m.num}</span><div><div class="kicker">Práctica ${m.num} de 7</div><h1 style="margin:0;color:#fff">${Practice.NAME[id]}</h1><p style="margin:.3em 0 0;color:#d6deea">${m.title}</p></div></div></section>
  <div class="tabs" role="tablist">
    <button data-tab="practica" class="${tab === 'practica' ? 'active' : ''}">🖱️ Practica${chk('practica')}</button>
    <button data-tab="quiz" class="${tab === 'quiz' ? 'active' : ''}">✅ Comprueba${chk('quiz')}</button>
    <button data-tab="lectura" class="${tab === 'lectura' ? 'active' : ''} tab-opt">📖 Teoría <small>(opcional)</small>${chk('lectura')}</button>
  </div>
  <div id="tabBody"></div>
  <div class="next-row">
    ${i > 0 ? `<a class="btn ghost" href="#/${keys[i - 1]}">← Práctica ${i}</a>` : '<span></span>'}
    ${i < keys.length - 1 ? `<a class="btn" href="#/${keys[i + 1]}">Práctica ${i + 2} →</a>` : `<a class="btn accent" href="#/taller">Ir al taller integrador →</a>`}
  </div>`;
  const body = $('#tabBody', el);
  if (tab === 'lectura') {
    Learn.lesson(body, id);
  } else if (tab === 'practica') {
    body.insertAdjacentHTML('beforebegin', Practice.card(id) + `<div class="callout small practice-tip"><strong>Cómo usar esta práctica</strong>Haz las actividades en orden; si dudas, pulsa “¿Cómo se desarrolla?” en cada una. Tu avance se guarda solo.</div>`);
    Tools[id](body); Auto.trackPractice(body, id); Learn.attachHelp(body);
  } else {
    body.innerHTML = `<p>Comprueba lo que practicaste: responde y luego presiona <strong>Calificar</strong>. Necesitas 70 % para aprobar. Mejor resultado: <strong>${Math.round(Store.get('quiz_' + id, 0) * 100)} %</strong></p><div id="qz"></div>`;
    renderQuiz($('#qz', body), id, m.quiz, { progressId: id + ':quiz', reshuffle: () => shuffle(m.quiz), onGrade: () => updateTabChecks() });
  }
  const updateTabChecks = () => { $$('.tabs button', el).forEach(b => { const s = b.dataset.tab; const has = Progress.has(`${id}:${s}`); if (has && !b.querySelector('.chk')) b.insertAdjacentHTML('beforeend', '<span class="chk">✓</span>'); }); };
  el.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab],[data-go]'); if (t) { location.hash = `#/${id}/${t.dataset.tab || t.dataset.go}`; return; }
    if (e.target.id === 'readDone') { Progress.mark(id + ':lectura'); e.target.textContent = '✔ Lectura completada'; updateTabChecks(); toast('Lectura completada'); }
    setTimeout(updateTabChecks, 50);
  });
};

Pages.biblioteca = (el) => {
  el.innerHTML = `<div class="kicker">Consulta</div><h1>📚 Literatura base</h1>
  <p class="reading">Selección de referencias para la formulación de indicadores de gestión del desempeño con enfoque en el sector privado. Las obras marcadas con ★ son lectura central del curso. Las referencias siguen el formato APA (7.ª ed.).</p>
  <div class="callout amber small"><strong>Ruta de lectura sugerida</strong>★ Beltrán Jaramillo (fundamentos y metodología) → ★ Doerr (OKR y CFR) → ★ Parmenter (KPI) → ★ Kaplan y Norton (CMI y mapas estratégicos) → Marr (catálogo de métricas) → Wheeler (interpretación) → Behn y Manheim (propósitos y efectos perversos).</div>
  <input type="text" id="bq" placeholder="🔎 Buscar por autor, título o tema…" style="margin:10px 0 6px">
  <div id="bl"></div>`;
  const star = ['Beltrán', 'Doerr', 'Parmenter', 'Kaplan, R. S. y Norton, D. P. (1996)', 'Kaplan, R. S. y Norton, D. P. (2004)'];
  const draw = (q = '') => {
    q = q.toLowerCase();
    $('#bl', el).innerHTML = BIBLIO.map(g => { const its = g.items.filter(x => (x.r + x.w).toLowerCase().includes(q)); return its.length ? `<h2>${g.g}</h2>${its.map(x => `<div class="ref">${star.some(s => x.r.startsWith(s)) ? '★ ' : ''}${x.r}${x.u ? ` <a href="${x.u}" target="_blank" rel="noopener">[enlace]</a>` : ''}<div class="why">→ ${x.w}</div></div>`).join('')}` : ''; }).join('') || '<p class="muted">Sin resultados.</p>';
  };
  $('#bq', el).oninput = (e) => draw(e.target.value); draw();
};

Pages.glosario = (el) => {
  el.innerHTML = `<div class="kicker">Consulta</div><h1>🔤 Glosario</h1><input type="text" id="gq" placeholder="🔎 Buscar término…" style="margin:10px 0"><div id="gl" class="grid g2"></div>`;
  const draw = (q = '') => { q = q.toLowerCase(); $('#gl', el).innerHTML = GLOSARIO.filter(([t, d]) => (t + d).toLowerCase().includes(q)).map(([t, d]) => `<div class="card"><strong>${t}</strong><p class="small" style="margin:.3em 0 0">${d}</p></div>`).join('') || '<p class="muted">Sin resultados.</p>'; };
  $('#gq', el).oninput = (e) => draw(e.target.value); draw();
};

Pages.docente = (el) => {
  el.innerHTML = `<div class="kicker">Consulta</div><h1>🧭 Guía docente</h1>
  <div class="reading">
  <h2>Ruta práctica sugerida</h2>
  <p>El curso está pensado para trabajarse haciendo: cada práctica abre con un reto y una tarjeta con lo esencial, y la teoría completa queda como consulta. Los tiempos son aproximados; ajústalos al grupo.</p>
  <div class="table-wrap"><table>
  <tr><th>Bloque</th><th>Prácticas y herramientas</th><th>Qué produce cada estudiante</th><th>Tiempo aprox.</th></tr>
  <tr><td>1. Medir</td><td>Práctica 1 (calculadora de eficacia y eficiencia)</td><td>Eficacia y eficiencia de un proceso propio, interpretadas</td><td>25 min</td></tr>
  <tr><td>2. De la estrategia a los objetivos</td><td>Prácticas 2 y 3 (constructor de OKR, planificador CFR, árbol de alineación)</td><td>Una OKR de su área con avance calculado y una conversación CFR preparada</td><td>50 min</td></tr>
  <tr><td>3. Diseñar indicadores</td><td>Práctica 4 + Diseñador de KPI</td><td>Dos o tres fichas técnicas de KPI con calidad ≥ 80 %</td><td>60 min</td></tr>
  <tr><td>4. Calcular y cuidar</td><td>Prácticas 5 y 6 (calculadora de métricas, indicadores pareados, feedback SCI)</td><td>Tres métricas calculadas con semáforo; un indicador pareado; un feedback SCI</td><td>45 min</td></tr>
  <tr><td>5. Leer y decidir</td><td>Práctica 7 + Tablero automático</td><td>Tablero con sus KPI, una carta XmR interpretada y una decisión justificada</td><td>45 min</td></tr>
  <tr><td>6. Integrar</td><td>Taller integrador (caso Nubalia) + Evaluación final</td><td>Taller resuelto en equipo, evaluación individual y portafolio en PDF</td><td>60–75 min</td></tr>
  </table></div>
  <h2>Cómo recibir las entregas</h2>
  <p>Cada estudiante imprime o guarda como PDF su <a href="#/portafolio">portafolio</a> (incluye fichas técnicas, OKR, mapa, notas del taller y resultados de quizzes) o exporta el respaldo JSON. No se requiere servidor ni cuentas de usuario.</p>
  <h2>Rúbrica del taller</h2>
  <div class="table-wrap"><table>
  <tr><th>Criterio</th><th>Peso</th><th>Desempeño alto</th></tr>
  <tr><td>Alineación estratégica</td><td>25 %</td><td>Los FCE, objetivos y KPI se derivan de la estrategia; el mapa tiene relaciones causa-efecto plausibles.</td></tr>
  <tr><td>Calidad técnica de las fichas</td><td>25 %</td><td>Calidad ≥ 80 % en el diseñador; fórmulas inequívocas; línea base y metas justificadas.</td></tr>
  <tr><td>Interpretación de datos</td><td>20 %</td><td>Distingue señal de ruido; relaciona capacidad del proceso con la meta.</td></tr>
  <tr><td>Equilibrio y pareo</td><td>15 %</td><td>Combina adelantados/rezagados y pareados; anticipa efectos de Goodhart.</td></tr>
  <tr><td>Plan CFR</td><td>15 %</td><td>Frecuencias, participantes, preguntas y reconocimiento concretos.</td></tr>
  </table></div>
  <h2>Automatizaciones disponibles</h2>
  <ul>
  <li><strong>Diseñador de KPI</strong>: 18 plantillas y autocompletado de código, unidad, umbrales, frecuencia de reporte, indicador pareado y descripción.</li>
  <li><strong>Tablero automático</strong>: semáforo, tendencia, carta XmR y alertas (zona crítica, señales, meta inalcanzable, tres períodos empeorando, momento de reconocer). Importa mediciones por CSV (<code>código;período;numerador;denominador</code>).</li>
  <li><strong>Integración</strong>: los KPI guardados se sugieren en el mapa estratégico y se importan con su último valor al índice de equipo.</li>
  <li><strong>Taller</strong>: calificación estimada en tiempo real según la rúbrica, con sugerencias de mejora.</li>
  <li><strong>Avance</strong>: las prácticas se registran solas al completar un clasificador o tras interactuar con las herramientas.</li>
  <li><strong>Sin conexión</strong>: tras la primera visita, el sitio funciona offline y puede instalarse como aplicación desde el navegador.</li>
  </ul>
  <h2>Personalizar el contenido</h2>
  <p>Todo el contenido está en archivos de texto del repositorio: lecturas y quizzes en <code>js/content.js</code>; prácticas en <code>js/tools.js</code>; laboratorio, caso y evaluación final en <code>js/lab.js</code>. Basta con editar el archivo en GitHub y guardar (commit): GitHub Pages publica el cambio en uno o dos minutos.</p>
  </div>`;
};

const ROUTES = {
  inicio: Pages.inicio, biblioteca: Pages.biblioteca, glosario: Pages.glosario, docente: Pages.docente,
  disenador: Lab.designer, tablero: Auto.dashboard, taller: Lab.taller, portafolio: Lab.portfolio, evaluacion: Lab.evaluacion,
};
function route() {
  const parts = (location.hash.replace(/^#\/?/, '') || 'inicio').split('/');
  const r = parts[0];
  const main = $('#main'); main.innerHTML = '';
  const c = document.createElement('div'); main.appendChild(c);
  if (MODULES[r]) Pages.module(c, r, parts[1]);
  else (ROUTES[r] || Pages.inicio)(c);
  $$('.sidebar a').forEach(a => a.classList.toggle('active', a.dataset.route === (MODULES[r] || ROUTES[r] ? r : 'inicio')));
  $('#sidebar').classList.remove('open');
  window.scrollTo(0, 0);
  updateGlobalProgress();
  document.title = (MODULES[r] ? `Práctica ${MODULES[r].num} · ${Practice.NAME[r]}` : ({ tablero: 'Tablero automático', disenador: 'Diseñador de KPI', taller: 'Taller integrador', portafolio: 'Mi portafolio', evaluacion: 'Evaluación final', biblioteca: 'Literatura base', glosario: 'Glosario', docente: 'Guía docente' }[r] || 'Inicio')) + ' · Indicadores de Gestión Empresarial';
}
window.addEventListener('hashchange', route);
$('#menuBtn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
route();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

/* ===== Video resumen del curso (ventana emergente, sin reproducción automática al cargar) ===== */
const INTRO_TRANSCRIPT = "Los indicadores de gestión le muestran a una empresa si de verdad avanza hacia sus metas. Cada indicador compara un resultado con su meta para medir la eficacia, la eficiencia y la efectividad. La estrategia se convierte en objetivos con resultados clave medibles que se revisan cada trimestre. Y cada KPI tiene su ficha técnica con fórmula, fuente, frecuencia, meta y responsable. Así se siguen las finanzas, los clientes, los procesos y las personas en un mismo tablero. Con las tendencias a la vista, las decisiones llegan a tiempo. Diseña, calcula y decide desde el módulo uno.";
function openIntroVideo() {
  const ov = document.createElement('div'); ov.className = 'vid-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Video resumen del curso');
  ov.innerHTML = `<div class="vid-box"><div class="vid-top"><b>Resumen del curso · 0:42</b><button class="vid-x" aria-label="Cerrar">✕</button></div>
    <video src="media/resumen.mp4" controls autoplay playsinline preload="auto"></video>
    <details class="vid-tr"><summary>Transcripción</summary><p>${esc(INTRO_TRANSCRIPT)}</p><p class="small muted">Voz sintética. Basado en Kaplan y Norton (1992, 1996), Doerr (2018), Parmenter (2019), Marr (2012) y Función Pública (2018). Ver <a href="#/biblioteca">literatura base</a>.</p></details></div>`;
  const close = () => { const v = ov.querySelector('video'); v.pause(); ov.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  ov.addEventListener('click', (e) => { if (e.target === ov || e.target.closest('.vid-x')) close(); if (e.target.closest('a[href^="#/"]')) close(); });
  document.addEventListener('keydown', onKey); document.body.appendChild(ov); ov.querySelector('.vid-x').focus();
}
