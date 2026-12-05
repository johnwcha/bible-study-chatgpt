// Canonical response files are never rewritten by this renderer.
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto'),assert=require('assert/strict');
let marked;try{({marked}=require('marked'));}catch{({marked}=require(path.join(process.env.APPDATA,'npm/node_modules/firebase-tools/node_modules/marked')));}
const dir=path.join(__dirname,'dist/full/leviticus');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const citationUrls={
turn913428109search0:'https://www.sefaria.org/Leviticus.22',turn913428109search6:'https://www.chabad.org/library/bible_cdo/aid/9923/showrashi/true',
turn384849751search1:'https://www.chabad.org/parshah/torahreading_cdo/aid/2492749/p/complete/showrashi/true/jewish/Emor-Torah-Reading.htm',turn913428109search1:'https://www.sefaria.org/Leviticus.22?with=Rashi+on+Leviticus',
turn913428109search2:'https://www.sefaria.org/Rashi_on_Leviticus.22.6',turn894761547search6:'https://www.torahclass.com/lessons/old-testament/leviticus/lesson-32-ch22/',
turn856218652search0:'https://www.sefaria.org/Sifra%2C_Emor%2C_Chapter_4',turn856218652search1:'https://www.sefaria.org/English_Explanation_of_Mishnah_Terumot.6.1?no_applink=1',
turn741767956search3:'https://www.sefaria.org/Leviticus.22',turn741767956search1:'https://bereshitpress.com/en/sefer/leviticus/22',turn741767956search2:'https://nl.israel.fm/texts/leviticus/22/23/',
turn741767956search0:'https://steinsaltz-center.org/portal/library/Talmud/Chullin/chapter/82.a',
turn946296583search1:'https://www.sefaria.org/Covenant_and_Conversation%3B_Leviticus%3B_The_Book_of_Holiness%2C_Emor%2C_Sanctifying_the_Name',
turn946296583view1:'https://www.umjc.org/commentary/2024/5/14/our-priority-conservation-or-contagion',turn946296583view0:'https://www.umjc.org/commentary/2021/4/28/are-we-finished',
turn856218652view2:'https://torahresource.com/weekly-torah-portion/one-year-torah-reading-cycle/',turn894761547youtube34:'https://www.youtube.com/watch?v=qSfylvZKF0Y'};
const images=[],svgs=[],headings=[],audits=[];let response=0,svgCount=0,layoutCount=0,citationCount=0;
function balanced(s,start){let level=0,quote=null,escape=false;for(let i=start;i<s.length;i++){const c=s[i];if(quote){if(escape)escape=false;else if(c==='\\')escape=true;else if(c===quote)quote=null;continue;}if('"\'`'.includes(c)){quote=c;continue;}if(c==='{')level++;else if(c==='}'&&!--level)return i;}throw Error('Unclosed expression '+s.slice(start,start+80));}
function parse(s){let i=0;
 function nodes(stop){const out=[];while(i<s.length){if(s.startsWith('</',i)||s.startsWith('{/each}',i)||s.startsWith('{/if}',i)||s.startsWith('{:else}',i))return out;
  if(s[i]==='{'){let end=balanced(s,i),body=s.slice(i+1,end);i=end+1;
   if(body.startsWith('#each ')){const m=body.slice(6).match(/^([\s\S]+) as (\w+)(?:,\s*(\w+))?$/);assert(m,body);const children=nodes();assert(s.startsWith('{/each}',i));i+=7;out.push({type:'each',expr:m[1],item:m[2],index:m[3],children});}
   else if(body.startsWith('#if ')){const children=nodes();let other=[];if(s.startsWith('{:else}',i)){i+=7;other=nodes();}assert(s.startsWith('{/if}',i));i+=5;out.push({type:'if',expr:body.slice(4),children,other});}
   else out.push({type:body.startsWith('@body ')?'setup':'expr',expr:body.startsWith('@body ')?body.slice(6):body});continue;
  }
  if(s[i]==='<'&&/[A-Za-z]/.test(s[i+1]||'')){i++;const tag=s.slice(i).match(/^[\w-]+/)[0];i+=tag.length;const attrs={};let self=false;
   while(i<s.length){while(/\s/.test(s[i]))i++;if(s.startsWith('/>',i)){i+=2;self=true;break;}if(s[i]==='>'){i++;break;}const m=s.slice(i).match(/^[\w-]+/);assert(m,'attr '+s.slice(i,i+100));let key=m[0];i+=key.length;while(/\s/.test(s[i]))i++;let value={literal:true};if(s[i]==='='){i++;if(s[i]==='{'){const e=balanced(s,i);value={expr:s.slice(i+1,e)};i=e+1;}else if(s[i]==='"'||s[i]==="'"){const q=s[i++],e=s.indexOf(q,i);value={literal:s.slice(i,e)};i=e+1;}else{const m=s.slice(i).match(/^[^\s>]+/);value={literal:JSON.parse(m[0])};i+=m[0].length;}}attrs[key]=value;}
   const children=self?[]:nodes(tag);if(!self){assert(s.startsWith('</'+tag+'>',i),'closing '+tag+' '+s.slice(i,i+60));i+=tag.length+3;}out.push({type:'tag',tag,attrs,children});continue;
  }
  let j=i+1;while(j<s.length&&s[j]!=='{'&&!(s[j]==='<'&&/[A-Za-z/]/.test(s[j+1]||'')))j++;out.push({type:'text',value:s.slice(i,j)});i=j;
 }return out;}
 const out=nodes();assert.equal(i,s.length,'unparsed tail');return out;
}
function evaluate(expr,env){return vm.runInNewContext('('+expr+')',env,{timeout:1000});}
const svgNames=new Set(['svg','defs','marker','path','g','rect','text','line','circle','ellipse','polygon','tspan']);
const icons={'arrow-down':'↓','arrow-right':'→','arrow-down-right':'↘','arrow-down-left':'↙','arrow-down-up':'↕','check':'✓','check-circle':'✓','check-circle-filled':'✓','x':'✕','x-circle':'✕','heart':'♡','house':'⌂','git-branch':'⑂','shield-check':'◈','hand-heart':'♡','gift':'◇','sun':'☼','lock':'▣','door-open':'▯','mountain':'△','tent':'△','chevron-down':'⌄','chevron-up':'⌃'};
function children(list,env,native=false){let out='';for(const n of list){
 if(n.type==='text'){out+=native?esc(n.value):n.value;continue;}
 if(n.type==='setup'){vm.runInNewContext(n.expr.replace(/^const /,'var '),env,{timeout:1000});continue;}
 if(n.type==='expr'){const val=evaluate(n.expr,env);out+=native?esc(val):String(val??'');continue;}
 if(n.type==='each'){const arr=evaluate(n.expr,env);out+=Array.from(arr).map((v,i)=>children(n.children,{...env,[n.item]:v,...(n.index?{[n.index]:i}:{})},native)).join('');continue;}
 if(n.type==='if'){out+=children(evaluate(n.expr,env)?n.children:n.other,env,native);continue;}
 const p={};for(const[k,v]of Object.entries(n.attrs)){if(k.startsWith('on'))continue;p[k]='expr'in v?evaluate(v.expr,env):v.literal;}
 if(native||n.tag==='svg'){const at=Object.entries(p).filter(([k,v])=>v!==undefined).map(([k,v])=>`${k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())}="${esc(v)}"`).join(' ');let html='<'+n.tag+(at?' '+at:'')+'>'+children(n.children,env,true)+'</'+n.tag+'>';
  if(n.tag==='svg'){// viewBox is case-sensitive in standalone SVG.
   html=html.replace(/view-box=/g,'viewBox=').replace(/ref-x=/g,'refX=').replace(/ref-y=/g,'refY=').replace(/marker-width=/g,'markerWidth=').replace(/marker-height=/g,'markerHeight=');
   const name='diagram-22-'+(++svgCount)+'.svg';html=html.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');svgs.push({response,file:name,sha256:sha(html)});fs.writeFileSync(path.join(dir,name),html);out+='<figure class="lv22-svg"><a href="full/leviticus/'+name+'" target="_blank">放大圖解</a><img src="full/leviticus/'+name+'" alt="原始 SVG 圖解 '+svgCount+'"></figure>';}
  else out+=html;continue;
 }
 if(n.tag==='AsyncImage'||n.tag==='AsyncImageGroup'){const queries=Array.isArray(p.query)?p.query:[p.query];out+='<div class="lv22-images">'+queries.map(q=>{const id='r'+response+'-image'+(images.length+1),entry={id,response,query:q,aspectRatio:p.aspectRatio,source_widget:n.tag,status:'original_asset_unavailable',expected_path:'assets/chapter22/'+id+'.png',reason:'Original widget exposes a search query, but no resolved original image URL or attachment bytes.'};images.push(entry);return '<figure class="lv22-image-placeholder" data-image-id="'+id+'"><img src="full/leviticus/'+entry.expected_path+'" alt="'+esc(q)+'" hidden><figcaption>原圖片待補<span lang="en">'+esc(q)+'</span></figcaption></figure>';}).join('')+'</div>';continue;}
 if(n.tag==='Cite'){citationCount++;const refs=p.refs||[p.ref];out+=refs.map(ref=>{assert(citationUrls[ref],'citation '+ref);return '<a class="lv22-citation" href="'+esc(citationUrls[ref])+'" data-original-ref="'+ref+'">[來源]</a>';}).join(' ');continue;}
 if(n.tag==='AsyncVideo'){assert(citationUrls[p.ref]);out+='<a class="lv22-video" href="'+citationUrls[p.ref]+'">Lesson 32 - Leviticus 22</a>';continue;}
 if(n.tag==='Entity'){out+=esc(p.value);continue;}
 if(n.tag==='pressable'){out+='<details class="lv22-question"><summary><strong>'+esc(env.item.q)+'</strong><span class="lv22-caption">'+esc(env.item.v)+'</span></summary><div class="lv22-box"><p>參考答案</p><p>'+esc(env.item.a)+'</p></div></details>';continue;}
 const content=children(n.children,env);
 if(n.tag==='Link'){out+='<a href="'+esc(p.url)+'">'+content+'</a>';continue;}
 if(n.tag==='icon'){out+='<span class="lv22-icon" aria-hidden="true">'+(icons[p.name]||'◇')+'</span>';continue;}
 if(n.tag==='divider'){out+='\n<hr>\n';continue;}
 if(n.tag==='spacer'){out+='<span class="lv22-spacer"></span>';continue;}
 if(n.tag==='slider'){out+='<input aria-label="誤吃聖物的價值" class="lv22-principal" type="range" min="20" max="500" step="20" value="100">';continue;}
 if(n.tag==='button'){out+='<button type="button" class="lv22-expand-all">'+content+'</button>';continue;}
 if(n.tag==='pressable'){const rendered=md(content);const split=rendered.indexOf('<div class="lv22-box');out+='<details class="lv22-question"><summary>'+rendered.slice(0,split)+'</summary>'+rendered.slice(split)+'</details>';continue;}
 const tag={row:'div',box:'div',card:'section',grid:'div','grid-item':'div',caption:'div',title:'div',text:'span',badge:'span',label:'label'}[n.tag];assert(tag,'Unhandled component '+n.tag);let styles=[];
 if(p.background&&p.background.startsWith('#')){styles.push('background:'+p.background,'color:#24372b');}if(p.color?.startsWith('#'))styles.push('color:'+p.color);if(p.width)styles.push('width:'+p.width);if(p.height)styles.push('height:'+p.height);if(p.flex)styles.push('flex:'+p.flex);if(p.textAlign)styles.push('text-align:'+p.textAlign);if(n.tag==='grid')styles.push('--lv22-cols:'+p.columns);if(p.padding)styles.push('padding:'+(p.padding*4)+'px');
 const isDiagram=n.tag==='card';if(isDiagram)layoutCount++;
 out+='<'+tag+' class="lv22-'+n.tag+(p.border?' lv22-bordered':'')+'"'+(styles.length?' style="'+styles.join(';')+'"':'')+'>'+((n.tag==='text'||n.tag==='badge')?marked.parseInline(content):md(content))+'</'+tag+'>';
 }return out;}
function md(s){return marked.parse(s.replace(/^[ \t]+/gm,'').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>'),{gfm:true});}
const DIL={useState:v=>[v,()=>{}]};
let allHtml='';const raw=[];
for(let r=1;r<=6;r++){response=r;const name='chapter22-response'+String(r).padStart(2,'0')+'.md',s=fs.readFileSync(path.join(dir,name),'utf8');raw.push(s);const before={images:images.length,svgs:svgs.length,layouts:layoutCount,citations:citationCount};const env={DIL};const maths=[];const prepared=s.replace(/\\\[[\s\S]*?\\\]/g,m=>{maths.push(m);return 'LV22MATH'+(maths.length-1)+'END';});let html=md(children(parse(prepared),env));html=html.replace(/LV22MATH(\d+)END/g,(_,i)=>'<span class="lv22-math" data-original-tex="'+esc(maths[i])+'">'+(i==='0'?'100 + 100 × ⅕ = 120':'賠償總額 = 100 ÷ 0.8 = 125')+'</span>');
 // Stable unique anchors preserve repeated continuation headings without collisions.
 let h=0;html=html.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g,(_,level,text)=>{const plain=text.replace(/<[^>]*>/g,''),verse=plain.match(/^第(\d+)節/),id=verse&&r<=3?'v'+verse[1]:'r'+r+'-h'+(++h);headings.push({id,text:plain,level:Number(level)});return '<h'+level+' id="'+id+'">'+text+'</h'+level+'>';});
 const tableCount=(s.match(/^\|[-:| ]+\|\s*$/gm)||[]).length;assert.equal((html.match(/<table>/g)||[]).length,tableCount,'tables response '+r);
 allHtml+='<article class="lv22-response" data-response="'+r+'">'+html+'</article>\n';audits.push({response:r,file:name,bytes:Buffer.byteLength(s),characters:s.length,sha256:sha(s),first_line:s.split('\n')[0],last_line:s.trim().split('\n').at(-1),tables:tableCount,rendered_tables:tableCount,images:images.length-before.images,svg:svgs.length-before.svgs,layout_cards:layoutCount-before.layouts,citations:citationCount-before.citations});
}
const combined=fs.readFileSync(path.join(dir,'chapter22.md'),'utf8');assert.equal(combined,raw.map(s=>s.trimEnd()).join('\n\n')+'\n');
assert.deepEqual(headings.filter(h=>/^v\d+$/.test(h.id)).map(h=>Number(h.id.slice(1))),Array.from({length:33},(_,i)=>i+1));
assert.equal(new Set(headings.map(h=>h.id)).size,headings.length);
const note='<aside class="archive-note">封存說明：本章保留六則原始研讀回覆（包含中斷後續答的重複段落），未刪改原文。來源由可見對話人工轉存，未與獨立匯出檔逐位元比對。原始版面元件轉為 HTML，SVG 原圖保留，引用轉為同一來源連結。圖片元件沒有可取回的原檔，保留原查詢描述與佔位，不以新圖替代。互動計算及討論卡已轉為本機網頁控制。</aside>';
const record={n:22,html:'<div class="lv22">'+note+allHtml+'</div>',headings,markdown:'full/leviticus/chapter22.md',summary:'聖物、祭物與神聖之名；完整原始回覆及中斷續答'};
const ctx={};const originalRecords=fs.readFileSync(path.join(dir,'chapters.js'),'utf8');vm.runInNewContext(originalRecords+';this.records=leviticusChapters',ctx);const previous=ctx.records.filter(c=>c.n!==22);
fs.writeFileSync(path.join(dir,'chapters.js'),'const leviticusChapters='+JSON.stringify([...previous,record])+';\n');
fs.writeFileSync(path.join(dir,'chapter22.html'),record.html);
fs.writeFileSync(path.join(dir,'chapter22-images.json'),JSON.stringify(images,null,2));
fs.writeFileSync(path.join(dir,'chapter22-citation-urls.json'),JSON.stringify(citationUrls,null,2));
const audit={passed:true,source_method:'Manual transcription from visible conversation. Continuation responses retained separately, including duplicates. No independent export byte comparison.',responses:audits,verses:33,tables:audits.reduce((n,x)=>n+x.tables,0),svg_diagrams:svgs,layout_cards:layoutCount,image_slots:images.length,bundled_original_images:0,citation_widgets:citationCount,source_sha256:sha(combined),retained_chapters:previous.map(x=>x.n),browser_preview:'not_performed',limitations:['Original search-widget image bytes and resolved URLs are unavailable; placeholders retain every original query.','No independent source-export byte comparison.','Browser preview not performed.']};
fs.writeFileSync(path.join(dir,'chapter22-audit.json'),JSON.stringify(audit,null,2));
let index=fs.readFileSync(path.join(__dirname,'dist/index.html'),'utf8');if(!index.includes('chapter22.css'))index=index.replace('</head>','<link rel="stylesheet" href="full/leviticus/chapter22.css"></head>');if(!index.includes('chapter22-interactions.js'))index=index.replace('</body>','<script src="full/leviticus/chapter22-interactions.js"></script></body>');fs.writeFileSync(path.join(__dirname,'dist/index.html'),index);
console.log(JSON.stringify({passed:true,responses:6,verses:33,tables:audit.tables,svgs:svgs.length,layouts:layoutCount,images:images.length,bytes:Buffer.byteLength(combined)}));
