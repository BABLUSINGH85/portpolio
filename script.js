'use strict';
const menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const filters=[...document.querySelectorAll('.filter')], projects=[...document.querySelectorAll('.project')];
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});projects.forEach(p=>{p.hidden=btn.dataset.filter!=='all'&&p.dataset.kind!==btn.dataset.filter;});}));
if('IntersectionObserver' in window){const links=[...nav.querySelectorAll('a')];const obs=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){links.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}},{rootMargin:'-20% 0px -65% 0px'});document.querySelectorAll('main section[id]').forEach(s=>obs.observe(s));}
document.querySelector('#year').textContent=new Date().getFullYear();
