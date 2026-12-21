(() => {
  const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node;};
  function mount(root,tiers,level){
  if(!root||!tiers)return;
  const tabs=el('div','e3-tabs'),nav=el('nav','e3-nav'),results=el('div','e3-results');
  tabs.setAttribute('aria-label','Rol '+level);nav.setAttribute('aria-label','Filtrar por tier');
  let role='soportes',filter='all';
  const buttons={};
  for(const [key,label] of [['soportes','Soportes'],['tanques','Tanques']]){
    const b=el('button','',label);b.type='button';buttons[key]=b;
    b.onclick=()=>{role=key;filter='all';render();};tabs.append(b);
  }
  root.append(tabs,nav,results);
  function render(){
    for(const [key,b] of Object.entries(buttons))b.setAttribute('aria-pressed',String(key===role));
    const groups=tiers[role],total=groups.reduce((n,g)=>n+g.units.length,0);
    nav.replaceChildren();results.replaceChildren();
    for(const [tier,count] of [['all',total],...groups.map(g=>[g.tier,g.units.length])]){
      const b=el('button','', (tier==='all'?'Todos':'Tier '+tier)+' · '+count);
      b.type='button';b.setAttribute('aria-pressed',String(filter===tier));
      b.onclick=()=>{filter=tier;render();nav.querySelector('[aria-pressed="true"]')?.focus();};nav.append(b);
    }
    for(const group of groups){
      if(filter!=='all'&&filter!==group.tier)continue;
      const section=el('section','e3-group'),grid=el('div','e3-grid');
      section.dataset.tier=group.tier;section.append(el('h3','','Tier '+group.tier));
      for(const unit of group.units){
        const card=el('article','e3-card'),img=el('img','');
        img.src=unit.image;img.alt='';img.loading='lazy';img.decoding='async';
        card.append(img,el('strong','',unit.name));grid.append(card);
      }
      section.append(grid);results.append(section);
    }
  }
  render();
  }
  mount(document.querySelector('[data-e3-tiers]'),window.E3CharacterTiers,'E3');
  mount(document.querySelector('[data-e4-tiers]'),window.E4CharacterTiers,'E4+');
})();
