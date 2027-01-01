const tabs=[...document.querySelectorAll('.onglets [role=tab]')];
function ouvrir(id){
  tabs.forEach(t=>{
    const actif=t.getAttribute('aria-controls')===id;
    t.setAttribute('aria-selected',actif);
    document.getElementById(t.getAttribute('aria-controls')).hidden=!actif;
  });
}
tabs.forEach(t=>t.addEventListener('click',()=>{const id=t.getAttribute('aria-controls');ouvrir(id);if(window.innerWidth<=900){document.getElementById(id).scrollIntoView({behavior:'smooth',block:'start'});}}));
document.querySelectorAll('[data-onglet]').forEach(a=>a.addEventListener('click',()=>ouvrir(a.dataset.onglet)));
if(tabs.length){ouvrir('p-classiques');}

// Menu burger (telephone et tablette)
const burger=document.querySelector('.burger'), entete=document.querySelector('.top');
if(burger){
  const basculer=o=>{entete.classList.toggle('ouvert',o);burger.setAttribute('aria-expanded',o);};
  burger.addEventListener('click',()=>basculer(!entete.classList.contains('ouvert')));
  entete.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>basculer(false)));
  document.addEventListener('click',e=>{if(!entete.contains(e.target))basculer(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&entete.classList.contains('ouvert')){basculer(false);burger.focus();}});
}
