async function renderStatusCard(container) {
  try {
    const response = await fetch('statuscard.json', {
      cache: 'no-store'
    });

    if (!response.ok) return false;

    const config = await response.json();

    if (config.enabled !== true) return false;

    // Expiration uses Mountain Time.
    const today = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Denver',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date());

    // Scheduled start date.
    if (config.start) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(config.start)) {
        return false;
      }

      if (today < config.start) return false;
    }

    // Scheduled expiration date.
    if (config.expires) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(config.expires)) {
        return false;
      }

      if (today >= config.expires) return false;
    }

    const artwork = new Image();

    artwork.alt = 'Off at Love Burn! See you on the beach.';
    artwork.className = 'statuscard-artwork';
    artwork.src = 'assets/statuscard/loveburn.webp';

    await artwork.decode();

    const card = document.createElement('div');
    card.className = 'statuscard';

    card.append(artwork);

    const frame = document.createElement('div');
    frame.className = 'statuscard-frame';
    frame.setAttribute('aria-hidden', 'true');

    frame.innerHTML = `
      <svg viewBox="0 0 600 200"
           preserveAspectRatio="none">
        <defs>
          <linearGradient id="statuscard-gradient">
            <stop offset="0%" stop-color="#79e4ee"/>
            <stop offset="50%" stop-color="#bc91ff"/>
            <stop offset="100%" stop-color="#ff35ba"/>
          </linearGradient>
        </defs>

        <path class="statuscard-track"
          d="M24 3 H68 L76 9 H554 L564 15
             H580 L597 40 L583 178 L575 185
             H540 L530 197 H20 L3 170
             L12 115 L3 42 Z"/>

        <path class="statuscard-chase statuscard-cyan"
          pathLength="1000"
          d="M24 3 H68 L76 9 H554 L564 15
             H580 L597 40 L583 178 L575 185
             H540 L530 197 H20 L3 170
             L12 115 L3 42 Z"/>

        <path class="statuscard-chase statuscard-purple"
          pathLength="1000"
          d="M24 3 H68 L76 9 H554 L564 15
             H580 L597 40 L583 178 L575 185
             H540 L530 197 H20 L3 170
             L12 115 L3 42 Z"/>

        <path class="statuscard-chase statuscard-amber"
          pathLength="1000"
          d="M24 3 H68 L76 9 H554 L564 15
             H580 L597 40 L583 178 L575 185
             H540 L530 197 H20 L3 170
             L12 115 L3 42 Z"/>
      </svg>
    `;

    card.append(frame);
    container.append(card);

    return true;

  } catch (error) {
    return false;
  }
}