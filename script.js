// The Real LFO — V1.0
const $ = id => document.getElementById(id);

// DOM and link helpers
function el(tag, cls, text) {
  const element = document.createElement(tag);
  if (cls) element.className = cls;
  if (text) element.textContent = text;
  return element;
}

function link(item, cls, source = 'config.json') {
  let valid = false;
  try {
    valid = ['https:', 'http:', 'mailto:', 'tel:']
      .includes(new URL(item.url).protocol);
  } catch {}
  const element = el(valid ? 'a' : 'span',
    cls + (valid ? '' : ' placeholder'), item.label);
  if (valid) {
    element.href = item.url;
    if (/^https?:/i.test(item.url)) {
      element.target = '_blank';
      element.rel = 'noopener noreferrer';
    }
  } else {
    element.title = `Link coming soon`;
  }
  return element;
}

// Platform icons
const icons = {
  spotify: '<circle cx="12" cy="12" r="10"/><path d="M6 9c4-1.5 8-1 12 1M7 13c3.5-1 7-.5 10 1M8 16.5c3-.7 5-.4 8 1"/>',
  'apple music': '<path d="M9 18V5l11-2v13M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5" fill="currentColor"/><ellipse cx="17" cy="16" rx="3" ry="2.5" fill="currentColor"/>',
  'youtube music': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="7"/><path d="m10 8 6 4-6 4z" fill="currentColor" stroke="none"/>',
  'amazon music': '<path d="M4 17c5 4 11 4 16 0M17 16l4-1-1 4"/><path d="M9 13V4l8-2v9"/><ellipse cx="7" cy="13" rx="2" ry="1.5" fill="currentColor"/><ellipse cx="15" cy="11" rx="2" ry="1.5" fill="currentColor"/>',
  pandora: '<path d="M6 22V2h7a7 7 0 0 1 0 14H9v6z" fill="currentColor" stroke="none"/>',
  tidal: '<path d="m4 4 4 4-4 4-4-4zm8 0 4 4-4 4-4-4zm8 0 4 4-4 4-4-4zm-8 8 4 4-4 4-4-4z" fill="currentColor" stroke="none"/>',
  deezer: '<path d="M2 15h4v5H2zm5-4h4v9H7zm5-5h4v14h-4zm5-4h4v18h-4z" fill="currentColor" stroke="none"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7m0-10v.01M11 17v-7m0 3a3 3 0 0 1 6 0v4"/>',
  paypal: '<path d="M7 3h8a5 5 0 0 1 0 10h-5l-2 8H4L7 3z"/><path d="M10 7h8a5 5 0 0 1 0 10h-5l-1 5"/>',
  venmo: '<path d="M4 4h5l2 12c3-4 5-8 3-12h5c3 7-3 13-7 17H6L4 4z"/>',
  'cash app': '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M12 5v14m4-10H10a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  facebook:'<path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V2h-3c-4 0-5 2-5 5v2H7v4h3v8"/>',
  youtube:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  soundcloud:'<path d="M2 13v4m3-7v8m3-11v11m3-12v12h7a4 4 0 0 0 0-8h-1a5 5 0 0 0-6-4"/>',
  bandcamp:'<path d="M7 6h15l-5 12H2z"/>',
  gallery:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="2"/><path d="m3 17 6-5 4 4 4-6 4 5"/>',
  website:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  payment:'<path d="M12 2v20m5-15H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H7"/>',
  other:'<path d="M7 17 17 7M7 7h10v10"/>'
};

function platformIcon(key) {
  const icon = el('span', 'platform ' + key);
  icon.innerHTML = `<svg viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
    stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`;
  return icon;
}

function decorate(element, item) {
  const label = item.label;
  const key = Object.keys(icons).find(k => label.toLowerCase().includes(k))
    || (/contact/i.test(label) ? 'email' : 'other');
  const icon = platformIcon(key);
  const shortLabel = label.replace(/^(LFP|LFO|Personal) /, '')
    .replace('Production Photo Gallery', 'Gallery')
    .replace('Original Music · Bandcamp', 'Bandcamp')
    .replace('DJ Mixes · SoundCloud', 'SoundCloud');
  element.textContent = '';
  element.append(icon, el('span', 'chiptext', shortLabel));
  element.setAttribute('aria-label', label);
}

// Profile header
function renderProfile(config) {

  // Payment support message
  $('supportText').textContent = config.supportText || '';
  $('supportSubtext').textContent = config.supportSubtext || '';
  for (const key of ['name', 'handle', 'location']) {
    $(key).textContent = config[key] || '';
  }
  for (const identity of config.identities || []) {
    const row = el('div', 'identity');
    row.append(
      el('span', 'identity-name', identity.name),
      el('span', 'identity-description', '{' + identity.description + '}')
    );
    $('identities').append(row);
  }
  for (const shortcut of config.shortcuts || []) {
    const item = link(shortcut, 'shortcut');
    decorate(item, shortcut);
    $('shortcuts').append(item);
  }
  $('photo').src = config.photo;
  $('photo').alt = config.name + ' profile';
  document.title = 'The Real LFO';
  $('copyright').textContent = `© ${new Date().getFullYear()} ${config.name} · V1.0`;
}

// Upcoming events
async function loadEvents() {
  const container = $('featured');
  try {
    const response = await fetch('events.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Events file unavailable');
    const events = await response.json();
    const activeEvents = events.filter(event =>
      event.enabled && (!event.expires || Date.now() < Date.parse(event.expires))
    );
    container.replaceChildren();
    container.hidden = false;

    container.append(
      el('h2', 'events-heading', 'Upcoming Events & Collaborations')
    );

    // STATUSCARD BEGIN
    if (typeof renderStatusCard === 'function') {
      if (await renderStatusCard(container)) return;
    }
    // STATUSCARD END

    if (!activeEvents.length) {
      const empty = el('div', 'events-empty');

      empty.append(
        el('strong', '', 'No upcoming events at the moment.'),
        el('span', '', 'Check back soon!')
      );

      container.append(empty);
      return;
    }
    for (const event of activeEvents) {
      const card = link({ label: event.title, url: event.url }, 'event-card', 'events.json');
      card.textContent = '';
      const thumbnail = el('div', 'event-thumbnail');
      if (event.image) {
        const img = el('img');
        img.alt = '';
        img.loading = 'lazy';
        img.addEventListener('error', () => {
          img.remove();
          thumbnail.textContent = '♫';
        });
        img.src = event.image;
        thumbnail.append(img);
      } else {
        thumbnail.textContent = '♫';
      }
      const info = el('div', 'event-info');
      info.append(el('div', 'event-title', event.title));
      if (event.description) info.append(el('div', 'event-description', event.description));
      if (event.date) info.append(el('div', 'event-date', event.date));
      card.append(thumbnail, info, el('span', 'event-arrow', '↗'));
      container.append(card);
    }
  } catch (error) {
    console.error('Unable to load events:', error);
    container.hidden = false;
    container.textContent = 'Unable to load events right now. Please check back soon.';
  }
}

// Music panels — native dialog supports keyboard and mobile dismissal.
function musicActions(music) {
  const actions = el('div', 'music-actions');

  for (const item of music.sections || []) {

    // Direct link or popup button
    const button = item.directUrl
      ? link({ label: item.title, url: item.directUrl }, 'music-action', 'music.json')
      : el('button', 'music-action');

    button.textContent = '';

    // Configure popup behavior
    if (!item.directUrl) {
      button.type = 'button';
      button.setAttribute('aria-haspopup', 'dialog');
      button.addEventListener('click', () => openMusic(item));
    }

    // Title and description
    const info = el('span');

    info.append(el('strong', '', item.title));
    if (item.description) info.append(el('small', '', item.description));

    // Build music button
    button.append(
      item.icon && icons[item.icon]
        ? platformIcon(item.icon)
        : item.artwork
          ? Object.assign(el('img', 'music-action-artwork'), {
              src: item.artwork,
              alt: item.release || item.title
            })
          : el('span', 'music-note', '♫'),
      info,
      el('span', 'music-chevron', item.directUrl ? '↗' : '›')
    );

    actions.append(button);
  }

  return actions;
}

function openMusic(item) {
  const dialog = el('dialog', 'music-dialog');
  const panel = el('div', 'music-panel');
  const close = el('button', 'music-close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close music panel');
  close.addEventListener('click', () => dialog.close());
  const heading = el('h2', '', item.title.replace(' (Latest Release)', ''));

  if (item.title.includes('(Latest Release)')) {
    heading.append(
      el('span', 'music-heading-subtitle', '(Latest Release)')
    );
  }
  heading.id = 'music-dialog-title';
  dialog.setAttribute('aria-labelledby', heading.id);
  panel.append(close, heading);
  if (item.artwork) {
    const art = el('img', 'music-art');
    art.src = item.artwork;
    art.alt = item.release || item.title;
    art.addEventListener('error', () => art.remove());
    panel.append(art);
  }
  if (item.release) panel.append(el('h3', '', item.release));
  panel.append(el('p', 'music-artist', 'Low Frequency Output'));
  const platforms = el('div', 'music-platforms');
  for (const platform of item.links || []) {
    const row = link(platform, 'music-platform', 'music.json');
    decorate(row, platform);
    row.append(el('span', 'music-chevron', '↗'));
    platforms.append(row);
  }
  if (!platforms.childElementCount) platforms.append(el('p', 'music-empty', 'Streaming links coming soon.'));
  panel.append(platforms);
  dialog.append(panel);
  document.body.append(dialog);
  const previous = document.body.style.overflow;
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previous;
    dialog.remove();
  }, { once: true });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.showModal();
  document.body.style.overflow = 'hidden';
}

// Project cards and personal links
function renderProjects(config, music) {
  for (const project of config.projects || []) {
    const card = el('article', 'card');
    const top = el('div', 'cardtop');
    const logo = el(project.logo ? 'img' : 'div', 'logo', project.logo ? '' : project.initials);
    const info = el('div');
    if (project.logo) {
      logo.src = project.logo;
      logo.alt = project.name + ' logo';
    }
    info.append(el('h3', '', project.name), el('p', '', project.description));
    top.append(logo, info);

    // Project email shortcut
    if (project.emailLabel) {
      const email = (project.email || '').trim();
      const subject = encodeURIComponent(project.emailSubject || '');

      const contact = link({
        label: project.emailLabel,
        url: email ? `mailto:${email}?subject=${subject}` : ''
      }, 'project-contact');

      const icon = platformIcon('email');

      contact.textContent = '';

      contact.append(
        icon,
        el('span', 'project-contact-label', project.emailLabel)
      );

      contact.setAttribute(
        'aria-label',
        project.emailLabel + ' — ' + project.name
      );

      top.append(contact);
    }
    const chips = el('div', 'chips');
    for (const item of project.links || []) {
      const row = link(item, 'chip social');
      decorate(row, item);
      chips.append(row);
    }
    card.append(top);

    if (music && project.name === 'Low Frequency Output') {
      card.append(musicActions(music));
    }

    // Featured project actions
    if (project.featuredActions?.length) {
      card.append(musicActions({
        sections: project.featuredActions
      }));
    }

    card.append(chips);
    $('projects').append(card);
  }
  for (const item of config.links || []) {
    const anchor = link(item, 'shortcut');
    decorate(anchor, item);
    $('links').append(anchor);
  }
}

// Share button
$('share').addEventListener('click', async () => {
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: location.href });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(location.href);
      $('status').textContent = 'Page link copied.';
    } else {
      window.prompt('Copy page link:', location.href);
    }
  } catch (error) {
    if (error.name !== 'AbortError') window.prompt('Copy page link:', location.href);
  }
});

// Mouse-reactive background
if (matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
  addEventListener('pointermove', event => {
    document.documentElement.style.setProperty('--mx', event.clientX + 'px');
    document.documentElement.style.setProperty('--my', event.clientY + 'px');
  }, { passive: true });
}

// Initialize page
async function init() {
  try {
    const response = await fetch('config.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Config unavailable');
    const config = await response.json();
    renderProfile(config);
    let music = null;
    try {
      const musicResponse = await fetch('music.json', { cache: 'no-store' });
      if (musicResponse.ok) music = await musicResponse.json();
    } catch (error) { console.warn('Music configuration unavailable:', error); }
    renderProjects(config, music);
    await loadEvents();
  } catch (error) {
    console.error(error);
    $('status').textContent = 'Could not load page. Please refresh or try again later.';
  }
}
init();
