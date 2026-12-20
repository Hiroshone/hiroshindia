(() => {
  const form = document.querySelector('#vehicle-route');
  const pickup = form.elements.origin;
  const delivery = form.elements.destination;
  const status = document.querySelector('#route-status');
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const cards = Array.from(document.querySelectorAll('[data-pair]'), card => ({
    card,
    directions: Array.from(card.querySelectorAll('[data-from]'), row => ({
      row, from: normalize(row.dataset.from), to: normalize(row.dataset.to)
    }))
  }));
  const matches = (place, query) => query.split(' ').every(word => place.includes(word));
  function update() {
    const start = normalize(pickup.value);
    const end = normalize(delivery.value);
    let count = 0;
    for (const {card, directions} of cards) {
      let visible = false;
      for (const {row, from, to} of directions) {
        row.hidden = !matches(from, start) || !matches(to, end);
        if (!row.hidden) visible = true;
      }
      card.hidden = !visible;
      if (visible) count++;
    }
    status.textContent = count ? count + (count === 1 ? ' matching city pair' : ' matching city pairs') :
      'No example matches. Enter both cities and choose a car or bike quote above.';
  }
  form.addEventListener('input', update);
  document.querySelector('#swap-cities').addEventListener('click', () => {
    [pickup.value, delivery.value] = [delivery.value, pickup.value];
    update();
  });
  document.querySelector('#clear-cities').addEventListener('click', () => {
    pickup.value = delivery.value = '';
    update();
    pickup.focus();
  });
  document.querySelector('#route-tools').hidden = false;
  window.addEventListener('pageshow', update);
  update();
})();
