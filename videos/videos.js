(() => {
  const list = document.querySelector('[data-videos]');
  const videos = Array.isArray(window.VIDEOS) ? window.VIDEOS : [];
  if (!videos.length) {
    list.textContent = 'Videos will appear here soon.';
    return;
  }
  videos.forEach(item => {
    const youtubeId = typeof item.youtubeId === 'string' && /^[\w-]{11}$/.test(item.youtubeId) ? item.youtubeId : null;
    let source;
    try { if (item.src) source = new URL(item.src, location.href); } catch { /* Missing hosted source. */ }
    const hosted = source && source.origin === location.origin && /^https?:$/.test(source.protocol);
    const card = document.createElement('article');
    card.className = 'video-card';
    const frame = document.createElement('div');
    frame.className = 'video-frame';
    const button = document.createElement('button');
    button.className = 'video-poster';
    button.type = 'button';
    button.setAttribute('aria-label', `Play ${item.title}`);
    button.disabled = !youtubeId && !hosted;
    const thumbnail = document.createElement('img');
    thumbnail.src = item.thumbnail;
    thumbnail.alt = '';
    thumbnail.loading = 'lazy';
    const icon = document.createElement('span');
    icon.className = 'video-play';
    icon.setAttribute('aria-hidden', 'true');
    button.append(thumbnail, icon);
    button.addEventListener('click', () => {
      let player;
      if (youtubeId) {
        player = document.createElement('iframe');
        player.src = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`;
        player.title = item.title;
        player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        player.allowFullscreen = true;
      } else {
        player = document.createElement('video');
        player.src = source.href;
        player.controls = true;
        player.playsInline = true;
        player.autoplay = true;
        player.setAttribute('aria-label', item.title);
      }
      frame.replaceChildren(player);
      player.focus();
    });
    frame.append(button);
    const caption = document.createElement('div');
    caption.className = 'video-caption';
    const title = document.createElement('h2');
    title.textContent = item.title;
    caption.append(title);
    if (item.placeholder) {
      const label = document.createElement('p');
      label.textContent = 'Example video';
      caption.append(label);
    }
    card.append(frame, caption);
    list.append(card);
  });
})();
