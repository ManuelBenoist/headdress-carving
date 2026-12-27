(() => {
  const video = document.querySelector('.contact-video');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  video.addEventListener('playing', () => video.classList.add('is-playing'));
  function updateVideo() {
    if (reducedMotion.matches) {
      video.classList.remove('is-playing');
      video.pause();
      video.removeAttribute('src');
      video.load();
    } else if (!video.getAttribute('src')) {
      video.src = '../assets/contact-clouds.mp4';
      video.play().catch(() => {});
    }
  }
  reducedMotion.addEventListener('change', updateVideo);
  const start = () => 'requestIdleCallback' in window
    ? requestIdleCallback(updateVideo, { timeout: 2000 })
    : setTimeout(updateVideo, 200);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });

  const form = document.querySelector('[data-contact-form]');
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('.contact-status');
  const id = typeof window.CONTACT_FORM_ID === 'string' ? window.CONTACT_FORM_ID.trim() : '';
  if (!/^[a-zA-Z0-9]+$/.test(id)) return;
  const endpoint = `https://formspree.io/f/${id}`;
  form.action = endpoint;
  button.disabled = false;
  status.textContent = '';
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      const response = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      status.textContent = 'Thank you. Your message has been sent.';
    } catch {
      status.textContent = 'Sorry, your message could not be sent. Please try again or email us directly.';
    } finally {
      button.disabled = false;
    }
  });
})();
