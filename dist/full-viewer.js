const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nav=$('nav'),main=$('main'),toc=$('toc'),scroll=$('main-scroll');
const bookById=id=>books.find(b=>b.id===id), contentFor=id=>studyBooks[id]?.chapters||[], chapterFor=(id,n)=>contentFor(id).find(c=>c.n===n);
const routeLink=(id,n=1,anchor='')=>'#/read/'+id+'/'+n+(anchor?'/'+anchor:'');
const table=(head,rows)=>'<div class="table-wrap"><table><thead><tr>'+head.map(v=>'<th>'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const stats=()=>({books:books.filter(b=>contentFor(b.id).length).length,chapters:books.reduce((sum,b)=>sum+contentFor(b.id).length,0),total:books.reduce((sum,b)=>sum+b.chapterCount,0)});
let selectedTest='nt',current={id:'galatians',n:1,anchor:''},currentKey='',fontSize=17;
function getPref(k,f){try{return localStorage.getItem(k)||f}catch{return f}}
function setPref(k,v){try{localStorage.setItem(k,String(v))}catch{}}
document.documentElement.dataset.theme=getPref('bible-theme','light');
fontSize=Math.min(24,Math.max(16,Number(getPref('bible-font','17'))||17));document.documentElement.style.setProperty('--reader',fontSize+'px');
$('theme').onclick=()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';setPref('bible-theme',document.documentElement.dataset.theme)};
function changeFont(delta){fontSize=Math.max(16,Math.min(24,fontSize+delta));document.documentElement.style.setProperty('--reader',fontSize+'px');setPref('bible-font',fontSize)}
$('small').onclick=()=>changeFont(-1);$('large').onclick=()=>changeFont(1);
function closeSidebar(){$('sidebar').classList.remove('open');$('scrim').hidden=true}
$('menu').onclick=()=>{if(matchMedia('(max-width:860px)').matches){$('sidebar').classList.toggle('open');$('scrim').hidden=!$('sidebar').classList.contains('open')}else document.querySelector('.app').classList.toggle('side-hidden')};
$('scrim').onclick=closeSidebar;
document.querySelectorAll('[data-test]').forEach(btn=>btn.onclick=()=>{selectedTest=btn.dataset.test;renderNav()});
function renderNav(){
 document.querySelectorAll('[data-test]').forEach(b=>{b.classList.toggle('on',b.dataset.test===selectedTest);b.setAttribute('aria-pressed',String(b.dataset.test===selectedTest))});
 nav.innerHTML=bookGroups.filter(g=>selectedTest==='all'||g.testament===selectedTest).map(g=>'<section class="group"><h2>'+esc(g.label)+'</h2>'+g.books.map(([id,zh,en,count])=>{
  const available=contentFor(id),active=id===current.id, first=available[0]?.n||1;
  return '<a class="book '+(active?'active ':'')+(!available.length?'not-ready':'')+'" href="'+routeLink(id,first)+'" '+(active?'aria-current="page"':'')+' title="'+esc(en)+'"><i class="dot"></i><span class="n">'+esc(zh)+'</span><span class="c">'+available.length+'/'+count+' 章</span></a>'+
   (active&&available.length?'<div class="chapters"><a href="'+routeLink(id,0)+'" class="'+(current.n===0?'on':'')+'">全書概覽</a>'+available.map(c=>'<a class="'+(c.n===current.n?'on':'')+'" href="'+routeLink(id,c.n)+'"><span>第 '+c.n+' 章</span><span>'+c.headings.filter(h=>/^v\d+$/.test(h.id)).length+' 節</span></a>').join('')+'</div>':'');
 }).join('')+'</section>').join('');
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeSidebar));
 const s=stats();$('stats').textContent=s.books+'/66 卷 · '+s.chapters+'/'+s.total+' 章';
}
function allBooksPage(){
 const s=stats();return '<div class="kicker">SCRIPTURE STUDY LIBRARY</div><h1 class="library-title">聖經逐卷研讀</h1><p class="muted">已收錄 '+s.books+' / 66 卷，'+s.chapters+' / '+s.total+' 章。未收錄書卷標為待研讀。</p><p>保留原始查經回覆的全部內容、表格、圖解、經文原文與參考資料。請選擇書卷開始研讀。</p>'+['ot','nt'].map(t=>'<h2>'+ (t==='ot'?'舊約聖經 · 39 卷':'新約聖經 · 27 卷')+'</h2>'+bookGroups.filter(g=>g.testament===t).map(g=>'<h3>'+esc(g.label)+'</h3><div class="library-grid">'+g.books.map(([id,zh,en,n])=>{const available=contentFor(id);return '<a class="library-card '+(available.length?'ready':'')+'" href="'+routeLink(id,available[0]?.n||1)+'">'+esc(zh)+'<small>'+esc(en)+' · '+(available.length?available.length+'/'+n+' 章':'待研讀 · '+n+' 章')+'</small></a>'}).join('')+'</div>').join('')).join('');
}
function showOverview(b){const d=studyBooks[b.id],available=contentFor(b.id);return '<div class="kicker">'+esc(b.en)+'</div><h1 class="library-title">'+esc(b.zh)+' · 全書概覽</h1><p class="muted">已收錄 '+available.length+' / '+b.chapterCount+' 章</p><div class="library-grid">'+available.map(c=>'<a class="library-card ready" href="'+routeLink(b.id,c.n)+'">第 '+c.n+' 章<small>'+esc(c.summary||c.headings[0]?.text||'')+'</small></a>').join('')+'</div>'+(d?.scholars?'<h2>研究方法與學者觀點</h2>'+table(['學者','研究方向'],d.scholars):'')+(d?.terms?'<h2>全書核心概念</h2>'+table(['原文','含義'],d.terms):'');}
function showPending(b,n){return '<div class="kicker">'+esc(b.en)+'</div><h1 class="library-title">'+esc(b.zh)+(n?' 第 '+n+' 章':'')+'</h1><div class="pending-panel"><h2>尚待研讀</h2><p>這部分尚未收錄完整原始研讀內容。日後完成查經時，將按原文逐章加入，包括所有表格、圖解及參考資料。</p><p class="muted">本書共 '+b.chapterCount+' 章，已收錄 '+contentFor(b.id).length+' 章。</p><a class="tool" href="#/library">返回書卷總覽</a></div><h3>章節目錄</h3><div class="chapter-grid">'+Array.from({length:b.chapterCount},(_,i)=>'<a class="'+(chapterFor(b.id,i+1)?'ready':'pending')+(n===i+1?' on':'')+'" href="'+routeLink(b.id,i+1)+'">'+(i+1)+'</a>').join('')+'</div>'}
function renderChapter(b,c){
 const verseHeads=c.headings.filter(h=>/^v\d+$/.test(h.id));
 main.innerHTML='<div class="kicker">'+esc(b.en)+' · CHAPTER '+c.n+'</div><div class="chapter-meta">完整原始回覆 · '+verseHeads.length+' 節 · 繁體中文</div><div class="toolbar"><button class="tool" id="print">列印本章</button><a class="tool" href="'+esc(c.markdown)+'" download>下載原始 Markdown</a></div><div class="versegrid">'+verseHeads.map(h=>'<a href="'+routeLink(b.id,c.n,h.id)+'">'+c.n+':'+h.id.slice(1)+'</a>').join('')+'</div><div class="chapter-content">'+c.html+'</div>';
 $('print').onclick=()=>window.print();
 main.querySelectorAll('.chapter-content table').forEach(t=>{const d=document.createElement('div');d.className='table-wrap';t.replaceWith(d);d.append(t)});
 const links='<section><h2>本章目錄</h2>'+c.headings.filter((h,i)=>i>0&&h.level<=2).map(h=>'<a href="'+routeLink(b.id,c.n,h.id)+'">'+esc(h.text)+'</a>').join('')+'</section><section><h2>經節導航</h2><div class="toc-verses">'+verseHeads.map(h=>'<a href="'+routeLink(b.id,c.n,h.id)+'">'+h.id.slice(1)+'</a>').join('')+'</div></section><section><h2>逐節重點</h2>'+verseHeads.map(h=>'<a href="'+routeLink(b.id,c.n,h.id)+'">'+esc(h.text)+'</a>').join('')+'</section>';
 toc.innerHTML=links;$('mobile-toc').innerHTML='<div class="toc-body">'+links+'</div>';
 $('mobile-toc').querySelectorAll('a').forEach(a=>a.onclick=()=>$('toc-dialog').close());
}
function render(){
 const b=bookById(current.id); const c=b&&chapterFor(b.id,current.n);
 $('current-name').textContent=b?.zh||'聖經書卷';$('current-chapter').textContent=b?(current.n||'總覽'):'';
 document.title=b?b.zh+' '+(current.n||'概覽')+' · 聖經研讀':'聖經研讀 · 書卷總覽';
 toc.innerHTML='<section><h2>研讀導航</h2><a href="#/library">全部 66 卷書卷</a></section>';$('mobile-toc').innerHTML=toc.innerHTML;
 $('toc-trigger').disabled=!c;
 if(!b)main.innerHTML=allBooksPage();else if(c)renderChapter(b,c);else if(current.n===0&&contentFor(b.id).length)main.innerHTML=showOverview(b);else main.innerHTML=showPending(b,current.n);
 const prev=b&&current.n>1?current.n-1:null,next=b&&current.n<b.chapterCount?Math.max(1,current.n+1):null;
 $('prev').disabled=!prev;$('next').disabled=!next;
 $('prev').onclick=()=>{if(prev)location.hash=routeLink(b.id,prev)};$('next').onclick=()=>{if(next)location.hash=routeLink(b.id,next)};
 if(b)selectedTest=b.testament;renderNav();if(b&&c)setPref('bible-last',routeLink(b.id,c.n));
}
function route(){
 const legacy=location.hash.match(/^#chapter-(\d+)(?:-([\w-]+))?$/);
 const m=location.hash.match(/^#\/read\/([a-z0-9-]+)\/(\d+)(?:\/([\w-]+))?$/);
 if(legacy){current={id:'galatians',n:Number(legacy[1]),anchor:legacy[2]||''}}
 else if(m&&bookById(m[1])){const b=bookById(m[1]);current={id:b.id,n:Math.max(0,Math.min(b.chapterCount,Number(m[2]))),anchor:m[3]||''}}
 else if(location.hash==='#/library'){current={id:null,n:0,anchor:''}}
 else {location.replace(getPref('bible-last',routeLink('galatians',1)));return}
 const key=current.id+':'+current.n;if(key!==currentKey){currentKey=key;render()}
 requestAnimationFrame(()=>{if(current.anchor){const el=document.getElementById(current.anchor);if(el)el.scrollIntoView({block:'start'})}else scroll.scrollTo({top:0,behavior:'instant'})});
}
window.addEventListener('hashchange',route);
const select=$('book-select');
select.innerHTML=bookGroups.map(g=>'<optgroup label="'+(g.testament==='ot'?'舊約':'新約')+' · '+esc(g.label)+'">'+g.books.map(([id,zh,en])=>'<option value="'+id+'">'+esc(zh)+' · '+esc(en)+(contentFor(id).length?'':'（待研讀）')+'</option>').join('')+'</optgroup>').join('');
function pickerGrid(){const b=bookById(select.value);$('picker-info').innerHTML='<p class="muted">已收錄 '+contentFor(b.id).length+' / '+b.chapterCount+' 章</p>';$('chapter-grid').innerHTML=Array.from({length:b.chapterCount},(_,i)=>'<a class="'+(chapterFor(b.id,i+1)?'ready':'pending')+(b.id===current.id&&i+1===current.n?' on':'')+'" href="'+routeLink(b.id,i+1)+'">'+(i+1)+'</a>').join('');$('chapter-grid').querySelectorAll('a').forEach(a=>a.onclick=()=>$('picker').close())}
select.onchange=pickerGrid;$('picker-trigger').onclick=()=>{select.value=current.id||'galatians';pickerGrid();$('picker').showModal()};
$('toc-trigger').onclick=()=>$('toc-dialog').showModal();
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close());
const index=Object.entries(studyBooks).flatMap(([id,d])=>d.chapters.flatMap(c=>{const t=document.createElement('template');t.innerHTML=c.html;if(id==='leviticus'&&c.n===23)return [{id,n:c.n,anchor:'v1',title:'利未記 第23章 · 完整原始回覆',text:t.content.textContent}];let anchor='',title='',text='';const list=[];for(const el of t.content.children){if(/^H[1-6]$/.test(el.tagName)){if(title)list.push({id,n:c.n,anchor,title,text});anchor=el.id;title=el.textContent;text=title}else text+=' '+el.textContent}if(title)list.push({id,n:c.n,anchor,title,text});return list}));
function openSearch(){$('search-dialog').showModal();$('search').focus()}
$('side-search').onclick=openSearch;$('top-search').onclick=openSearch;window.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if($('search-dialog').open)$('search-dialog').close();else openSearch()}});
$('search').oninput=e=>{const q=e.target.value.trim().toLowerCase(),r=$('results');if(!q){r.innerHTML='';return}const hits=index.filter(x=>(bookById(x.id).zh+' '+bookById(x.id).en+' '+x.title+' '+x.text).toLowerCase().includes(q));r.innerHTML='<p class="muted">'+hits.length+' 個結果</p>'+hits.map(x=>'<a class="result" href="'+routeLink(x.id,x.n,x.anchor)+'">'+esc(x.title)+'<small>'+esc(bookById(x.id).zh)+' 第 '+x.n+' 章</small></a>').join('');r.querySelectorAll('a').forEach(a=>a.onclick=()=>$('search-dialog').close())};
route();

