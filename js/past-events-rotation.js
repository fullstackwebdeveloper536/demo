(function () {
  window.__krignalPastEventsDebug = { loaded: true, stage: 'loaded', cards: 0 };

  function setupRotation() {
    var row = document.querySelector('[data-testid="past-events"]');
    if (!row) {
      window.__krignalPastEventsDebug.stage = 'waiting-for-container';
      return false;
    }
    // The React layout wraps each event figure, so the direct children are the
    // three rendered cards. Use those wrappers as the reusable card units.
    var cards = Array.from(row.children);
    window.__krignalPastEventsDebug.stage = 'container-found';
    window.__krignalPastEventsDebug.cards = cards.length;
    if (cards.length < 3) return false;
    if (row.dataset.fiveCardReady === 'true' && cards.length >= 5) return true;
    var extraNames = ['Demo Event 1', 'Demo Event 2'];
    while (cards.length < 5) {
      var clone = cards[cards.length % 3].cloneNode(true);
      var name = clone.querySelector('[data-testid^="event-name-"]');
      if (name) name.textContent = extraNames[cards.length - 3];
      var description = clone.querySelector('p:not([data-testid^="event-name-"])');
      if (description) description.textContent = 'Demo';
      row.appendChild(clone);
      cards.push(clone);
    }

    row.style.setProperty('display', 'flex', 'important');
    row.style.setProperty('grid-template-columns', 'none', 'important');
    row.style.setProperty('grid-template-rows', 'none', 'important');
    row.style.setProperty('height', '25rem', 'important');
    row.style.setProperty('gap', '0.75rem', 'important');
    row.style.setProperty('overflow', 'hidden', 'important');
    cards.forEach(function (card) {
      card.style.setProperty('display', 'block', 'important');
      card.style.setProperty('position', 'relative', 'important');
      card.style.setProperty('width', 'auto', 'important');
      card.style.setProperty('height', '100%', 'important');
      card.style.setProperty('align-self', 'stretch', 'important');
      card.style.setProperty('transform', 'none', 'important');
      card.style.setProperty('min-width', '0', 'important');
      card.style.setProperty('min-height', '0', 'important');
      card.style.setProperty('overflow', 'hidden', 'important');
      card.style.setProperty('grid-column', 'auto', 'important');
      card.style.setProperty('grid-row', 'auto', 'important');
      card.style.setProperty('flex', '1 1 0', 'important');
      card.style.setProperty('opacity', '1', 'important');
      card.style.setProperty('transition', 'flex 1.2s ease, opacity 1.2s ease', 'important');
      var eventCard = card.querySelector('[data-testid^="event-card-"]');
      if (eventCard) {
        eventCard.style.setProperty('width', '100%', 'important');
        eventCard.style.setProperty('max-width', '100%', 'important');
        eventCard.style.setProperty('min-width', '0', 'important');
        eventCard.style.setProperty('height', '100%', 'important');
        eventCard.style.setProperty('overflow', 'hidden', 'important');
      }
    });

    row.classList.add('past-events-rotation');
    var active = 0;
    var timer;

    function render() {
      cards.forEach(function (card, index) {
        card.classList.toggle('past-event-active', index === active);
        card.dataset.pastIndex = String(index);
        card.style.setProperty('flex', index === active ? '2.4 1 0' : '1 1 0', 'important');
        card.style.setProperty('opacity', '1', 'important');
      });
      row.dataset.activeCard = String(active + 1);
      window.__krignalPastEventsDebug.activeCard = active + 1;
    }

    function restartTimer() {
      window.clearInterval(timer);
      timer = window.setInterval(function () {
        active = (active + 1) % cards.length;
        render();
      }, 4000);
    }

    render();
    cards.forEach(function (card, index) {
      card.addEventListener('click', function () {
        active = index;
        render();
        restartTimer();
      });
    });
    restartTimer();
    row.dataset.fiveCardReady = 'true';
    window.__krignalPastEventsDebug.stage = 'five-cards-ready';
    window.__krignalPastEventsDebug.cards = cards.length;
    return true;
  }

  if (!setupRotation()) {
    var observer = new MutationObserver(function () { if (setupRotation()) observer.disconnect(); });
    observer.observe(document.body, { childList: true, subtree: true });
    window.setInterval(setupRotation, 500);
  }
})();
