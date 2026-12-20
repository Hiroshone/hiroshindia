(() => {
  const controls = document.querySelector('#area-filter');
  const input = document.querySelector('#area-query');
  const region = document.querySelector('#area-region');
  const result = document.querySelector('#area-status');
  const clear = document.querySelector('#clear-area');
  const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const routes = document.querySelectorAll('[data-place]');
  function filter() {
    const terms = normalize(input.value).split(' ').filter(word => word && word !== 'to' && word !== 'from');
    let total = 0;
    for (const route of routes) {
      const words = normalize(route.dataset.place);
      route.hidden = (region.value && route.dataset.service !== region.value) ||
        !terms.every(term => words.includes(term));
      if (!route.hidden) total++;
    }
    result.textContent = total ? total + (total === 1 ? ' route' : ' routes') :
      'No match. Clear filters or enter your own route below.';
  }
  input.addEventListener('input', filter);
  region.addEventListener('change', filter);
  clear.addEventListener('click', () => {
    input.value = '';
    region.value = '';
    filter();
    input.focus();
  });
  window.addEventListener('pageshow', filter);
  filter();
  controls.hidden = false;
})();
