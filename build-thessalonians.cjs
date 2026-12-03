// Render the book-specific canonical Markdown without changing Galatians.
const fs=require('fs');
const path=require('path');
const deps=process.env.BIBLE_NODE_MODULES||path.join(process.env.LOCALAPPDATA||'','..','..','.cache','codex-runtimes','codex-primary-runtime','dependencies','node','node_modules');
function dep(name){try{return require(name)}catch{return require(path.join(deps,name))}}
const {marked}=dep('marked'), {instance}=dep('@viz-js/viz');
const escape=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const out=process.argv[2]||path.join(__dirname,'dist','full','1-thessalonians');
const src=process.argv[3]||out;
const base='full/1-thessalonians/';
const expectedVerses=[10,20,13,18,28],expectedTables=[22,33,30,42,59],expectedDiagrams=[4,2,4,5,7];
(async()=>{
 const viz=await instance();fs.mkdirSync(out,{recursive:true});
 const records=[];
 function diagram(code,number){
  const nodes=new Map(),edges=[];
  const lines=code.trim().split('\n');if(lines.shift().trim()!=='flowchart TD')throw Error('Unsupported Mermaid orientation');
  for(const line of lines){
   for(const m of line.matchAll(/([A-Za-z][\w]*)\["([^"]*)"\]/g))nodes.set(m[1],m[2]);
   const e=line.trim().replace(/\["[^"]*"\]/g,'').match(/^([A-Za-z][\w]*)\s*-->\s*(?:\|"?([^|]*?)"?\|\s*)?([A-Za-z][\w]*)$/);
   if(!e)throw Error('Unsupported Mermaid: '+line);edges.push([e[1],e[3],e[2]]);
  }
  if(edges.some(([a,b])=>!nodes.has(a)||!nodes.has(b)))throw Error('Undefined diagram node');
  const q=JSON.stringify;
  const dot='digraph { graph [rankdir=TB bgcolor="transparent" pad=.15 nodesep=.3 ranksep=.35]; node [shape=box style="rounded,filled" fillcolor="#edf3ed" color="#507d68" fontname="Noto Sans CJK TC" fontsize=13 margin=".15,.11"]; edge [color="#507d68" arrowsize=.65 fontname="Noto Sans CJK TC" fontsize=11]; '+[...nodes].map(([k,v])=>k+' [label='+q(v)+'];').join('\n')+edges.map(([a,b,l])=>a+' -> '+b+(l?' [label='+q(l)+']':'')+';').join('\n')+'}';
  const svg=viz.renderString(dot,{format:'svg'}).replace(/^[\s\S]*?(<svg)/,'$1');
  if(!svg.startsWith('<svg')||!svg.includes('</svg>'))throw Error('Invalid SVG');
  const filename='diagram-'+number+'.svg';fs.writeFileSync(path.join(out,filename),svg);
  return `<figure class="diagram"><img src="${base+filename}" alt="${escape([...nodes.values()].join('；'))}"><details><summary>原始 Mermaid 圖表</summary><pre>${escape(code)}</pre></details></figure>`;
 }
 for(let n=1;n<=5;n++){
  const name='chapter'+n+'.md';const source=fs.readFileSync(path.join(src,name),'utf8');
  let count=0;const rendered=marked.parse(source.replace(/```mermaid\n([\s\S]*?)```/g,(_,code)=>'\n\n'+diagram(code,n+'-'+(++count))+'\n\n'),{gfm:true});
  const headings=[],seen=new Set();
  const html=rendered.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g,(_,level,body)=>{
   const text=body.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
   const verse=text.match(new RegExp('^'+n+':(\\d+)'));
   let id=verse?'v'+verse[1]:'section-'+(headings.length+1);
   if(seen.has(id))id='section-'+(headings.length+1);
   seen.add(id);headings.push({id,text,level:Number(level)});
   return '<h'+level+' id="'+id+'">'+body+'</h'+level+'>';
  });
  const verses=headings.filter(h=>/^v\d+$/.test(h.id)).map(h=>Number(h.id.slice(1)));
  const tables=(html.match(/<table>/g)||[]).length;
  if(verses.join(',')!==Array.from({length:expectedVerses[n-1]},(_,i)=>i+1).join(',')||tables!==expectedTables[n-1]||count!==expectedDiagrams[n-1])throw Error('Chapter '+n+' validation: verses='+verses+' tables='+tables+' figures='+count);
  fs.writeFileSync(path.join(out,name),source);
  records.push({n,html,headings,markdown:base+name,summary:headings[1]?.text||'',diagramCount:count});
  console.log(JSON.stringify({n,verses:verses.length,tables,diagrams:count,headings:headings.length}));
 }
 fs.writeFileSync(path.join(out,'chapters.js'),'const thessaloniansChapters='+JSON.stringify(records)+';\n');
 if(path.resolve(src)!==path.resolve(out)){
  fs.copyFileSync(path.join(src,'manifest.json'),path.join(out,'manifest.json'));
  fs.copyFileSync(path.join(src,'README.md'),path.join(out,'README.md'));
 }
})().catch(e=>{console.error(e);process.exitCode=1});
