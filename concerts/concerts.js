(() => {
  const list = document.querySelector('[data-concerts]');
  const concerts = Array.isArray(window.CONCERTS) ? [...window.CONCERTS] : [];
  concerts.sort((a, b) => a.date.localeCompare(b.date));
  if (!concerts.length) {
    list.textContent = 'No upcoming dates at the moment.';
    return;
  }
  for (const concert of concerts) {
    const row = document.createElement('article');
    row.className = 'concert-row';
    const date = document.createElement('div');
    date.className = 'concert-date';
    const time = document.createElement('time');
    time.dateTime = concert.date;
    time.textContent = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${concert.date}T00:00:00Z`));
    date.append(time);
    if (concert.placeholder) {
      const label = document.createElement('span');
      label.className = 'concert-example';
      label.textContent = 'Example date';
      date.append(label);
    }
    const city = document.createElement('div');
    city.className = 'concert-location';
    city.textContent = concert.city;
    const venue = document.createElement('div');
    venue.className = 'concert-venue';
    venue.textContent = concert.venue;
    let url;
    try { if (concert.url) url = new URL(concert.url); } catch { /* No ticket link yet. */ }
    const linked = url && url.protocol === 'https:';
    const ticket = document.createElement(linked ? 'a' : 'span');
    ticket.className = `concert-ticket${linked ? '' : ' is-unavailable'}`;
    ticket.textContent = linked ? 'Tickets' : 'Coming soon';
    if (linked) { ticket.href = url.href; ticket.target = '_blank'; ticket.rel = 'noopener noreferrer'; ticket.setAttribute('aria-label', `Tickets for ${concert.city} (opens in a new tab)`); }
    row.append(date, city, venue, ticket);
    list.append(row);
  }
})();
