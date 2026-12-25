// Build Numbers 1 from the exact saved chat Markdown. Never rewrite chapter1.md.
// Requires Node.js, marked, and Graphviz dot. The two xychart-beta SVGs are
// rendered from the exact Mermaid values; the original definitions stay available.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { marked } = require('marked');
const dir = path.join(__dirname, 'dist/full/numbers');
const outBase = 'full/numbers/';
const sourcePath = path.join(dir, 'chapter1.md');
const source = fs.readFileSync(sourcePath, 'utf8');
const sha = text => crypto.createHash('sha256').update(text).digest('hex');
const expectedSourceSha = 'cb4b80f7e07a51c0e9e42cbbaf09ba3f1710a635d4f724bb2a8c0ad41d9b3e86';
assert.equal(sha(source), expectedSourceSha, 'Source hash must match retrieved conversation message');
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const unesc = s => s.replace(/&(?:amp|lt|gt|quot|#39|#x27|#x2F);/g,x=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'",'&#x27;':"'",'&#x2F;':'/'}[x]));
const font = 'Noto Sans CJK TC, Noto Sans CJK SC, sans-serif';
fs.mkdirSync(path.join(dir,'diagrams'),{recursive:true});
const diagramInventory = [];
function flowchart(code) {
 const lines=code.trim().split('\n'); assert.equal(lines.shift().trim(),'flowchart TD');
 const nodes = new Map(), edges=[];
 for (const raw of lines) {
  const line=raw.trim(); if(!line)continue;
  const node=line.match(/^([A-Za-z][\w]*)\["([^"]*)"\]$/);
  if(node){assert(!nodes.has(node[1]));nodes.set(node[1],node[2].replace(/<br\s*\/?\s*>/gi,'\n'));continue;}
  const chain=line.split(/\s*-->\s*/);assert(chain.length>1 && chain.every(x=>/^[A-Za-z][\w]*$/.test(x)), 'Unsupported Mermaid line: '+line);
  for(let i=1;i<chain.length;i++)edges.push([chain[i-1],chain[i]]);
 }
 assert(edges.every(([a,b])=>nodes.has(a)&&nodes.has(b)));
 const quote=JSON.stringify;
 const dot='digraph { graph [rankdir=TB bgcolor="transparent" pad=.15 nodesep=.35 ranksep=.45]; node [shape=box style="rounded,filled" fillcolor="#edf3ed" color="#507d68" fontname="Noto Sans CJK TC" fontsize=14 margin=".18,.12"]; edge [color="#507d68" arrowsize=.8];\n'+[...nodes].map(([id,label])=>id+' [label='+quote(label)+'];').join('\n')+'\n'+edges.map(([a,b])=>a+' -> '+b+';').join('\n')+'\n}';
 const svg=execFileSync('dot',['-Tsvg'],{input:dot,encoding:'utf8'}).replace(/^[\s\S]*?(<svg)/,'$1');
 return {type:'flowchart',svg,alt:[...nodes.values()].map(s=>s.replace(/\n/g,' ')).join('；'),nodes:[...nodes],edges};
}
function xyChart(code) {
 const t=code.match(/^\s*title "([^"]+)"\s*$/m),x=code.match(/^\s*x-axis (\[[^\n]+\])\s*$/m),y=code.match(/^\s*y-axis "([^"]+)" (\d+) --> (\d+)\s*$/m);
 assert(t&&x&&y,'Invalid chart');
 const categories=JSON.parse(x[1]),lo=Number(y[2]),hi=Number(y[3]);
 const series=[...code.matchAll(/^\s*(bar|line) (\[[^\n]+\])\s*$/gm)].map(m=>({kind:m[1],values:JSON.parse(m[2])}));
 assert(series.length&&series.every(s=>s.values.length===categories.length&&s.values.every(v=>Number.isFinite(v)&&v>=lo&&v<=hi)));
 const W=1000,H=520,L=92,R=26,T=68,B=98,plotW=W-L-R,plotH=H-T-B,dx=plotW/categories.length;
 const px=i=>L+dx*(i+.5),py=v=>T+plotH*(hi-v)/(hi-lo),f=n=>n.toLocaleString('en-US');
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(t[1])+'"><title>'+esc(t[1])+'</title><desc>'+esc(categories.map((c,i)=>c+'：'+series.map(s=>f(s.values[i])).join('、')).join('；'))+'</desc><g font-family="'+font+'" fill="#24372b"><rect width="'+W+'" height="'+H+'" fill="#fff" rx="12"/><text x="'+(W/2)+'" y="35" font-size="25" font-weight="700" text-anchor="middle">'+esc(t[1])+'</text>';
 for(let i=0;i<=4;i++){const value=lo+(hi-lo)*i/4,yy=py(value);svg+='<line x1="'+L+'" y1="'+yy+'" x2="'+(W-R)+'" y2="'+yy+'" stroke="#dde4dd"/><text x="'+(L-8)+'" y="'+(yy+5)+'" font-size="15" text-anchor="end">'+f(value)+'</text>';}
 svg+='<text x="24" y="'+(T+plotH/2)+'" font-size="16" text-anchor="middle" transform="rotate(-90 24 '+(T+plotH/2)+')">'+esc(y[1])+'</text><line x1="'+L+'" y1="'+py(lo)+'" x2="'+(W-R)+'" y2="'+py(lo)+'" stroke="#63796a"/>';
 for(const s of series){
  if(s.kind==='bar'){s.values.forEach((v,i)=>{const w=dx*.57,yy=py(v);svg+='<rect x="'+(px(i)-w/2)+'" y="'+yy+'" width="'+w+'" height="'+(py(lo)-yy)+'" fill="#6e9c86" rx="3"><title>'+esc(categories[i]+'：'+f(v))+'</title></rect>';});}
  if(s.kind==='line'){svg+='<polyline fill="none" stroke="#b3733a" stroke-width="3.5" points="'+s.values.map((v,i)=>px(i)+','+py(v)).join(' ')+'"/>';s.values.forEach((v,i)=>{svg+='<circle cx="'+px(i)+'" cy="'+py(v)+'" r="5" fill="#b3733a"><title>'+esc(categories[i]+'：'+f(v))+'</title></circle>';});}
 }
 categories.forEach((c,i)=>{svg+='<text x="'+px(i)+'" y="'+(H-B+27)+'" font-size="15" text-anchor="middle">'+esc(c)+'</text>';});
 if(series.length===2){svg+='<rect x="320" y="476" width="15" height="15" fill="#6e9c86"/><text x="342" y="488" font-size="15">第一代（柱）</text><line x1="512" y1="483" x2="544" y2="483" stroke="#b3733a" stroke-width="3.5"/><text x="551" y="488" font-size="15">第二代（線）</text>';}
 svg+='</g></svg>';
 return {type:'xychart-beta',svg,alt:t[1]+'；'+categories.map((c,i)=>c+'：'+series.map(s=>s.values[i]).join('、')).join('；'),title:t[1],categories,yAxis:{label:y[1],min:lo,max:hi},series};
}
const diagramRe=/^```mermaid\n([\s\S]*?)^```[ \t]*$/gm;
let prepared=source.replace(diagramRe,(_,code)=>{
 const ordinal=diagramInventory.length+1, name='diagram-1-'+String(ordinal).padStart(2,'0');
 const diagram=code.startsWith('flowchart TD')?flowchart(code):xyChart(code);
 assert(diagram.svg.includes('<svg')&&diagram.svg.includes('</svg>'));
 const mmd='diagrams/'+name+'.mmd', svg='diagrams/'+name+'.svg';
 fs.writeFileSync(path.join(dir,mmd),code);
 fs.writeFileSync(path.join(dir,svg),diagram.svg);
 const {svg:svgText,...meta}=diagram;
 diagramInventory.push({ordinal,source:mmd,rendered:svg,source_sha256:sha(code),svg_sha256:sha(svgText),...meta});
 return '\n\n<figure class="diagram numbers-diagram" data-diagram="'+ordinal+'"><img src="'+outBase+svg+'" alt="'+esc(diagram.alt)+'"><figcaption><a href="'+outBase+svg+'" target="_blank" rel="noopener">放大圖解</a> · <a href="'+outBase+mmd+'">原始 Mermaid</a></figcaption></figure>\n\n';
});
// The retrieval provides citation IDs, but not the original link-card metadata.
// Six IDs have direct matching links explicitly included in this response's bibliography.
// The remaining IDs are kept as visible unresolved references, not invented URLs.
const citationURLs = {
 turn695308102search0:'https://www.sefaria.org/Numbers.1?lang=bi',
 turn360308649view0:'https://www.umjc.org/commentary/2022/6/2/numbers-shavuot-and-lifting-up-your-head',
 turn191073456search0:'https://www.chabad.org/library/bible_cdo/aid/9929/jewish/Chapter-1.htm',
 turn342605566view0:'https://torahresource.com/torah-commentary/097-numbers/',
 turn208698777search12:'https://cdn.torahclass.com/tclsmedia/transcript/EN/text-numbers-l02-ch1.pdf',
 turn963047440search0:'https://tidsskrift.dk/hiphilnovum/article/view/152021'
};
const referenceOccurrences = [];
prepared=prepared.replace(/genui([\s\S]*?)/g,(_,json)=>{
 const citation=JSON.parse(json).citation;assert(citation&& (citation.ref||citation.refs));
 const refs=citation.refs||[citation.ref];referenceOccurrences.push(refs);
 return refs.map(ref=>citationURLs[ref]?'<a class="numbers-citation" data-original-ref="'+esc(ref)+'" href="'+esc(citationURLs[ref])+'" title="由原回覆參考資料對應；原引用卡網址未提供">[來源]</a>':'<span class="numbers-citation-unresolved" title="原引用卡網址未提供" data-original-ref="'+esc(ref)+'">[引用待補]</span>').join(' ');
});
const formulas=[];
prepared=prepared.replace(/\\\[([\s\S]*?)\\\]/g,(_,tex)=>{
 formulas.push(tex);
 const visible=tex.trim().replace(/\\times/g,'×').replace(/\\text\{([^{}]*)\}/g,'$1');
 return '\n\n<div class="numbers-math" dir="ltr" data-original-tex="'+esc(tex)+'" style="text-align:center;margin:1em 0;font-size:1.12em">'+esc(visible)+'</div>\n\n';
});
assert.equal(diagramInventory.length,15);
const headings=[],seen=new Set();
const rendered=marked.parse(prepared,{gfm:true});
const html=rendered.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g,(_,level,body)=>{
 const text=unesc(body.replace(/<[^>]*>/g,'')); 
 const verse=Number(level)===2?text.match(/^第(\d+)節/):Number(level)===1?text.match(/^[一二三四五六七八九十]+、民數記1:(\d+)——/):null;
 let id=verse?'v'+verse[1]:'section-'+(headings.length+1);
 assert(!seen.has(id),'Duplicate id: '+id);
 seen.add(id);headings.push({id,text,level:Number(level)});
 return '<h'+level+' id="'+id+'">'+body+'</h'+level+'>';
});
const expectedVerses=Array.from({length:54},(_,i)=>i+1);
const verses=headings.filter(h=>/^v\d+$/.test(h.id)).map(h=>Number(h.id.slice(1)));
assert.deepEqual(verses,expectedVerses);
const tables=(html.match(/<table>/g)||[]).length,sourceTables=(source.match(/^\|[-:| ]+\|\s*$/gm)||[]).length;
assert.equal(tables,sourceTables);assert.equal(tables,93);
assert.equal((html.match(/class="diagram numbers-diagram"/g)||[]).length,15);
assert.equal(formulas.length,4);
assert(!html.includes('genui'));
const record={n:1,html,headings,markdown:outBase+'chapter1.md',summary:'神在曠野中數點祂的百姓',diagramCount:diagramInventory.length};
fs.writeFileSync(path.join(dir,'chapter1.html'),html);
fs.writeFileSync(path.join(dir,'chapter1-record.json'),JSON.stringify(record,null,2)+'\n');
fs.writeFileSync(path.join(dir,'chapters.js'),'const numbersChapters='+JSON.stringify([record])+';\n');
fs.writeFileSync(path.join(dir,'chapter1-diagrams.json'),JSON.stringify(diagramInventory,null,2)+'\n');
const refs=[...new Set(referenceOccurrences.flat())];
const citationInventory={note:'The captured message provides original citation IDs, not resolved link-card metadata. Mapped links are matching bibliography entries, not an independent verification of the original citation card URL. Other references are retained as unresolved.',occurrences:referenceOccurrences,refs:refs.map(id=>({id,status:citationURLs[id]?'matched_bibliography':'unresolved_original_url',url:citationURLs[id]||null}))};
fs.writeFileSync(path.join(dir,'chapter1-citations.json'),JSON.stringify(citationInventory,null,2)+'\n');
const audit={passed:true,source:{conversation_title:'開始研讀民數記',method:'All nine contiguous message-text fragments retrieved without omission; joined without alteration. SHA-256 matched the retrieval cursor text hash.',characters:[...source].length,bytes:Buffer.byteLength(source),sha256:sha(source),first:source.split('\n')[0],last:source.split('\n').at(-1)},counts:{verses:verses.length,headings:headings.length,tables,diagrams:diagramInventory.length,flowcharts:diagramInventory.filter(d=>d.type==='flowchart').length,xycharts:diagramInventory.filter(d=>d.type==='xychart-beta').length,formulas:formulas.length,citation_widgets:referenceOccurrences.length,unique_citation_ids:refs.length,matched_bibliography:refs.filter(r=>citationURLs[r]).length,unresolved_citation_ids:refs.filter(r=>!citationURLs[r]).length,original_markdown_images:(source.match(/!\[[^\]]*\]\(/g)||[]).length},limitations:['Original message text is preserved byte-for-byte. The HTML and SVGs are derived representations, not original ChatGPT screenshots.','Original citation-card target URLs not returned; six bibliography matches and three unresolved IDs retained.','No original image references or image attachments appeared in the captured message text. Mermaid diagrams are generated from the original definitions.']};
fs.writeFileSync(path.join(dir,'chapter1-audit.json'),JSON.stringify(audit,null,2)+'\n');
console.log(JSON.stringify({sourceSha:sha(source),...audit.counts}));
