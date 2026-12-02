document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('a[href^="#prototype-image-"]').forEach(a=>a.addEventListener('click',()=>{document.querySelector('.proto-source-register').open=true;}));
 if(document.querySelectorAll('.main-slider__slide').length===1){const controls=document.querySelector('.main-slider__controls');if(controls)controls.hidden=true;}
 document.querySelectorAll('.eco-stage').forEach(stage=>{
  const p=document.createElement('p');p.className='eco-relation';p.textContent='Связи схемы: VMS — центральный компонент; оборудование, аналитика, CMS, PSIM и облачные сервисы объединены в экосистему TRASSIR.';stage.before(p);
 });
});
