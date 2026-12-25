(() => {
  const video = document.querySelector('.home-video');
  if (!video) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 700px)');
  let currentSource = '';

  function updateVideo() {
    if (reducedMotion.matches) {
      video.pause();
      video.removeAttribute('src');
      video.load();
      currentSource = '';
      return;
    }
    const source = mobile.matches ? 'assets/home-mobile.mp4' : 'assets/home-desktop.mp4';
    if (source !== currentSource) {
      currentSource = source;
      video.src = source;
      video.play().catch(() => {});
    }
  }
  reducedMotion.addEventListener('change', updateVideo);
  mobile.addEventListener('change', updateVideo);
  updateVideo();
})();

(() => {
  const header = document.querySelector('.site-header');
  const nav = header?.querySelector('.site-nav');
  if (!nav) return;
  nav.id = 'site-navigation';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'menu-toggle';
  button.setAttribute('aria-controls', nav.id);
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-label', 'Open menu');
  button.innerHTML = '<span></span><span></span><span></span>';
  header.insertBefore(button, nav);
  header.classList.add('has-menu-toggle');
  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
})();

(() => {
  const grid = document.querySelector('[data-releases]');
  if (!grid) return;
  const releases = Array.isArray(window.RELEASES) ? [...window.RELEASES] : [];
  releases.sort((a, b) => b.date.localeCompare(a.date));
  if (!releases.length) {
    grid.textContent = 'Music will appear here soon.';
    grid.classList.add('empty-state');
    return;
  }
  for (const release of releases) {
    let url;
    try { url = new URL(release.url); } catch { /* No listening link yet. */ }
    const hasLink = url && url.protocol === 'https:';
    const card = document.createElement(hasLink ? 'a' : 'article');
    card.className = 'release-card';
    if (hasLink) {
      card.href = url.href;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      card.setAttribute('aria-label', `${release.title} — listen (opens in a new tab)`);
    }
    const cover = document.createElement('img');
    cover.src = release.cover;
    cover.alt = release.coverAlt;
    cover.loading = 'lazy';
    const title = document.createElement('h2');
    title.textContent = release.title;
    const date = document.createElement('p');
    const time = document.createElement('time');
    time.dateTime = release.date;
    time.textContent = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${release.date}T00:00:00Z`));
    date.append(time);
    if (release.placeholder) date.append(' · Example');
    const action = document.createElement('span');
    action.className = 'release-action';
    action.textContent = hasLink ? 'Listen' : 'Coming soon';
    card.append(cover, title, date, action);
    grid.append(card);
  }
})();
