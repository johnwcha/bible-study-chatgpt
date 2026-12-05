(()=>{
 if(window.__leviticus22Installed)return;window.__leviticus22Installed=true;
 document.addEventListener('input',event=>{
  if(!event.target.matches('.lv22-principal'))return;
  const card=event.target.closest('.lv22-card'),n=Number(event.target.value);
  card.querySelector('.lv22-row .lv22-title').textContent=n.toLocaleString();
  const values=card.querySelectorAll('strong');
  values[0].textContent=(n*1.2).toLocaleString();values[1].textContent=(n*1.25).toLocaleString();
 });
 document.addEventListener('click',event=>{
  if(!event.target.matches('.lv22-expand-all'))return;
  const card=event.target.closest('.lv22-card'),items=[...card.querySelectorAll('details')],open=items.some(d=>!d.open);
  items.forEach(d=>d.open=open);event.target.textContent=open?'收合全部':'展開全部';
 });
 // Uploaded original files replace placeholders automatically, without changing archived prose.
 function images(){document.querySelectorAll('.lv22-image-placeholder img:not([data-tried])').forEach(img=>{
  img.dataset.tried='1';img.addEventListener('load',()=>{img.hidden=false;img.nextElementSibling.hidden=true;});
  if(img.complete&&img.naturalWidth){img.hidden=false;img.nextElementSibling.hidden=true;}
 });}
 new MutationObserver(images).observe(document.body,{childList:true,subtree:true});images();
})();
