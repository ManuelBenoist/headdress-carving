(() => {
  const details = window.LEGAL_DETAILS || {};
  document.querySelectorAll('[data-legal]').forEach(element => {
    const value = details[element.dataset.legal];
    if (typeof value === 'string') element.textContent = value;
  });
})();
