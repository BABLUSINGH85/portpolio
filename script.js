'use strict';
const menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const filters=[...document.querySelectorAll('.filter')], projects=[...document.querySelectorAll('.project')];
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});projects.forEach(p=>{p.hidden=btn.dataset.filter!=='all'&&p.dataset.kind!==btn.dataset.filter;});}));
const dialog=document.querySelector('#lightbox'), img=document.querySelector('#light-image'), caption=document.querySelector('#photo-caption');
if(typeof dialog.showModal==='function'){document.querySelectorAll('.photo-link').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();img.src=link.href;img.alt=link.querySelector('img').alt;caption.textContent=link.dataset.caption;dialog.showModal();}));document.querySelector('#close-photo').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>img.removeAttribute('src'));}
if('IntersectionObserver' in window){const links=[...nav.querySelectorAll('a')];const obs=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){links.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}},{rootMargin:'-20% 0px -65% 0px'});document.querySelectorAll('main section[id]').forEach(s=>obs.observe(s));}
document.querySelector('#year').textContent=new Date().getFullYear();

const copy=document.querySelector('.copy-email');if(copy){copy.addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText(copy.dataset.email);status.textContent='Email copied.';}catch{status.textContent='Email: '+copy.dataset.email;}});}

/* Current India Standard Time, independent of the visitor's time zone. */
(()=>{
  const display=document.getElementById('profile-clock');
  const hour=document.getElementById('clock-hour');
  const minute=document.getElementById('clock-minute');
  const second=document.getElementById('clock-second');
  if(!display||!hour||!minute||!second)return;
  const formatter=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
  function updateClock(){
    const now=new Date();
    const parts=Object.fromEntries(formatter.formatToParts(now).map(p=>[p.type,p.value]));
    const h=Number(parts.hour),m=Number(parts.minute),s=Number(parts.second);
    hour.setAttribute('transform','rotate('+((h%12)*30+m*.5+s/120)+' 180 180)');
    minute.setAttribute('transform','rotate('+(m*6+s*.1)+' 180 180)');
    second.setAttribute('transform','rotate('+(s*6)+' 180 180)');
    display.textContent=parts.hour+':'+parts.minute+':'+parts.second;
    display.dateTime=display.textContent+'+05:30';
  }
  updateClock();
  window.setInterval(updateClock,1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateClock();});
})();

/* Reveal internship photos as they enter the viewport; no hidden fallback. */
(()=>{
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const photos=document.querySelectorAll('#experience .photo-link');
  const observer=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      entry.target.classList.add('photo-visible');
      observer.unobserve(entry.target);
    });
  },{threshold:0.12});
  photos.forEach((photo,index)=>{
    photo.style.setProperty('--photo-delay',((index%4)*75)+'ms');
    observer.observe(photo);
  });
})();
