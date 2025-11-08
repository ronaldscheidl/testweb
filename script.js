const toggle=document.querySelector('.nav-toggle');const nav=document.getElementById('site-nav');
toggle?.addEventListener('click',()=>{const open=nav?.classList.toggle('open');toggle.setAttribute('aria-expanded',String(!!open));toggle.setAttribute('aria-label',open?'Menü schließen':'Menü öffnen');});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}));
const hero=document.querySelector('.hero'); if(hero){window.addEventListener('load',()=>{setTimeout(()=>hero.classList.add('ready'),450);});}
document.getElementById('y').textContent=new Date().getFullYear();
const legalModal=document.getElementById('legal-modal');const legalContent=document.getElementById('legal-content');const legalClose=document.getElementById('legal-close');
function openLegal(title,html){legalContent.innerHTML=`<h2>${title}</h2>`+html;legalModal.showModal();}
document.querySelector('a[href="#impressum"]')?.addEventListener('click',e=>{e.preventDefault();openLegal('Impressum','<p>Bitte Impressumsangaben ergänzen.</p>');});
document.querySelector('a[href="#datenschutz"]')?.addEventListener('click',e=>{e.preventDefault();openLegal('Datenschutzerklärung','<p>Bitte Datenschutzhinweise ergänzen.</p>');});
legalClose?.addEventListener('click',()=>legalModal.close());
const cookie=document.getElementById('cookie');document.getElementById('cookie-ok')?.addEventListener('click',()=>cookie.remove());