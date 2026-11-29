// Home page motion. Level 1: ambient embers. Level 2: scroll reveals + parallax. Level 3: hover/tap interactions.
(() => {
  // Calm mode follows the device's reduced-motion setting unless the visitor picked Full or Calm with the switch.
  let pref = null;
  try { pref = localStorage.getItem('motion'); } catch (e) {}
  const reduce = pref ? pref === 'calm' : matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.toggle('calm', reduce);
  const motionBtn = document.querySelector('.motion-toggle');
  if (motionBtn) {
    motionBtn.setAttribute('aria-pressed', String(!reduce));
    motionBtn.querySelector('b').textContent = reduce ? 'Motion: Calm' : 'Motion: Full';
    motionBtn.title = reduce ? 'Turn on full animation' : 'Switch to calm, low-motion mode';
    motionBtn.setAttribute('aria-label', reduce ? 'Motion: calm. Turn on full animation' : 'Motion: full. Switch to calm mode');
    motionBtn.addEventListener('click', () => {
      try { localStorage.setItem('motion', reduce ? 'full' : 'calm'); } catch (e) {}
      location.reload();
    });
  }
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Hero intro sequence (CSS handles the order and delays).
  requestAnimationFrame(() => document.body.classList.add('is-loaded'));

  // Scroll reveals; whole chapters also get .is-in (draws the design circle).
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) {
      const el = e.target;
      el.classList.add('is-in');
      io.unobserve(el);
      // once the entrance has played, drop the stagger delay so hover feels instant
      const i = parseFloat(el.style.getPropertyValue('--i')) || 0;
      setTimeout(() => el.classList.add('settled'), 1000 + i * 110);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal, .chapter, .bridge').forEach(el => io.observe(el));

  // Only the sections near the screen keep their looping animations running.
  const live = new IntersectionObserver(entries => {
    for (const e of entries) e.target.classList.toggle('is-off', !e.isIntersecting);
  }, { rootMargin: '150px 0px' });
  document.querySelectorAll('.chapter').forEach(el => live.observe(el));

  // Layered parallax: characters drift at their own speed; content stays put. Off on phones / reduced motion.
  const layers = [...document.querySelectorAll('[data-speed]')];
  const wide = matchMedia('(min-width: 761px)');
  let ticking = false;
  let mx = 0, my = 0;
  function parallax() {
    ticking = false;
    const vh = innerHeight;
    const rects = layers.map(el => el.closest('.chapter').getBoundingClientRect());
    layers.forEach((el, i) => {
      const host = rects[i];
      if (host.bottom < -200 || host.top > vh + 200) return;
      const shift = Math.max(-60, Math.min(60, (host.top + host.height / 2 - vh / 2) * parseFloat(el.dataset.speed)));
      el.style.transform = `translate3d(${(mx * -18).toFixed(1)}px,${(shift + my * -12).toFixed(1)}px,0) rotate(${(mx * .6).toFixed(2)}deg)`;
    });
  }
  const queue = () => { if (wide.matches && !ticking) { ticking = true; requestAnimationFrame(parallax); } };
  if (!reduce) {
    addEventListener('scroll', queue, { passive: true });
    if (finePointer) addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; queue(); }, { passive: true });
    wide.addEventListener('change', () => { if (!wide.matches) layers.forEach(el => el.style.transform = ''); else parallax(); });
    if (wide.matches) parallax();
  }

  // Game cards: short muted preview clips play while a card is on screen (calm mode: only on hover or focus).
  document.querySelectorAll('.game-card[data-video]').forEach(card => {
    const media = card.querySelector('.game-media');
    let video;
    const play = () => {
      if (!video) {
        video = document.createElement('video');
        Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'auto' });
        video.setAttribute('aria-hidden', 'true');
        video.setAttribute('muted', '');
        video.src = card.dataset.video;
        video.addEventListener('playing', () => card.classList.add('is-playing'));
        media.querySelector('img').after(video);
      }
      video.play().catch(() => {});
    };
    const stop = () => { if (video) { video.pause(); card.classList.remove('is-playing'); } };
    if (reduce) {
      card.addEventListener('pointerenter', play);
      card.addEventListener('pointerleave', stop);
      card.addEventListener('focusin', play);
      card.addEventListener('focusout', stop);
    } else {
      new IntersectionObserver(es => es[0].isIntersecting ? play() : stop(), { threshold: .6 }).observe(media);
    }
  });

  // Toolbox modules: show the first few, expand for the rest.
  document.querySelectorAll('.tool').forEach(tool => {
    const extra = tool.querySelectorAll('li.extra').length;
    if (!extra) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tool-more';
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = `+ ${extra} more`;
    btn.addEventListener('click', () => {
      const open = tool.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? '– Show less' : `+ ${extra} more`;
    });
    tool.append(btn);
  });

  // Experience: earlier roles stay folded until asked for.
  const more = document.querySelector('.exp-more');
  if (more) more.addEventListener('click', () => {
    const list = document.querySelector('.timeline');
    const open = list.classList.toggle('show-all');
    more.setAttribute('aria-expanded', open);
    more.textContent = open ? 'Show fewer roles' : 'Show earlier roles (4)';
    if (open) list.querySelectorAll('.job.older').forEach(j => j.classList.add('is-in'));
  });

  // Copy email to clipboard.
  document.querySelectorAll('.copy-email').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.email); } catch (e) { location.href = 'mailto:' + b.dataset.email; return; }
    const tag = b.querySelector('span');
    b.classList.add('copied'); tag.textContent = 'Copied';
    setTimeout(() => { b.classList.remove('copied'); tag.textContent = 'Copy'; }, 1800);
  }));

  // Mobile menu.
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); } });

  // Active nav item follows the section in view.
  const links = new Map([...nav.querySelectorAll('a')].map(a => [a.hash.slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) {
      links.forEach(a => a.removeAttribute('aria-current'));
      links.get(e.target.id)?.setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['work', 'experience', 'skills', 'game-design', 'youtube', 'about'].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });

  // Mouse position as CSS variables (toolbox depth layers use them).
  if (finePointer && !reduce) addEventListener('pointermove', e => {
    const box = document.querySelector('.thoughts');
    if (!box) return;
    box.style.setProperty('--mx', (e.clientX / innerWidth * 2 - 1).toFixed(2));
    box.style.setProperty('--my', (e.clientY / innerHeight * 2 - 1).toFixed(2));
  }, { passive: true });

  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICON = {
    cube: svg('<path d="M12 2 21 7v10l-9 5-9-5V7Z"/><path d="M12 12 21 7M12 12v10M12 12 3 7"/>'),
    gear: svg('<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/><circle cx="12" cy="12" r="7"/>'),
    nodes: svg('<circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M7 7l4 9M17 7l-4 9M7.2 6h9.6"/>'),
    window: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 13h6M7 16h9"/>'),
    pad: svg('<path d="M6 9h4M8 7v4M15 10h.01M18 9h.01"/><path d="M7 5h10a5 5 0 0 1 4.9 6l-.9 4.6A2.5 2.5 0 0 1 16.6 17L15 15H9l-1.6 2a2.5 2.5 0 0 1-4.4-1.4L2.1 11A5 5 0 0 1 7 5Z"/>'),
    flow: svg('<rect x="3" y="3" width="7" height="5"/><rect x="14" y="10" width="7" height="5"/><rect x="3" y="16" width="7" height="5"/><path d="M10 5.5h2v7h2M10 18.5h2v-6"/>'),
    chart: svg('<path d="M3 20h18M5 16l4-5 4 3 6-8"/>'),
    castle: svg('<path d="M4 21V9h3v3h2V9h6v3h2V9h3v12Z"/><path d="M10 21v-4h4v4"/>'),
    heart: svg('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>'),
  };
  const R = Math.random;
  document.querySelectorAll('.ch-char .float').forEach(f => f.insertAdjacentHTML('beforeend', '<span class="sheen" aria-hidden="true"><i></i></span>'));

  // Toolbox: drifting blocks, gears and nodes behind you.
  const tech = document.querySelector('.toolbox .ch-char');
  if (tech) {
    const box = document.createElement('span');
    box.className = 'thoughts';
    box.setAttribute('aria-hidden', 'true');
    const kinds = ['cube', 'gear', 'nodes', 'window', '{ }', 'cube', '</>', 'gear', 'nodes', '01', 'window', 'cube', '[ ]', 'gear'];
    kinds.forEach((k, i) => {
      const t = document.createElement('span');
      t.className = 'thought' + (k === 'gear' ? ' gear' : '');
      t.innerHTML = ICON[k] || `<b>${k.replace('<', '&lt;').replace('>', '&gt;')}</b>`;
      const z = .3 + R();
      t.style.cssText = `--x:${(i * 37) % 92 + R() * 6}%;--y:${(i * 53) % 80 + R() * 8}%;--s:${Math.round(22 + z * 30)}px;--o:${(.25 + z * .35).toFixed(2)};--z:${z.toFixed(2)};--c:${i % 3 ? '#e8b75a' : '#8fc0ff'};--d:${(7 + R() * 7).toFixed(1)}s;--delay:${(-R() * 8).toFixed(1)}s;--dx:${Math.round((R() - .5) * 50)}px;--dy:${Math.round(-10 - R() * 40)}px;--r:${Math.round((R() - .5) * 60)}deg`;
      box.append(t);
    });
    tech.prepend(box);
  }

  // Design: cards and runes orbit between your hands.
  const mage = document.querySelector('.design .ch-char .float');
  if (mage) {
    const orbit = document.createElement('span');
    orbit.className = 'orbit';
    orbit.setAttribute('aria-hidden', 'true');
    orbit.innerHTML = '<span class="orbit-ring"></span>';
    const items = ['pad', '✦', 'flow', 'chart', '◇', 'castle', 'heart', '△'].map(k => {
      const o = document.createElement('span');
      o.className = 'orb' + (ICON[k] ? '' : ' rune');
      o.innerHTML = ICON[k] || k;
      orbit.append(o);
      return o;
    });
    mage.append(orbit);
    let t = 0, last = 0, visible = false;
    new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) requestAnimationFrame(spin); }).observe(mage);
    if (reduce) { t = .6; addEventListener('resize', () => requestAnimationFrame(spin)); }  // calm: cards hold still in their circle
    function spin(now) {
      if (!visible || document.hidden) return;
      t += Math.min(now - (last || now), 50) / 1000 * .35; last = now;
      const W = mage.clientWidth, H = mage.clientHeight, ow = items[0].offsetWidth, oh = items[0].offsetHeight, rw = items[items.length - 1].offsetWidth;
      if (H < 20) { requestAnimationFrame(spin); return; }  // wait for the image to load
      items.forEach((o, i) => {
        const a = t + i / items.length * 6.283;
        const depth = Math.sin(a);                       // -1 = behind, 1 = in front
        const w = o.classList.contains('rune') ? rw : ow;
        const x = W * (.72 + .29 * Math.cos(a)) - w / 2;
        const y = H * (.54 + .14 * depth) - (o.classList.contains('rune') ? rw : oh) / 2;
        o.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(.75 + .3 * depth).toFixed(3)})`;
        o.style.opacity = (.45 + .55 * (depth + 1) / 2).toFixed(2);
        o.style.zIndex = depth > 0 ? 2 : 0;
      });
      if (!reduce) requestAnimationFrame(spin);
    }
  }

  // YouTube: old film over the storyteller, with a 3-2-1 leader the first time the section appears.
  const teller = document.querySelector('.stories .ch-char .float');
  if (teller) {
    const fx = document.createElement('span');
    fx.className = 'film-fx';
    fx.setAttribute('aria-hidden', 'true');
    fx.innerHTML = '<span class="grain"></span><span class="scratch"></span><span class="scratch"></span><span class="dust"></span>';
    teller.append(fx);
    new IntersectionObserver((es, obs) => {
      if (!es[0].isIntersecting) return;
      obs.disconnect();
      const lead = document.createElement('span');
      lead.className = 'leader';
      lead.setAttribute('aria-hidden', 'true');
      lead.innerHTML = '<span>3</span>';
      teller.append(lead);
      [2, 1].forEach((n, k) => setTimeout(() => lead.firstChild.textContent = n, 700 * (k + 1)));
      setTimeout(() => lead.classList.add('done'), 2100);
      setTimeout(() => lead.remove(), 2600);
    }, { threshold: .5 }).observe(teller);
  }

  // Book: flickering lantern and candle light.
  const writer = document.querySelector('.book .ch-char .float');
  if (writer) {
    writer.insertAdjacentHTML('beforeend', '<span class="warm" aria-hidden="true"></span>' +
      '<span class="flame" aria-hidden="true" style="--fx:11%;--fy:71%;--fs:30%"></span>' +
      '<span class="flame candle" aria-hidden="true" style="--fx:90.5%;--fy:46%;--fs:16%"></span>');
  }

  // Games: monitors power on as the section scrolls in.
  const games = document.querySelector('.games');
  const builder = games && games.querySelector('.ch-char .float');
  if (builder) {
    builder.insertAdjacentHTML('beforeend', '<span class="screen-off" aria-hidden="true"><i class="s1"></i><i class="s2"></i></span><span class="screen-light" aria-hidden="true"></span>');
    let booted = false, pending = false;
    const power = () => {
      pending = false;
      const r = games.getBoundingClientRect();
      const p = reduce ? 1 : Math.max(0, Math.min(1, (innerHeight * .9 - r.top) / (innerHeight * .55)));
      games.style.setProperty('--power', p.toFixed(3));
      if (p > .85 && !booted) { booted = true; games.classList.add('boot'); setTimeout(() => games.classList.remove('boot'), 950); }
      if (p < .2) booted = false;
    };
    addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(power); } }, { passive: true });
    power();
  }

  // Embers: a few slow gold particles drifting up (Level 1 ambient motion), plus a sparkle trail behind the cursor.
  const canvas = document.getElementById('embers');
  if (reduce || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  let w, h, dpr, parts = [], trail = [], running = true, lastTrail = 0;
  function size() {
    dpr = 1;
    w = canvas.width = innerWidth * dpr;
    h = canvas.height = innerHeight * dpr;
    const n = innerWidth < 761 ? 10 : 22;
    parts = Array.from({ length: n }, () => spawn(Math.random() * h));
  }
  function spawn(y = h + 10) {
    return { x: Math.random() * w, y, r: (Math.random() * 1.6 + .5) * dpr, vy: (Math.random() * .25 + .12) * dpr, vx: (Math.random() - .5) * .15 * dpr, a: Math.random() * .5 + .2, t: Math.random() * 6.28 };
  }
  let lastFrame = 0;
  function frame(now) {
    if (!running) return;
    if (now - lastFrame < 32) { requestAnimationFrame(frame); return; }  // embers at ~30 fps is plenty
    lastFrame = now;
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      p.y -= p.vy; p.t += .01; p.x += p.vx + Math.sin(p.t) * .2 * dpr;
      if (p.y < -10) Object.assign(p, spawn());
      ctx.globalAlpha = p.a * (.6 + .4 * Math.sin(p.t * 3));
      ctx.fillStyle = '#ffc56b';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
    }
    for (let k = trail.length - 1; k >= 0; k--) {
      const p = trail[k];
      p.life -= 1; p.x += p.vx; p.y += p.vy; p.vy += .02 * dpr;
      if (p.life <= 0) { trail.splice(k, 1); continue; }
      ctx.globalAlpha = p.life / p.max;
      ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (p.life / p.max + .3), 0, 6.283); ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  size();
  addEventListener('resize', size);
  if (finePointer) addEventListener('pointermove', e => {
    const now = performance.now();
    if (now - lastTrail < 28 || trail.length > 60) return;
    lastTrail = now;
    for (let k = 0; k < 2; k++) trail.push({ x: e.clientX * dpr, y: e.clientY * dpr, vx: (Math.random() - .5) * 1.2 * dpr, vy: (Math.random() - .8) * 1.2 * dpr, r: (Math.random() * 1.6 + .8) * dpr, life: 40, max: 40, c: Math.random() < .3 ? '#fff4d0' : '#ffc56b' });
  }, { passive: true });
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) requestAnimationFrame(frame); });
  requestAnimationFrame(frame);
})();
