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
 // Light wheel easing for discrete desktop mouse steps. Leave high-resolution
 // touchpad/trackpad, touch, browser zoom, keyboard and scrollbars native.
 const finePointer=window.matchMedia('(any-pointer: fine)');
 let scrollFrame=0,scrollTarget=0,lastWritten=0,lastFrame=0,previousWheelAt=0,previousPixel=0,nativeUntil=0;
 const limitScroll=()=>Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
 const clampScroll=y=>Math.max(0,Math.min(limitScroll(),y));
 function stopWheel(){
  if(scrollFrame)cancelAnimationFrame(scrollFrame);
  scrollFrame=0;lastFrame=0;
 }
 function discreteWheel(e){
  if(e.deltaMode===1)return true; // Firefox and conventional line-based wheels.
  if(e.deltaMode!==0)return false; // Page mode remains native.
  const n=Math.abs(e.deltaY),now=performance.now();
  // Wheel notches vary with browser, OS zoom and mouse settings (e.g. 33,
  // 53, 100, 125 or 150 px). Don't require a particular multiple.
  // Continuous small/rapidly varying pixel deltas retain native trackpad momentum.
  const burst=previousWheelAt&&now-previousWheelAt<22;
  if((n<28&&n>0)||(burst&&Math.abs(n-previousPixel)>6))nativeUntil=now+180;
  previousWheelAt=now;previousPixel=n;
  return n>=28&&now>=nativeUntil;
 }
 function localScroller(e){
  return e.composedPath().some(el=>{
   if(!(el instanceof Element)||el===document.body||el===document.documentElement)return false;
   if(el.matches('input,textarea,select,[contenteditable="true"]'))return true;
   return el.scrollHeight>el.clientHeight+1&&/^(auto|scroll|overlay)$/.test(getComputedStyle(el).overflowY);
  });
 }
 function wheelTick(now){
  const current=window.scrollY;
  if(Math.abs(current-lastWritten)>2){stopWheel();return}
  scrollTarget=clampScroll(scrollTarget);
  const delta=scrollTarget-current;
  const dt=lastFrame?Math.min(50,now-lastFrame):16.7;
  lastFrame=now;
  const step=Math.sign(delta)*Math.max(1,Math.abs(delta)*(1-Math.exp(-dt/105)));
  lastWritten=Math.abs(delta)<=2?scrollTarget:clampScroll(current+step);
  // Instant intermediate positions avoid the CSS anchor smooth-scrolling
  // animation competing with this short, frame-rate-independent ease.
  window.scrollTo({top:lastWritten,behavior:'instant'});
  lastWritten=window.scrollY;
  if(Math.abs(scrollTarget-lastWritten)<1.1){stopWheel();return}
  scrollFrame=requestAnimationFrame(wheelTick);
 }
 window.addEventListener('wheel',e=>{
  if(motion.matches||!finePointer.matches||e.defaultPrevented||!e.cancelable||
     e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||Math.abs(e.deltaX)>0||
     e.sourceCapabilities?.firesTouchEvents||!discreteWheel(e)||localScroller(e)){
   stopWheel();return;
  }
  const current=window.scrollY;
  const direction=Math.sign(e.deltaY);
  const amount=e.deltaMode===1?e.deltaY*40:e.deltaY;
  if(!scrollFrame||Math.sign(scrollTarget-current)!==direction)scrollTarget=current;
  scrollTarget=clampScroll(scrollTarget+amount);
  if(Math.abs(scrollTarget-current)<1){stopWheel();return}
  e.preventDefault();
  lastWritten=current;
  if(!scrollFrame)scrollFrame=requestAnimationFrame(wheelTick);
 },{passive:false});
 for(const type of ['pointerdown','touchstart','keydown','resize','blur','hashchange'])
  window.addEventListener(type,stopWheel,{passive:true});
 window.addEventListener('scroll',()=>{
  if(scrollFrame&&Math.abs(window.scrollY-lastWritten)>2)stopWheel();
 },{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopWheel()});
 motion.addEventListener?.('change',stopWheel);
 finePointer.addEventListener?.('change',stopWheel);
})();
