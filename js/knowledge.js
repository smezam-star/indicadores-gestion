/* ===== Base de conocimiento de Indi: curso + bibliografía oficial + literatura académica revisada por pares =====
   Indi no genera texto nuevo: responde con fragmentos literales del curso, de su bibliografía o del resumen
   publicado de un artículo académico con DOI (catálogo OpenAlex), siempre con su fuente. */
const Know = (() => {
  const STOP = new Set('a al algo algun alguna algunas alguno algunos ante antes asi aun bajo bien cada como con contra cual cuales cuando de del desde donde dos e el ella ellas ellos en entre era es esa esas ese eso esos esta estas este esto estos fue ha hace hay la las le les lo los mas me mi mis mucho muy no nos o otra otro para pero poco por porque que quien se sea segun ser si sin sobre son su sus tal tambien te tiene todo tu un una uno unos y ya yo cual que quiero saber dime explica explicame significa definicion define es son puedo debo hacer como hago necesito ayuda favor'.split(' '));
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const toks = (s) => norm(s).replace(/[^a-z0-9ñ\s]/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w)).map(w => w.length > 5 ? w.replace(/(es|s)$/, '') : w);
  let docs = null, df = {}, avgLen = 1;

  function build() {
    docs = [];
    // 1) Glosario
    GLOSARIO.forEach(([t, d]) => docs.push({ kind: 'glos', title: t, text: `${t}: ${d}`, href: '#/glosario', src: 'Glosario del curso' }));
    // 2) Lecturas por paso y párrafo
    Object.keys(MODULES).forEach(id => {
      const { steps } = Learn.steps(id);
      steps.forEach((st, i) => {
        const tpl = document.createElement('template'); tpl.innerHTML = st.nodes.join('');
        const parts = [];
        tpl.content.querySelectorAll('p, li, .callout, .formula, td').forEach(n => { const t = n.textContent.replace(/\s+/g, ' ').trim(); if (t.length > 40 && !n.closest('li li')) parts.push(t); });
        if (!parts.length) parts.push(tpl.content.textContent.replace(/\s+/g, ' ').trim());
        parts.forEach(p => docs.push({ kind: 'curso', mod: id, step: i, title: `Práctica ${MODULES[id].num} · ${st.title}`, text: p, ctx: st.title, src: (Learn.SRC[id] || [])[i] || '' }));
      });
    });
    // 3) Bibliografía oficial del curso (referencias completas con enlace a la fuente original cuando existe)
    (typeof BIBLIO !== 'undefined' ? BIBLIO : []).forEach(g => g.items.forEach(x => {
      const ref = x.r.replace(/<[^>]+>/g, '');
      docs.push({ kind: 'bib', title: g.g, text: `${ref} ${x.w}`, ref, why: x.w, url: x.u || '', href: '#/biblioteca', src: ref });
    }));
    // 4) Ayudas de actividades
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
      if (d.kind === 'bib') s *= .9;
      if (wantsFx && hit && /[=÷×]/.test(d.text)) s *= 1.8;
      return { d, s, cover: hit / qt.length };
    }).filter(r => r.s > 0).sort((a, b) => b.s - a.s);
    return res.slice(0, k);
  }
  const cut = (t, n = 320) => t.length > n ? t.slice(0, t.lastIndexOf(' ', n)) + '…' : t;

  // Literatura académica revisada por pares (OpenAlex): solo artículos publicados con DOI, resumen y citas.
  // Se muestra el resumen tal como lo publicó el autor, con revista, año y enlace DOI a la fuente original.
  function absText(inv) {
    if (!inv) return ''; const w = [];
    Object.entries(inv).forEach(([word, pos]) => pos.forEach(p => w[p] = word));
    return w.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  }
  async function academic(q) {
    const qt = toks(q); if (!qt.length) return null;
    // la búsqueda se envía con las palabras completas (sin recortar), solo sin signos ni palabras vacías
    const terms = q.toLowerCase().replace(/[¿?¡!.,;:()"']/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(norm(w))).join(' ') || q;
    const ctrl = new AbortController(); const tm = setTimeout(() => ctrl.abort(), 9000);
    try {
      const url = 'https://api.openalex.org/works?search=' + encodeURIComponent(terms) +
        '&filter=has_abstract:true,has_doi:true,type:article,cited_by_count:>4,language:es|en' +
        '&per_page=10&select=title,publication_year,doi,primary_location,authorships,abstract_inverted_index,cited_by_count';
      const j = await (await fetch(url, { signal: ctrl.signal })).json();
      // verificación de pertinencia: el título debe contener la mayoría de los términos de la pregunta
      const hits = (j.results || []).map(x => {
        const tt = toks(x.title || ''); const cov = qt.filter(w => tt.includes(w)).length / qt.length;
        return { x, cov };
      }).filter(h => h.cov >= .6 && h.x.doi && h.x.title).sort((a, b) => (b.cov - a.cov) || (b.x.cited_by_count - a.x.cited_by_count));
      if (!hits.length) return null;
      const fmt = (x) => {
        const au = (x.authorships || []).map(a => a.author && a.author.display_name).filter(Boolean);
        return { title: x.title, year: x.publication_year, doi: x.doi, cites: x.cited_by_count,
          journal: (x.primary_location && x.primary_location.source && x.primary_location.source.display_name) || '',
          authors: au.length > 3 ? au.slice(0, 3).join(', ') + ' et al.' : au.join(', '), abstract: absText(x.abstract_inverted_index) };
      };
      return { main: fmt(hits[0].x), more: hits.slice(1, 3).map(h => fmt(h.x)) };
    } catch (err) { return { error: true }; } finally { clearTimeout(tm); }
  }
  return { search, academic, cut, build, toks };
})();
