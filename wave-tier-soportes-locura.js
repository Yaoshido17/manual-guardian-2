(() => {
  'use strict';
  const dialog = document.getElementById('wave-soportes-locura-dialog');
  const open = document.getElementById('open-wave-soportes-locura');
  const close = document.getElementById('close-wave-soportes-locura');
  const content = document.getElementById('wave-soportes-locura-content');
  if (!dialog || !open || !content || typeof WAVE_SOPORTES_LOCURA_TIERS === 'undefined') return;
  for (const tier of WAVE_SOPORTES_LOCURA_TIERS) {
    const row = document.createElement('section');
    row.className = 'wave-dps-row';
    row.dataset.tier = tier.tier;
    const grade = document.createElement('h3');
    grade.textContent = tier.tier;
    const units = document.createElement('div');
    units.className = 'wave-dps-units';
    for (const unit of tier.units) {
      const figure = document.createElement('figure');
      const image = document.createElement('img');
      image.src = unit.image;
      image.alt = '';
      image.loading = 'lazy';
      const caption = document.createElement('figcaption');
      caption.textContent = unit.name;
      figure.append(image, caption);
      units.append(figure);
    }
    if (!tier.units.length) {
      const empty = document.createElement('p');
      empty.textContent = 'Sin personajes';
      units.append(empty);
    }
    row.append(grade, units);
    content.append(row);
  }
  open.addEventListener('click', () => dialog.showModal());
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => open.focus());
})();
