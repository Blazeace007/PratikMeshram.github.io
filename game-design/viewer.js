// Slide viewer. Reads the slide list from the .deck-thumb buttons on the page,
// so a new breakdown only needs new HTML, not new JavaScript.
(() => {
  const deck = document.querySelector('.deck');
  const stage = deck.querySelector('.deck-stage');
  const image = deck.querySelector('.deck-slide');
  const prev = deck.querySelector('.deck-prev');
  const next = deck.querySelector('.deck-next');
  const count = deck.querySelector('.deck-count');
  const title = deck.querySelector('.deck-title');
  const full = deck.querySelector('.deck-full');
  const thumbs = [...document.querySelectorAll('.deck-thumb')];
  const pad = n => String(n).padStart(2, '0');
  const isFull = () => deck.classList.contains('is-full');
  const isZoomed = () => deck.classList.contains('is-zoomed');
  let current = 0;

  const preload = i => { if (thumbs[i]) new Image().src = thumbs[i].dataset.src; };

  function show(i, updateUrl = true) {
    current = Math.max(0, Math.min(i, thumbs.length - 1));
    const { src, title: name, alt } = thumbs[current].dataset;
    image.src = src;
    image.alt = alt;
    title.textContent = name;
    count.textContent = `${pad(current + 1)} / ${pad(thumbs.length)}`;
    prev.disabled = current === 0;
    next.disabled = current === thumbs.length - 1;
    thumbs.forEach((thumb, n) => {
      if (n === current) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });
    stage.scrollTo(0, 0);
    preload(current + 1);
    preload(current - 1);
    if (updateUrl) history.replaceState(null, '', `#${current + 1}`);
  }

  function setZoom(on) {
    deck.classList.toggle('is-zoomed', on);
    if (on) stage.scrollTo((stage.scrollWidth - stage.clientWidth) / 2, 0);
  }

  function setFull(on) {
    setZoom(false);
    deck.classList.toggle('is-full', on);
    document.body.classList.toggle('deck-open', on);
    full.textContent = on ? 'CLOSE ✕' : 'FULL SCREEN ⤢';
  }

  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  full.addEventListener('click', () => setFull(!isFull()));
  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => show(i)));

  image.addEventListener('click', () => {
    if (isFull()) setZoom(!isZoomed());
    else setFull(true);
  });

  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') show(current + 1);
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'Escape' && isFull()) setFull(false);
    else return;
    e.preventDefault();
  });

  let start = null;
  stage.addEventListener('touchstart', e => {
    const touch = e.touches[0];
    start = e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (!start || isZoomed()) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      show(current + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  const fromUrl = () => (parseInt(location.hash.slice(1), 10) || 1) - 1;
  window.addEventListener('hashchange', () => show(fromUrl(), false));
  show(fromUrl(), false);
})();
