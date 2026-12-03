const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { marked } = require('marked');
const root = path.join(__dirname,'dist');
const escape = s => s.replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const citationUrls = {
 turn586205890view2:'https://torahresource.com/product/galatians-commentary/',
 turn865632665search0:'https://www.biblegateway.com/passage/?search=Galatians+1&version=CJB',
 turn433224062search0:'https://biblehub.com/interlinear/galatians/1-18.htm',
 turn586205890view0:'https://www.biblegateway.com/passage/?search=Galatians+1&version=CUV',
 turn586205890view1:'https://www.biblegateway.com/passage/?search=Galatians+1&version=SBLGNT',
 turn680988049view0:'https://kifakz.github.io/eng/bible/stern/stern_galatam_02.html',
 turn100431135search3:'https://www.biblegateway.com/passage/?search=Galatians+2&version=CJB',
 turn100431135search0:'https://www.biblegateway.com/passage/?search=Galatians+2%3A14-16&version=CJB',
 turn100431135search1:'https://www.biblegateway.com/passage/?search=Galatians+2%3A16&version=CJB',
 turn100431135search5:'https://www.biblegateway.com/passage/?search=Galatians+2&version=CJB',
 turn680988049search1:'https://cnbible.com/cu/galatians/2.htm',
 turn728490632search0:'https://www.biblegateway.com/passage/?search=Galatians+2&version=SBLGNT',
 turn325795823view0:'https://kifakz.github.io/eng/bible/stern/stern_galatam_03.html',
 turn325795823search2:'https://www.biblegateway.com/passage/?search=Galatians+3%3A10-14&version=CJB',
 turn325795823search3:'https://www.biblegateway.com/passage/?search=Galatians+3%3A10-12&version=CJB',
 turn326431253search48:'https://3182d453b68388416980-71bc4c8fd3e50b4ee0e248e517d3026f.ssl.cf2.rackcdn.com/uploaded/p/0e14302688_1653332934_pp5-galatians-remaster-transcript.pdf',
 turn637025812search3:'https://openbible.info/labs/asv-interlinear/Gal.3',
 turn637025812search0:'https://cnbible.com/cu/galatians/3.htm',
 turn637025812view0:'https://www.biblegateway.com/passage/?search=Galatians+3&version=SBLGNT',
 turn338050670view0:'https://kifakz.github.io/eng/bible/stern/stern_galatam_04.html',
 turn678563003search2:'https://biblia.com/bible/hlybbltrdshndtn/galatians/4/4-8',
 turn832156513search0:'https://www.biblegateway.com/passage/?search=Galatians+4&version=SBLGNT',
 turn338050670search1:'https://kifakz.github.io/eng/bible/stern/stern_galatam_04.html',
 turn678563003search0:'https://cnbible.com/cu/galatians/4.htm',
 turn358482865search0:'https://www.markkinzer.com/pmj',
 turn132496272search48:'https://static1.squarespace.com/static/5a1eebaef43b55b309dc0125/t/6648072e0415ec67290db5f1/1715996462941/RudolphOne%2BNew%2BMan%2C%2BHebrew%2BRoots%2C%2BReplacement%2BTheology%2BThe%2BKings%2BCollective%2B9_3_21.pdf',
 turn378681102search0:'https://kifakz.github.io/eng/bible/stern/stern_galatam_05.html',
 turn378681102search2:'https://www.biblegateway.com/passage/?search=Galatians+5&version=SBLGNT',
 turn132496272search2:'https://bibliadia.com/zh/%E5%8A%A0%E6%8B%89%E5%A4%AA%E6%9B%B8-5',
 turn829711172view1:'https://cloud.arielcontent.org/free/mbs006m.pdf',
 turn750164926view0:'https://kifakz.github.io/eng/bible/stern/stern_galatam_06.html',
 turn750164926view1:'https://www.ariel.org/assets/documents/outlines/galatians-handout.pdf',
 turn851374533search2:'https://doi.org/10.1017/S0028688510000056',
 turn829711172view0:'https://kifakz.github.io/eng/bible/stern/stern_galatam_06.html',
 turn532523124search0:'https://www.biblegateway.com/passage/?search=Galatians+6&version=SBLGNT',
 turn475177942view1:'https://www.biblegateway.com/passage/?search=Galatians+6&version=SBLGNT',
 turn750164926search0:'https://cnbible.com/cu/galatians/6.htm'
};
function diagram(code, id){
  const nodes = new Map(), edges=[];
  for(const raw of code.trim().split('\n').slice(1)){
    const line=raw.trim();
    for(const m of line.matchAll(/([A-Za-z][\w]*)\["([^"]*)"\]/g))nodes.set(m[1],m[2].replace(/<br\s*\/?\s*>/g,'\n'));
    const simple=line.replace(/\["[^"]*"\]/g,'').match(/^([A-Za-z][\w]*)\s*-->\s*([A-Za-z][\w]*)$/);
    if(simple)edges.push(simple.slice(1));
    else if(line)throw Error('Unsupported Mermaid statement: '+line);
  }
  const q=s=>JSON.stringify(s);
  const dot='digraph { graph [rankdir=TB bgcolor="transparent" pad=.15 nodesep=.3 ranksep=.35]; node [shape=box style="rounded,filled" fillcolor="#edf3ed" color="#507d68" fontname="Noto Sans CJK TC" fontsize=13 margin=".15,.11"]; edge [color="#507d68" arrowsize=.65]; '+[...nodes].map(([k,v])=>k+' [label='+q(v)+'];').join('\n')+edges.map(e=>e.join(' -> ')+';').join('\n')+'}';
  const svg=execFileSync('dot',['-Tsvg'],{input:dot,encoding:'utf8'}).replace(/^([\s\S]*?)(<svg)/,'$2');
  const name='diagram-'+id+'.svg';
  fs.writeFileSync(path.join(root,'full',name),svg);
  return '<figure class="diagram"><img src="full/'+name+'" alt="'+escape([...nodes.values()].join('；'))+'"><details><summary>原始 Mermaid 圖表</summary><pre>'+escape(code)+'</pre></details></figure>';
}
const full=[];
for(let chapter=1;chapter<=6;chapter++){
  const original=fs.readFileSync(path.join(root,'full','chapter'+chapter+'.md'),'utf8');
  let diagramCount=0;
  const source=original.replace(/genui\{"citation":(\{[^}]*\})\}/g,(_all,j)=>{
    const c=JSON.parse(j);
    return (c.refs||[c.ref]).map((ref,i)=>citationUrls[ref]?' [參考來源'+(i+1)+']('+citationUrls[ref]+')':' [參考資料見章末]').join(' ');
  });
  const html=marked.parse(source.replace(/```mermaid\n([\s\S]*?)```/g,(_,code)=>'\n\n'+diagram(code,chapter+'-'+(++diagramCount))+'\n\n'),{gfm:true});
  const headings=[];
  const annotated=html.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g,(match,level,body)=>{
    const text=body.replace(/<[^>]*>/g,'');
    const verse=text.match(new RegExp('^'+chapter+':(\\d+)'));
    const id=verse?'v'+verse[1]:'section-'+(headings.length+1);
    headings.push({id,text,level:Number(level)});
    return '<h'+level+' id="'+id+'">'+body+'</h'+level+'>';
  });
  full.push({html:annotated,headings,source,diagramCount});
  console.log('Chapter '+chapter+': '+original.length+' characters, '+headings.length+' headings, '+diagramCount+' diagrams, '+(html.match(/<table>/g)||[]).length+' tables');
}
fs.writeFileSync(path.join(root,'full','chapters.js'),'const fullChapters='+JSON.stringify(full)+';\n');
