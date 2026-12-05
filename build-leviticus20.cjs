// Build the manually captured original responses. No network requests or dependencies.
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const dir=path.join(__dirname,'dist/full/leviticus');
const indexPath=path.join(__dirname,'dist/index.html');
let indexSource=fs.readFileSync(indexPath,'utf8');
if(!indexSource.includes('chapter20.css'))indexSource=indexSource.replace('</head>','<link rel="stylesheet" href="full/leviticus/chapter20.css"></head>');
if(!indexSource.includes('chapter20-interactions.js'))indexSource=indexSource.replace('</body>','<script src="full/leviticus/chapter20-interactions.js"></script></body>');
fs.writeFileSync(indexPath,indexSource,'utf8');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const citationUrls={
 turn446773775search0:'https://www.chabad.org/parshah/article_cdo/aid/75894/jewish/Kedoshim-in-a-Nutshell.htm',
 turn169524677search8:'https://ffoz.org/torahportions/parashah/kedoshim',
 turn479201106search3:'https://www.chabad.org/library/bible_cdo/aid/9921/showrashi/true',
 turn479201106search0:'https://www.sefaria.org/Onkelos_Leviticus.20',
 turn506045962view0:'https://www.chabad.org/library/bible_cdo/aid/9921/jewish/Chapter-20.htm',
 turn976834982search5:'https://www.chabad.org/library/bible_cdo/aid/9921/jewish/Chapter-20.htm',
 turn888803723search5:'https://www.sefaria.org/English_Explanation_of_Mishnah_Makkot.1.10.4?lang=bi&ven=english%7CMishnah_Yomit_by_Dr._Joshua_Kulp&with=all',
 turn888803723search6:'https://www.sefaria.org/Sheet.115755',
 turn506045962view2:'https://www.umjc.org/commentary/2021/4/20/it-takes-courage-to-be-holy',
 turn506045962view1:'https://www.umjc.org/commentary/2023/4/26/what-is-this-thing-called-love',
 turn169524677search1:'https://www.umjc.org/commentary/2024/5/8/sweat-the-small-stuff'
};
function evaluate(code,ctx={}){return vm.runInNewContext('('+code+')',{...ctx},{timeout:500});}
function balanced(s,start){let depth=0,q=null;for(let i=start;i<s.length;i++){const c=s[i];if(q){if(c==='\\'){i++;continue}if(c===q)q=null;continue}if(c==='"'||c==="'"||c==='`'){q=c;continue}if(c==='{')depth++;if(c==='}'&&!--depth)return {body:s.slice(start+1,i),end:i+1};}throw Error('Unclosed expression: '+s.slice(start,start+60));}
function parse(source){let i=0;
 function nodes(stop){const out=[];let text='';const flush=()=>{if(text){out.push({type:'text',text});text=''}};
  while(i<source.length){
   if(stop&&source.startsWith(stop,i)){flush();i+=stop.length;return out;}
   if(source[i]==='{'){
    flush();const b=balanced(source,i);i=b.end;
    if(b.body.startsWith('#each ')){const m=b.body.match(/^#each ([\s\S]+) as (\w+)(?:,(\w+))?$/);if(!m)throw Error(b.body);out.push({type:'each',expr:m[1],name:m[2],index:m[3],children:nodes('{/each}')});}
    else if(b.body.startsWith('#if '))out.push({type:'if',expr:b.body.slice(4),children:nodes('{/if}')});
    else if(b.body.startsWith('@body '))out.push({type:'setup',code:b.body.slice(6)});
    else out.push({type:'expr',code:b.body});
    continue;
   }
   if(source[i]==='<'&&/^<\/?[A-Za-z]/.test(source.slice(i))){
    flush();i++;const m=source.slice(i).match(/^([A-Za-z][\w-]*)/);if(!m)throw Error('tag');const tag=m[1];i+=tag.length;const props={};let self=false;
    while(i<source.length){while(/\s/.test(source[i]))i++;if(source.startsWith('/>',i)){self=true;i+=2;break}if(source[i]==='>'){i++;break}const p=source.slice(i).match(/^([\w-]+)/);if(!p)throw Error('attribute '+source.slice(i,i+50));const key=p[1];i+=key.length;while(/\s/.test(source[i]))i++;if(source[i]!=='='){props[key]={literal:true};continue}i++;while(/\s/.test(source[i]))i++;
     if(source[i]==='{'){const b=balanced(source,i);props[key]={expr:b.body};i=b.end;}
     else if(source[i]==='"'||source[i]==="'"){const q=source[i++],start=i;while(source[i]!==q&&i<source.length){if(source[i]==='\\')i++;i++}props[key]={literal:source.slice(start,i)};i++;}
     else {const v=source.slice(i).match(/^[^\s>]+/)[0];props[key]={literal:v};i+=v.length;}
    }
    out.push({type:'tag',tag,props,children:self?[]:nodes('</'+tag+'>')});continue;
   }
   text+=source[i++];
  }flush();if(stop)throw Error('Missing '+stop);return out;
 }return nodes();
}
let slots=[];
function hold(html,block=false){const key='ARCHIVEPLACEHOLDER'+slots.length+'END';slots.push({key,html,block});return (block?'\n\n':'')+key+(block?'\n\n':'');}
function restore(s){for(let i=slots.length-1;i>=0;i--)s=s.split(slots[i].key).join(slots[i].html);return s;}
function inline(s){return s.replace(/`([^`]+)`/g,(_,t)=>hold('<code>'+esc(t)+'</code>')).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,(_,t,u)=>hold('<a href="'+esc(u)+'">'+esc(t)+'</a>')).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>');}
function markdown(s){const lines=s.replace(/\r/g,'').split('\n'),out=[];let i=0;while(i<lines.length){let l=lines[i].trim();if(!l){i++;continue}
 if(/^ARCHIVEPLACEHOLDER\d+END$/.test(l)){out.push(l);i++;continue}
 const h=l.match(/^(#{1,6}) (.*)$/);if(h){out.push('<h'+h[1].length+'>'+inline(h[2])+'</h'+h[1].length+'>');i++;continue}
 if(/^---+$/.test(l)){out.push('<hr>');i++;continue}
 if(l.startsWith('|')&&/^\s*\|[\s:|\-]+\|\s*$/.test(lines[i+1]||'')){const cells=x=>x.trim().replace(/^\||\|$/g,'').split('|').map(c=>inline(c.trim()));const head=cells(l);i+=2;const rows=[];while(i<lines.length&&lines[i].trim().startsWith('|'))rows.push(cells(lines[i++]));out.push('<div class="table-wrap"><table><thead><tr>'+head.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');continue}
 if(l.startsWith('> ')){const b=[];while(i<lines.length&&lines[i].trim().startsWith('> '))b.push(inline(lines[i++].trim().slice(2)));out.push('<blockquote><p>'+b.join('<br>')+'</p></blockquote>');continue}
 if(/^[-*] |^\d+\. /.test(l)){const ordered=/^\d/.test(l),items=[];while(i<lines.length){const v=lines[i].trim().match(ordered?/^\d+\. (.*)$/:/^[-*] (.*)$/);if(!v)break;items.push('<li>'+inline(v[1])+'</li>');i++;if(!lines[i]?.trim()&&/^\d+\. /.test(lines[i+1]?.trim()||''))i++;}out.push('<'+(ordered?'ol':'ul')+'>'+items.join('')+'</'+(ordered?'ol':'ul')+'>');continue}
 const p=[];while(i<lines.length&&lines[i].trim()&&!/^(#{1,6} |---|\||> |[-*] |\d+\. |ARCHIVEPLACEHOLDER\d+END$)/.test(lines[i].trim()))p.push(inline(lines[i++].trim()));if(p.length)out.push('<p>'+p.join('<br>')+'</p>');else {out.push('<p>'+inline(l)+'</p>');i++;}
 }return out.join('\n');}
const imageInventory=[],svgInventory=[],responseAudit=[];let response=0,svgCount=0;
const svgTags=new Set(['svg','rect','circle','ellipse','line','path','text','g','polygon','polyline']);
const svgAttr={fillOpacity:'fill-opacity',strokeDasharray:'stroke-dasharray',strokeWidth:'stroke-width',textAnchor:'text-anchor',fontSize:'font-size',fontWeight:'font-weight',strokeLinecap:'stroke-linecap',strokeLinejoin:'stroke-linejoin'};
function props(node,ctx){const a={};for(const [k,v]of Object.entries(node.props)){if(k.startsWith('on'))continue;a[k]=v.expr!==undefined?evaluate(v.expr,ctx):v.literal;}return a;}
function svgNodes(nodes,ctx){return nodes.map(n=>{
 if(n.type==='text')return n.text;
 if(n.type==='expr')return esc(evaluate(n.code,ctx));
 if(n.type==='each')return Array.from(evaluate(n.expr,ctx)).map((x,i)=>svgNodes(n.children,{...ctx,[n.name]:x,...(n.index?{[n.index]:i}:{})})).join('');
 if(n.type==='tag'){if(!svgTags.has(n.tag))throw Error('Unsupported SVG '+n.tag);const a=props(n,ctx);if(n.tag==='svg'){a.xmlns='http://www.w3.org/2000/svg';a.style='color:#202020;background:transparent;max-width:100%;height:auto';}return '<'+n.tag+Object.entries(a).map(([k,v])=>' '+(svgAttr[k]||k)+'="'+esc(v)+'"').join('')+'>'+svgNodes(n.children,ctx)+'</'+n.tag+'>';}
 throw Error('SVG node '+n.type);
}).join('');}
function quiz(nodes,ctx){let html='';const title=ctx.groups?'互動查經討論卡':'小組互動討論卡';const groups=ctx.groups||[{items:ctx.questions}];html+='<div class="archive-quiz"><div class="archive-title">'+title+'</div><span class="archive-badge">'+(ctx.groups?'16道問題':'12題')+'</span><p class="archive-caption">'+(ctx.groups?'帶領小組時可先自由討論，再點選問題查看參考方向。':'點選問題即可展開參考答案。')+'</p>';let index=0;for(const[g,group]of groups.entries()){if(group.title)html+='<h3>'+(g+1)+'. '+esc(group.title)+'</h3>';for(const q of group.items){index++;html+='<details><summary>'+String(index).padStart(ctx.groups?2:1,'0')+(ctx.groups?' ':'. ')+esc(q[0])+'</summary><p class="archive-caption">參考方向</p><p>'+esc(q[1])+'</p></details>';}}html+='<button data-archive-open="true">'+(ctx.groups?'展開所有答案':'展開全部')+'</button> <button data-archive-open="false">'+(ctx.groups?'收起所有答案':'收起全部')+'</button></div>';return html;}
function renderNodes(nodes,ctx={}){
 let s='';for(const n of nodes){
 if(n.type==='text'){s+=n.text;continue}
 if(n.type==='setup'){const m=n.code.match(/^const (groups|questions)=([\s\S]+)$/);if(m)ctx[m[1]]=evaluate(m[2]);continue}
 if(n.type==='expr'){s+=esc(evaluate(n.code,ctx));continue}
 if(n.type==='each'){s+=Array.from(evaluate(n.expr,ctx)).map((x,i)=>renderNodes(n.children,{...ctx,[n.name]:x,...(n.index?{[n.index]:i}:{})})).join('');continue}
 if(n.type==='if'){if(evaluate(n.expr,ctx))s+=renderNodes(n.children,ctx);continue}
 const tag=n.tag;
 if(tag==='card'&&(ctx.groups||ctx.questions)&&n.children.some(x=>x.type==='each')){s+=hold(quiz(n.children,ctx),true);delete ctx.groups;delete ctx.questions;continue}
 if(tag==='svg'){const svg=svgNodes([n],ctx),file='diagram-20-'+(++svgCount)+'.svg';fs.writeFileSync(path.join(dir,file),svg,'utf8');svgInventory.push({response,file,sha256:hash(svg),source_preserved:true});s+=hold('<figure class="diagram"><img src="full/leviticus/'+file+'" alt="原始回覆圖解 '+svgCount+'"></figure>',true);continue}
 const a=props(n,ctx);
 if(tag==='AsyncImage'||tag==='AsyncImageGroup'){const queries=Array.isArray(a.query)?a.query:[a.query];const figures=queries.map((q,index)=>{const id='image-20-'+(imageInventory.length+1);imageInventory.push({id,response,widget:tag,query:q,query_index:index,original_props:a,status:'original_asset_unavailable',asset:null});return '<figure id="'+id+'" class="image-placeholder" role="img" aria-label="'+esc(q)+'"><div>▧ 原始圖片尚未取得</div><figcaption>'+esc(q)+'</figcaption></figure>';}).join('');s+=hold(figures,true);continue}
 if(tag==='Cite'){s+=hold('<span class="archive-citations">'+(a.refs||[a.ref]).map(ref=>{if(!citationUrls[ref])throw Error('Unmapped citation '+ref);return '<a href="'+esc(citationUrls[ref])+'" title="'+esc(ref)+'">[來源]</a>';}).join(' ')+'</span>');continue}
 if(tag==='Link'){s+=hold('<a href="'+esc(a.url)+'">'+renderNodes(n.children,ctx).replace(/^<p>|<\/p>$/g,'')+'</a>');continue}
 if(tag==='Entity'){s+=esc(a.value);continue}
 if(tag==='icon'){const names={'arrow-down':'↓','arrow-right-left':'↔','check-circle':'✓','alert-circle':'!'};s+=hold('<span class="archive-icon" aria-hidden="true">'+(names[a.name]||'')+'</span>');continue}
 if(tag==='divider'){s+=hold('<hr>',true);continue}if(tag==='spacer')continue;
 const inner=renderNodes(n.children,{...ctx});
 const map={box:'div',row:'div',card:'div',grid:'div','grid-item':'div',caption:'div',title:'div',text:'div',badge:'span',list:'ol','list-item':'li'};
 if(!map[tag])throw Error('Unsupported tag '+tag);
 const css=['archive-'+tag];if(a.border)css.push('archive-bordered');let style='';if(a.background&&/^#[\da-f]{3,8}$/i.test(a.background))style+='background:'+a.background+';color:#202020;';if(a.color&&/^#[\da-f]{3,8}$/i.test(a.color))style+='color:'+a.color+';';if(a.align==='center'||a.textAlign==='center')style+='text-align:center;';if(tag==='grid')style+='--columns:'+a.columns+';';if(tag==='box'&&a.flex)style+='flex:'+a.flex+';';
 s+=hold('<'+map[tag]+' class="'+css.join(' ')+'"'+(style?' style="'+style+'"':'')+'>'+inner+'</'+map[tag]+'>',tag!=='badge');
 }return markdown(s);
}
const files=Array.from({length:8},(_,i)=>'chapter20-response'+String(i+1).padStart(2,'0')+'.md');
let html='',combined='';
for(const [i,file] of files.entries()){
 response=i+1;const source=fs.readFileSync(path.join(dir,file),'utf8');slots=[];const rendered=restore(renderNodes(parse(source)));
 const tables=(source.match(/^\|[-:| ]+\|\s*$/gm)||[]).length;const actual=(rendered.match(/<table>/g)||[]).length;if(tables!==actual)throw Error(file+' table mismatch '+tables+'/'+actual);
 if(/ARCHIVEPLACEHOLDER|<AsyncImage|<Cite|\{#each|\{@body/.test(rendered))throw Error('Unrendered source '+file);
 responseAudit.push({file,characters:source.length,bytes:Buffer.byteLength(source),sha256:hash(source),first_line:source.split('\n')[0],last_line:source.trim().split('\n').at(-1),headings:(source.match(/^#{1,6} /gm)||[]).length,tables,rendered_tables:actual,svg_sources:(source.match(/<svg /g)||[]).length});
 fs.writeFileSync(path.join(dir,file.replace('.md','.html')),rendered,'utf8');html+='<section class="archive-response" data-source="'+file+'">'+rendered+'</section>\n';combined+=source+'\n\n';
}
fs.writeFileSync(path.join(dir,'chapter20.md'),combined,'utf8');
const seen=new Map(),headings=[];let section=0;
html=html.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g,(_,level,text)=>{const plain=text.replace(/<[^>]*>/g,''),m=plain.match(/^利未記 20:(\d+)(?:（續）)?$/);let id=m?'v'+m[1]:'section-20-'+(++section);const count=seen.get(id)||0;seen.set(id,count+1);if(count)id+='-continuation-'+count;headings.push({id,text:plain,level:Number(level)});return '<h'+level+' id="'+id+'">'+text+'</h'+level+'>';});
const verses=headings.filter(h=>/^v\d+$/.test(h.id)).map(h=>Number(h.id.slice(1)));if(JSON.stringify(verses)!==JSON.stringify(Array.from({length:27},(_,i)=>i+1)))throw Error('Missing or unordered verses '+verses);
const previous=fs.readFileSync(path.join(dir,'chapters.js'),'utf8');const context={};vm.runInNewContext(previous+';this.result=leviticusChapters;',context);const old=context.result.filter(c=>c.n!==20);
const notice='<aside class="archive-note">封存說明：保留首次回覆與第25節續篇的原有順序及重複內容。文字與圖解來源由本對話人工轉存，未作原始匯出檔逐位元比對；圖片原檔尚未取得，原位置顯示佔位，保留全部圖片查詢設定。引用標記改為同一來源網址，討論卡改用可展開答案。</aside>';
const record={n:20,html:notice+html,headings,markdown:'full/leviticus/chapter20.md',summary:'聖潔的界線、犯罪的後果與神子民的身分'};
fs.writeFileSync(path.join(dir,'chapters.js'),'const leviticusChapters='+JSON.stringify([...old,record])+';\n','utf8');
fs.writeFileSync(path.join(dir,'chapter20.html'),notice+html,'utf8');
fs.writeFileSync(path.join(dir,'chapter20-images.json'),JSON.stringify(imageInventory,null,2),'utf8');
fs.writeFileSync(path.join(dir,'chapter20-citation-urls.json'),JSON.stringify(citationUrls,null,2),'utf8');
const audit={status:'text_and_diagrams_archived_original_images_pending',capture_method:'Manual transcription from complete current conversation source visible to the assistant; not a programmatic conversation export. No byte-for-byte comparison with an independently exported original was possible.',order:files,responses:responseAudit,verse_headings:verses,total_tables:responseAudit.reduce((s,r)=>s+r.tables,0),svg_diagrams:svgInventory,image_query_slots:imageInventory.length,original_image_files:0,discussion_questions:28,citation_mapping:11,combined_sha256:hash(combined),limitations:['Original photographic/image-widget bytes unavailable; every query retained with an in-place placeholder. Image widget results may have contained more than one image per query; exact resolved image count is unverified.','Original SVG geometry and labels retained from source; custom cards and flows adapted to HTML/CSS.','Text capture was manual; hashes identify captured files, not a verified byte-for-byte source export.','Desktop browser preview unavailable because the native window could not be activated.']};
fs.writeFileSync(path.join(dir,'chapter20-audit.json'),JSON.stringify(audit,null,2),'utf8');
console.log(JSON.stringify({responses:files.length,bytes:Buffer.byteLength(combined),verses:verses.length,tables:audit.total_tables,svg:svgCount,image_slots:imageInventory.length,questions:28}));
