const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { marked } = require('marked');
const dir = path.join(__dirname, 'dist/full/numbers');
const outBase = 'full/numbers/';
const sourcePath = path.join(dir, 'chapter3.md');
const source = fs.readFileSync(sourcePath, 'utf8');
const sha = text => crypto.createHash('sha256').update(text).digest('hex');
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const unesc = s => s.replace(/&(?:amp|lt|gt|quot|#39|#x27|#x2F);/g,x=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'",'&#x27;':"'",'&#x2F;':'/'}[x]));
const font = 'Noto Sans CJK TC, Noto Sans CJK SC, sans-serif';
fs.mkdirSync(path.join(dir,'diagrams'),{recursive:true});
const diagramInventory = [];
function flowchart(code){
 const nodes=new Map(), edges=[], styles={}
 for(const line of code.trim().split('\n').slice(1)){
  if(line.trim().startsWith('style ')){
   const [,id,attrs]=line.trim().split(' ')
   styles[id]=Object.fromEntries(attrs.split(',').map(x=>x.split(':')))
   continue
  }
  const pair=line.trim().split(' --> ').map(s=>{
   const [,id,label]=s.match(/^([A-Z])(?:\["(.*?)"\])?$/)
   if(label)nodes.set(id,label.replaceAll('<br/>','\n'))
   assert(nodes.has(id))
   return id
  })
  assert.equal(pair.length,2)
  edges.push(pair)
 }
 const dot=['digraph {graph [bgcolor="transparent" pad=.2 ranksep=.38];node [shape=box style="rounded,filled" fontname="Noto Sans CJK TC" fontsize=15 margin=".2,.13"];edge [color="#507d68" arrowsize=.75];']
 for(const [id,label] of nodes){
  const s=styles[id]||{}
  dot.push(id+' [label='+JSON.stringify(label)+' fillcolor="'+(s.fill||'#edf3ed')+'" fontcolor="'+(s.color||'#203c27')+'" color="'+(s.stroke||'#507d68')+'" penwidth='+(parseInt(s['stroke-width'])||1)+'];')
 }
 dot.push(...edges.map(e=>e.join(' -> ')+';'),'}')
 const svg=execFileSync('dot',['-Tsvg'],{input:dot.join('\n'),encoding:'utf8'}).replace(/^[\s\S]*?(<svg)/,'$1')
 return {type:'flowchart',svg,alt:[...nodes.values()].join('；'),nodes:[...nodes],edges}
}
const diagramRe=/^```mermaid\n([\s\S]*?)^```[ \t]*$/gm;
let prepared=source.replace(diagramRe,(_,code)=>{
 const ordinal=diagramInventory.length+1, name='diagram-3-'+String(ordinal).padStart(2,'0');
 const diagram=flowchart(code);
 assert(diagram.svg.includes('<svg')&&diagram.svg.includes('</svg>'));
 const mmd='diagrams/'+name+'.mmd', svg='diagrams/'+name+'.svg';
 fs.writeFileSync(path.join(dir,mmd),code);
 fs.writeFileSync(path.join(dir,svg),diagram.svg);
 const {svg:svgText,...meta}=diagram;
 diagramInventory.push({ordinal,source:mmd,rendered:svg,source_sha256:sha(code),svg_sha256:sha(svgText),...meta});
 return '\n\n<figure class="diagram numbers-diagram" data-diagram="'+ordinal+'"><img src="'+outBase+svg+'" alt="'+esc(diagram.alt)+'"><figcaption><a href="'+outBase+svg+'" target="_blank" rel="noopener">放大圖解</a> · <a href="'+outBase+mmd+'">原始 Mermaid</a></figcaption></figure>\n\n';
});
prepared=prepared.replace(/^\\\[\n([^\n]+)\n\\\]$/gm,(_,s)=>{
 const plain=s.replaceAll('\\div','÷').replaceAll('\\times','×').replaceAll('\\approx','≈').replaceAll('-','−').replace(/([=+÷×≈−])/g,' $1 ')
 return '<p class="formula" dir="ltr" style="text-align:center;overflow-x:auto;font-variant-numeric:tabular-nums">'+esc(plain)+'</p>'
})
const headings=[],seen=new Set();
const rendered=marked.parse(prepared,{gfm:true});
const html=rendered.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g,(_,level,body)=>{
 const text=unesc(body.replace(/<[^>]*>/g,'')); 
 const verse=text.match(/^(?:十[四五]、)?第([0-9]+)節(?:｜|——)/);
 let id=verse?'v'+verse[1]:'section-'+(headings.length+1);
 assert(!seen.has(id),'Duplicate id: '+id);
 seen.add(id);headings.push({id,text,level:Number(level)});
 return '<h'+level+' id="'+id+'">'+body+'</h'+level+'>';
});
const record={n:3,html,headings,markdown:outBase+'chapter3.md',summary:'利未人的揀選、頭生的贖價與聖所的守護者',diagramCount:diagramInventory.length};
fs.writeFileSync(path.join(dir,'chapter3.html'),html);
fs.writeFileSync(path.join(dir,'chapter3-record.json'),JSON.stringify(record,null,2)+'\n');
fs.writeFileSync(path.join(dir,'chapter3-diagrams.json'),JSON.stringify(diagramInventory,null,2)+'\n');
assert.deepEqual(headings.filter(h=>/^v/.test(h.id)).map(h=>h.id),Array.from({length:51},(_,i)=>'v'+(i+1)))
assert.equal(diagramInventory.length,25)
assert.equal(html.split('<table>').length-1,89)
assert.equal(headings.filter(h=>h.level===1).length,30)
const records=fs.readdirSync(dir).filter(f=>/^chapter\d+-record\.json$/.test(f)).map(f=>JSON.parse(fs.readFileSync(path.join(dir,f)))).sort((a,b)=>a.n-b.n)
fs.writeFileSync(path.join(dir,'chapters.js'),'const numbersChapters='+JSON.stringify(records)+';\n')
console.log(headings.length,html.length)
