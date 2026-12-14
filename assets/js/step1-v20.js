/* Additional Step 1 pages only. No code changes to the approved v19 scripts. */
(()=>{'use strict';
  const selectors=[...document.querySelectorAll('[data-filter]')];
  const entries=[...document.querySelectorAll('.v20-article-row[data-category]')];
  selectors.forEach(button=>button.addEventListener('click',()=>{
    const current=button.dataset.filter;
    selectors.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    entries.forEach(el=>{el.hidden=current!=='all' && el.dataset.category!==current;});
  }));
  document.querySelectorAll('[data-copy-link]').forEach(button=>button.addEventListener('click',async()=>{
    const label=button.textContent;
    try {await navigator.clipboard.writeText(window.location.href);button.textContent=button.dataset.copySuccess||'Copied';
    }catch(e){button.textContent=document.documentElement.lang==='fr'?'Copiez l’adresse dans la barre URL':'Copy the URL from the address bar';}
    button.dataset.originalLabel=label;
  }));
})();
