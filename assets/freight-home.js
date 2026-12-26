(() => {
  const root = document.querySelector('.freight-home');
  const buttons = root.querySelectorAll('.options button');
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    root.querySelector('#details').textContent = button.dataset.info;
  }));

  const form = root.querySelector('form');
  const dialog = root.querySelector('dialog');
  const phone = form.querySelector('input[type=tel]');
  const link = dialog.querySelector('a');
  form.addEventListener('input', event => event.target.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const input of form.querySelectorAll('input')) {
      if (!input.value.trim()) input.setCustomValidity('Please enter a value.');
    }
    if (!/^\+?\d{8,15}$/.test(phone.value.replace(/\s/g, ''))) {
      phone.setCustomValidity('Enter 8 to 15 digits, optionally including your country code.');
    }
    if (!form.reportValidity()) return;
    const lines = Array.from(form.elements)
      .filter(field => field.labels?.length && field.type !== 'submit')
      .map(field => field.labels[0].firstChild.textContent + ': ' + field.value.trim());
    const message = ['Please quote for this shipment.', ...lines].join('\n');
    dialog.querySelector('pre').textContent = message;
    link.href = 'https://wa.me/919446937638?text=' + encodeURIComponent(message);
    dialog.showModal();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => link.removeAttribute('href'));
  form.querySelector('button').disabled = false;
})();
