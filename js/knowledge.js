/* ===== Base de conocimiento de Indi: búsqueda en el curso + consulta verificable en Wikipedia =====
   Indi no genera texto nuevo: responde con fragmentos literales del curso o de Wikipedia, siempre con su fuente. */
const Know = (() => {
  const STOP = new Set('a al algo algun alguna algunas alguno algunos ante antes asi aun bajo bien cada como con contra cual cuales cuando de del desde donde dos e el ella ellas ellos en entre era es esa esas ese eso esos esta estas este esto estos fue ha hace hay la las le les lo los mas me mi mis mucho muy no nos o otra otro para pero poco por porque que quien se sea segun ser si sin sobre son su sus tal tambien te tiene todo tu un una uno unos y ya yo cual que quiero saber dime explica explicame significa definicion define es son puedo debo hacer como hago necesito ayuda favor'.split(' '));
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const toks = (s) => norm(s).replace(/[^a-z0-9ñ\s]/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w)).map(w => w.length > 5 ? w.replace(/(es|s)$/, '') : w);
  let docs = null, df = {}, avgLen = 1;

  function build() {
    docs = [];
    // 1) Glosario
    GLOSARIO.forEach(([t, d]) => docs.push({ kind: 'glos', title: t, text: `${t}: ${d}`, href: '#/glosario', src: 'Glosario de PULSO' }));
    // 2) Lecturas por paso y párrafo
    Object.keys(MODULES).forEach(id => {
      const { steps } = Learn.steps(id);
      steps.forEach((st, i) => {
        const tpl = document.createElement('template'); tpl.innerHTML = st.nodes.join('');
        const parts = [];
        tpl.content.querySelectorAll('p, li, .callout, .formula, td').forEach(n => { const t = n.textContent.replace(/\s+/g, ' ').trim(); if (t.length > 40 && !n.closest('li li')) parts.push(t); });
        if (!parts.length) parts.push(tpl.content.textContent.replace(/\s+/g, ' ').trim());
        parts.forEach(p => docs.push({ kind: 'curso', mod: id, step: i, title: `Módulo ${MODULES[id].num} · ${st.title}`, text: p, ctx: st.title, src: (Learn.SRC[id] || [])[i] || '' }));
      });
    });
    // 3) Ayudas de actividades
    (Learn.ACT || []).forEach(a => docs.push({ kind: 'act', title: `Actividad: ${a.t}`, text: `${a.t}. ${a.fin} ${(a.formulas || []).join(' ')}`, src: a.src }));
    docs.forEach(d => { d.tk = toks(d.title + ' ' + d.text); d.tf = {}; d.tk.forEach(w => d.tf[w] = (d.tf[w] || 0) + 1); Object.keys(d.tf).forEach(w => df[w] = (df[w] || 0) + 1); });
    avgLen = docs.reduce((a, d) => a + d.tk.length, 0) / docs.length;
  }
  // BM25
  function search(q, k = 3) {
    if (!docs) build();
    const qt = [...new Set(toks(q))]; if (!qt.length) return [];
    const N = docs.length, k1 = 1.3, b = .75; const wantsFx = /calcul|f[oó]rmula|c[oó]mo se mide|c[oó]mo se obtiene/i.test(q);
    const res = docs.map(d => {
      let s = 0, hit = 0;
      qt.forEach(w => { const f = d.tf[w]; if (!f) return; hit++; const idf = Math.log(1 + (N - df[w] + .5) / (df[w] + .5)); s += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.tk.length / avgLen)); });
      if (d.kind === 'glos' && hit) s *= wantsFx ? .8 : 1.35;
      if (wantsFx && hit && /[=÷×]/.test(d.text)) s *= 1.8;
      return { d, s, cover: hit / qt.length };
    }).filter(r => r.s > 0).sort((a, b) => b.s - a.s);
    return res.slice(0, k);
  }
  const cut = (t, n = 320) => t.length > n ? t.slice(0, t.lastIndexOf(' ', n)) + '…' : t;

  // Wikipedia en español: solo extractos literales con enlace (licencia CC BY-SA)
  async function wiki(q) {
    const terms = toks(q).join(' ') || q;
    const api = 'https://es.wikipedia.org/w/api.php';
    const ctrl = new AbortController(); const tm = setTimeout(() => ctrl.abort(), 7000);
    try {
      const s = await (await fetch(`${api}?action=query&list=search&srsearch=${encodeURIComponent(terms)}&srlimit=5&format=json&origin=*`, { signal: ctrl.signal })).json();
      const hits = (s.query && s.query.search) || [];
      const qt = toks(q);
      // verificación de pertinencia: el título o el fragmento deben contener los términos de la pregunta
      const scored = hits.map(h => { const tt = toks(h.title + ' ' + h.snippet.replace(/<[^>]+>/g, '')); const cov = qt.filter(w => tt.includes(w)).length / (qt.length || 1); const tcov = qt.filter(w => toks(h.title).includes(w)).length; return { h, cov, tcov }; }).sort((a, b) => (b.tcov - a.tcov) || (b.cov - a.cov));
      const best = scored[0]; if (!best || best.cov < .5) return null;
      const e = await (await fetch(`${api}?action=query&prop=extracts&exintro=1&explaintext=1&exsentences=3&redirects=1&titles=${encodeURIComponent(best.h.title)}&format=json&origin=*`, { signal: ctrl.signal })).json();
      const page = Object.values(e.query.pages)[0]; if (!page || !page.extract || /puede referirse a/i.test(page.extract)) return null;
      return { title: page.title, extract: page.extract.trim(), url: 'https://es.wikipedia.org/wiki/' + encodeURIComponent(page.title.replace(/ /g, '_')), cov: best.cov };
    } catch (err) { return { error: true }; } finally { clearTimeout(tm); }
  }
  return { search, wiki, cut, build, toks };
})();
