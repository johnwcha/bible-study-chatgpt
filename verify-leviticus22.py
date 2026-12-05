from pathlib import Path
from html.parser import HTMLParser
import re,json,hashlib,xml.etree.ElementTree as ET
p=Path(__file__).parent/'dist/full/leviticus'
class ReadHTML(HTMLParser):
    def __init__(self):
        super().__init__();self.text=[];self.ids=[];self.links=[];self.tags={}
    def handle_starttag(self,tag,attrs):
        self.tags[tag]=self.tags.get(tag,0)+1
        a=dict(attrs)
        if 'id' in a:self.ids.append(a['id'])
        if tag=='a':self.links.append(a.get('href',''))
    def handle_data(self,s):self.text.append(s)
html=(p/'chapter22.html').read_text(encoding='utf8');doc=ReadHTML();doc.feed(html)
text=re.sub(r'\s+','',''.join(doc.text))
audit=json.loads((p/'chapter22-audit.json').read_text(encoding='utf8'))
assert audit['passed'] and audit['verses']==33 and len(audit['responses'])==6
assert doc.tags['table']==audit['tables']==39
assert len(doc.ids)==len(set(doc.ids))
assert all(f'v{i}' in doc.ids for i in range(1,34))
assert doc.tags['details']==20
checked=0
for entry in audit['responses']:
    src=(p/entry['file']).read_text(encoding='utf8')
    assert hashlib.sha256(src.encode()).hexdigest()==entry['sha256']
    # All standalone prose lines are present; markup/data are verified separately.
    for line in src.splitlines():
        line=line.strip()
        if not line or line.startswith(('<','{','|','\\')) or '{' in line or '\\' in line:continue
        line=re.sub(r'<[^>]+>','',line)
        line=re.sub(r'^[#>\-*\d. ]+','',line).replace('*','')
        if len(line)<4:continue
        assert re.sub(r'\s+','',line) in text,(entry['file'],line)
        checked+=1
    for field in re.findall(r'[qa]:"([^"\n]+)"',src):
        assert re.sub(r'\s+','',field) in text,field
for item in audit['svg_diagrams']:
    data=(p/item['file']).read_bytes();assert hashlib.sha256(data).hexdigest()==item['sha256']
    ET.fromstring(data)
assert len(audit['svg_diagrams'])==5
images=json.loads((p/'chapter22-images.json').read_text(encoding='utf8'))
assert len(images)==55
assert all(item['id'] in html and re.sub(r'\s+','',item['query']) in text for item in images)
assert not re.search(r'<(?:Cite|AsyncImage|card|row|box|grid)\b|\{#each|\{#if|LV22MATH',html)
expected_refs=[]
for entry in audit['responses']:
    src=(p/entry['file']).read_text(encoding='utf8')
    for widget in re.findall(r'<Cite\b[^>]*?/>',src):
        expected_refs.extend(re.findall(r'turn\d+(?:search|view|youtube)\d+',widget))
assert re.findall(r'data-original-ref="([^"]+)"',html)==expected_refs
verification={'passed':True,'responses':6,'verses':33,'tables':39,'svg_diagrams':5,'image_placeholders':55,'discussion_questions_with_answers':20,'verified_prose_lines':checked,'unique_heading_ids':len(doc.ids),'source_sha256':audit['source_sha256'],'browser_preview':'not_performed'}
(p/'chapter22-verification.json').write_text(json.dumps(verification,ensure_ascii=False,indent=2),encoding='utf8')
print(json.dumps(verification,ensure_ascii=False))
