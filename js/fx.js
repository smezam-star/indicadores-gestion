/* ===== Fondo interactivo: red de datos que reacciona al mouse + profundidad (parallax) ===== */
const FX = (() => {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.createElement('canvas'); cv.id = 'bgfx'; cv.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, nodes = [], raf = 0, running = true;
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
  const par = { x: 0, y: 0, tx: 0, ty: 0 };
  const NAVY = [92, 200, 255], GOLD = [176, 108, 255], STEEL = [47, 224, 245];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.style.opacity = W < 760 ? .5 : 1; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(110, Math.max(40, W * H / 16000)));
    nodes = Array.from({ length: n }, (_, i) => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
      r: Math.random() * 1.8 + 1, z: Math.random() * .8 + .2,
      c: i % 9 === 0 ? GOLD : i % 3 === 0 ? STEEL : NAVY
    }));
  }
  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    mouse.x += (mouse.tx - mouse.x) * .12; mouse.y += (mouse.ty - mouse.y) * .12;
    par.x += (par.tx - par.x) * .06; par.y += (par.ty - par.y) * .06;
    const R = 150;
    for (const p of nodes) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20; if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20;
      // atracción suave hacia el cursor
      if (mouse.active) {
        const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
        if (d < R && d > 1) { const f = (1 - d / R) * .6 * p.z; p.x += dx / d * f; p.y += dy / d * f; }
      }
      p.px = p.x + par.x * 40 * p.z; p.py = p.y + par.y * 40 * p.z;
    }
    // conexiones
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j]; const dx = a.px - b.px, dy = a.py - b.py; const d2 = dx * dx + dy * dy;
        if (d2 < 130 * 130) {
          const al = (1 - Math.sqrt(d2) / 130) * .22 * Math.min(a.z, b.z) * 1.6;
          ctx.strokeStyle = `rgba(${NAVY.join(',')},${al})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.px, a.py); ctx.lineTo(b.px, b.py); ctx.stroke();
        }
      }
      if (mouse.active) {
        const dx = a.px - mouse.x, dy = a.py - mouse.y, d = Math.hypot(dx, dy);
        if (d < R) { ctx.strokeStyle = `rgba(${GOLD.join(',')},${(1 - d / R) * .45})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a.px, a.py); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
    }
    for (const p of nodes) {
      ctx.fillStyle = `rgba(${p.c.join(',')},${.25 + p.z * .35})`;
      ctx.beginPath(); ctx.arc(p.px, p.py, p.r * (0.7 + p.z * .6), 0, Math.PI * 2); ctx.fill();
    }
    if (mouse.active) {
      const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, R);
      g.addColorStop(0, 'rgba(47,224,245,.12)'); g.addColorStop(1, 'rgba(47,224,245,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mouse.x, mouse.y, R, 0, Math.PI * 2); ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  function onMove(e) {
    const pt = e.touches ? e.touches[0] : e;
    mouse.tx = pt.clientX; mouse.ty = pt.clientY; mouse.active = true;
    if (mouse.x < -1000) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
    par.tx = (pt.clientX / W - .5) * -1; par.ty = (pt.clientY / H - .5) * -1;
    heroParallax(pt.clientX, pt.clientY);
  }
  function heroParallax(x, y) {
    const hero = document.querySelector('.hero'); if (!hero) return;
    const r = hero.getBoundingClientRect();
    const nx = (x - (r.left + r.width / 2)) / r.width, ny = (y - (r.top + r.height / 2)) / r.height;
    hero.querySelectorAll('.layer').forEach(l => { const d = +l.dataset.depth || 10; l.style.transform = `translate(${nx * d}px, ${ny * d}px)`; });
  }
  // inclinación 3D suave en tarjetas enlazadas
  document.addEventListener('mousemove', (e) => {
    const c = e.target.closest && e.target.closest('.card.link'); if (!c || reduce) return;
    const r = c.getBoundingClientRect(); const nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(700px) rotateX(${-ny * 5}deg) rotateY(${nx * 6}deg) translateY(-2px)`;
  });
  document.addEventListener('mouseout', (e) => { const c = e.target.closest && e.target.closest('.card.link'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });

  resize();
  window.addEventListener('resize', resize);
  if (reduce) { running = false; frame.call(null); running = false; ctx.clearRect(0, 0, W, H); nodes.forEach(p => { p.px = p.x; p.py = p.y; ctx.fillStyle = 'rgba(11,31,58,.25)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }); return {}; }
  window.addEventListener('mousemove', onMove, { passive: true });
  window.addEventListener('touchmove', onMove, { passive: true });
  document.addEventListener('mouseleave', () => { mouse.active = false; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { running = false; cancelAnimationFrame(raf); } else if (!running) { running = true; frame(); } });
  frame();
  return { heroParallax };
})();
