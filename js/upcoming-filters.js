(function () {
  function setupUpcomingFilters() {
    var section = document.querySelector('[data-testid="upcoming-section"]');
    if (!section || section.dataset.filtersReady === 'true') return !!section;
    var header = section.firstElementChild;
    var headerGrid = header?.firstElementChild;
    var row = section.querySelector('[data-testid="upcoming-row"]');
    var cards = row ? Array.from(row.querySelectorAll('[data-testid^="upcoming-card-"]')) : [];
    if (!header || !headerGrid || !row || cards.length !== 4) return false;

    var filters = document.createElement('div');
    filters.className = 'upcoming-filters';
    filters.setAttribute('role', 'tablist');
    var title = section.querySelector('[data-testid="upcoming-title"]');
    if (title) title.innerHTML = '<span class="upcoming-title-line">See You at the <em>Next One.</em></span>';
    var labels = ['All', 'Event 1', 'Event 2', 'Event 3', 'Event 4'];
    cards.forEach(function (card, index) {
      card.dataset.eventCategory = 'event-' + (index + 1);
      card.classList.add(index % 2 === 0 ? 'reveal-from-left' : 'reveal-from-right');
      var image = card.querySelector('img');
      if (image) image.onerror = function () { image.src = ['media/s-stringlights.webp', 'media/s-dinner-laugh.webp', 'media/s-team-laugh.webp', 'media/s-coffee-friends.webp'][index]; };
    });

    function activate(category) {
      Array.from(filters.querySelectorAll('button')).forEach(function (button) {
        var active = button.dataset.category === category;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-selected', String(active));
      });
      cards.forEach(function (card) { card.classList.toggle('is-filtered-out', category !== 'all' && card.dataset.eventCategory !== category); });
    }

    labels.forEach(function (label, index) {
      var button = document.createElement('button');
      button.type = 'button';
      button.dataset.category = index === 0 ? 'all' : 'event-' + index;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', String(index === 0));
      button.textContent = label;
      button.addEventListener('click', function () { activate(button.dataset.category); });
      filters.appendChild(button);
    });
    header.appendChild(filters);
    section.dataset.filtersReady = 'true';
    activate('all');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cards.forEach(function (card) { card.classList.add('is-revealed'); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries, observer) {
        if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
        cards.forEach(function (card, index) {
          window.setTimeout(function () { card.classList.add('is-revealed'); }, index * 300);
        });
        observer.disconnect();
      }, { threshold: 0.3, rootMargin: '0px 0px -20% 0px' });
      revealObserver.observe(section);
    }
    return true;
  }

  if (!setupUpcomingFilters()) {
    var observer = new MutationObserver(function () { if (setupUpcomingFilters()) observer.disconnect(); });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
