try{document.documentElement.dataset.theme=localStorage.getItem('satr-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch{document.documentElement.dataset.theme='light'}
let satrInstallPrompt=null;
const satrStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();satrInstallPrompt=event;document.getElementById('installApp')?.removeAttribute('hidden')});
window.addEventListener('appinstalled',()=>{satrInstallPrompt=null;document.getElementById('installApp')?.setAttribute('hidden','')});
async function installSatrApp(){
  if(satrStandalone())return;
  if(satrInstallPrompt){satrInstallPrompt.prompt();await satrInstallPrompt.userChoice;satrInstallPrompt=null;return}
  const notice=document.getElementById('connectionError');if(!notice)return;notice.hidden=false;
  notice.innerHTML=/iphone|ipad|ipod/i.test(navigator.userAgent)?'<strong>تثبيت سطر على iPhone أو iPad</strong><br>اضغط زر المشاركة في Safari، ثم اختر «إضافة إلى الشاشة الرئيسية».':'<strong>تثبيت سطر</strong><br>افتح قائمة المتصفح واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».';
  notice.scrollIntoView({behavior:'smooth',block:'center'});
}
if('serviceWorker'in navigator&&location.protocol==='https:')window.addEventListener('load',()=>navigator.serviceWorker.register('/satr/sw.js').catch(()=>{}));
window.addEventListener('DOMContentLoaded',()=>{if(satrStandalone())document.getElementById('installApp')?.setAttribute('hidden','')});
const satrPwaStyle=document.createElement('style');satrPwaStyle.textContent='.install-app{white-space:nowrap;border-color:var(--green);color:var(--green);font-weight:700}body{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}@media(max-width:650px){.install-app{font-size:.85rem;padding:8px 11px}header:has(.install-app:not([hidden])) #theme{margin-inline-start:0}}@media(display-mode:standalone){header{padding-top:8px}.install-app{display:none!important}}';document.head.append(satrPwaStyle);
