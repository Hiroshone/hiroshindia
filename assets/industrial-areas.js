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
    filter();
    input.focus();
  });
  window.addEventListener('pageshow', filter);
  filter();
  controls.hidden = false;
})();
