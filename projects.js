'use strict';
const filterbar = document.querySelector('.filterbar');
const input = document.querySelector('input[type="search"]');
const categories = [...document.querySelectorAll('.category')];
const entries = [...document.querySelectorAll('.project-row')];
const count = document.querySelector('#count');
const reset = document.querySelector('#reset');
const empty = document.querySelector('.empty');
const simplify = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const index = entries.map(el => simplify(el.textContent));
filterbar.hidden = false;
let selected = 'All';
function filter() {
  const terms=simplify(input.value).split(/\s+/).filter(Boolean);
  let n=0;
  entries.forEach((el,i) => {
    const match = (selected==='All'||el.dataset.category===selected) && terms.every(term=>index[i].includes(term));
    el.hidden=!match;
    if (match) n++;
  });
  categories.forEach(btn => btn.setAttribute('aria-pressed',String(btn.textContent===selected)));
  count.textContent=n+' '+(n===1?'project':'projects');
  reset.hidden=!terms.length && selected==='All';
  empty.hidden=n>0;
}
function clearAnchor(){
  if (location.hash) history.replaceState(null,'',location.pathname+location.search);
}
function clearFilters() {
  selected='All';
  input.value='';
  filter();
}
input.addEventListener('input',()=>{clearAnchor();filter()});
categories.forEach(btn=>btn.addEventListener('click',()=>{
  clearAnchor();
  selected=btn.textContent;
  filter();
}));
reset.addEventListener('click',()=>{clearAnchor();clearFilters();input.focus()});
function showProject() {
  const row = entries.find(r=>'#'+r.id===location.hash);
  if(!row) return;
  clearFilters();
  row.open=true;
  requestAnimationFrame(()=>row.scrollIntoView({block:'start',behavior:'instant'}));
}
entries.forEach(row=>row.addEventListener('toggle',()=>{
  if(!row.open && location.hash==='#'+row.id) clearAnchor();
}));
window.addEventListener('hashchange',showProject);
window.addEventListener('pageshow',filter);
filter();
showProject();
