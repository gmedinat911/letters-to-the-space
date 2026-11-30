/* Spanish is the original archival language. One preference follows the reader through the archive only. */
(() => {
  'use strict';
  const key='ltts.archive.language.v1';
  const group=document.querySelector('.archive-language');
  if(!group)return;
  const constellation=document.body.classList.contains('before-page');
  const panels=[...document.querySelectorAll('[data-archive-lang]')];
  const buttons=[...group.querySelectorAll('button[data-lang]')];
  const textNodes=[...document.querySelectorAll('[data-archive-text-es][data-archive-text-en]')];
  const ariaNodes=[...document.querySelectorAll('[data-archive-aria-es][data-archive-aria-en]')];
  const valid=lang=>lang==='es'||lang==='en';
  let current='es';
  function readPreference(){
    try{const value=localStorage.getItem(key);if(valid(value))return value;}catch{}
    try{const value=sessionStorage.getItem(key);if(valid(value))return value;}catch{}
    return null;
  }
  function remember(lang){
    try{localStorage.setItem(key,lang);}catch{}
    try{sessionStorage.setItem(key,lang);}catch{}
  }
  function setLanguage(lang,save=false){
    if(!valid(lang))return;
    current=lang;
    for(const panel of panels)panel.hidden=panel.dataset.archiveLang!==lang;
    for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.lang===lang));
    for(const node of textNodes){
      node.textContent=node.getAttribute('data-archive-text-'+lang);
      if(constellation)node.lang=lang;
    }
    for(const node of ariaNodes){
      node.setAttribute('aria-label',node.getAttribute('data-archive-aria-'+lang));
      if(constellation)node.lang=lang;
    }
    document.documentElement.lang=constellation?'en':lang;
    group.setAttribute('aria-label',constellation?'Letter titles':lang==='es'?'Idioma':'Language');
    const title=panels.find(p=>p.dataset.archiveLang===lang)?.querySelector('h2')?.textContent;
    if(title)document.title=title+' — Letters to the Space';
    if(save)remember(lang);
  }
  for(const button of buttons)button.addEventListener('click',()=>setLanguage(button.dataset.lang,true));
  window.addEventListener('pageshow',()=>setLanguage(readPreference()||current));
  window.addEventListener('storage',event=>{if(event.key===key&&valid(event.newValue))setLanguage(event.newValue);});
  setLanguage(readPreference()||'es');
  group.hidden=false;
})();
