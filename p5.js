// Game-menu portfolio: a hero with the main menu, then every section on one scrolling page.
(() => {
  const D = window.P5;
  const root = document.documentElement;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- motion pause & sound effects ---------- */
  const pauseBtn = $('#pause-toggle');
  const paintPause = () => {
    const p = root.classList.contains('paused');
    pauseBtn.innerHTML = p ? '▶ <b>Motion: Paused</b>' : '❚❚ <b>Motion: On</b>';
    pauseBtn.setAttribute('aria-pressed', String(p));
  };
  paintPause();
  pauseBtn.addEventListener('click', () => {
    const p = root.classList.toggle('paused');
    try { localStorage.setItem('p5-paused', p ? '1' : '0'); } catch (e) {}
    paintPause();
  });
  const still = () => root.classList.contains('paused');

  let sfx = false;
  try { sfx = localStorage.getItem('p5-sfx') === 'on'; } catch (e) {}
  const sfxBtn = $('#sfx-toggle');
  const paintSfx = () => { sfxBtn.querySelector('b').textContent = sfx ? 'SFX: On' : 'SFX: Off'; sfxBtn.setAttribute('aria-pressed', String(sfx)); };
  paintSfx();
  sfxBtn.addEventListener('click', () => { sfx = !sfx; try { localStorage.setItem('p5-sfx', sfx ? 'on' : 'off'); } catch (e) {} paintSfx(); blip('select'); });
  let ac;
  function blip(kind) {          // tiny synthesized UI sounds, no audio files
    if (!sfx) return;
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime, mv = kind === 'move';
    o.type = mv ? 'square' : 'sawtooth';
    o.frequency.setValueAtTime(mv ? 880 : 520, t); o.frequency.exponentialRampToValueAtTime(mv ? 1320 : 1040, t + 0.06);
    g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + (mv ? 0.07 : 0.16));
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.18);
  }

  /* ---------- ransom-note lettering ---------- */
  const FONTS = ['f-anton', 'f-archivo', 'f-bebas', 'f-oswald', 'f-play'];
  const STYLES = ['s-w', 's-b', 's-r', 's-w', 's-b'];
  function ransom(el) {
    const text = el.textContent; let n = 0;
    el.setAttribute('aria-label', text);
    el.innerHTML = text.split(' ').map(word => '<span class="r-word" aria-hidden="true">' + [...word].map(ch => {
      n++;
      const h = (n * 7919 + ch.charCodeAt(0) * 31) % 997;
      const rot = ((h % 13) - 6) * 1.2, sc = 0.9 + (h % 5) * 0.06;
      return `<span class="r ${FONTS[h % FONTS.length]} ${STYLES[(h >> 2) % STYLES.length]}" style="--rot:${rot}deg;--sc:${sc};--n:${n}">${esc(ch)}</span>`;
    }).join('') + '</span>').join('<span class="r-gap"> </span>');
  }

  /* ---------- sections (rendered once, in order) ---------- */
  const tags = t => `<div class="tags">${t.map(x => `<span>${esc(x)}</span>`).join('')}</div>`;
  const ext = url => /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : '';
  const head = (num, title, sub, title2) => `
    <header class="p-head">
      <p class="p-num">${num}</p>
      <h2 class="p-title" data-ransom>${esc(title)}</h2>
      ${title2 ? `<p class="p-title2">${esc(title2)}</p>` : ''}
      ${sub ? `<p class="p-sub">${esc(sub)}</p>` : ''}
    </header>`;
  const SECTIONS = {
    work: () => head('01', 'GAMES I BUILT', 'Commercial games, prototypes and live projects across mobile and PC.') + `
      <div class="games">${D.games.map((g, i) => `
        <article class="game slab" style="--i:${i}" data-video="${g.video}">
          <div class="game-media"><img src="${g.poster}" alt="${esc(g.title)} gameplay" loading="lazy"><span class="badge-live">${esc(g.status)}</span></div>
          <div class="game-body">
            <h3>${esc(g.title)}</h3><p class="kicker">${esc(g.type)}</p>
            <p>${esc(g.text)}</p><p class="mywork"><b>My work</b> ${esc(g.work)}</p>${tags(g.tags)}
            <a class="btn" href="${g.link}"${ext(g.link)}>${esc(g.cta)}</a>
          </div>
        </article>`).join('')}</div>
      <h3 class="sub-h">SIDE QUESTS <small>· small games with a clear purpose</small></h3>
      <div class="smalls">${D.small.map((s, i) => `<a class="small slab" style="--i:${i}" href="${s.link}" target="_blank" rel="noopener"><img src="${s.img}" alt="" loading="lazy"><b>${esc(s.title)}</b><span>${esc(s.text)}</span></a>`).join('')}</div>`,

    experience: () => head('02', 'EXPERIENCE', 'From mobile games to multiplayer, live ops and AR.') + `
      <ol class="jobs">${D.jobs.map((j, i) => `
        <li class="job slab ${i >= 3 ? 'older' : ''} ${j.now ? 'now' : ''}" style="--i:${Math.min(i, 3)}">
          <span class="when">${esc(j.when)}${j.now ? ' <em>NOW</em>' : ''}</span>
          <div><h3>${esc(j.role)}</h3><p class="org">${esc(j.org)} <span>· ${esc(j.where)}</span></p><p>${esc(j.text)}</p>${tags(j.tags)}</div>
        </li>`).join('')}</ol>
      <div class="row-btns"><button class="btn ghost" id="more-jobs" type="button">Show earlier roles (4)</button><a class="btn ghost" href="${D.linkedin}" target="_blank" rel="noopener">Full history on LinkedIn ↗</a></div>
      <p class="edu"><b>EDUCATION</b> B.E. Mechanical Engineering · CSVTU, Bhilai</p>
      <h3 class="sub-h">WHAT PEOPLE SAY</h3>
      <div class="recs">${D.recs.map((r, i) => `<figure class="rec pop" style="--i:${i}"><blockquote>“${esc(r.quote)}”</blockquote><figcaption><b>${esc(r.name)}</b>${esc(r.role)}</figcaption></figure>`).join('')}</div>`,

    skills: () => head('03', 'TOOLBOX', 'Tools, tech and skills I use to build, ship and operate games.') + `
      <div class="skills">${D.skills.map((s, i) => `
        <section class="skill slab" style="--i:${i}"><h3>${esc(s.name)}</h3><ul>${s.items.map(x => x[0] === '*'
          ? `<li class="core">${esc(x.slice(1))}<em>CORE</em></li>` : `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}</div>`,

    design: () => head('04', 'GAME DESIGN', 'Design documents and breakdowns on systems, game feel and player psychology.') + `
      <div class="designs">${D.designs.map((d, i) => `
        <a class="design slab" style="--i:${i}" href="${d.link}"><img src="${d.img}" alt="" loading="lazy"><div><p class="kicker">${esc(d.tag)}</p><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></div></a>`).join('')}</div>`,

    stories: () => head('05', 'I TELL STORIES', 'Game essays and longer thoughts on games, anime and stories.') + `
      <div class="videos">${D.videos.map((v, i) => `
        <a class="video slab" style="--i:${i}" href="${v.link}" target="_blank" rel="noopener"><span class="vthumb"><img src="${v.img}" alt="" loading="lazy"><i>▶</i></span><b>${esc(v.title)}</b></a>`).join('')}</div>
      <a class="btn" href="${D.channel}" target="_blank" rel="noopener">Visit channel: BlazeGameTalk ↗</a>`,

    book: () => { const b = D.book; return head('06', 'MY BOOK', 'A novel by Pratik Meshram', b.title) + `
      <div class="book slab">
        <a class="cover" href="${b.amazon}" target="_blank" rel="noopener"><img src="${b.cover}" alt="Cover of ${esc(b.title)} by Pratik Meshram" loading="lazy"></a>
        <div><p class="tagline">${esc(b.tagline)}</p><p>${esc(b.text)}</p>
          <a class="more" href="${b.more}" target="_blank" rel="noopener">Find out more about the story ↗</a>
          <p class="meta">${esc(b.meta)}</p>
          <div class="row-btns"><a class="btn" href="${b.amazon}" target="_blank" rel="noopener">Buy on Amazon ↗</a><a class="btn ghost" href="${b.flipkart}" target="_blank" rel="noopener">Flipkart ↗</a><a class="btn ghost" href="${b.more}" target="_blank" rel="noopener">Google Play Books ↗</a></div>
        </div>
      </div>`; },

    about: () => { const a = D.about; return head('07', 'ABOUT ME', 'Game developer, game designer, writer and content creator — based in India.') + `
      <div class="about">
        <figure class="about-photo pop"><div class="sec-frame"><img src="${a.photo}" alt="Pratik Meshram" loading="lazy"><div class="sec-alt"><img src="${a.photoAlt}" alt="" loading="lazy"><i class="alt-slash"></i><i class="alt-flash"></i></div></div></figure>
        <div>
          ${a.text.map(t => `<p>${esc(t)}</p>`).join('')}
          <h3 class="sub-h">WHAT I CAN HELP WITH</h3>
          <div class="services">${a.services.map(([t, d], i) => `<div class="service slab" style="--i:${i}"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div>
          <div class="contact slab" id="contact">
            <h3 data-ransom>LET'S TALK</h3>
            <div class="row-btns"><a class="btn" href="mailto:${a.email}">Email me →</a><button class="btn ghost copy" type="button" data-email="${a.email}">${a.email} <em>COPY</em></button></div>
            <p class="links">${a.links.map(([t, u]) => `<a href="${u}"${ext(u)}${t.startsWith('Resume') ? ' download' : ''}>${esc(t)}</a>`).join('')}</p>
          </div>
        </div>
      </div>`; },
  };
  $('#sections').innerHTML = D.menu.map(m => `<section class="sec sec-${m.id}" id="${m.id}" aria-label="${esc(m.label)}"><div class="p-wrap">${SECTIONS[m.id]()}</div></section>`).join('');
  // a section picture that slashes between two versions (e.g. real photo ⇄ painted alter ego), on a fixed loop while on screen
  function altSwap(fig) {          // only the picture changes; the label stays the same
    let onScreen = false, t;
    new IntersectionObserver(es => { onScreen = es[0].isIntersecting; if (onScreen) loop(true); else clearTimeout(t); }, { threshold: .3 }).observe(fig);
    function loop(first) {
      clearTimeout(t);
      t = setTimeout(() => {
        if (!onScreen) return;
        if (still() || document.hidden) return loop(true);
        fig.classList.remove('alt-out'); fig.classList.add('alt-in');
        t = setTimeout(() => {
          fig.classList.replace('alt-in', 'alt-out');
          setTimeout(() => fig.classList.remove('alt-out'), 700);
          loop();
        }, 2500);
      }, first ? 800 : 2500);
    }
  }
  // the character for each section stands on the right of its heading (About already shows the photo)
  D.menu.forEach(m => {
    if (m.id === 'about') return;
    const h = document.querySelector(`#${m.id} .p-head`);
    h.classList.add('has-art');
    h.insertAdjacentHTML('beforeend', `<figure class="sec-art art-${m.id}${m.full ? ' full' : ''}" aria-hidden="true"><div class="sec-plate"></div><div class="sec-frame"><img src="${m.art}" alt="" loading="lazy">${m.alt ? `<div class="sec-alt"><img src="${m.alt}" alt="" loading="lazy"><i class="alt-slash"></i><i class="alt-flash"></i></div>` : ''}</div><figcaption>${esc(m.cap)}</figcaption></figure>`);
    if (m.alt) altSwap(h.querySelector('.sec-art'));
  });
  document.querySelectorAll('[data-ransom]').forEach(ransom);
  altSwap(document.querySelector('.about-photo'));   // About: real photo ⇄ painted version
  $('#quicknav').innerHTML = D.menu.map(m => `<a href="#${m.id}">${esc(m.label)}</a>`).join('');

  /* ---------- hero menu ---------- */
  const list = $('#menu-list');
  const SHAPES = ['m-a', 'm-b', 'm-c', 'm-d', 'm-a', 'm-c', 'm-b'];
  list.innerHTML = D.menu.map((m, i) => `
    <li class="mi ${SHAPES[i]}" style="--i:${i}">
      <a href="#${m.id}" data-i="${i}"><span class="mi-hl" aria-hidden="true"></span><span class="mi-tri" aria-hidden="true"></span><span class="mi-label"><i class="mi-n">0${i + 1}</i><b>${m.label[0]}</b>${m.label.slice(1)}</span></a>
    </li>`).join('');
  const items = [...list.querySelectorAll('a')];
  const avatar = $('.avatar'), avatarImg = $('#avatar-img'), avatarCap = $('#avatar-cap');
  const HOME = { art: avatarImg.getAttribute('src'), cap: 'PRATIK MESHRAM' };
  let active = 0;
  function showArt(art, cap) {
    if (avatarImg.getAttribute('src') === art) return;
    avatar.classList.remove('swap'); void avatar.offsetWidth; avatar.classList.add('swap');
    avatarImg.src = art; avatarCap.textContent = cap;
  }
  function select(i, sound = true) {
    avatar.classList.remove('alt-in', 'alt-out');
    active = (i + items.length) % items.length;
    items.forEach((a, k) => { a.classList.toggle('on', k === active); a.parentElement.classList.toggle('on', k === active); });
    const m = D.menu[active];
    showArt(m.art, m.cap);
    avatar.classList.toggle('full', !!m.full);
    if (sound) blip('move');
  }
  items.forEach((a, i) => {
    a.addEventListener('pointerenter', () => select(i));
    a.addEventListener('focus', () => select(i, false));
  });
  list.addEventListener('pointerleave', () => { menuHover = false; avatar.classList.remove('full'); showArt(HOME.art, HOME.cap); });   // back to the real photo
  list.addEventListener('pointerenter', () => { menuHover = true; });

  /* ---------- now and then the photo slashes into the painted alter-ego portrait ---------- */
  // fixed rhythm: photo first, a quick first switch, then a steady, slightly slower loop
  const ALT_FIRST = 1200, ALT_HOLD = 2500, ALT_GAP = 2500;
  let menuHover = false, altTimer;
  new Image().src = 'assets/images/home/pratik-hero-persona.webp?v=2';
  const atHome = () => avatarImg.getAttribute('src') === HOME.art;
  function altCycle(first) {
    clearTimeout(altTimer);
    altTimer = setTimeout(() => {
      if (menuHover || still() || document.hidden || scrollY > innerHeight * 0.8 || !atHome()) { altTimer = setTimeout(() => altCycle(true), 600); return; }
      avatar.classList.remove('alt-out'); avatar.classList.add('alt-in');
      blip('select');
      altTimer = setTimeout(() => {
        avatar.classList.replace('alt-in', 'alt-out');
        setTimeout(() => avatar.classList.remove('alt-out'), 700);
        altCycle();
      }, ALT_HOLD);
    }, first ? ALT_FIRST : ALT_GAP);
  }
  altCycle(true);
  items[0].classList.add('on'); items[0].parentElement.classList.add('on');
  D.menu.forEach(m => { const im = new Image(); im.src = m.art; });

  /* ---------- jumping to a section: stripe wipe, then land there ---------- */
  const wipe = $('.wipe');
  let busy = false;
  function jump(id) {
    const target = id === 'top' ? document.body : document.getElementById(id);
    if (!target) return;
    blip('select');
    if (still()) { target.scrollIntoView(); history.replaceState(null, '', '#' + id); return; }
    busy = true;
    wipe.className = 'wipe in';
    setTimeout(() => {
      root.style.scrollBehavior = 'auto';
      if (id === 'top') scrollTo(0, 0); else target.scrollIntoView();
      root.style.scrollBehavior = '';
      history.replaceState(null, '', '#' + id);
      wipe.className = 'wipe out';
    }, 380);
    setTimeout(() => { wipe.className = 'wipe'; busy = false; }, 820);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    if (id === 'top' || D.menu.some(m => m.id === id)) { e.preventDefault(); jump(id); }
  });
  addEventListener('keydown', e => {
    if (busy || e.altKey || e.ctrlKey || e.metaKey) return;
    const inHero = scrollY < innerHeight * 0.6;
    if (inHero && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault(); select(active + (e.key === 'ArrowDown' ? 1 : -1)); items[active].focus({ preventScroll: true });
    } else if (inHero && e.key === 'Enter' && document.activeElement === document.body) {
      e.preventDefault(); jump(D.menu[active].id);
    } else if (!inHero && e.key === 'Escape') { e.preventDefault(); jump('top'); }
  });

  /* ---------- scroll: sticky nav, active section, entrances ---------- */
  const navLinks = [...document.querySelectorAll('#quicknav a')];
  const secs = [...document.querySelectorAll('.sec')];
  const onScroll = () => document.body.classList.toggle('scrolled', scrollY > innerHeight * 0.7);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    document.body.dataset.page = e.target.id;
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => spy.observe(s));
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.body.dataset.page = 'menu'; }), { rootMargin: '-45% 0px -50% 0px' }).observe($('#top'));
  // panels and titles pop in as each section arrives
  const enter = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); enter.unobserve(e.target); } }), { threshold: 0.08 });
  document.querySelectorAll('.p-head, .slab, .pop').forEach(el => enter.observe(el));

  /* ---------- sparkles: little stars twinkling around the page ---------- */
  const STAR = '<svg viewBox="0 0 20 20"><path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10C9 14 6 11 0 10 6 9 9 6 10 0Z"/></svg>';
  function sprinkle(host, n) {
    for (let k = 0; k < n; k++) {
      const s = document.createElement('i');
      s.className = 'spark'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = STAR;
      s.style.cssText = `left:${Math.random() * 96}%;top:${Math.random() * 92}%;--d:${(1.6 + Math.random() * 2.4).toFixed(2)}s;--delay:${(-Math.random() * 4).toFixed(2)}s;--s:${(8 + Math.random() * 18).toFixed(0)}px`;
      host.append(s);
    }
  }
  sprinkle($('#top'), 16);
  document.querySelectorAll('.p-head').forEach(h => sprinkle(h, 5));

  /* ---------- game previews, more jobs, copy email ---------- */
  document.querySelectorAll('.game[data-video]').forEach(card => {
    const media = card.querySelector('.game-media'); let v;
    const play = () => {
      if (!v) { v = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, src: card.dataset.video }); v.setAttribute('muted', ''); v.setAttribute('aria-hidden', 'true'); v.addEventListener('playing', () => card.classList.add('playing')); media.querySelector('img').after(v); }
      v.play().catch(() => {});
    };
    const stop = () => { if (v) { v.pause(); card.classList.remove('playing'); } };
    new IntersectionObserver(es => es[0].isIntersecting ? play() : stop(), { threshold: .55 }).observe(media);
  });
  const more = $('#more-jobs');
  more.addEventListener('click', () => {
    const l = $('.jobs'); const open = l.classList.toggle('all');
    l.querySelectorAll('.older').forEach(j => j.classList.add('in'));
    more.textContent = open ? 'Show fewer roles' : 'Show earlier roles (4)';
  });
  document.querySelectorAll('.copy').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.email); } catch (e) { location.href = 'mailto:' + b.dataset.email; return; }
    const t = b.querySelector('em'); t.textContent = 'COPIED'; setTimeout(() => t.textContent = 'COPY', 1600);
  }));
  document.querySelectorAll('.btn, .quicknav a, .slab').forEach(el => el.addEventListener('pointerenter', () => blip('move')));

  /* ---------- music: "Beneath the Mask" from the official YouTube upload ----------
     Browsers only allow sound after the visitor interacts, so the song plays silently from the start
     and turns its sound on (from the top) at the first click, tap or key press anywhere. It loops. */
  const SONG = 'woz5qvDdMRM';                    // "Beneath the Mask" · Lyn - Topic (provided to YouTube by NexTone)
  const card = $('#bgm-card'), showBtn = $('#bgm-show'), hint = $('#bgm-hint'), muteBtn = $('#bgm-mute');
  let yt = null, ready = false, live = false, muted = false, hidden = false;
  try { hidden = localStorage.getItem('p5-bgm') === 'off'; } catch (e) {}
  window.onYouTubeIframeAPIReady = () => {
    yt = new YT.Player('yt-player', {
      host: 'https://www.youtube-nocookie.com', videoId: SONG, width: 256, height: 200,
      playerVars: { autoplay: 1, mute: 1, loop: 1, playlist: SONG, playsinline: 1, rel: 0, modestbranding: 1, controls: 1 },
      events: {
        onReady: () => { ready = true; if (!hidden) { yt.mute(); yt.playVideo(); } },
        onStateChange: e => {
          if (e.data === YT.PlayerState.ENDED) { yt.seekTo(0); yt.playVideo(); }
          card.classList.toggle('playing', e.data === YT.PlayerState.PLAYING && live && !muted);
        },
      },
    });
  };
  function loadYT() {
    if (window.YT || document.getElementById('yt-api')) return;
    const s = document.createElement('script'); s.id = 'yt-api'; s.src = 'https://www.youtube.com/iframe_api'; document.head.append(s);
  }
  function goLive() {                             // first interaction: sound on, from the start of the song
    if (live || hidden || !ready) return;
    live = true;
    yt.seekTo(0, true); yt.unMute(); yt.setVolume(55); yt.playVideo();
    hint.hidden = true; card.classList.add('playing');
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, e => {
    if (e.target.closest && e.target.closest('#bgm-hide, #bgm-mute')) return;
    goLive();
  }, { passive: true }));
  muteBtn.addEventListener('click', () => {
    if (!ready) return;
    if (!live) { goLive(); return; }
    muted = !muted; muted ? yt.mute() : yt.unMute();
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', muted ? 'Unmute music' : 'Mute music');
    card.classList.toggle('playing', !muted);
  });
  function setHidden(h) {                          // hiding the player also stops the music
    hidden = h;
    try { localStorage.setItem('p5-bgm', h ? 'off' : 'on'); } catch (e) {}
    card.hidden = h; showBtn.hidden = !h;
    if (h) { if (ready) yt.pauseVideo(); live = false; }
    else { loadYT(); if (ready) { live = false; goLive(); } }
  }
  $('#bgm-hide').addEventListener('click', () => setHidden(true));
  showBtn.addEventListener('click', () => setHidden(false));
  if (hidden) { card.hidden = true; showBtn.hidden = false; } else loadYT();

  // arriving with a #section in the address: go straight there
  if (location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView(), 50); }
})();
