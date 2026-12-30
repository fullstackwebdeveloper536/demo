(function () {
  function setupEventsHero() {
    var section = document.querySelector('[data-testid="krignal-events-section"]');
    if (!section || section.dataset.eventsHeroReady === 'true') return !!section;

    var container = section.firstElementChild;
    var header = container?.firstElementChild;
    var collage = container?.querySelector('[data-testid="offline-collage"]');
    if (!container || !header || !collage) return false;

    var copy = header.firstElementChild;
    var descriptionWrap = header.lastElementChild;
    var description = descriptionWrap?.querySelector('p');
    if (!copy || !description) return false;

    var hero = document.createElement('div');
    hero.className = 'events-hero-layout';
    var copyPanel = document.createElement('div');
    copyPanel.className = 'events-hero-copy';
    copyPanel.appendChild(copy);
    copyPanel.appendChild(description);

    var eyebrow = copy.querySelector('p');
    var title = copy.querySelector('[data-testid="krignal-events-title"]');
    if (eyebrow) eyebrow.textContent = 'COMMUNITY';
    if (title) {
      title.innerHTML = '<span class="block">More than</span><span class="block"><em class="font-serif-k font-normal italic">Networking.</em></span>';
    }

    var cta = document.createElement('a');
    cta.href = '#join';
    cta.className = 'events-hero-cta';
    cta.innerHTML = 'Be a Part <span>â†’</span>';
    copyPanel.appendChild(cta);

    var gallery = document.createElement('div');
    gallery.className = 'events-hero-gallery';
    var sourceImages = Array.from(collage.querySelectorAll('img')).slice(0, 3);
    collage.remove();
    gallery.innerHTML = '<div class="events-hero-orbit"></div><div class="events-hero-photo events-hero-photo-top"></div><div class="events-hero-photo events-hero-photo-center"></div><div class="events-hero-photo events-hero-photo-round"></div>';
    ['events-hero-photo-top', 'events-hero-photo-center', 'events-hero-photo-round'].forEach(function (className, index) {
      var image = document.createElement('img');
      image.src = sourceImages[index]?.src || '';
      image.alt = sourceImages[index]?.alt || 'Krignal community gathering';
      gallery.querySelector('.' + className).appendChild(image);
    });
    hero.append(copyPanel, gallery);
    container.insertBefore(hero, container.firstElementChild);
    header.remove();

    var benefits = document.createElement('div');
    benefits.className = 'events-hero-benefits';
    benefits.innerHTML = '<div><span><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="15" r="6"/><path d="M12 38c0-7 5-11 12-11s12 4 12 11M7 34c0-5 3-8 8-8M41 34c0-5-3-8-8-8"/></svg></span><section><strong>Great People</strong><p>Meet like-minded professionals and creatives.</p></section></div><div><span><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 29c-5-8 1-17 8-17s13 9 8 17c-2 3-3 4-3 7H20c0-3-1-4-3-7Z"/><path d="M20 40h8M21 36h6"/></svg></span><section><strong>Fresh Ideas</strong><p>Share ideas, learn and get inspired.</p></section></div><div><span><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="m10 25 6-6 8 8-6 6-8-8ZM24 27l5-5c2-2 5-2 7 0l4 4c2 2 2 5 0 7l-4 4c-2 2-5 2-7 0l-5-5"/><path d="m19 30 5-5"/></svg></span><section><strong>Lasting Connections</strong><p>Build meaningful relationships.</p></section></div>';
    container.insertBefore(benefits, hero.nextElementSibling);
    section.dataset.eventsHeroReady = 'true';
    return true;
  }

  if (!setupEventsHero()) {
    var observer = new MutationObserver(function () {
      if (setupEventsHero()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
