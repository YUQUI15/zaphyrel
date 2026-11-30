(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.body?.dataset?.root || './';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Sonido opcional */
  let soundOn = false;
  const sig = $('#sig'), chime = $('#chime');
  function ping(v = 0.16) {
    if (!soundOn || !chime) return;
    chime.currentTime = 0;
    chime.volume = v;
    chime.play().catch(() => {});
  }
  function toggleSound() {
    soundOn = !soundOn;
    const sBtn = $('#sound');
    if (sBtn) {
      sBtn.setAttribute('aria-pressed', soundOn);
      sBtn.textContent = soundOn ? '♪ Activo' : '♪ Audio';
    }
    if (soundOn && sig) {
      sig.currentTime = 0;
      sig.volume = 0.4;
      sig.play().catch(() => {});
    }
  }
  $('#sound')?.addEventListener('click', toggleSound);
  $('#mobSoundBtn')?.addEventListener('click', () => { toggleSound(); closeMobDrawer(); });

  /* Menú Móvil Único */
  const mobBtn = $('#mobMenuBtn'), mobDrawer = $('#mobDrawer');
  function closeMobDrawer() {
    if (!mobDrawer || !mobBtn) return;
    mobDrawer.classList.remove('open');
    mobBtn.setAttribute('aria-expanded', 'false');
    mobDrawer.setAttribute('aria-hidden', 'true');
  }
  mobBtn?.addEventListener('click', () => {
    const o = !mobDrawer.classList.contains('open');
    mobDrawer.classList.toggle('open', o);
    mobBtn.setAttribute('aria-expanded', o);
    mobDrawer.setAttribute('aria-hidden', !o);
  });
  if (mobDrawer) $$('a', mobDrawer).forEach(a => a.addEventListener('click', closeMobDrawer));
  addEventListener('resize', () => { if (innerWidth > 1080) closeMobDrawer(); }, { passive: true });

  /* Marcar enlace activo en navbar según data-nav del body */
  const activeNav = document.body?.dataset?.nav;
  if (activeNav) {
    $$('#mainNavLinks a').forEach(a => a.classList.toggle('on', a.dataset.nav === activeNav));
  }

  /* Espectro Zaphyrel */
  const palettes = [
    { id: 'prism', name: 'Prisma Lumínico (5 Pasteles)', swatch: 'linear-gradient(135deg,#81BDF8,#D5BEFF,#FF9AFF)', day: '#81BDF8', dayPale: '#DFF0FF', night: '#A9DCFF', nightPale: 'rgba(169,220,255,.26)', rgb: '129,189,248', rgb2: '213,190,255', prism: 'linear-gradient(135deg,#81BDF8,#A9DCFF 24%,#D5BEFF 50%,#FFD5FF 76%,#FF9AFF)', prismH: 'linear-gradient(90deg,#81BDF8,#A9DCFF 24%,#D5BEFF 50%,#FFD5FF 76%,#FF9AFF)' },
    { id: 'sky', name: 'Zafiro Celeste', swatch: '#81BDF8', day: '#81BDF8', dayPale: '#D9EDFF', night: '#81BDF8', nightPale: 'rgba(129,189,248,.28)', rgb: '129,189,248', rgb2: '169,220,255', prism: 'linear-gradient(135deg,#81BDF8,#A9DCFF)', prismH: 'linear-gradient(90deg,#81BDF8,#A9DCFF)' },
    { id: 'lav', name: 'Lavanda Etérea', swatch: '#D5BEFF', day: '#A683F0', dayPale: '#ECE3FF', night: '#D5BEFF', nightPale: 'rgba(213,190,255,.28)', rgb: '166,131,240', rgb2: '213,190,255', prism: 'linear-gradient(135deg,#A9DCFF,#D5BEFF)', prismH: 'linear-gradient(90deg,#A9DCFF,#D5BEFF)' },
    { id: 'orc', name: 'Orquídea Seda', swatch: '#FF9AFF', day: '#E06AD2', dayPale: '#FFE2FF', night: '#FF9AFF', nightPale: 'rgba(255,154,255,.28)', rgb: '224,106,210', rgb2: '255,213,255', prism: 'linear-gradient(135deg,#D5BEFF,#FFD5FF,#FF9AFF)', prismH: 'linear-gradient(90deg,#D5BEFF,#FFD5FF,#FF9AFF)' },
    { id: 'noir', name: 'Obsidiana, Gris & Blanco', swatch: 'linear-gradient(135deg,#FFFFFF 50%,#090B10 50%)', day: '#4B5263', dayPale: '#E6E9F0', night: '#D5DAE5', nightPale: 'rgba(213,218,229,.22)', rgb: '75,82,99', rgb2: '155,163,180', prism: 'linear-gradient(135deg,#8E95A5,#DDE1EA)', prismH: 'linear-gradient(90deg,#5A6171,#B8BFC9,#E6E8EE)' }
  ];
  let activePal = 0;
  function applyPalette(idx, chimeOn = true) {
    activePal = idx;
    const p = palettes[idx], n = document.documentElement.dataset.theme === 'night', rs = document.documentElement.style;
    rs.setProperty('--accent', n ? p.night : p.day);
    rs.setProperty('--accent-pale', n ? p.nightPale : p.dayPale);
    rs.setProperty('--accent-soft', `rgba(${p.rgb},.22)`);
    rs.setProperty('--accent-ring', `rgba(${p.rgb2},.62)`);
    rs.setProperty('--tint', `rgba(${p.rgb},${n ? '.14' : '.16'})`);
    rs.setProperty('--prism', p.prism);
    rs.setProperty('--prism-h', p.prismH);
    $$('.sw-sync').forEach(box => $$('button', box).forEach((b, k) => b.setAttribute('aria-pressed', k === idx)));
    if (chimeOn) ping(0.1);
  }
  $$('.sw-sync').forEach(box => {
    palettes.forEach((p, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.style.background = p.swatch;
      b.title = p.name;
      b.setAttribute('aria-label', 'Espectro ' + p.name);
      b.setAttribute('aria-pressed', i === 0);
      b.onclick = () => applyPalette(i, true);
      box.append(b);
    });
  });

  const MOON_ICO = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const SUN_ICO = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const MENU_ICO = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

  if (mobBtn) mobBtn.innerHTML = MENU_ICO;

  function syncThemeBtn() {
    const n = document.documentElement.dataset.theme === 'night';
    const b = $('#night');
    if (b) {
      b.setAttribute('aria-pressed', String(n));
      b.setAttribute('aria-label', n ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
      b.innerHTML = n ? `${SUN_ICO}<span>Día</span>` : `${MOON_ICO}<span>Noche</span>`;
    }
    const meta = $('#metaTheme');
    if (meta) meta.content = n ? '#08090C' : '#FFFFFF';
    applyPalette(activePal, false);
    window.dispatchEvent(new CustomEvent('zaphyrel:theme', { detail: { night: n } }));
  }
  $('#night')?.addEventListener('click', () => {
    const n = document.documentElement.dataset.theme !== 'night';
    document.documentElement.dataset.theme = n ? 'night' : 'day';
    try { localStorage.setItem('zy-theme', n ? 'night' : 'day'); } catch (e) {}
    syncThemeBtn();
    ping();
  });
  syncThemeBtn();

  /* Campo atmosférico 3D prismático interactivo (ondas aurora + poliedros 3D + constelación + cursor) */
  (function () {
    const cv = $('#prismField');
    if (!cv || reduce) return;
    const ctx = cv.getContext('2d');
    let W = innerWidth, H = innerHeight, t = 0, raf = null, lastMs = 0;
    let mx = -9999, my = -9999, smoothScroll = scrollY;
    const cols = ['236,207,166', '129,189,248', '169,220,255', '213,190,255', '255,154,255'];
    const dayCols = ['37,99,235', '79,70,229', '147,51,234', '219,39,119', '14,165,233'];

    const isMob = () => W < 680;
    const MAX_PTS = 44;
    const pts = Array.from({ length: MAX_PTS }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: (i % 5 === 0 ? 3.8 : i % 3 === 0 ? 2.5 : 1.5) + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.36,
      vy: -0.14 - Math.random() * 0.28,
      idx: i,
      shard: i % 4 === 0,
      halo: i % 9 === 0,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.022,
      ph: Math.random() * 6.28
    }));

    // 3 lightweight 3D wireframe octahedrons rotating cleanly in parallax space
    const OCT_VERTS = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, -1, 0]];
    const OCT_EDGES = [[0,1],[0,2],[0,3],[0,4],[5,1],[5,2],[5,3],[5,4],[1,2],[2,3],[3,4],[4,1]];
    const OCT_FACES = [[0,1,2],[0,2,3],[5,2,1],[5,3,4]];
    const prisms = [
      { rx: 0.84, ry: 0.25, scale: 62, sp: 0.72, pScroll: 0.14, colIdx: 0 },
      { rx: 0.13, ry: 0.62, scale: 46, sp: -0.92, pScroll: 0.09, colIdx: 4 },
      { rx: 0.56, ry: 0.82, scale: 38, sp: 0.54, pScroll: 0.19, colIdx: 2 }
    ];

    function fit() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
    fit();
    addEventListener('resize', fit, { passive: true });
    if (matchMedia('(pointer:fine)').matches) {
      addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    }

    function drawAuroraWaves(n, sy) {
      const waves = [
        { yBase: H * 0.28, amp: 44, freq: 0.0022, speed: 1.0, c1: n ? 'rgba(236,207,166,0.14)' : 'rgba(59,130,246,0.12)', c2: n ? 'rgba(129,189,248,0.10)' : 'rgba(147,51,234,0.08)' },
        { yBase: H * 0.56, amp: 56, freq: 0.0018, speed: -0.78, c1: n ? 'rgba(169,220,255,0.12)' : 'rgba(124,58,237,0.10)', c2: n ? 'rgba(213,190,255,0.10)' : 'rgba(219,39,119,0.09)' },
        { yBase: H * 0.80, amp: 38, freq: 0.0025, speed: 0.62, c1: n ? 'rgba(236,207,166,0.11)' : 'rgba(14,165,233,0.10)', c2: n ? 'rgba(255,154,255,0.10)' : 'rgba(236,72,153,0.08)' }
      ];
      const step = Math.max(48, Math.floor(W / 18));
      waves.forEach((w, wi) => {
        const yOff = ((sy * (0.04 + wi * 0.02)) % (H * 0.45));
        const g = ctx.createLinearGradient(0, w.yBase - w.amp, W, w.yBase + w.amp);
        g.addColorStop(0, w.c1);
        g.addColorStop(0.55, w.c2);
        g.addColorStop(1, 'transparent');

        ctx.beginPath();
        for (let x = 0; x <= W + step; x += step) {
          const y = w.yBase - yOff * 0.25 + Math.sin(x * w.freq + t * 2.1 * w.speed + wi * 1.7) * w.amp + Math.cos(x * 0.0011 - t * 1.3) * 18;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = g;
        ctx.lineWidth = isMob() ? 1.5 : 2.1;
        ctx.stroke();

        // Soft glowing ribbon fill underneath wave edge
        ctx.lineTo(W + step, H + 40);
        ctx.lineTo(0, H + 40);
        ctx.closePath();
        const fillGrad = ctx.createLinearGradient(0, w.yBase - w.amp, 0, w.yBase + 160);
        fillGrad.addColorStop(0, w.c1.replace(/0\.[0-9]+/, n ? '0.055' : '0.045'));
        fillGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = fillGrad;
        ctx.fill();
      });
    }

    function draw3DPrism(pr, n, pal, sy) {
      const cx = W * pr.rx;
      const cyRaw = (H * pr.ry - (sy * pr.pScroll) % (H + 200));
      const cy = cyRaw < -120 ? cyRaw + H + 200 : cyRaw;
      const ay = t * 1.45 * pr.sp + pr.colIdx;
      const ax = Math.sin(t * 0.8 + pr.colIdx) * 0.48 + 0.35;
      const cosY = Math.cos(ay), sinY = Math.sin(ay);
      const cosX = Math.cos(ax), sinX = Math.sin(ax);
      const scale = isMob() ? pr.scale * 0.72 : pr.scale;
      const cStr = pal[pr.colIdx % pal.length];

      const proj = OCT_VERTS.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const p = 3.6 / (3.6 - z2);
        return [cx + x1 * scale * p, cy + y2 * scale * p];
      });

      OCT_FACES.forEach((f, fi) => {
        ctx.beginPath();
        ctx.moveTo(proj[f[0]][0], proj[f[0]][1]);
        ctx.lineTo(proj[f[1]][0], proj[f[1]][1]);
        ctx.lineTo(proj[f[2]][0], proj[f[2]][1]);
        ctx.closePath();
        ctx.fillStyle = `rgba(${cStr},${(n ? 0.045 : 0.055) + fi * 0.008})`;
        ctx.fill();
      });

      ctx.strokeStyle = `rgba(${cStr},${n ? 0.24 : 0.20})`;
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      OCT_EDGES.forEach(([a, b]) => {
        ctx.moveTo(proj[a][0], proj[a][1]);
        ctx.lineTo(proj[b][0], proj[b][1]);
      });
      ctx.stroke();

      ctx.fillStyle = `rgba(${cStr},${n ? 0.55 : 0.45})`;
      proj.forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 1.9, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function shouldRun() { return !document.hidden; }
    function tick(ms) {
      raf = null;
      if (!shouldRun()) return;
      raf = requestAnimationFrame(tick);
      const minGap = isMob() ? 46 : 33;
      if (ms - lastMs < minGap) return;
      lastMs = ms;
      smoothScroll += (scrollY - smoothScroll) * 0.14;
      ctx.clearRect(0, 0, W, H);
      t += 0.0052;
      const n = document.documentElement.dataset.theme === 'night';
      const pal = n ? cols : dayCols;
      const parallaxY = (smoothScroll * 0.09) % Math.max(H, 600);

      // 1) Silk Aurora Waveforms
      drawAuroraWaves(n, smoothScroll);

      // 2) Dual orbital telemetry rings with luminous arcs
      ctx.save();
      ctx.lineWidth = 1.15;
      ctx.strokeStyle = n ? 'rgba(236,207,166,0.18)' : 'rgba(59,130,246,0.18)';
      ctx.beginPath();
      ctx.arc(W * 0.78, H * 0.34 - parallaxY * 0.16, Math.min(W, H) * 0.32, t, t + Math.PI * 1.25);
      ctx.stroke();
      ctx.strokeStyle = n ? 'rgba(169,220,255,0.15)' : 'rgba(147,51,234,0.15)';
      ctx.beginPath();
      ctx.arc(W * 0.20, H * 0.68 + parallaxY * 0.11, Math.min(W, H) * 0.25, -t * 1.2, -t * 1.2 + Math.PI * 1.05);
      ctx.stroke();
      ctx.restore();

      // 3) Projected 3D Wireframe Prisms
      const activePrisms = isMob() ? prisms.slice(0, 2) : prisms;
      activePrisms.forEach(pr => draw3DPrism(pr, n, pal, smoothScroll));

      // 4) Pointer radial magnetic lens halo
      if (!isMob() && mx > -100) {
        const rg = ctx.createRadialGradient(mx, my, 4, mx, my, 175);
        rg.addColorStop(0, n ? 'rgba(236,207,166,0.13)' : 'rgba(59,130,246,0.08)');
        rg.addColorStop(0.55, n ? 'rgba(169,220,255,0.06)' : 'rgba(147,51,234,0.04)');
        rg.addColorStop(1, 'transparent');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(mx, my, 175, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5) Update particles & draw faceted nodes + constellation
      const count = isMob() ? 18 : pts.length;
      const linkDist2 = isMob() ? 16000 : 28500;
      for (let i = 0; i < count; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy; p.ph += 0.024; p.rot += p.vr;
        if (p.y < -20) { p.y = H + 20; p.x = Math.random() * W; }
        if (p.x < -20) p.x = W + 20;
        if (p.x > W + 20) p.x = -20;

        const cStr = pal[p.idx % pal.length];
        const a = (n ? 0.50 : 0.42) * (0.55 + 0.45 * Math.sin(p.ph));

        for (let j = i + 1; j < count; j++) {
          const q = pts[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDist2) {
            const la = (1 - d2 / linkDist2) * (n ? 0.22 : 0.14);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${cStr},${la.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        if (!isMob() && mx > -100) {
          const cdx = p.x - mx, cdy = p.y - my;
          const cd2 = cdx * cdx + cdy * cdy;
          if (cd2 < 40000) {
            const ca = (1 - cd2 / 40000) * (n ? 0.36 : 0.24);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(${cStr},${ca.toFixed(3)})`;
            ctx.lineWidth = 1.05;
            ctx.stroke();
          }
        }

        if (p.halo) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.9, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${cStr},${(a * 0.36).toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        if (p.shard) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.beginPath();
          const s = p.r * 1.55;
          ctx.moveTo(0, -s); ctx.lineTo(s * 0.72, 0); ctx.lineTo(0, s); ctx.lineTo(-s * 0.72, 0);
          ctx.closePath();
          ctx.fillStyle = `rgba(${cStr},${(a * 0.95).toFixed(3)})`;
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${cStr},${a.toFixed(3)})`;
          ctx.fill();
        }
      }
    }
    function wake() { if (!raf && shouldRun()) raf = requestAnimationFrame(tick); }
    addEventListener('resize', wake, { passive: true });
    document.addEventListener('visibilitychange', wake);
    wake();
  })();

  /* Progreso de lectura + Scroll reveal */
  const prog = $('#progress');
  function revealVisible() {
    $$('.rv').forEach(el => { if (el.getBoundingClientRect().top < innerHeight * 1.08) el.classList.add('in'); });
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.05 });
  $$('.rv').forEach(el => io.observe(el));
  function onScroll() {
    const h = document.documentElement;
    if (prog) prog.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
    revealVisible();
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  revealVisible();

  /* Cursor sutil + Efecto 3D en tarjetas */
  const dot = $('#dot'), ring = $('#ring');
  let mx = 0, my = 0, rx = 0, ry = 0, curRaf = null, lastTc = null;
  function tickCursor() {
    if (!ring) { curRaf = null; return; }
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    if (Math.hypot(mx - rx, my - ry) > 0.25) curRaf = requestAnimationFrame(tickCursor);
    else curRaf = null;
  }
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || reduce) return;
    if (dot && ring) {
      document.body.classList.add('has-cursor');
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px)`;
      ring.classList.toggle('big', !!e.target.closest('a,button,input,select,.tab,.pillar,.room'));
      if (!curRaf) curRaf = requestAnimationFrame(tickCursor);
    }
    const tc = e.target.closest('.tilt-card');
    if (lastTc && lastTc !== tc) { lastTc.style.setProperty('--rx', '0deg'); lastTc.style.setProperty('--ry', '0deg'); }
    lastTc = tc;
    if (tc) {
      const r = tc.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      tc.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      tc.style.setProperty('--my', (e.clientY - r.top) + 'px');
      tc.style.setProperty('--rx', (-py * 2.4).toFixed(2) + 'deg');
      tc.style.setProperty('--ry', (px * 2.4).toFixed(2) + 'deg');
    }
  }, { passive: true });

  /* FAQs accesibles (aria-expanded + aria-controls en botón y contenedor) */
  $$('.faq').forEach((f, idx) => {
    const b = $('button', f);
    const ans = $('.ans', f);
    if (!b) return;
    if (ans) {
      if (!ans.id) ans.id = `zyFaqAns-${idx + 1}`;
      b.setAttribute('aria-controls', ans.id);
    }
    const initOpen = f.getAttribute('aria-expanded') === 'true' || b.getAttribute('aria-expanded') === 'true';
    f.setAttribute('aria-expanded', String(initOpen));
    b.setAttribute('aria-expanded', String(initOpen));
    const plus = $('span', b);
    if (plus) plus.setAttribute('aria-hidden', 'true');
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') === 'true';
      f.setAttribute('aria-expanded', String(!open));
      b.setAttribute('aria-expanded', String(!open));
      ping(0.08);
    });
  });

  /* Navegación por teclado en tablists (Flechas, Inicio, Fin) */
  document.addEventListener('keydown', e => {
    const tab = e.target?.closest?.('[role="tab"]');
    if (!tab) return;
    const list = tab.closest('[role="tablist"]');
    if (!list) return;
    const tabs = $$('[role="tab"]', list).filter(t => t.offsetParent !== null);
    if (tabs.length < 2) return;
    const i = tabs.indexOf(tab);
    if (i < 0) return;
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next >= 0) {
      e.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    }
  });

  /* Paleta de Comandos Global Ctrl+K (Navegación multi-página real + demos Studio OS) */
  const cmd = $('#cmd'), cin = $('#cmdIn'), cl = $('#cmdList');
  if (cmd && cin && cl) {
    const navGo = rel => { location.href = root + rel; };
    const acts = [
      ['Inicio · Portada Zaphyrel & Visor 3D', () => navGo('')],
      ['Soluciones por Rubro (16 Rubros y 64 Capacidades)', () => navGo('sectores/')],
      ['Web + Operación Interna (Simulador de Flujos y Roles)', () => navGo('ecosistema/')],
      ['Demos en Vivo · Tiendas, Caja y Lector de Barras', () => navGo('studio/?mod=retail')],
      ['Demos en Vivo · Discotecas, Puerta QR y Barra', () => navGo('studio/?mod=club')],
      ['Demos en Vivo · Talleres, Órdenes QR y Flotas', () => navGo('studio/?mod=taller')],
      ['Demos en Vivo · Restaurante POS, SUNAT y Cocina KDS', () => navGo('studio/?mod=table')],
      ['Demos en Vivo · Showroom WebGL 3D / 360°', () => navGo('studio/?mod=show3d')],
      ['Demos en Vivo · Hotel PMS y Recorrido 360°', () => navGo('studio/?mod=stay')],
      ['Demos en Vivo · Inventario Kardex y Cuentas', () => navGo('studio/?mod=stock')],
      ['Prototipos y Blueprints Operativos', () => navGo('casos/')],
      ['Cotizar Proyecto y Configurar Alcance', () => navGo('cotizar/')],
      ['Política de Privacidad (Ley N.º 29733)', () => navGo('privacidad/')],
      ['Términos de Uso y Garantía', () => navGo('terminos/')],
      ['Libro de Reclamaciones Virtual (INDECOPI)', () => navGo('libro-de-reclamaciones/')],
      ['Kit de Marca (Prensa y Socios)', () => navGo('marca/')],
      ['Alternar modo Claro / Oscuro', () => $('#night')?.click()]
    ];
    let sel = 0, shown = acts;
    function drawCmd() {
      cl.innerHTML = shown.map((a, i) => `<li class="${i === sel ? 'sel' : ''}" data-i="${i}">${a[0]}<span>ir</span></li>`).join('');
    }
    function openCmd() {
      cmd.classList.add('on');
      cin.value = '';
      shown = acts;
      sel = 0;
      drawCmd();
      setTimeout(() => cin.focus(), 30);
      ping(0.08);
    }
    function closeCmd() { cmd.classList.remove('on'); }
    function run(a) { closeCmd(); a[1](); }
    $('#cmdBtn')?.addEventListener('click', openCmd);
    cin.addEventListener('input', () => {
      const q = cin.value.toLowerCase();
      shown = acts.filter(a => a[0].toLowerCase().includes(q));
      sel = 0;
      drawCmd();
    });
    cl.addEventListener('mousemove', e => {
      const li = e.target.closest('li');
      if (!li) return;
      const i = +li.dataset.i;
      if (i !== sel) {
        sel = i;
        $$('li', cl).forEach((x, k) => x.classList.toggle('sel', k === sel));
      }
    });
    cl.addEventListener('click', e => {
      const li = e.target.closest('li');
      if (li && shown[+li.dataset.i]) run(shown[+li.dataset.i]);
    });
    cmd.addEventListener('click', e => { if (e.target === cmd) closeCmd(); });
    addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        cmd.classList.contains('on') ? closeCmd() : openCmd();
        return;
      }
      if (e.key === 'Escape' && $('#chamberBox')?.classList.contains('rv-full')) { $('#rvExpandBtn')?.click(); return; }
      if (e.key === 'Escape' && $('#srWrap')?.classList.contains('sr-full')) { $('#srExpandBtn')?.click(); return; }
      if (!cmd.classList.contains('on')) return;
      if (e.key === 'Escape') closeCmd();
      if (e.key === 'ArrowDown') { sel = Math.min(shown.length - 1, sel + 1); drawCmd(); e.preventDefault(); }
      if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); drawCmd(); e.preventDefault(); }
      if (e.key === 'Enter' && shown[sel]) run(shown[sel]);
    });
  }

  /* ==========================================================================
     CONTACTO DIRECTO & DOCK FLOTANTE (esquina inferior derecha)
     Nota: zaphyrel-badge.js se reserva exclusivamente para proyectos externos/clientes.
     ========================================================================== */
  const CONTACT = {
    phoneDisplay: '+51 982 797 859',
    phoneRaw: '51982797859',
    email: 'hola@zaphyrel.com',
    // Dejar vacío '' hasta tener perfiles activos con publicaciones:
    socials: {
      instagram: '',
      facebook: '',
      tiktok: '',
      linkedin: ''
    }
  };

  const pageNav = document.body.dataset.nav || 'inicio';
  const contextMessages = {
    inicio: 'Hola Zaphyrel, visité zaphyrel.com y quiero consultar por una página web o sistema a medida para mi negocio.',
    sectores: 'Hola Zaphyrel, estuve viendo sus soluciones por rubro en zaphyrel.com y quiero asesoría para mi negocio.',
    ecosistema: 'Hola Zaphyrel, me interesa conectar mi web con el sistema interno de mi empresa.',
    studio: 'Hola Zaphyrel, probé las demos en Studio OS y quiero cotizar un sistema similar para mi negocio.',
    casos: 'Hola Zaphyrel, vi sus proyectos y blueprints en zaphyrel.com y quiero conversar sobre un proyecto.',
    cotizar: 'Hola Zaphyrel, estoy configurando mi proyecto en zaphyrel.com y quiero una cotización.'
  };

  function waUrl(customMsg) {
    const msg = customMsg || contextMessages[pageNav] || contextMessages.inicio;
    return `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(msg)}`;
  }

  function mountContactDock() {
    if (document.getElementById('zyContactDock')) return;
    const dock = document.createElement('aside');
    dock.id = 'zyContactDock';
    dock.className = 'zy-dock';
    dock.setAttribute('aria-label', 'Contacto directo Zaphyrel');

    const socialDefs = [
      { key: 'instagram', label: 'Instagram' },
      { key: 'facebook', label: 'Facebook' },
      { key: 'tiktok', label: 'TikTok' },
      { key: 'linkedin', label: 'LinkedIn' }
    ].filter(s => CONTACT.socials[s.key]);

    const socialHtml = socialDefs.length
      ? `<div class="zy-dock-socials">${socialDefs.map(s => `<a href="${esc(CONTACT.socials[s.key])}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a>`).join('')}</div>`
      : '';

    dock.innerHTML = `
      <div class="zy-dock-panel" id="zyDockPanel" role="dialog" aria-label="Canales de contacto Zaphyrel" aria-hidden="true">
        <div class="zy-dock-hd">
          <div>
            <strong>Hablemos directo</strong>
            <span>Atención personalizada · Perú &amp; LatAm</span>
          </div>
          <button type="button" class="zy-dock-close" id="zyDockClose" aria-label="Cerrar panel de contacto">✕</button>
        </div>

        <a class="zy-dock-wa" href="${waUrl()}" target="_blank" rel="noopener noreferrer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.31-1.65a11.88 11.88 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.22-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.52-5.24c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/></svg>
          <span><b>Escribir por WhatsApp</b><small>Respuesta rápida · ${CONTACT.phoneDisplay}</small></span>
          <span aria-hidden="true">→</span>
        </a>

        <div class="zy-dock-rows">
          <div class="zy-dock-row">
            <a class="zy-dock-link" href="tel:+${CONTACT.phoneRaw}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span><small>Llamar celular</small><b>${CONTACT.phoneDisplay}</b></span>
            </a>
            <button type="button" class="zy-dock-copy" data-copy="${CONTACT.phoneDisplay}">Copiar</button>
          </div>

          <div class="zy-dock-row">
            <a class="zy-dock-link" href="mailto:${CONTACT.email}?subject=${encodeURIComponent('Consulta desde zaphyrel.com')}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <span><small>Correo oficial</small><b>${CONTACT.email}</b></span>
            </a>
            <button type="button" class="zy-dock-copy" data-copy="${CONTACT.email}">Copiar</button>
          </div>
        </div>
        ${socialHtml}
      </div>

      <button type="button" class="zy-dock-fab" id="zyDockFab" aria-expanded="false" aria-controls="zyDockPanel" aria-label="Abrir contacto directo de Zaphyrel">
        <span class="zy-dock-dot" aria-hidden="true"></span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.31-1.65a11.88 11.88 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.22-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.52-5.24c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/></svg>
        <span class="zy-dock-lbl">Hablemos</span>
      </button>
    `;
    document.body.appendChild(dock);

    const fab = dock.querySelector('#zyDockFab');
    const panel = dock.querySelector('#zyDockPanel');
    const closeBtn = dock.querySelector('#zyDockClose');

    function setOpen(open) {
      dock.classList.toggle('open', open);
      fab.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.setAttribute('aria-hidden', open ? 'false' : 'true');
      ping(open ? 0.08 : 0.04);
    }

    fab.addEventListener('click', () => setOpen(!dock.classList.contains('open')));
    closeBtn.addEventListener('click', () => setOpen(false));
    document.addEventListener('click', e => {
      if (dock.classList.contains('open') && !dock.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && dock.classList.contains('open')) setOpen(false);
    });
    dock.querySelectorAll('.zy-dock-copy').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.copy;
        navigator.clipboard?.writeText(val).catch(() => {});
        const prev = btn.textContent;
        btn.textContent = '✓ Listo';
        setTimeout(() => { btn.textContent = prev; }, 1600);
        ping(0.06);
      });
    });

    // Sincronizar WhatsApp y teléfono en el footer si no están presentes aún
    const ftCols = document.querySelectorAll('.site-footer .ft-col');
    const contactCol = ftCols[ftCols.length - 1];
    if (contactCol && !contactCol.querySelector('a[href*="wa.me"]')) {
      const aWa = document.createElement('a');
      aWa.href = waUrl();
      aWa.target = '_blank';
      aWa.rel = 'noopener noreferrer';
      aWa.textContent = `WhatsApp: ${CONTACT.phoneDisplay}`;
      contactCol.appendChild(aWa);
    }
  }

  /* Pestañas reutilizables de Requisitos / Modos / Equipos (.req-shell) */
  $$('.req-shell').forEach(shell => {
    const tabs = $$('[data-req-tab]', shell);
    const panels = $$('[data-req-panel]', shell);
    tabs.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.reqTab;
        tabs.forEach(t => {
          const on = t === btn;
          t.classList.toggle('on', on);
          t.setAttribute('aria-selected', String(on));
        });
        panels.forEach(p => p.classList.toggle('on', p.dataset.reqPanel === key));
        ping(0.06);
      });
    });
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountContactDock);
  } else {
    mountContactDock();
  }

  window.__zaphyrelShell = {
    ping,
    esc,
    palettes,
    contact: { ...CONTACT, waUrl },
    getActivePalette: () => palettes[activePal]
  };
})();
