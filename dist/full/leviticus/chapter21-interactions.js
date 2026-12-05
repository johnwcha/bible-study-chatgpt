// Keep the exact external original, with an explicit fallback if it is unreachable.
(()=>{
 function install(){document.querySelectorAll('.chapter21-original-image img').forEach(img=>{if(img.dataset.archiveBound)return;img.dataset.archiveBound='true';const fallback=()=>{img.hidden=true;const label=img.parentElement.querySelector('.image-load-fallback');if(label)label.hidden=false;};img.addEventListener('error',fallback);if(img.complete&&!img.naturalWidth)fallback();});}
 new MutationObserver(install).observe(document.getElementById('main')||document.body,{childList:true,subtree:true});install();
})();
