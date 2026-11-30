/* Progressive bilingual reading controls. Both texts remain available without JS. */
(() => {
  'use strict';
  const group=document.querySelector('.archive-language');
  const panels=[...document.querySelectorAll('[data-archive-lang]')];
  if(!group||panels.length!==2)return;
  const buttons=[...group.querySelectorAll('button[data-lang]')];
  function setLanguage(lang){
    if(!['en','es'].includes(lang))return;
    for(const panel of panels)panel.hidden=panel.dataset.archiveLang!==lang;
    for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.lang===lang));
    document.documentElement.lang=lang;
    group.setAttribute('aria-label',lang==='es'?'Idioma de la carta':'Letter language');
    const back=document.querySelector('.back');
    if(back)back.textContent=lang==='es'?'← Volver a Before the Space':'← Back to Before the Space';
    const title=panels.find(p=>p.dataset.archiveLang===lang)?.querySelector('h2')?.textContent;
    if(title)document.title=title+' — Letters to the Space';
  }
  for(const button of buttons)button.addEventListener('click',()=>setLanguage(button.dataset.lang));
  setLanguage('en');group.hidden=false;
})();
