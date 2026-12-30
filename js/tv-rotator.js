(function () {
  var intervalMs = 4000;

  function setupTvRotation() {
    var section = document.querySelector('[data-testid="krignal-tv-section"]');
    if (!section || section.dataset.rotationReady === 'true') return !!section;

    var firstCard = section.querySelector('[data-testid="video-card-1"]');
    var otherCards = Array.from(section.querySelectorAll('[data-testid^="video-card-"]')).slice(1);
    if (!firstCard || otherCards.length !== 4) return false;

    var featureSlot = firstCard.parentElement;
    var list = otherCards[0].parentElement.parentElement;
    var cards = [firstCard].concat(otherCards).map(function (card) {
      return card.cloneNode(true);
    });
    var activeIndex = 0;
    var timer;

    list.classList.add('tv-rotation-list');

    function render(index) {
      activeIndex = index;
      featureSlot.replaceChildren(cards[index].cloneNode(true));
      list.replaceChildren.apply(list, cards.map(function (card, cardIndex) {
        var clone = card.cloneNode(true);
        clone.dataset.rotationIndex = String(cardIndex);
        clone.classList.toggle('tv-rotation-active', cardIndex === activeIndex);
        clone.setAttribute('aria-current', cardIndex === activeIndex ? 'true' : 'false');
        clone.addEventListener('click', function (event) {
          event.preventDefault();
          render(cardIndex);
          restartTimer();
        });
        return clone;
      }));
    }

    function restartTimer() {
      window.clearInterval(timer);
      timer = window.setInterval(function () {
        render((activeIndex + 1) % cards.length);
      }, intervalMs);
    }

    section.dataset.rotationReady = 'true';
    render(0);
    restartTimer();
    return true;
  }

  if (!setupTvRotation()) {
    var observer = new MutationObserver(function () {
      if (setupTvRotation()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
