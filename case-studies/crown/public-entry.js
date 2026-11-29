(()=>{
 'use strict';
 const languages=['en','es','de'];
 window.crownProjectURL=()=>{
  const url=new URL('/project/crown/','https://nahuelvillar.com');
  url.searchParams.set('lang',languages.includes(window.currentLang)?window.currentLang:'en');
  return url.href;
 };
 window.renderCrownEntry=()=>location.assign(window.crownProjectURL());
 function labels(){
  document.querySelectorAll('.projects-grid .cml-num').forEach((el,i)=>el.textContent=String(i+1).padStart(2,'0'));
 }
 document.addEventListener('DOMContentLoaded',labels);
 window.addEventListener('load',()=>{
  const previous=window.setLang;
  if(typeof previous==='function')window.setLang=function(){const result=previous.apply(this,arguments);labels();return result;};
  const requested=new URLSearchParams(location.search).get('lang');
  if(languages.includes(requested)&&typeof window.setLang==='function')window.setLang(requested);
  labels();
 });
})();
