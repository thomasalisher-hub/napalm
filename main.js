(() => {
 const config=window.NAPALM_DOWNLOAD||{},button=document.querySelector('#downloadExe');
 if(config.version)document.querySelector('.version-label').textContent='· '+config.version;
 if(config.url){try{const u=new URL(config.url);if(u.protocol==='https:'&&u.hostname==='github.com'&&u.pathname.startsWith('/thomasalisher-hub/Realm-Launcher/releases/download/')&&u.pathname.endsWith('.exe')){button.href=u.href;button.removeAttribute('aria-disabled');document.querySelectorAll('a.download').forEach(a=>a.href=u.href);document.querySelector('#installDescription').textContent='Windows x64 · '+(config.size||'EXE-установщик');document.querySelector('#downloadNote').textContent='Установщик скачивает текущий релиз и проверяет его файлы перед установкой. Цифровой подписи пока нет; Windows может показать предупреждение. '}}catch{}}
 button.addEventListener('click',e=>{if(button.getAttribute('aria-disabled')==='true')e.preventDefault()});
 const shots={catalog:{src:'catalog.webp',alt:'Каталог совместимых плагинов Paper в Napalm'},invite:{src:'invite.webp',alt:'Предварительная проверка приглашения и клиентской сборки'}};
 const tabs=[...document.querySelectorAll('[data-shot]')],image=document.querySelector('#serverImage');
 function choose(tab){tabs.forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',String(on));t.classList.toggle('selected',on)});image.src=shots[tab.dataset.shot].src;image.alt=shots[tab.dataset.shot].alt}
 tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>choose(tab));tab.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();const next=tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];next.focus();choose(next)}})});
})();
