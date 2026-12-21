(() => {
  const controls = document.querySelector('#area-filter');
  const input = document.querySelector('#area-query');
  const region = document.querySelector('#area-region');
  const result = document.querySelector('#area-status');
  const clear = document.querySelector('#clear-area');
  const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const groups = Array.from(document.querySelectorAll('[data-region]'), group => ({
    group,
    items: Array.from(group.querySelectorAll('[data-place]'), item => ({
      item, words: normalize(item.dataset.place)
    }))
  }));
  const service = document.querySelector('#area-service');
  if (!service) return;
  const cards = groups.flatMap(group => group.items.map(({item}) => {
    const actions = item.querySelector('.actions');
    const caption = document.createElement('p');
    caption.className = 'quote-choice';
    caption.hidden = true;
    actions.before(caption);
    const links = Array.from(actions.querySelectorAll('a'), link => ({
      link, href: link.getAttribute('href'), label: link.getAttribute('aria-label')
    }));
    return {caption, links};
  }));
  function updateQuotes() {
    const value = service.value;
    const name = service.selectedOptions[0].textContent;
    for (const {caption, links} of cards) {
      caption.hidden = !value;
      caption.textContent = value ? 'Quote for ' + name : '';
      for (const {link, href, label} of links) {
        const target = value ? href.replace(/service=[^&]+/, 'service=' + encodeURIComponent(value)) : href;
        link.setAttribute('href', target);
        link.setAttribute('aria-label', value ? label.slice(0, label.lastIndexOf(' · ')) + ' · ' + name : label);
      }
    }
  }
  for (const button of controls.querySelectorAll('[data-estate]')) {
    button.addEventListener('click', () => {
      input.value = button.dataset.estate;
      region.value = '';
      filter();
    });
  }
  service.addEventListener('change', updateQuotes);
  function filter() {
    const terms = normalize(input.value).split(' ');
    let total = 0;
    for (const {group, items} of groups) {
      const include = !region.value || group.dataset.region === region.value;
      let matches = 0;
      for (const {item, words} of items) {
        item.hidden = !include || !terms.every(term => words.includes(term));
        if (!item.hidden) matches++;
      }
      group.hidden = !matches;
      total += matches;
    }
    result.textContent = total ? total + (total === 1 ? ' location' : ' locations') :
      'No match. Try another name, clear the region or browse all districts below.';
  }
  input.addEventListener('input', filter);
  region.addEventListener('change', filter);
  clear.addEventListener('click', () => {
    input.value = '';
    region.value = '';
    service.value = '';
    updateQuotes();
    filter();
    input.focus();
  });
  window.addEventListener('pageshow', () => { filter(); updateQuotes(); });
  updateQuotes();
  filter();
  controls.hidden = false;
})();
