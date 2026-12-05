// Local presentation of the original discussion-card answers.
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-archive-open]');
 if(!button)return;
 button.closest('.archive-quiz').querySelectorAll('details').forEach(detail=>{detail.open=button.dataset.archiveOpen==='true'});
});
window.addEventListener('beforeprint',()=>{
 document.querySelectorAll('.archive-quiz details').forEach(detail=>{detail.dataset.wasOpen=String(detail.open);detail.open=true});
});
window.addEventListener('afterprint',()=>{
 document.querySelectorAll('.archive-quiz details').forEach(detail=>{detail.open=detail.dataset.wasOpen==='true';delete detail.dataset.wasOpen});
});
