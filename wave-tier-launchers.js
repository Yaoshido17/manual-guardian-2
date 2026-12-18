(() => {
  'use strict';
  const review = typeof WAVE_REVIEW_UNITS !== 'undefined' ? WAVE_REVIEW_UNITS : [];
  const configs = [
    {id:'wave-dps', data:typeof WAVE_DPS_TIERS!=='undefined'?WAVE_DPS_TIERS:[], mode:'normal'},
    {id:'wave-locura', data:typeof WAVE_LOCURA_TIERS!=='undefined'?WAVE_LOCURA_TIERS:[], mode:'locura'},
    {id:'wave-soportes', data:typeof WAVE_SOPORTES_TIERS!=='undefined'?WAVE_SOPORTES_TIERS:[], mode:'normal'},
    {id:'wave-soportes-locura', data:typeof WAVE_SOPORTES_LOCURA_TIERS!=='undefined'?WAVE_SOPORTES_LOCURA_TIERS:[], mode:'locura'}
  ];
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  function cfgImage(record,unit,showDescriptions){ return record && (showDescriptions || record.image.endsWith('-review.png') || /tulu-(theophany|godking)\.png$/.test(record.image)) ? record.image : unit.image; }
  function mount(root,groups,mode,showDescriptions) {
    let filter='all';
    const nav=el('nav','wave-tier-nav');
    nav.setAttribute('aria-label','Filtrar personajes por tier');
    const results=el('div','wave-review-results');
    root.replaceChildren(nav,results);
    const total=groups.reduce((n,g)=>n+g.units.length,0);
    function render(){
      nav.replaceChildren();
      for(const [tier,count] of [['all',total],...groups.map(g=>[g.tier,g.units.length])]){
        const b=el('button','',tier==='all'?'Todos':'Tier '+tier);
        b.type='button';b.setAttribute('aria-pressed',String(filter===tier));
        b.append(el('span','',count+' personajes'));
        b.addEventListener('click',()=>{filter=tier;render();nav.querySelector('[aria-pressed="true"]')?.focus();});
        nav.append(b);
      }
      results.replaceChildren();
      for(const g of groups){
        if(filter!=='all'&&filter!==g.tier)continue;
        const section=el('section','wave-launcher-group');
        section.dataset.tier=g.tier;
        section.append(el('h3','wave-launcher-grade','Tier '+g.tier));
        const grid=el('div','wave-tier-grid');
        for(const u of g.units){
          const card=el('article','wave-unit-card');
          const img=el('img','wave-unit-portrait');
          const record=review.find(r=>r.name===u.name);
          img.src=cfgImage(record,u,showDescriptions);
          img.alt='';img.loading='lazy';img.decoding='async';
          const body=el('div');body.append(el('h4','',u.name));
          if(showDescriptions)body.append(el('p','',record?.[mode]?.description||'Sin descripción disponible para esta dificultad.'));
          card.append(img,body);grid.append(card);
        }
        section.append(grid);results.append(section);
      }
    }
    render();
  }
  for(const cfg of configs){
    const dialog=document.getElementById(cfg.id+'-dialog');
    const open=document.getElementById('open-'+cfg.id);
    const close=document.getElementById('close-'+cfg.id);
    const content=document.getElementById(cfg.id+'-content');
    if(!dialog||!open||!close||!content)continue;
    mount(content,cfg.data,cfg.mode,false);
    open.addEventListener('click',()=>dialog.showModal());
    close.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>open.focus());
    dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
  }
})();
