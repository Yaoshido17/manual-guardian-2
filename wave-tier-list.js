(() => {
  'use strict';
  const nav = document.querySelector('.wave-tier-nav');
  const tiers = [...document.querySelectorAll('.wave-tier-rank')];
  if (!nav || !tiers.length) return;

  nav.setAttribute('aria-label', 'Filtrar personajes por tier');
  const controls = [...nav.querySelectorAll('a[href^="#wave-tier-"]')].map(link => {
    const tier = link.hash.replace('#wave-tier-', '').toLowerCase();
    const control = document.createElement('button');
    control.type = 'button';
    control.dataset.tierFilter = tier;
    control.innerHTML = link.innerHTML;
    control.setAttribute('aria-pressed', 'false');
    link.replaceWith(control);
    return control;
  });

  const all = document.createElement('button');
  all.type = 'button';
  all.dataset.tierFilter = 'all';
  all.append(document.createTextNode('Todos '));
  const total = document.createElement('span');
  total.textContent = tiers.reduce((count, tier) => count + tier.querySelectorAll('.wave-unit-card').length, 0) + ' personajes';
  all.append(total);
  all.setAttribute('aria-pressed', 'true');
  nav.prepend(all);
  controls.unshift(all);

  const legacyHash = /^#wave-tier-[sabcd]$/i.test(location.hash);
  if (legacyHash) {
    history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo(0, 0);
  }

  function filterTier(value) {
    tiers.forEach(section => {
      section.hidden = value !== 'all' && !section.classList.contains('wave-tier-rank--' + value);
    });
    controls.forEach(control => control.setAttribute('aria-pressed', String(control.dataset.tierFilter === value)));
  }

  nav.addEventListener('click', event => {
    const control = event.target.closest('button[data-tier-filter]');
    if (!control) return;
    filterTier(control.dataset.tierFilter);
  });

  filterTier('all');
})();
