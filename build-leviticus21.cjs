// Archive the complete visible chapter-21 reply; canonical Markdown stays untouched.
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto'),assert=require('assert/strict');
const dir=path.join(__dirname,'dist/full/leviticus');
const source=fs.readFileSync(path.join(dir,'chapter21.md'),'utf8');
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const citationUrls={
 turn699079073view0:'https://mechon-mamre.org/p/pt/pt0321.htm',
 turn699079073view3:'https://www.sl-pc.org.tw/bible/2/LEV/21',
 turn837327871search1:'https://torahresource.com/weekly-torah-portion/one-year-torah-reading-cycle/',
 turn337118369view0:'https://torahresource.com/torah-commentary/091-leviticus/',
 turn911456516view0:'https://www.biblegateway.com/passage/?search=Leviticus+21&version=CJB%3BNIV',
 turn837327871search2:'https://ffoz.org/torahportions/commentary/laws-for-priests',
 turn337118369view2:'https://www.chabad.org/library/bible_cdo/aid/9922/showrashi/true',
 turn837327871search3:'https://www.chabad.org/library/bible_cdo/aid/9922/showrashi/true',
 turn499243219view2:'https://torahresource.com/torah-commentary/091-leviticus/'
};
const imageUrl='https://images.squarespace-cdn.com/content/v1/56ea66ab044262c094410551/1563365063036-A4PUS6O3YZAL2059XIWZ/priest.png';
const sourceBlocks=[...source.matchAll(/```mermaid\n([\s\S]*?)\n```/g)];assert.equal(sourceBlocks.length,1);
const diagram=sourceBlocks[0][1];
// This converter deliberately accepts only this source's explicit TD edges and labels.
const nodes=new Map(),edges=[];
const nodeRe=/([A-Z])(?:\["([^"]+)"\]|\{"([^"]+)"\})?/g;
for(const line of diagram.split('\n').slice(1)){
 if(!line.trim())continue;
 const halves=line.trim().split(/\s+-->\s+/);assert.equal(halves.length,2,'unsupported Mermaid edge');
 const ids=halves.map(part=>{nodeRe.lastIndex=0;const m=nodeRe.exec(part);assert(m&&m[0]===part,'unsupported Mermaid node');if(m[2]||m[3]){const label=m[2]||m[3];if(nodes.has(m[1]))assert.equal(nodes.get(m[1]).label,label);nodes.set(m[1],{label,diamond:!!m[3]});}return m[1];});edges.push(ids);
}
assert.equal(nodes.size,9);assert.equal(edges.length,8);for(const pair of edges)for(const id of pair)assert(nodes.has(id));
const positions={A:[950,65,430,76],B:[950,210,430,110],C:[310,370,370,76],D:[890,370,370,76],E:[1500,370,370,76],F:[310,590,540,110],G:[890,590,410,90],H:[1350,590,380,90],I:[1770,590,400,90]};
const svgParts=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 700" role="img" aria-labelledby="title desc"><title id="title">聖／俗、潔淨／不潔淨：原始 Mermaid 圖解</title><desc id="desc">'+esc(diagram.replace(/<br\/>/g,' '))+'</desc><defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#49645b"/></marker></defs><rect width="2000" height="700" fill="#fffdf7"/>'];
for(const[a,b]of edges){const[x,y,w,h]=positions[a],[tx,ty,tw,th]=positions[b];const sy=y+h/2,ey=ty-th/2,mid=(sy+ey)/2;svgParts.push('<path d="M'+x+' '+sy+' V'+mid+' H'+tx+' V'+ey+'" fill="none" stroke="#49645b" stroke-width="3" marker-end="url(#arrow)"/>');}
for(const[id,n]of nodes){const[x,y,w,h]=positions[id];svgParts.push(n.diamond?'<polygon points="'+x+','+(y-h/2)+' '+(x+w/2)+','+y+' '+x+','+(y+h/2)+' '+(x-w/2)+','+y+'" fill="#e6eee1" stroke="#49645b" stroke-width="2"/>':'<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="14" fill="#f4f0e4" stroke="#49645b" stroke-width="2"/>');const lines=n.label.split('<br/>');svgParts.push('<text x="'+x+'" y="'+(y-(lines.length-1)*18)+'" fill="#1e332b" text-anchor="middle" dominant-baseline="middle" font-family="Microsoft JhengHei, Noto Sans CJK TC, sans-serif" font-size="27">'+lines.map((s,i)=>'<tspan x="'+x+'" dy="'+(i?36:0)+'">'+esc(s)+'</tspan>').join('')+'</text>');}
svgParts.push('</svg>');const svg=svgParts.join('\n');fs.writeFileSync(path.join(dir,'diagram-21-1.svg'),svg);
fs.writeFileSync(path.join(dir,'diagram-21-1.mmd'),diagram+'\n');
const slots=[];const hold=s=>{const key='ARCHIVE21SLOT'+slots.length+'END';slots.push([key,s]);return key;};
const restore=s=>{for(let i=slots.length-1;i>=0;i--)s=s.split(slots[i][0]).join(slots[i][1]);return s;};
let citationCount=0,citationLinks=0;
let adapted=source.replace(/genui([\s\S]*?)/g,(_,json)=>{const c=JSON.parse(json).citation,refs=c.refs||[c.ref];citationCount++;return hold('<span class="archive-citations">'+refs.map(ref=>{assert(citationUrls[ref],'Unmapped '+ref);citationLinks++;return '<a href="'+esc(citationUrls[ref])+'" data-original-ref="'+esc(ref)+'">[來源]</a>';}).join(' ')+'</span>');});
adapted=adapted.replace(/```mermaid\n[\s\S]*?\n```/g,()=>hold('<figure class="diagram" style="overflow-x:auto"><a href="full/leviticus/diagram-21-1.svg" target="_blank" rel="noopener">放大圖解</a><img src="full/leviticus/diagram-21-1.svg" style="min-width:1100px;width:100%;max-width:none" alt="聖／俗、潔淨／不潔淨：原始圖解"><details><summary>原始 Mermaid 圖表</summary><pre><code>'+esc(diagram)+'</code></pre></details></figure>'));
const hasLocalImage=fs.existsSync(path.join(dir,'assets/chapter21-priest.png'));
adapted=adapted.replace(/!\[([^\]]*)\]\(([^\s)]+)\)/g,(_,alt,url)=>{assert.equal(url,imageUrl);return hold('<figure class="chapter21-original-image"><img src="'+esc(hasLocalImage?'full/leviticus/assets/chapter21-priest.png':url)+'" alt="'+esc(alt)+'" loading="lazy"><figcaption class="image-load-fallback" hidden>原始圖片未能載入：<a href="'+esc(url)+'">'+esc(alt)+'</a></figcaption></figure>');});
function inline(s){return esc(s).replace(/`([^`]+)`/g,(_,t)=>hold('<code>'+t+'</code>')).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,(_,t,u)=>hold('<a href="'+u+'">'+t+'</a>')).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>');}
const headings=[];let section=0;
function render(md){const lines=md.split('\n'),out=[];let i=0;
 while(i<lines.length){const line=lines[i].trim();if(!line){i++;continue;}
  if(/^ARCHIVE21SLOT\d+END$/.test(line)){out.push(line);i++;continue;}
  if(line==='---'){out.push('<hr>');i++;continue;}
  const bold=line.match(/^\*\*([^*]+)\*\*$/),verse=bold?.[1].match(/^21:(\d+)｜/),sec=bold&&/^[一二三四五六七八九]、/.test(bold[1]);
  if(verse||sec){const id=verse?'v'+verse[1]:'section-21-'+(++section),level=verse?3:2,text=bold[1];headings.push({id,text,level});out.push('<h'+level+' id="'+id+'">'+inline(text)+'</h'+level+'>');i++;continue;}
  if(line.startsWith('|')&&/^\|[-:| ]+\|\s*$/.test(lines[i+1]||'')){const cells=s=>s.trim().slice(1,-1).split('|').map(x=>inline(x.trim())),head=cells(line),rows=[];i+=2;while(i<lines.length&&lines[i].trim().startsWith('|')){const row=cells(lines[i++]);assert.equal(row.length,head.length);rows.push(row);}out.push('<table><thead><tr>'+head.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>');continue;}
  if(line.startsWith('>')){const list=[];while(i<lines.length&&lines[i].trim().startsWith('>'))list.push(inline(lines[i++].trim().replace(/^> ?/,'')));out.push('<blockquote><p>'+list.join('<br>')+'</p></blockquote>');continue;}
  if(/^[-*] |^\d+\. /.test(line)){const ordered=/^\d/.test(line),items=[];while(i<lines.length){const m=lines[i].trim().match(ordered?/^\d+\. (.*)$/:/^[-*] (.*)$/);if(!m)break;items.push('<li>'+inline(m[1])+'</li>');i++;}out.push('<'+(ordered?'ol':'ul')+'>'+items.join('')+'</'+(ordered?'ol':'ul')+'>');continue;}
  const p=[];while(i<lines.length&&lines[i].trim()&&!/^(?:---$|\||>|[-*] |\d+\. |ARCHIVE21SLOT\d+END$)/.test(lines[i].trim())){if(p.length&&/^\*\*(?:21:\d+｜|[一二三四五六七八九]、)/.test(lines[i].trim()))break;p.push(inline(lines[i++].trim()));}assert(p.length,'Unhandled line '+i);out.push('<p>'+p.join('\n')+'</p>');
 }return out.join('\n');}
let html=restore(render(adapted));
const note='<aside class="archive-note">封存說明：以下保留本對話第21章完整原始回覆；引用元件轉為同一來源網址，粗體章節標籤加上導航錨點，Mermaid 原碼保留並轉繪為 SVG。來源由可見對話人工轉存，未與獨立原始匯出檔逐位元比對。'+(hasLocalImage?'原始圖片已隨檔保存。':'原始圖片網址與圖說保留；目前無法下載原始圖片位元組，載入失敗時顯示佔位連結。')+'</aside>';
const record={n:21,html:note+'<h1 id="chapter-21-title">利未記第21章</h1>'+html,headings:[{id:'chapter-21-title',text:'利未記第21章',level:1},...headings],markdown:'full/leviticus/chapter21.md',summary:'祭司、大祭司的聖潔責任；身體條件、事奉資格與被保留的權利'};
const ctx={};vm.runInNewContext(fs.readFileSync(path.join(dir,'chapters.js'),'utf8')+';this.records=leviticusChapters;',ctx);const previous=ctx.records.filter(c=>c.n!==21);fs.writeFileSync(path.join(dir,'chapters.js'),'const leviticusChapters='+JSON.stringify([...previous,record])+';\n');
fs.writeFileSync(path.join(dir,'chapter21.html'),record.html);
fs.writeFileSync(path.join(dir,'chapter21-record.json'),JSON.stringify(record));
fs.writeFileSync(path.join(dir,'chapter21-citation-urls.json'),JSON.stringify(citationUrls,null,2));
const inventory={alt:'大祭司服飾示意圖',url:imageUrl,position:'after section 三 and before verse 21:10',caption:'服飾重建示意，輔助理解21:10的「聖衣」；不是古代實物照片。服飾細節應以出埃及記28章為準。圖片來源：The Fellowship。',source_page:'https://www.thefellowship.site/archives/exodus-part-five/clothes-and-consecration',status:hasLocalImage?'original_bytes_bundled':'external_url_preserved_original_bytes_unavailable',local_file:hasLocalImage?'assets/chapter21-priest.png':null,download_failure:hasLocalImage?null:'Network socket access denied in the execution environment; alternative managed JavaScript tool could not initialize.'};
fs.writeFileSync(path.join(dir,'chapter21-images.json'),JSON.stringify([inventory],null,2));
const count=(s,re)=>(s.match(re)||[]).length;
const verses=headings.filter(h=>/^v\d+$/.test(h.id)).map(h=>Number(h.id.slice(1)));
assert.deepEqual(verses,Array.from({length:24},(_,i)=>i+1));
const tables=count(source,/^\|[-:| ]+\|\s*$/gm),rows=source.split('\n').filter(l=>l.startsWith('|')&&!/^\|[-:| ]+\|\s*$/.test(l)).length;
assert.equal(count(html,/<table>/g),tables);assert.equal(count(html,/<tr>/g),rows);assert.equal(count(html,/<figure class="diagram"/g),1);assert.equal(count(html,/<figure class="chapter21-original-image">/g),1);
assert(!/genui|ARCHIVE21SLOT/.test(html));assert.equal(headings.filter(h=>/^section/.test(h.id)).length,9);
assert(source.startsWith('《利未記》第21章把焦點從'));assert(source.trim().endsWith('彼前2:5、9。'));
const ordinaryLinks=[...source.matchAll(/(?<!!)\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g)].map(m=>m[2]);for(const url of ordinaryLinks)assert(html.includes('href="'+esc(url)+'"'),url);
const audit={passed:true,source_method:'manual transcription of the complete visible current-conversation study reply; not a programmatic export or independent byte-match',responses:1,verses:24,source_bytes:Buffer.byteLength(source),source_characters:source.length,source_sha256:hash(source),first_line:source.split('\n')[0],last_line:source.trim().split('\n').at(-1),section_headings:9,tables,table_rows:rows,mermaid_blocks:1,svg_diagrams:1,mermaid_nodes:nodes.size,mermaid_edges:edges.length,mermaid_sha256:hash(diagram),svg_sha256:hash(svg),original_images:1,bundled_original_images:hasLocalImage?1:0,images_with_preserved_urls:1,citation_widgets:citationCount,citation_links:citationLinks,citation_ref_mappings:Object.keys(citationUrls).length,ordinary_links:ordinaryLinks.length,discussion_questions:8,rendered_raw_citation_tokens:0,retained_previous_chapters:previous.map(c=>c.n),browser_preview:'not_performed',limitations:hasLocalImage?['No independent source-export byte comparison.','Browser layout and image-loading not verified.']:['No independent source-export byte comparison.','Original image bytes could not be downloaded; exact URL, position, alt text and caption retained with load-failure placeholder.','Browser layout and image-loading not verified.']};
if(fs.existsSync(path.join(dir,'chapter21-verification.json'))){const verification=JSON.parse(fs.readFileSync(path.join(dir,'chapter21-verification.json'),'utf8'));if(verification.passed&&verification.source_sha256===audit.source_sha256){audit.browser_preview='desktop_1280_and_mobile_390_verified';audit.browser_evidence='chapter21-verification.json';audit.limitations=['No independent source-export byte comparison.','Print control checked; print dialog not invoked.'];}}
fs.writeFileSync(path.join(dir,'chapter21-audit.json'),JSON.stringify(audit,null,2));
let index=fs.readFileSync(path.join(__dirname,'dist/index.html'),'utf8');if(!index.includes('chapter21-interactions.js'))index=index.replace('</body>','<script src="full/leviticus/chapter21-interactions.js"></script></body>');fs.writeFileSync(path.join(__dirname,'dist/index.html'),index);
console.log(JSON.stringify(audit));
