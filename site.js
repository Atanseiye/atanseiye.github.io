'use strict';
const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('shown',open);
}
menu.addEventListener('click', () => setMenu(!navigation.classList.contains('shown')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key === 'Escape' && navigation.classList.contains('shown')) {
    setMenu(false);
    menu.focus();
  }
});
const clock = document.querySelector('#time');
if (clock) {
  const format = new Intl.DateTimeFormat('en-GB', {timeZone:'Africa/Lagos', hour:'2-digit', minute:'2-digit'});
  const updateClock = () => { clock.textContent = format.format(new Date())+' WAT'; };
  updateClock();
  setInterval(updateClock, 15000);
}
const curves = document.querySelector('#curves');
if (curves) {
  for (let i=0; i<=28; i++) {
    const t=i/28;
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d','M0 '+(215-35*t)+' C115 '+(240-170*t)+' 162 '+(65+272*t)+' 310 '+(167+12*t)+' S445 90 556 144 S717 '+(235-220*t)+' 805 '+(129+70*t)+' S930 '+(290-253*t)+' 1010 '+(140+74*t));
    curves.append(path);
  }
}
const jobs = [...document.querySelectorAll('.jobs details')];
const expand = document.querySelector('#expand');
if (expand) {
  expand.hidden=false;
  function label() { expand.textContent=jobs.every(item=>item.open) ? 'Collapse all' : 'Expand all'; }
  for(const job of jobs) job.addEventListener('toggle',label);
  expand.addEventListener('click',()=>{
    const open=!jobs.every(item=>item.open);
    jobs.forEach(item=>item.open=open);
    label();
  });
}
let noticeTimer;
document.querySelectorAll('button[data-copy]').forEach(button=>{
  button.addEventListener('click',async()=>{
    const notice=document.querySelector('#notice');
    const value=button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      notice.textContent=value.includes('https:') ? 'Citation copied' : 'Email address copied';
    } catch {
      window.prompt('Copy this text',value);
      return;
    }
    clearTimeout(noticeTimer);
    notice.classList.add('visible');
    noticeTimer=setTimeout(()=>notice.classList.remove('visible'),2400);
  });
});
const navLinks = [...navigation.querySelectorAll('a[href^="#"]')];
if (navLinks.length) {
  const items=navLinks.map(link=>[link,document.querySelector(link.hash)]);
  function currentSection(){
    const match = items.filter(([,section])=>section.getBoundingClientRect().top<=135).pop();
    for(const [link] of items) {
      if(match && link===match[0]) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  currentSection();
  window.addEventListener('scroll',currentSection,{passive:true});
}
