const filters=[...document.querySelectorAll('.filter')], search=document.querySelector('#search'), empty=document.querySelector('#empty');
let selected='all';
const normalize=value=>value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function render(){const cards=[...document.querySelectorAll('.character')];let count=0;cards.forEach(card=>{card.hidden=(selected!=='all'&&card.dataset.realm!==selected)||!normalize(card.dataset.name).includes(normalize(search.value));if(!card.hidden)count++});empty.hidden=count>0;empty.querySelector('p').textContent=cards.length?'No encontramos despertadores con esos filtros.':'Las primeras guías de personajes llegarán con esta nueva etapa.';}
filters.forEach(button=>button.addEventListener('click',()=>{selected=button.dataset.filter;filters.forEach(item=>{item.classList.toggle('active',item===button);item.setAttribute('aria-pressed',String(item===button))});render()}));
search.addEventListener('input',render);
