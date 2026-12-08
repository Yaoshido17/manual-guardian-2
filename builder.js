(() => {
  'use strict';
  const catalog=BUILDER_CATALOG;
  const recommendations=typeof BUILDER_RECOMMENDATIONS!=='undefined'?BUILDER_RECOMMENDATIONS:{};
  const teamRecommendations=typeof BUILDER_TEAM_RECOMMENDATIONS!=='undefined'?BUILDER_TEAM_RECOMMENDATIONS:{};
  const covenantInformation=typeof BUILDER_COVENANT_INFO!=='undefined'?BUILDER_COVENANT_INFO:{};
  const labels={characters:'Despertadores',wheels:'Ruedas',covenants:'Pactos',posses:'Poses'};
  const singular={characters:'Despertador',wheels:'Rueda',covenants:'Pacto',posses:'Pose'};
  const realms={chaos:'Caos',aequor:'Aequor',caro:'Caro',ultra:'Ultra'};
  const characterRealmEmblems={chaos:'Personajes Caos.png',aequor:'Personajes Aequors.png',caro:'Personajes Caro.png',ultra:'Personajes Ultra.png'};
  const teamRealmEmblems={chaos:'Reino Caos.png',aequor:'Reino Aequor.png',caro:'Reino Caro.png',ultra:'Reino Ultra.png'};
  const combinedRealmEmblems={'aequor|caro':'Aequor-Caro.png','aequor|chaos':'Caos-Aequor.png','aequor|ultra':'Aequor-Ultra.png','caro|chaos':'Caos-Caro.png','caro|ultra':'Ultra-Caro.png','chaos|ultra':'Caos-Ultra.png'};
  const realmEmblemUrl=file=>'assets/realm-icons/'+encodeURIComponent(file);
  function teamRealmEmblem(){const groups=[...new Set(current().slots.map(slot=>slot.character?itemOf('characters',slot.character)?.group:'').filter(Boolean))].sort();if(groups.length===1)return {file:teamRealmEmblems[groups[0]],label:realms[groups[0]]||groups[0]};if(groups.length===2){const file=combinedRealmEmblems[groups.join('|')];return file?{file,label:groups.map(group=>realms[group]||group).join(' + ')}:null}return null}
  const cacheKey='guardian-ii-builder-v1';
  const idleMotionKey='guardian-ii-idle-motion';
  const $=id=>document.getElementById(id);
  const index=Object.fromEntries(Object.entries(catalog).map(([kind,items])=>[kind,new Map(items.map(item=>[item.file,item]))]));
  const itemOf=(kind,id)=>index[kind].get(id);
  const text=(tag,value,cls)=>{const el=document.createElement(tag);el.textContent=value;if(cls)el.className=cls;return el};
  const button=(label,callback,cls='filter')=>{const b=text('button',label,cls);b.type='button';b.addEventListener('click',callback);return b};
  const emptySlot=()=>({character:'',wheels:['',''],covenant:'',level:60,exalt:0});
  const emptyTeam=n=>({name:'Equipo '+n,posse:'',slots:Array.from({length:4},emptySlot)});
  const validId=(type,value)=>typeof value==='string'&&index[type].has(value)?value:'';
  const bounded=(value,min,max,fallback)=>Number.isInteger(Number(value))?Math.min(max,Math.max(min,Number(value))):fallback;
  function clean(raw){if(!raw||!Array.isArray(raw.teams))throw new Error('Formato no válido');const teams=raw.teams.slice(0,10).map((t,i)=>({name:String(t?.name||'Equipo '+(i+1)).slice(0,45),posse:validId('posses',t?.posse),slots:Array.from({length:4},(_,j)=>{const s=t?.slots?.[j]||{},wheels=[validId('wheels',s.wheels?.[0]),validId('wheels',s.wheels?.[1])];if(wheels[0]&&wheels[0]===wheels[1])wheels[1]='';return {character:validId('characters',s.character),wheels,covenant:validId('covenants',s.covenant),level:bounded(s.level,1,90,60),exalt:bounded(s.exalt,0,12,0)}})}));if(!teams.length)throw new Error('No hay equipos');return {teams,active:bounded(raw.active,0,teams.length-1,0)}}
  let state={teams:[emptyTeam(1)],active:0};
  try{const raw=localStorage.getItem(cacheKey);if(raw)state=clean(JSON.parse(raw))}catch{}
  let kind='characters',group='all',target={type:'characters',slot:0,index:0},timer;
  const catalogRoot=$('catalog-items');
  const catalogDialog=$('catalog-dialog');
  const covenantInfoDialog=$('covenant-info-dialog');
  const catalogMessage=$('catalog-message');
  const catalogView={key:'',kind:'characters',items:[],grid:null,rows:new Map(),columns:0,stride:0,cardHeight:0,focusIndex:0,dragIndex:-1,frame:0,near:typeof IntersectionObserver!=='function',recommendationRank:new Map()};
  let tabsKey='',teamsKey='',posseKey='';
  const slotCards=[];
  let animateIdles=true;
  try{const preference=localStorage.getItem(idleMotionKey);animateIdles=preference==='static'?false:preference==='animated'?true:!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}catch{}
  // El catálogo no da a cada imagen una dirección hasta que entra en la zona visible.
  const catalogImages=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    for(const entry of entries){if(!entry.isIntersecting)continue;const img=entry.target;catalogImages.unobserve(img);if(img.isConnected&&img.dataset.src){img.src=img.dataset.src;delete img.dataset.src}}
  },{rootMargin:'100px 0px'}):null;
  const idleImages=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    for(const entry of entries){if(!entry.isIntersecting)continue;const img=entry.target;idleImages.unobserve(img);if(img.isConnected&&img.dataset.src){img.src=img.dataset.src;delete img.dataset.src}}
  },{rootMargin:'180px 0px'}):null;
  const current=()=>state.teams[state.active];
  function resetTarget(slot=0){kind='characters';group='all';target={type:'characters',slot,index:0};$('catalog-search').value=''}
  function status(message){$('build-status').textContent=message;catalogMessage.textContent=catalogDialog.open?message:'';clearTimeout(timer);timer=setTimeout(()=>{$('build-status').textContent='';catalogMessage.textContent=''},2500)}
  function save(){try{localStorage.setItem(cacheKey,JSON.stringify(state));status('Guardado')}catch{status('Guardado local no disponible')}}
  function picture(item,catalogOnly=false){const img=document.createElement('img');const src='assets/builder/'+item.file;img.alt=item.name;img.loading=catalogOnly&&catalogImages?'eager':'lazy';img.decoding='async';img.addEventListener('error',()=>img.parentElement?.classList.add('asset-missing'));if(catalogOnly&&catalogImages){img.dataset.src=src;catalogImages.observe(img)}else img.src=src;return img}
  function freezeIdleImage(media){if(animateIdles||!media.isConnected||!media.naturalWidth)return;const maxSize=640,scale=Math.min(1,maxSize/media.naturalWidth,maxSize/media.naturalHeight),canvas=document.createElement('canvas');canvas.className=media.className;canvas.width=Math.max(1,Math.round(media.naturalWidth*scale));canvas.height=Math.max(1,Math.round(media.naturalHeight*scale));canvas.setAttribute('aria-hidden','true');const context=canvas.getContext('2d',{alpha:true});if(!context)return;try{context.drawImage(media,0,0,canvas.width,canvas.height);media.replaceWith(canvas)}catch{}}
  function idlePicture(item){const file=window.BUILDER_IDLE_FILES?.[item.file];if(!file)return null;const video=/\.webm$/i.test(file),media=document.createElement(video?'video':'img');media.className='idle-art';media.setAttribute('aria-hidden','true');if(video){media.autoplay=animateIdles;media.loop=animateIdles;media.muted=true;media.playsInline=true;media.preload=animateIdles?'none':'auto';media.tabIndex=-1;if(!animateIdles)media.addEventListener('loadeddata',()=>media.pause(),{once:true})}else{media.alt='';media.loading='lazy';media.decoding='async';if(!animateIdles)media.addEventListener('load',()=>freezeIdleImage(media),{once:true})}const src='assets/idles/stand-by/'+encodeURIComponent(file);if(idleImages){media.dataset.src=src;idleImages.observe(media)}else media.src=src;return media}
  function activeTarget(type,slot=-1,wheel=0){return target.type===type&&target.slot===slot&&(type!=='wheels'||target.index===wheel)}
  function setTarget(type,slot=-1,wheel=0){const wasOpen=catalogDialog.open;target={type,slot,index:wheel};if(kind!==type){kind=type;group='all';$('catalog-search').value='';catalogMessage.textContent=''}render();catalogView.near=true;if(!wasOpen){catalogMessage.textContent='';catalogDialog.showModal()}requestAnimationFrame(()=>{queueCatalogWindow();if(!wasOpen)$('catalog-search').focus({preventScroll:true})})}
  function assign(type,id,slot=target.slot,wheel=target.index,advance=false){if(type==='posses'){current().posse=id}else{if(slot<0||slot>3)slot=current().slots.findIndex(s=>!s.character);if(slot<0)slot=0;const member=current().slots[slot];if(type==='characters'){if(id&&current().slots.some((other,i)=>i!==slot&&other.character===id)){status('Ese despertador ya está en este equipo');return false;}const chosen=itemOf('characters',id);const usedRealms=new Set(current().slots.map((other,i)=>i!==slot&&other.character?itemOf('characters',other.character)?.group:'').filter(Boolean));if(id&&chosen&&!usedRealms.has(chosen.group)&&usedRealms.size>=2){status('El equipo ya tiene dos reinos distintos. Elige un personaje de esos reinos.');return false;}member.character=id;if(!id){current().slots[slot]=emptySlot()}else if(advance){target={type,slot:nextCharacterSlot(),index:0}}}else if(type==='wheels'){const wheelIndex=wheel===1?1:0,otherIndex=1-wheelIndex;if(id&&member.wheels[otherIndex]===id){status('Este personaje no puede equipar la misma rueda dos veces');return false;}member.wheels[wheelIndex]=id}else if(type==='covenants'){member.covenant=id}}save();render();return true}
  function nextCharacterSlot(){const i=current().slots.findIndex(s=>!s.character);return i===-1?0:i}
  function choose(item){if(kind==='characters'&&target.slot<0)target.slot=nextCharacterSlot();if(kind!=='posses'&&target.slot<0)target.slot=0;if(!assign(kind,item?.file||'',target.slot,target.index,true))return;catalogDialog.close()}
  function dropTarget(el,type,slot=-1,wheel=0){el.addEventListener('dragover',e=>{e.preventDefault();el.classList.add('drag-over')});el.addEventListener('dragleave',()=>el.classList.remove('drag-over'));el.addEventListener('drop',e=>{e.preventDefault();e.stopPropagation();el.classList.remove('drag-over');try{const data=JSON.parse(e.dataTransfer.getData('application/x-guardian-item'));if(data.kind!==type||!validId(type,data.file))return;target={type,slot,index:wheel};assign(type,data.file,slot,wheel)}catch{}})}
  function renderTeams(){
    const selectedRealms=current().slots.map(slot=>slot.character?itemOf('characters',slot.character)?.group:'').filter(Boolean);const key=JSON.stringify([state.active,state.teams.map(team=>team.name),selectedRealms]);$('team-name').value=current().name;const emblem=teamRealmEmblem(),teamIcon=$('team-realm-icon');if(emblem){const src=realmEmblemUrl(emblem.file);if(teamIcon.getAttribute('src')!==src)teamIcon.src=src;teamIcon.alt='Reinos del equipo: '+emblem.label;teamIcon.title=emblem.label;teamIcon.hidden=false;teamIcon.classList.toggle('is-dual',emblem.label.includes(' + '))}else{teamIcon.removeAttribute('src');teamIcon.alt='';teamIcon.title='';teamIcon.hidden=true;teamIcon.classList.remove('is-dual')}
    if(key===teamsKey)return;teamsKey=key;
    const root=$('teams');root.replaceChildren();state.teams.forEach((team,i)=>{const b=button(team.name,()=>{state.active=i;resetTarget(nextCharacterSlot());save();render()});b.dataset.focusKey='team-'+i;b.classList.toggle('active',i===state.active);b.setAttribute('aria-pressed',String(i===state.active));root.append(b)});
    const add=button('+ Equipo',()=>{if(state.teams.length>=10)return;state.teams.push(emptyTeam(state.teams.length+1));state.active=state.teams.length-1;resetTarget();save();render()});add.dataset.focusKey='team-add';add.disabled=state.teams.length>=10;root.append(add);$('delete-team').disabled=state.teams.length===1;
  }
  function renderPosse(){
    const key=current().posse+'\n'+activeTarget('posses');if(key===posseKey)return;posseKey=key;
    const root=$('posse-target');root.replaceChildren();root.classList.toggle('target-active',activeTarget('posses'));const item=itemOf('posses',current().posse);const b=button('',()=>setTarget('posses'),'posse-select');b.dataset.focusKey='posse-select';b.append(item?picture(item):text('span','◇','posse-placeholder'));
    const label=document.createElement('span');label.append(text('small','Poses del equipo'),text('strong',item?.name||'Seleccionar pose'));b.append(label);root.append(b);
    if(item){const clear=button('Quitar',()=>assign('posses',''),'filter');clear.dataset.focusKey='posse-clear';root.append(clear)}
    root.ondragover=e=>{e.preventDefault();root.classList.add('drag-over')};root.ondragleave=()=>root.classList.remove('drag-over');root.ondrop=e=>{e.preventDefault();root.classList.remove('drag-over');try{const data=JSON.parse(e.dataTransfer.getData('application/x-guardian-item'));if(data.kind==='posses'&&validId(data.kind,data.file))assign('posses',data.file)}catch{}};
  }
  function gear(type,id,slot,wheel=0){const item=itemOf(type,id);const b=button('',()=>setTarget(type,slot,wheel),'gear-button'+(type==='covenants'?' covenant':''));if(item)b.classList.add('has-item');b.dataset.focusKey=type+'-'+slot+'-'+wheel;if(activeTarget(type,slot,wheel))b.classList.add('target-active');b.setAttribute('aria-label',item?.name||'Seleccionar '+singular[type]+(type==='wheels'?' '+(wheel+1):''));b.title=item?.name||singular[type];b.append(item?picture(item):text('span','+','plus'),text('span',item?.name||singular[type]+(type==='wheels'?' '+(wheel+1):'')));dropTarget(b,type,slot,wheel);return b}
  function gearPanels(slot,i){const root=document.createElement('div');root.className='builder-gear';const wheels=document.createElement('section');wheels.className='gear-panel wheel-panel';wheels.append(text('div',itemOf('wheels',slot.wheels[0])?.name||'Ruedas','gear-panel-title'));const first=document.createElement('div');first.className='wheel-options';first.append(gear('wheels',slot.wheels[0],i,0));wheels.append(first);const pact=document.createElement('section');pact.className='gear-panel pact-panel';pact.append(text('div',itemOf('wheels',slot.wheels[1])?.name||'Pacto','gear-panel-title'));const second=document.createElement('div');second.className='wheel-options';second.append(gear('wheels',slot.wheels[1],i,1));pact.append(second);root.append(wheels,pact);return root}
  function selectField(label,value,values,onChange,key){const wrap=text('label',label);const field=document.createElement('select');field.dataset.focusKey=key;field.setAttribute('aria-label',label);values.forEach(v=>{const o=text('option',String(v));o.value=v;field.append(o)});field.value=value;field.addEventListener('change',()=>onChange(Number(field.value)));wrap.append(field);return wrap}
  function renderSlots(){
    const root=$('slots');current().slots.forEach((slot,i)=>{
      const selected=target.slot===i&&target.type!=='posses',key=JSON.stringify([slot,selected?target:null]);const previous=slotCards[i];
      if(previous?.slot===slot&&previous.key===key)return;
      const item=itemOf('characters',slot.character);const card=document.createElement('article');card.className='builder-slot'+(selected?' selected':'');if(item?.group)card.dataset.realm=item.group;
      const head=document.createElement('div');head.className='slot-heading';head.append(text('span',String(i+1).padStart(2,'0'),'slot-number'));if(item){const identity=document.createElement('span');identity.className='slot-identity';identity.append(text('small',(realms[item.group]||item.group||'').toUpperCase()),text('strong',item.name));head.append(identity)}else head.append(text('span','Selecciona un personaje','slot-prompt'));if(item){const remove=button('×',()=>assign('characters','',i),'slot-remove');remove.dataset.focusKey='character-clear-'+i;remove.setAttribute('aria-label','Quitar despertador de la posición '+(i+1));head.append(remove)}card.append(head);
      const portrait=button('',()=>setTarget('characters',i),'builder-portrait');portrait.dataset.focusKey='character-'+i;portrait.setAttribute('aria-label',item?.name||'Seleccionar despertador '+(i+1));if(activeTarget('characters',i))portrait.classList.add('target-active');
      if(item){const idle=idlePicture(item);if(idle){portrait.classList.add('has-idle');const fallback=picture(item);fallback.alt='';fallback.setAttribute('aria-hidden','true');idle.addEventListener('error',()=>{portrait.classList.remove('has-idle');portrait.prepend(fallback)},{once:true});portrait.append(idle);const inset=document.createElement('span');inset.className='builder-idle-portrait';const thumb=picture(item);thumb.alt='';thumb.setAttribute('aria-hidden','true');inset.append(thumb);portrait.append(inset)}else portrait.append(picture(item));portrait.append(text('span',item.name,'portrait-label'));const emblemFile=characterRealmEmblems[item.group];if(emblemFile){const emblem=document.createElement('img');emblem.className='builder-realm-badge';emblem.src=realmEmblemUrl(emblemFile);emblem.alt='';emblem.setAttribute('aria-hidden','true');emblem.addEventListener('error',()=>emblem.remove(),{once:true});portrait.append(emblem)}}else{const p=text('span','','empty-label');p.append(text('span','+','empty-icon'),text('span','Despertador'));portrait.append(p)}dropTarget(portrait,'characters',i);const stage=document.createElement('div');stage.className='slot-stage';stage.append(portrait,gear('covenants',slot.covenant,i));card.append(stage);
      const level=document.createElement('div');level.className='slot-level';level.append(selectField('Nivel',slot.level,Array.from({length:90},(_,x)=>x+1),v=>{slot.level=v;save()},'level-'+i),selectField('E+',slot.exalt,Array.from({length:13},(_,x)=>x),v=>{slot.exalt=v;save()},'exalt-'+i));card.append(level);
      card.append(gearPanels(slot,i));
      if(previous)previous.element.replaceWith(card);else root.append(card);slotCards[i]={slot,key,element:card};
    });
  }
  const normalize=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const personKey=value=>normalize(String(value||'')).replace(/[^a-z0-9]/g,'');
  const personAliases={gdoll:'Doll: Inferno',gtulu:'Tulu: Godking',gramona:'Ramona: Timeworn',graomna:'Ramona: Timeworn',glotan:'Lotan: Cetarchon',gogier:'Ogier: Oathbound',gmurphy:'Murphy: Fauxborn',ghelot:'Helot: Catena',catena:'Helot: Catena',corpo:'Corposant',uv:'Uvhash',uvash:'Uvhash',uvhash:'Uv',nym:'Nymphaea',kathi:'Kathigu-Ra',clemen:'Clementine',jenki:'Jenkin',jenkins:'Jenkin',mouchett:'Mouchette',goliat:'Goliath',doresaint:'Doresain',agripa:'Agrippa',daff:'Daffodil'};
  const teamRecommendationsByKey=new Map(Object.entries(teamRecommendations).map(([name,teams])=>[personKey(name),teams]));
  function findTeamMember(name){const key=personKey(name),canonical=personAliases[key]||name,canonicalKey=personKey(canonical);return catalog.characters.find(item=>[item.name,item.spanishName,item.originalName].some(alias=>personKey(alias)===canonicalKey))||null}
  function recommendedTeamIssue(team){if(!Array.isArray(team)||team.length!==4)return 'La recomendación no contiene cuatro personajes.';const members=team.map(findTeamMember);if(members.some(member=>!member))return 'Falta una imagen de personaje para esta recomendación.';if(new Set(members.map(member=>member.file)).size!==4)return 'Esta recomendación repite un personaje y no se puede aplicar.';if(new Set(members.map(member=>member.group).filter(Boolean)).size>2)return 'Esta recomendación supera el límite de dos reinos.';return ''}
  function applyRecommendedTeam(team){const issue=recommendedTeamIssue(team);if(issue){status(issue);return}const members=team.map(findTeamMember),previousByCharacter=new Map(current().slots.filter(slot=>slot.character).map(slot=>[slot.character,slot]));current().slots=members.map(member=>{const previous=previousByCharacter.get(member.file);return previous?{...previous,wheels:[...previous.wheels]}:{...emptySlot(),character:member.file}});resetTarget(0);save();render();status('Equipo recomendado aplicado')}
  function renderTeamRecommendations(){
    const root=$('team-recommendations'),first=itemOf('characters',current().slots[0]?.character),keys=first?[first.name,first.spanishName].map(personKey):[],teams=keys.map(key=>teamRecommendationsByKey.get(personAliases[key]?personKey(personAliases[key]):key)).find(Boolean);
    root.replaceChildren();root.hidden=!first||!teams?.length;if(root.hidden)return;
    root.append(text('div','Equipos recomendados','kicker'),text('h2','Para '+first.name,'team-recommendations-title'),text('p','Haz clic en una formación para colocarla en el equipo activo.','team-recommendations-help'));
    const grid=document.createElement('div');grid.className='team-recommendations-grid';
    teams.forEach((team,index)=>{const issue=recommendedTeamIssue(team),card=document.createElement('article');card.className='recommended-team'+(issue?' is-unavailable':'');card.setAttribute('role','button');card.setAttribute('tabindex','0');card.setAttribute('aria-label',issue?'Equipo '+(index+1)+'. No disponible: '+issue:'Aplicar equipo recomendado '+(index+1));if(issue)card.setAttribute('aria-disabled','true');else card.title='Haz clic para aplicar este equipo';const activate=()=>issue?status(issue):applyRecommendedTeam(team);card.addEventListener('click',activate);card.addEventListener('keydown',event=>{if(event.key!=='Enter'&&event.key!==' ')return;event.preventDefault();activate()});card.append(text('h3','Equipo '+(index+1)));if(issue)card.append(text('span',issue,'recommended-team-issue'));const members=document.createElement('div');members.className='recommended-team-members';team.forEach(name=>{const member=findTeamMember(name),tile=document.createElement('div');tile.className='recommended-team-member';if(member){const img=picture(member);img.alt=member.name;tile.append(img,text('span',member.name))}else tile.append(text('span',name,'recommended-team-missing'));members.append(tile)});card.append(members);grid.append(card)});
    root.append(grid);
  }
  function openCovenantInfo(item){const info=covenantInformation[item.file],root=$('covenant-info-content');$('covenant-info-title').textContent=item.name;root.replaceChildren();if(!info){root.append(text('p','Aún no hay información disponible para este pacto.','covenant-info-unavailable'))}else{[['Conjunto de 3 piezas',info.threePiece],['Conjunto de 6 piezas',info.sixPiece],['Dónde se obtiene',info.location]].forEach(([heading,description])=>{const section=document.createElement('section');section.className='covenant-info-section';section.append(text('h3',heading),text('p',description));root.append(section)})}covenantInfoDialog.showModal()}
  function catalogItem(index){
    const item=catalogView.items[index],type=catalogView.kind;
    const recommendationRank=catalogView.recommendationRank.get(item.file);
    const recommended=recommendationRank!==undefined;
    const recommendationLabel=recommended?' · Recomendado '+(recommendationRank+1):'';
    const b=button('',()=>choose(item),'builder-item'+(recommended?' is-recommended':''));b.draggable=true;b.dataset.catalogIndex=index;b.title=item.name+recommendationLabel;
    b.tabIndex=-1;b.setAttribute('aria-label','Seleccionar '+item.name+(item.group?', '+(realms[item.group]||item.group):'')+recommendationLabel);
    b.addEventListener('dragstart',e=>{catalogView.dragIndex=index;e.dataTransfer.setData('application/x-guardian-item',JSON.stringify({kind:type,file:item.file}));e.dataTransfer.effectAllowed='copy'});
    b.addEventListener('dragend',()=>{catalogView.dragIndex=-1;queueCatalogWindow()});
    b.addEventListener('focus',()=>{catalogView.focusIndex=index;updateCatalogTabStops()});
    b.append(picture(item,true));if(recommended)b.append(text('span','★','builder-recommendation-star'));const label=text('span','','builder-item-text');label.append(text('span',item.name,'builder-item-name'));
    if(item.group)label.append(text('small',realms[item.group]||item.group));b.append(label);
    if(type!=='covenants')return b;
    const shell=document.createElement('div');shell.className='builder-item-shell';shell.append(b);
    const info=button('i',event=>{event.preventDefault();event.stopPropagation();openCovenantInfo(item)},'covenant-info-button');info.setAttribute('aria-label','Información de '+item.name);info.title='Ver información del pacto';shell.append(info);return shell;
  }
  function releaseRow(row){if(catalogImages)row.querySelectorAll('img[data-src]').forEach(img=>catalogImages.unobserve(img));row.remove()}
  function clearRows(){for(const row of catalogView.rows.values())releaseRow(row);catalogView.rows.clear()}
  function updateCatalogTabStops(){for(const row of catalogView.rows.values())row.querySelectorAll('.builder-item').forEach(b=>{b.tabIndex=Number(b.dataset.catalogIndex)===catalogView.focusIndex?0:-1})}
  function catalogButton(index){return catalogView.rows.get(Math.floor(index/catalogView.columns))?.querySelector('[data-catalog-index="'+index+'"]')}
  function activeCatalogIndex(){const b=document.activeElement?.closest?.('.builder-item[data-catalog-index]');return b&&catalogRoot.contains(b)?Number(b.dataset.catalogIndex):-1}
  function mountRow(number){
    const {columns,items,grid}=catalogView;const row=document.createElement('div');row.className='builder-catalog-row';row.setAttribute('role','row');row.setAttribute('aria-rowindex',String(number+1));
    for(let i=number*columns;i<Math.min(items.length,(number+1)*columns);i++){
      const cell=document.createElement('div');cell.className='builder-catalog-cell';cell.setAttribute('role','gridcell');cell.setAttribute('aria-colindex',String(i%columns+1));cell.append(catalogItem(i));row.append(cell);
    }
    row.style.top=number*catalogView.stride+'px';
    const higher=[...catalogView.rows.keys()].filter(key=>key>number).sort((a,b)=>a-b)[0];grid.insertBefore(row,catalogView.rows.get(higher)||null);catalogView.rows.set(number,row);
  }
  function updateCatalogWindow(requestedFocus=-1){
    const {grid,items}=catalogView;if(!grid||!items.length||!catalogRoot.clientHeight)return;
    const active=activeCatalogIndex(),style=getComputedStyle(catalogRoot);
    const gap=Number.parseFloat(style.getPropertyValue('--catalog-gap'))||10,labelHeight=Number.parseFloat(style.getPropertyValue('--catalog-label-height'))||72;
    const minCard=Number.parseFloat(style.getPropertyValue('--catalog-min-card-width'))||126,maxColumns=Number.parseInt(style.getPropertyValue('--catalog-max-columns'),10)||3;
    const width=grid.clientWidth;if(!width)return;
    const columns=Math.max(1,Math.min(maxColumns,Math.floor((width+gap)/(minCard+gap))));
    const cardWidth=(width-gap*(columns-1))/columns;
    const imageRatio=catalogView.kind==='wheels'?872/430:1;
    const imageHeight=Math.max(58,Math.min(catalogView.kind==='characters'?94:160,Math.floor((cardWidth-2)*imageRatio))),cardHeight=imageHeight+labelHeight+2,stride=cardHeight+gap;
    const oldColumns=catalogView.columns,oldStride=catalogView.stride,oldScroll=catalogRoot.scrollTop,oldTop=grid.offsetTop;
    const geometryChanged=columns!==oldColumns||stride!==oldStride;
    if(columns!==oldColumns)clearRows();
    catalogView.columns=columns;catalogView.stride=stride;catalogView.cardHeight=cardHeight;
    const rowCount=Math.ceil(items.length/columns);
    if(geometryChanged){
      grid.style.setProperty('--catalog-columns',String(columns));grid.style.setProperty('--catalog-image-height',imageHeight+'px');grid.style.setProperty('--catalog-card-height',cardHeight+'px');
      grid.style.height=Math.max(0,rowCount*stride-gap)+'px';grid.setAttribute('aria-rowcount',String(rowCount));grid.setAttribute('aria-colcount',String(columns));
      if(oldColumns&&oldStride&&oldScroll>oldTop){const oldRow=Math.floor((oldScroll-oldTop)/oldStride),offset=(oldScroll-oldTop)%oldStride;const newRow=Math.floor(oldRow*oldColumns/columns);catalogRoot.scrollTop=grid.offsetTop+newRow*stride+Math.round(offset*stride/oldStride)}
      for(const [number,row] of catalogView.rows)row.style.top=number*stride+'px';
    }
    if(!catalogView.near&&active<0&&catalogView.dragIndex<0&&requestedFocus<0){clearRows();grid.tabIndex=0;return}
    grid.tabIndex=-1;
    const relativeTop=Math.max(0,catalogRoot.scrollTop-grid.offsetTop);
    const relativeBottom=Math.max(0,catalogRoot.scrollTop+catalogRoot.clientHeight-grid.offsetTop);
    const firstVisible=Math.min(rowCount-1,Math.floor(relativeTop/stride));
    const lastVisible=Math.min(rowCount-1,Math.max(firstVisible,Math.ceil(relativeBottom/stride)-1));
    const needed=new Set();for(let number=Math.max(0,firstVisible-1);number<=Math.min(rowCount-1,lastVisible+1);number++)needed.add(number);
    // Conserva una fila enfocada o arrastrada aun si el usuario desplaza la lista.
    if(active>=0)needed.add(Math.floor(active/columns));if(catalogView.dragIndex>=0)needed.add(Math.floor(catalogView.dragIndex/columns));
    if(requestedFocus>=0){catalogView.focusIndex=requestedFocus;needed.add(Math.floor(requestedFocus/columns))}
    else if(active>=0)catalogView.focusIndex=active;
    else if(catalogView.focusIndex<firstVisible*columns||catalogView.focusIndex>Math.min(items.length-1,(lastVisible+1)*columns-1))catalogView.focusIndex=firstVisible*columns;
    for(const [number,row] of catalogView.rows)if(!needed.has(number)){releaseRow(row);catalogView.rows.delete(number)}
    for(const number of [...needed].sort((a,b)=>a-b))if(!catalogView.rows.has(number))mountRow(number);
    updateCatalogTabStops();
    if(geometryChanged&&active>=0&&requestedFocus<0&&document.activeElement!==catalogButton(active))catalogButton(active)?.focus({preventScroll:true});
  }
  function queueCatalogWindow(){if(catalogView.frame)return;catalogView.frame=requestAnimationFrame(()=>{catalogView.frame=0;updateCatalogWindow()})}
  function focusCatalogIndex(index){
    const {grid,items,columns,stride,cardHeight}=catalogView;if(!grid||!items.length||!columns)return;
    index=Math.max(0,Math.min(items.length-1,index));const top=grid.offsetTop+Math.floor(index/columns)*stride,bottom=top+cardHeight;
    if(top<catalogRoot.scrollTop)catalogRoot.scrollTop=top;else if(bottom>catalogRoot.scrollTop+catalogRoot.clientHeight)catalogRoot.scrollTop=bottom-catalogRoot.clientHeight;
    updateCatalogWindow(index);catalogButton(index)?.focus({preventScroll:true});
  }
  catalogRoot.addEventListener('scroll',queueCatalogWindow,{passive:true});
  $('close-catalog').addEventListener('click',()=>catalogDialog.close());
  catalogDialog.addEventListener('click',e=>{if(e.target===catalogDialog)catalogDialog.close()});
  $('close-covenant-info').addEventListener('click',()=>covenantInfoDialog.close());
  covenantInfoDialog.addEventListener('click',e=>{if(e.target===covenantInfoDialog)covenantInfoDialog.close()});
  catalogRoot.addEventListener('focusout',queueCatalogWindow);
  if(typeof IntersectionObserver==='function')new IntersectionObserver(entries=>{catalogView.near=entries.some(entry=>entry.isIntersecting);queueCatalogWindow()},{rootMargin:'160px 0px'}).observe(catalogRoot);
  catalogRoot.addEventListener('keydown',e=>{
    const card=e.target.closest('.builder-item[data-catalog-index]');if(!card||!catalogRoot.contains(card))return;
    const index=Number(card.dataset.catalogIndex),columns=catalogView.columns;let next;
    switch(e.key){case 'ArrowLeft':next=index-1;break;case 'ArrowRight':next=index+1;break;case 'ArrowUp':next=index-columns;break;case 'ArrowDown':next=index+columns;break;case 'Home':next=0;break;case 'End':next=catalogView.items.length-1;break;case 'PageUp':next=index-Math.max(1,Math.floor(catalogRoot.clientHeight/catalogView.stride))*columns;break;case 'PageDown':next=index+Math.max(1,Math.floor(catalogRoot.clientHeight/catalogView.stride))*columns;break;default:return}
    e.preventDefault();focusCatalogIndex(next);
  });
  if(typeof ResizeObserver==='function')new ResizeObserver(queueCatalogWindow).observe(catalogRoot);else window.addEventListener('resize',queueCatalogWindow,{passive:true});
  function characterRealmsOutsideTarget(){const used=new Set();current().slots.forEach((slot,index)=>{if(index===target.slot||!slot.character)return;const realm=itemOf('characters',slot.character)?.group;if(realm)used.add(realm)});return used}
  function renderCatalog(){
    const query=normalize($('catalog-search').value.trim()),recommendationKind=kind==='wheels'?'wheels':'',character= recommendationKind&&target.slot>=0?itemOf('characters',current().slots[target.slot]?.character):null,recommendedFiles=character?(recommendations[character.file]?.[recommendationKind]||[]):[],recommendationRank=new Map(recommendedFiles.map((file,i)=>[file,i])),restrictedRealms=kind==='characters'?characterRealmsOutsideTarget():new Set(),realmLock=restrictedRealms.size>=2?[...restrictedRealms].sort().join('|'):'',key=[kind,group,query,target.slot,character?.file||'',realmLock].join('\n');if(key===catalogView.key)return;
    const items=catalog[kind].filter(item=>(group==='all'||item.group===group)&&(!realmLock||restrictedRealms.has(item.group))&&[item.name,item.originalName||'',item.spanishName||''].some(name=>normalize(name).includes(query)));
    items.sort((a,b)=>(recommendationRank.get(a.file)??Number.MAX_SAFE_INTEGER)-(recommendationRank.get(b.file)??Number.MAX_SAFE_INTEGER));
    const recommendationNote=$('catalog-recommendation-note');if(recommendationKind&&character){recommendationNote.hidden=false;recommendationNote.textContent=recommendedFiles.length?'Recomendaciones del Manual I para '+character.name+' · aparecen primero.':'La guía del Manual I no señala una recomendación específica de '+(recommendationKind==='wheels'?'ruedas':'pactos')+' para '+character.name+'.'}else{recommendationNote.hidden=true;recommendationNote.textContent=''}
    clearRows();catalogView.key=key;catalogView.kind=kind;catalogView.items=items;catalogView.recommendationRank=recommendationRank;catalogView.grid=null;catalogView.columns=0;catalogView.stride=0;catalogView.focusIndex=0;catalogView.dragIndex=-1;
    $('catalog-title').textContent=labels[kind];const realmRule=$('catalog-realm-rule');realmRule.hidden=kind!=='characters';realmRule.textContent=realmLock?'Reinos del equipo: '+[...restrictedRealms].sort().map(realm=>realms[realm]||realm).join(' y ')+'. Solo aparecen personajes de esos reinos.':'El equipo admite hasta 2 reinos distintos.';$('catalog-count').textContent=items.length+' de '+catalog[kind].length+' recursos';catalogRoot.dataset.kind=kind;catalogRoot.replaceChildren();catalogRoot.scrollTop=0;
    if(kind!=='characters')catalogRoot.append(button('Quitar selección',()=>choose(null),'builder-clear'));
    if(!items.length){catalogRoot.append(text('div','No encontramos recursos con ese filtro.','builder-empty'));return}
    const grid=document.createElement('div');grid.className='builder-catalog-grid';grid.setAttribute('role','grid');grid.setAttribute('aria-label',labels[kind]);grid.setAttribute('aria-describedby','catalog-keyboard-help');grid.tabIndex=0;
    grid.addEventListener('focus',e=>{if(e.target===grid)focusCatalogIndex(catalogView.focusIndex)});
    catalogRoot.append(grid);catalogView.grid=grid;updateCatalogWindow();
  }
  function renderTabs(){const allowedRealms=kind==='characters'?characterRealmsOutsideTarget():new Set();if(kind==='characters'&&allowedRealms.size>=2&&group!=='all'&&!allowedRealms.has(group))group='all';const realmLock=kind==='characters'&&allowedRealms.size>=2?[...allowedRealms].sort().join('|'):'';const key=[kind,group,realmLock].join('\n');if(key===tabsKey)return;tabsKey=key;const root=$('catalog-tabs');root.replaceChildren();Object.keys(labels).forEach(type=>{const b=button(labels[type],()=>setTarget(type,type==='posses'?-1:target.slot<0?nextCharacterSlot():target.slot));b.dataset.focusKey='catalog-tab-'+type;b.classList.toggle('active',type===kind);b.setAttribute('aria-pressed',String(type===kind));root.append(b)});const filters=$('catalog-filters');filters.replaceChildren();const realmFilters=Object.entries(realms).filter(([realm])=>!realmLock||allowedRealms.has(realm));const groups=[['all','Todos'],...(kind==='characters'?realmFilters:kind==='wheels'?[['SSR','SSR'],['SR','SR'],['R','R'],['Especial','Especial']]:[])];if(groups.length>1)groups.forEach(([key,label])=>{const b=button(label,()=>{group=key;const focus='catalog-filter-'+key;renderTabs();renderCatalog();restoreFocus(focus)});b.dataset.focusKey='catalog-filter-'+key;b.classList.toggle('active',group===key);b.setAttribute('aria-pressed',String(group===key));filters.append(b)})}
  function restoreFocus(key){if(!key)return;const active=document.activeElement;if(active?.dataset.focusKey===key)return;const nodes=[...document.querySelectorAll('[data-focus-key]')];let node=nodes.find(el=>el.dataset.focusKey===key&&!el.disabled);if(!node){const fallback=key==='posse-clear'?'posse-select':key.startsWith('character-clear-')?key.replace('character-clear-','character-'):key==='team-add'?'team-'+state.active:'';node=nodes.find(el=>el.dataset.focusKey===fallback)}node?.focus({preventScroll:true})}
  function render(){const focused=document.activeElement?.dataset.focusKey;renderTeams();renderPosse();renderSlots();renderTeamRecommendations();renderTabs();renderCatalog();restoreFocus(focused)}
  function refreshIdleMotion(){if(idleImages)document.querySelectorAll('#slots .idle-art[data-src]').forEach(media=>idleImages.unobserve(media));$('slots').replaceChildren();slotCards.length=0;renderSlots()}
  const idleMotionToggle=$('idle-motion-toggle');idleMotionToggle.checked=animateIdles;idleMotionToggle.addEventListener('change',()=>{animateIdles=idleMotionToggle.checked;try{localStorage.setItem(idleMotionKey,animateIdles?'animated':'static')}catch{}refreshIdleMotion();status(animateIdles?'Idles animados activados':'Idles estáticos activados')});
  $('catalog-search').addEventListener('input',renderCatalog);
  $('team-name').addEventListener('change',e=>{current().name=e.target.value.trim().slice(0,45)||'Equipo '+(state.active+1);save();renderTeams()});
  $('delete-team').addEventListener('click',()=>{if(state.teams.length<2||!confirm('¿Eliminar este equipo?'))return;state.teams.splice(state.active,1);state.active=Math.min(state.active,state.teams.length-1);resetTarget(nextCharacterSlot());save();render()});
  $('reset-build').addEventListener('click',()=>{if(!confirm('¿Vaciar este equipo?'))return;const n=current().name;state.teams[state.active]=emptyTeam(state.active+1);current().name=n;resetTarget();save();render()});
  $('export-build').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({version:1,...state},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='equipos-del-guardian.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status('Equipos exportados')});
  $('import-build').addEventListener('click',()=>$('import-file').click());
  $('import-file').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const imported=clean(JSON.parse(await file.text()));if(imported.teams.some(team=>new Set(team.slots.map(slot=>itemOf('characters',slot.character)?.group).filter(Boolean)).size>2)){status('El archivo contiene un equipo con más de dos reinos distintos');e.target.value='';return}if(confirm('¿Reemplazar tus equipos actuales por los del archivo?')){state=imported;resetTarget(nextCharacterSlot());save();render();status('Equipos importados')}}catch{status('El archivo no es válido')}e.target.value=''});
  render();
})();
