(() => {
  'use strict';
  const root = document.getElementById('wave-tier-review');
  if (!root || typeof WAVE_REVIEW_UNITS === 'undefined') return;
  const grades = ['SSS','SS','S','A','B','C','D','E','F','Sin clasificar'];
  let mode = 'normal', filter = 'all';
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const tabs = el('div','wave-review-tabs');
  tabs.setAttribute('aria-label','Dificultad');
  const buttons = {};
  const nav = el('nav','wave-tier-nav');
  nav.setAttribute('aria-label','Filtrar por rango');
  const results = el('div','wave-review-results');
  const note = el('p','wave-review-note','La Tier indica la calificación del personaje. Las etiquetas de Olas indican la dificultad evaluada. Los textos son las justificaciones.');
  const difficultyTitle = el('h2','wave-review-difficulty');
  root.append(note,tabs,difficultyTitle,nav,results);
  for (const [key,label] of [['normal','Normal'],['locura','Locura']]) {
    const b = el('button','',label);
    b.type = 'button';
    buttons[key] = b;
    b.addEventListener('click',()=>{mode=key;filter='all';render();});
    tabs.append(b);
  }
  function render() {
    difficultyTitle.textContent = mode==='normal' ? 'Dificultad normal' : 'Dificultad Locura';
    for (const [key,b] of Object.entries(buttons)) b.setAttribute('aria-pressed',String(mode===key));
    const groups = grades.map(tier=>({tier,units:WAVE_REVIEW_UNITS.filter(u=>u[mode].tier===tier)})).filter(g=>g.units.length);
    if (filter !== 'all' && !groups.some(g=>g.tier===filter)) filter='all';
    nav.replaceChildren();
    for (const [tier,count] of [['all',WAVE_REVIEW_UNITS.length],...groups.map(g=>[g.tier,g.units.length])]) {
      const b=el('button','',tier==='all'?'Todos':'Tier '+tier);
      b.type='button';
      b.setAttribute('aria-pressed',String(filter===tier));
      b.append(el('span','',count+' personajes'));
      b.addEventListener('click',()=>{filter=tier;render();});
      nav.append(b);
    }
    results.replaceChildren();
    for (const {tier,units} of groups) {
      if (filter!=='all' && filter!==tier) continue;
      const section=el('section','wave-tier-rank wave-review-rank');
      section.dataset.grade=tier;
      const head=el('header','wave-tier-heading');
      head.append(el('span','wave-tier-grade',tier==='Sin clasificar'?'—':tier));
      const title=el('div');
      title.append(el('h3','',tier==='Sin clasificar'?tier:'Tier '+tier),el('p','',mode==='normal'?'Dificultad normal':'Dificultad Locura'));
      head.append(title,el('span','wave-tier-count',units.length+' personajes'));
      const grid=el('div','wave-tier-grid');
      for (const u of units) {
        const card=el('article','wave-unit-card');
        const img=el('img','wave-unit-portrait');
        img.src=u.image;img.alt='';img.loading='lazy';img.decoding='async';
        const body=el('div');
        body.append(el('h4','',u.name));
        if (u[mode].waveRange) {
          const range = u[mode].waveRange.replace('–Locura',' · Locura');
          body.append(el('span','wave-review-range','Olas '+range));
        }
        body.append(el('p','',u[mode].description||'Sin descripción disponible para esta dificultad.'));
        card.append(img,body);grid.append(card);
      }
      if (mode==='normal') {
        section.classList.add('wave-review-ungrouped');
        section.append(grid);
      } else { section.append(head,grid); }
      results.append(section);
    }
  }
  render();
})();
