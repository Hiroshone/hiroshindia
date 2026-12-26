(() => {
  const finder = document.querySelector('#finder');
  const input = finder.querySelector('input');
  const type = finder.querySelector('select');
  const groups = document.querySelectorAll('.terminal-group[id]');
  function filter() {
    const terms = input.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const group of groups) {
      const before = count;
      for (const item of group.querySelectorAll('li')) {
        const text = (item.getAttribute('aria-label') + ' ' + item.dataset.search).toLowerCase();
        item.hidden = Boolean(type.value && type.value !== group.id) || !terms.every(term => text.includes(term));
        if (!item.hidden) count++;
      }
      group.hidden = count === before;
    }
    document.querySelector('#matches').textContent = count ? count + (count === 1 ? ' location' : ' locations') : 'No matches. Try a city name or enter your own route below.';
  }
  function reset() {
    input.value = '';
    type.value = '';
    filter();
  }
  input.addEventListener('input', filter);
  type.addEventListener('change', filter);
  finder.querySelector('button').addEventListener('click', () => {reset();input.focus()});
  window.addEventListener('pageshow', filter);
  finder.hidden = false;
  filter();
})();