const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const dir=path.join(__dirname,'dist/full/leviticus');
const audit=JSON.parse(fs.readFileSync(path.join(dir,'chapter20-audit.json'),'utf8'));
const count=(s,re)=>(s.match(re)||[]).length;
for(const response of audit.responses){
 const s=fs.readFileSync(path.join(dir,response.file),'utf8'),h=fs.readFileSync(path.join(dir,response.file.replace('.md','.html')),'utf8');
 const sourceRows=s.split('\n').filter(l=>l.trim().startsWith('|')&&!/^\|[-:| ]+\|\s*$/.test(l.trim()));
 assert.equal(count(h,/<tr>/g),sourceRows.length,response.file+' table rows');
 assert.equal(count(h,/<svg /g),0);
 assert.equal(count(h,/<table>/g),response.tables);
 assert(!/ARCHIVEPLACEHOLDER|\{@body|\{#each|<Cite|<AsyncImage/.test(h),response.file+' raw rendering tokens');
}
const html=fs.readFileSync(path.join(dir,'chapter20.html'),'utf8');
const ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);assert.equal(ids.length,new Set(ids).size,'unique anchors');
assert.equal(count(html,/<details>/g),28,'questions');
assert.equal(count(html,/class="image-placeholder"/g),47,'placeholder positions');
assert.equal(count(html,/<table>/g),58,'tables');
assert.equal(count(html,/<section class="archive-response"/g),8,'responses');
assert(html.includes('說明親近神、事奉神的人為甚麼需要承擔更嚴格的責任。'),'first reply final sentence');
assert(html.includes('至此，《利未記》第20章全部27節研讀完成。'),'resume final sentence');
for(const m of html.matchAll(/src="full\/leviticus\/([^"]+)"/g))assert(fs.existsSync(path.join(dir,m[1])),m[1]);
for(const svg of audit.svg_diagrams){const s=fs.readFileSync(path.join(dir,svg.file),'utf8');assert(s.startsWith('<svg '));assert(!/[{}]/.test(s),'no unevaluated SVG expressions');assert(s.includes('viewBox='));assert(s.includes('xmlns="http://www.w3.org/2000/svg"'));}
const ctx={};vm.runInNewContext(fs.readFileSync(path.join(dir,'chapters.js'),'utf8')+';this.records=leviticusChapters',ctx);
assert.deepEqual(Array.from(ctx.records,c=>c.n),[19,20]);
assert.equal(ctx.records.find(c=>c.n===20).headings.filter(h=>/^v\d+$/.test(h.id)).length,27);
const imageInventory=JSON.parse(fs.readFileSync(path.join(dir,'chapter20-images.json'),'utf8'));assert(imageInventory.every(x=>x.query&&x.status==='original_asset_unavailable'));
const result={passed:true,responses:8,verses:27,tables:58,table_rows:count(html,/<tr>/g),svg:10,image_placeholders:47,questions:28,source_method:'manual',browser_preview:'unavailable'};
fs.writeFileSync(path.join(dir,'chapter20-verification.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
