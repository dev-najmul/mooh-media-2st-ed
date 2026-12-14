// Page-local translation additions, before app.js captures the translator.
if(window.MOOH_I18N && window.MOOH_I18N.active){
 const i=window.MOOH_I18N, original=i.t, tree=i.translateTree;
 const extra={'Pack vidéo':'Video pack','autre activité':'other business'};
 i.t=s=>extra[s]||original(s);
 i.translateTree=el=>{tree(el);if(!el)return;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,k=n.nodeValue.trim();if(extra[k])n.nodeValue=n.nodeValue.replace(k,extra[k]);}};
}
// Register after the existing deferred app.js click handler.
document.addEventListener('DOMContentLoaded',()=>document.addEventListener('click',function(event){
 const button=event.target.closest('[data-addon-choice][data-flow-preselect="addons"]');
 if(!button)return;
 const choice=document.querySelector('#dialog-content [data-flow-addon="'+button.dataset.addonChoice+'"]');
 if(choice)choice.click();
}));
