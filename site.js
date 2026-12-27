(() => {
  const video = document.querySelector('.home-video');
  if (!video) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 700px)');
  let currentSource = '';
  video.addEventListener('playing', () => video.classList.add('is-playing'));

  function updateVideo() {
    if (reducedMotion.matches) {
      video.classList.remove('is-playing');
      video.pause();
      video.removeAttribute('src');
      video.load();
      currentSource = '';
      return;
    }
    const source = mobile.matches ? 'assets/home-mobile.mp4' : 'assets/home-desktop.mp4';
    if (source !== currentSource) {
      currentSource = source;
      video.classList.remove('is-playing');
      video.src = source;
      video.play().catch(() => {});
    }
  }
  reducedMotion.addEventListener('change', updateVideo);
  mobile.addEventListener('change', updateVideo);
  // Let the first screen render before starting the background download.
  const start = () => 'requestIdleCallback' in window
    ? requestIdleCallback(updateVideo, { timeout: 2000 })
    : setTimeout(updateVideo, 200);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
})();

(() => {
  const header = document.querySelector('.site-header');
  const nav = header?.querySelector('.site-nav');
  if (!nav) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'menu-toggle';
  button.setAttribute('aria-controls', 'mobile-menu');
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-label', 'Open menu');
  button.innerHTML = '<span></span><span></span><span></span>';
  header.insertBefore(button, nav);
  const dialog = document.createElement('dialog');
  dialog.id = 'mobile-menu';
  dialog.className = 'mobile-menu';
  dialog.setAttribute('aria-label', 'Main navigation');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'menu-close';
  close.setAttribute('aria-label', 'Close menu');
  close.textContent = '×';
  const logo = header.querySelector('.site-brand').cloneNode(true);
  logo.classList.add('mobile-menu-logo');
  const mobileNav = nav.cloneNode(true);
  dialog.append(logo, close, mobileNav);
  document.body.append(dialog);
  header.classList.add('has-menu-toggle');
  button.addEventListener('click', () => {
    dialog.showModal();
    button.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('menu-open');
    close.focus();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    button.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('menu-open');
    if (window.matchMedia('(max-width: 700px)').matches) button.focus();
  });
  mobileNav.addEventListener('click', event => { if (event.target.closest('a')) dialog.close(); });
  window.matchMedia('(max-width: 700px)').addEventListener('change', event => {
    if (!event.matches && dialog.open) dialog.close();
  });
})();

(() => {
  const grid = document.querySelector('[data-releases]');
  if (!grid) return;
  const releases = Array.isArray(window.RELEASES) ? [...window.RELEASES] : [];
  releases.sort((a, b) => b.date.localeCompare(a.date));
  if (!releases.length) {
    grid.textContent = 'To be released';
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
    const artwork = document.createElement('div');
    artwork.className = 'release-artwork';
    const cover = document.createElement('img');
    cover.src = release.cover;
    cover.alt = release.coverAlt;
    cover.loading = 'lazy';
    artwork.append(cover);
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
    card.append(artwork, title, date, action);
    grid.append(card);
  }
})();
