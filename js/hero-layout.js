(function () {
  function arrangeHeroLinks() {
    var subtitle = document.querySelector('[data-testid="hero-subtitle"]');
    var positioning = document.querySelector('[data-testid="hero-positioning"]');
    if (!subtitle || !positioning) return false;

    var leftColumn = subtitle.parentElement;
    var leftActions = leftColumn.querySelector('.mt-7');
    var tv = positioning.querySelector('[data-testid="hero-link-tv"]');
    var events = positioning.querySelector('[data-testid="hero-link-events"]');
    if (!leftActions || !tv || !events) return false;

    leftActions.replaceChildren(tv, events);
    tv.className = 'rounded-full bg-[#D5F54B] px-5 py-3 text-sm font-medium text-[#0B2C23] transition-colors hover:bg-[#E1FF69]';
    events.className = 'rounded-full border border-[#F7F6EF]/70 px-5 py-3 text-sm font-medium text-[#F7F6EF] transition-colors hover:border-[#D5F54B] hover:text-[#D5F54B]';
    positioning.className = 'flex flex-wrap items-center gap-2 md:col-span-6 md:justify-end';
    return true;
  }

  arrangeHeroLinks();
  var observer = new MutationObserver(arrangeHeroLinks);
  observer.observe(document.body, { childList: true, subtree: true });
})();
