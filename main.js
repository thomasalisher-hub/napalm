(() => {
 const config=window.NAPALM_DOWNLOAD||{},button=document.querySelector('#downloadExe');
 if(config.version)document.querySelector('.version-label').textContent='· '+config.version;
 if(config.url){try{const u=new URL(config.url);if(u.protocol==='https:'&&u.hostname==='github.com'&&u.pathname.startsWith('/thomasalisher-hub/Realm-Launcher/releases/download/')&&u.pathname.endsWith('.exe')){button.href=u.href;button.removeAttribute('aria-disabled');document.querySelectorAll('a.download').forEach(a=>a.href=u.href);document.querySelector('#installDescription').textContent='Windows x64 · '+(config.size||'EXE-установщик');document.querySelector('#downloadNote').textContent='Проверяет файлы перед установкой и восстанавливает Napalm без потери миров. Цифровой подписи пока нет; Windows может показать предупреждение.'}}catch{}}
 button.addEventListener('click',e=>{if(button.getAttribute('aria-disabled')==='true')e.preventDefault()});
 const shots={catalog:{src:'catalog.webp',alt:'Каталог совместимых плагинов Paper в Napalm'},invite:{src:'invite.webp',alt:'Предварительная проверка приглашения и клиентской сборки'}};
 const tabs=[...document.querySelectorAll('[data-shot]')],image=document.querySelector('#serverImage');
 function choose(tab){tabs.forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',String(on));t.classList.toggle('selected',on)});image.src=shots[tab.dataset.shot].src;image.alt=shots[tab.dataset.shot].alt}
 tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>choose(tab));tab.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();const next=tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];next.focus();choose(next)}})});
 // One-shot reveals on scroll; no hidden content is required. Everything remains visible
 // without JavaScript, with a slow connection, or when reduced motion is enabled.
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const reveals=[...document.querySelectorAll('[data-reveal]')];
 let observer;
 function setupMotion(){
  observer?.disconnect();observer=undefined;
  if(motion.matches||!('IntersectionObserver' in window)){
   reveals.forEach(el=>el.classList.remove('reveal-enter'));return;
  }
  observer=new IntersectionObserver(entries=>{
   for(const entry of entries){if(!entry.isIntersecting)continue;
    observer?.unobserve(entry.target);entry.target.dataset.revealSeen='true';
    // Keyboard focus and initially visible items should never animate away.
    if(!entry.target.matches(':focus-within'))entry.target.classList.add('reveal-enter');
   }
  },{threshold:0.03});
  for(const el of reveals){
   if(el.dataset.revealSeen)continue;
   if(el.getBoundingClientRect().top<window.innerHeight){el.dataset.revealSeen='true';continue;}
   observer.observe(el);
  }
 }
 setupMotion();
 motion.addEventListener?.('change',setupMotion);
 reveals.forEach(el=>el.addEventListener('focusin',()=>{
  el.dataset.revealSeen='true';el.classList.remove('reveal-enter');observer?.unobserve(el);
 }));
})();
