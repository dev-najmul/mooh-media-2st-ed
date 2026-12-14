/* MOOH v22: functional article sharing / link copying. */
(()=>{'use strict';
const $=q=>document.querySelector(q);
const native=$('[data-share-native]'), copy=$('[data-share-copy]'), feedback=$('[data-share-feedback]');
if(!native&&!copy)return;
const en=document.documentElement.lang==='en';
const setFeedback=t=>{if(feedback)feedback.textContent=t;};
const copyUrl=async()=>{
 const url=location.href;
 try{await navigator.clipboard.writeText(url);setFeedback(en?'Link copied.':'Lien copié.');}
 catch(e){
  const field=document.createElement('input');field.value=url;document.body.append(field);field.select();
  try{document.execCommand('copy');setFeedback(en?'Link copied.':'Lien copié.');}
  catch(err){setFeedback(en?'Copy the page URL from your address bar.':'Copiez le lien dans votre barre d’adresse.');}
  finally{field.remove();}
 }
};
native?.addEventListener('click',async()=>{
 const data={title:document.title,text:document.querySelector('meta[name="description"]')?.content||'',url:location.href};
 if(navigator.share){try{await navigator.share(data);setFeedback(en?'Sharing opened.':'Partage ouvert.');}catch(e){if(e.name!=='AbortError')setFeedback(en?'Sharing unavailable; use Copy link.':'Partage indisponible ; utilisez Copier le lien.');}}
 else await copyUrl();
});
copy?.addEventListener('click',copyUrl);
})();
