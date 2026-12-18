(() => {
  'use strict';
  const root=document.getElementById('wave-tier-review');
  if(!root||typeof WAVE_REVIEW_UNITS==='undefined')return;
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const grades=['SSS','SS','S','A','B','C','D','E','F'];
  let mode='normal',filter='all';
  const tabs=el('div','wave-review-tabs'),title=el('h2','wave-review-difficulty'),nav=el('nav','wave-tier-nav'),results=el('div','wave-review-results');
  nav.setAttribute('aria-label','Filtrar personajes por tier');
  const buttons={};
  for(const [key,label] of [['normal','Normal'],['locura','Locura']]){
    const b=el('button','',label);b.type='button';buttons[key]=b;
    b.addEventListener('click',()=>{mode=key;filter='all';render();});tabs.append(b);
  }
  root.append(tabs,title,nav,results);
  function render(){
    const tiers=mode==='normal'?(typeof WAVE_DPS_TIERS!=='undefined'?WAVE_DPS_TIERS:[]):(typeof WAVE_LOCURA_TIERS!=='undefined'?WAVE_LOCURA_TIERS:[]);
    const groups=grades.map(tier=>({tier,units:tiers.filter(g=>g.tier===tier).flatMap(g=>g.units)})).filter(g=>g.units.length);
    title.textContent=mode==='normal'?'Dificultad normal':'Locura';
    for(const [k,b] of Object.entries(buttons))b.setAttribute('aria-pressed',String(mode===k));
    nav.replaceChildren();results.replaceChildren();
    const total=groups.reduce((n,g)=>n+g.units.length,0);
    for(const [tier,count] of [['all',total],...groups.map(g=>[g.tier,g.units.length])]){
      const b=el('button','',tier==='all'?'Todos':'Tier '+tier);b.type='button';
      b.setAttribute('aria-pressed',String(filter===tier));b.append(el('span','',count+' personajes'));
      b.addEventListener('click',()=>{filter=tier;render();nav.querySelector('[aria-pressed="true"]')?.focus();});nav.append(b);
    }
    for(const g of groups){
      if(filter!=='all'&&filter!==g.tier)continue;
      const grid=el('div','wave-tier-grid');
      for(const unit of g.units){
        const u=WAVE_REVIEW_UNITS.find(x=>x.name===unit.name);
        const card=el('article','wave-unit-card'),img=el('img','wave-unit-portrait'),body=el('div');
        img.src=u?.image||unit.image;img.alt='';img.loading='lazy';img.decoding='async';
        body.append(el('h4','',unit.name));
        if(u?.[mode]?.waveRange)body.append(el('span','wave-review-range','Olas '+u[mode].waveRange.replace('–Locura',' · Locura')));
        body.append(el('p','',u?.[mode]?.description||'Sin descripción disponible para esta dificultad.'));
        card.append(img,body);grid.append(card);
      }
      results.append(grid);
    }
  }
  render();
})();
