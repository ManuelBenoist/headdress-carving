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
  const grid = document.querySelector('[data-releases]');
  if (!grid) return;
  const releases = Array.isArray(window.RELEASES) ? [...window.RELEASES] : [];
  releases.sort ( (a, b) => b.date.localeCompare(a.date));
  if (!releases.length) {
    grid.textContent = 'Music will appear here soon.';
    grid.classList.add('empty-state');
    return;
  }
  for (const release of releases) {
    const link = document.createElement('a');
    link.className = 'release-card';
    link.href = release.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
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
    link.append(cover, title, date);
    grid.append(link);
  }
})();
