(() => {
  'use strict';
  const root=document.getElementById('wave-tier-review');
  if(!root||typeof WAVE_REVIEW_UNITS==='undefined')return;
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const grades=['SSS','SS','S','A','B','C','D','E','F'];
  let mode='normal',role='dps',filter='all';
  const tabs=el('div','wave-review-tabs'),roles=el('div','wave-review-tabs'),title=el('h2','wave-review-difficulty'),nav=el('nav','wave-tier-nav'),results=el('div','wave-review-results');
  tabs.setAttribute('aria-label','Dificultad');roles.setAttribute('aria-label','Rol');
  nav.setAttribute('aria-label','Filtrar personajes por tier');
  const modeButtons={},roleButtons={};
  for(const [key,label] of [['normal','Normal'],['locura','Locura']]){
    const b=el('button','',label);b.type='button';modeButtons[key]=b;
    b.addEventListener('click',()=>{mode=key;filter='all';render();});tabs.append(b);
  }
  for(const [key,label] of [['dps','DPS'],['soportes','Soportes']]){
    const b=el('button','',label);b.type='button';roleButtons[key]=b;
    b.addEventListener('click',()=>{role=key;filter='all';render();});roles.append(b);
  }
  root.append(tabs,roles,title,nav,results);
  function render(){
    const lists={
      normal:{dps:typeof WAVE_DPS_TIERS!=='undefined'?WAVE_DPS_TIERS:[],soportes:typeof WAVE_SOPORTES_TIERS!=='undefined'?WAVE_SOPORTES_TIERS:[]},
      locura:{dps:typeof WAVE_LOCURA_TIERS!=='undefined'?WAVE_LOCURA_TIERS:[],soportes:typeof WAVE_SOPORTES_LOCURA_TIERS!=='undefined'?WAVE_SOPORTES_LOCURA_TIERS:[]}
    };
    const tiers=lists[mode][role];
    const groups=grades.map(tier=>({tier,units:tiers.filter(g=>g.tier===tier).flatMap(g=>g.units)})).filter(g=>g.units.length);
    title.textContent=mode==='normal'?'Dificultad normal':'Locura';
    for(const [k,b] of Object.entries(modeButtons))b.setAttribute('aria-pressed',String(mode===k));
    for(const [k,b] of Object.entries(roleButtons))b.setAttribute('aria-pressed',String(role===k));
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
        const u=WAVE_REVIEW_UNITS.find(x=>x.name===(unit.name==='GMurphy'?'Murphy: Fauxborn':unit.name));
        const card=el('article','wave-unit-card'),img=el('img','wave-unit-portrait'),body=el('div');
        img.src=u?.image||unit.image;img.alt='';img.loading='lazy';img.decoding='async';
        body.append(el('h4','',unit.name));
        const roleDetails=u?.roleDescriptions?.[role];
        const details=roleDetails?.[mode]||roleDetails?.[mode==='normal'?'locura':'normal']||u?.[mode];
        if(details?.waveRange&&!(mode==='normal'&&details.waveRange==='A–Locura'&&!roleDetails?.normal?.waveRange))
          body.append(el('span','wave-review-range','Olas '+details.waveRange.replace('–Locura',' · Locura')));
        body.append(el('p','',details?.description||'Sin descripción disponible para esta dificultad.'));
        card.append(img,body);grid.append(card);
      }
      results.append(grid);
      if(g.tier==='F'){
        const notice=el('aside','wave-tier-f-notice');
        const message=role==='soportes'
          ?'Los soportes de Tier F no destacan por encima de los demás. Únicamente ofrecen alguna utilidad mediante su definitiva o alguna carta específica y, muchas veces, estorban mucho más de lo que aportan al equipo.'
          :'Todos los personajes de Tier F necesitan una inversión excesiva para funcionar. En Locura, cualquier personaje de Tier F, con suficiente inversión y acaparando los soportes meta, puede superar el contenido. Sin embargo, su rendimiento no se compara con el de los personajes situados en tiers superiores.';
        notice.append(el('strong','','Aviso · Tier F'),el('p','',message));
        results.append(notice);
      }
    }
  }
  render();
})();
