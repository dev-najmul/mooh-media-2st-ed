
// MOOH MEDIA GRP Phase 2 client-side prototype controls — no network submissions.
(()=>{
 const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
 qa('[data-v25-filter]').forEach(btn=>btn.addEventListener('click',()=>{
  const val=btn.dataset.v25Filter;
  qa('[data-v25-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  qa('[data-v25-payment]').forEach(c=>c.hidden=val!=='all'&&c.dataset.v25Payment!==val);
 }));
 const find=q('#v25-faq-search');
 if(find){find.addEventListener('input',()=>{
  const term=find.value.trim().toLocaleLowerCase();
  qa('.v25-faq-group').forEach(g=>{
   let visible=0;
   qa('details',g).forEach(d=>{const match=d.textContent.toLocaleLowerCase().includes(term);d.hidden=!match; if(match)visible++;});
   g.hidden=visible===0;
  });
  const empty=q('#v25-faq-empty');if(empty)empty.hidden=qa('.v25-faq-group:not([hidden])').length!==0;
 });}
 const contact=q('#v25-contact-form');
 if(contact){contact.addEventListener('submit',ev=>{
  ev.preventDefault();
  if(!contact.reportValidity())return;
  const f=new FormData(contact);
  const lang=document.documentElement.lang==='en'?'en':'fr';
  const email='info@moohmedia.be';
  const subj=lang==='en'?'Contact request — MOOH MEDIA GRP':'Demande de contact — MOOH MEDIA GRP';
  const lines=[lang==='en'?'Name: ':'Nom : ',lang==='en'?'Email: ':'E-mail : ',lang==='en'?'Message: ':'Message : '];
  const body=lines[0]+String(f.get('name')||'')+'\n'+lines[1]+String(f.get('email')||'')+'\n\n'+lines[2]+String(f.get('message')||'');
  const url='mailto:'+email+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
  const msg=q('#v25-form-response');
  if(msg){msg.hidden=false;msg.textContent=lang==='en'?'Your email app will open with the prepared message. Nothing is submitted by this prototype.':'Votre logiciel de messagerie va s’ouvrir avec le message préparé. Le prototype n’envoie aucune donnée automatiquement.';}
  window.location.href=url;
 });}
 const search=q('#v25-404-query');
 if(search){search.addEventListener('input',()=>{
  const value=search.value.toLocaleLowerCase().trim();let count=0;
  qa('[data-v25-search-target]').forEach(a=>{const visible=a.textContent.toLocaleLowerCase().includes(value);a.hidden=!visible;if(visible)count++;});
  const empty=q('#v25-404-empty');if(empty)empty.hidden=count!==0;
 });}
})();
