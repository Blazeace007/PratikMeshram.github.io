// Game design document pages: contents highlighting and image zoom.
(() => {
  const toc = document.querySelector('.gdd-toc');
  const links = [...toc.querySelectorAll('a')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href')));
  const narrow = window.matchMedia('(max-width: 900px)');

  // The contents list collapses on small screens and stays open beside the text on large ones.
  const syncToc = () => { toc.open = !narrow.matches; };
  narrow.addEventListener('change', syncToc);
  syncToc();
  // Close it before the browser jumps, so the target position is measured without the open list.
  links.forEach(a => a.addEventListener('click', () => { if (narrow.matches) toc.open = false; }));

  let active = -1;
  function highlight() {
    let i = sections.findLastIndex(s => s.getBoundingClientRect().top < 180);
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) i = sections.length - 1;
    if (i === active) return;
    active = i;
    links.forEach((a, n) => {
      if (n === i) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', highlight, { passive: true });
  highlight();

  const zoom = document.querySelector('.gdd-zoom');
  const zoomed = zoom.querySelector('img');
  document.querySelectorAll('.gdd-figure button').forEach(button => {
    button.addEventListener('click', () => {
      const image = button.querySelector('img');
      zoomed.src = image.src;
      zoomed.alt = image.alt;
      zoom.classList.remove('is-actual');
      zoom.showModal();
    });
  });
  zoomed.addEventListener('click', () => zoom.classList.toggle('is-actual'));
  zoom.querySelector('button').addEventListener('click', () => zoom.close());
  zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });
})();
