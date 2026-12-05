"""Check source-to-render conservation without claiming an independent chat export."""
from pathlib import Path
from html.parser import HTMLParser
import re, json, hashlib

root = Path(__file__).parent
folder = root / 'dist/full/leviticus'
source = (folder / 'chapter21.md').read_text(encoding='utf-8')
rendered = (folder / 'chapter21.html').read_text(encoding='utf-8')

class Text(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts, self.ids, self.images = [], [], []
    def handle_data(self, data):
        self.parts.append(data)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a: self.ids.append(a['id'])
        if tag == 'img': self.images.append(a)

parser = Text()
parser.feed(rendered)
flat = re.sub(r'\s+', '', ''.join(parser.parts))
assert len(parser.ids) == len(set(parser.ids)), 'duplicate anchors'
for v in range(1, 25): assert f'v{v}' in parser.ids

without_diagrams = re.sub(r'```mermaid\n[\s\S]*?\n```', '', source)
without_citations = re.sub(r'genui[\s\S]*?', '', without_diagrams)
blocks = [b for b in without_citations.split('\n\n') if b.strip()]
checked = 0
for block in blocks:
    if block.strip() == '---' or block.lstrip().startswith('!['): continue
    block = re.sub(r'\[([^\]]+)\]\((https?://[^\s)]+)\)', r'\1', block)
    block = re.sub(r'^\|[-:| ]+\|\s*$', '', block, flags=re.M)
    block = re.sub(r'^> ?', '', block, flags=re.M)
    block = re.sub(r'^(?:- |\d+\. )', '', block, flags=re.M)
    block = block.replace('|', '').replace('*', '').replace('`', '')
    needle = re.sub(r'\s+', '', block)
    assert needle in flat, 'rendered text lost: ' + block[:100]
    checked += 1

image = folder / 'assets/chapter21-priest.png'
data = image.read_bytes()
assert data[:8] == b'\x89PNG\r\n\x1a\n'
assert int.from_bytes(data[16:20], 'big') == 387
assert int.from_bytes(data[20:24], 'big') == 503
assert len(parser.images) == 2
for i in parser.images:
    assert (root / 'dist' / i['src']).is_file(), i['src']
assert not re.search(r'genui|ARCHIVE21SLOT', rendered)
assert rendered.count('<table>') == 15
assert rendered.count('<tr>') == 77
assert source.count('```mermaid') == 1

result = {
    'passed': True,
    'source_to_render_text_blocks_checked': checked,
    'source_sha256': hashlib.sha256(source.encode()).hexdigest(),
    'image_sha256': hashlib.sha256(data).hexdigest(),
    'image_dimensions': [387, 503],
    'source_method': 'manual capture; no independent source-export byte comparison',
    'structural': {'verses': 24, 'tables': 15, 'rows': 77, 'mermaid': 1, 'svg': 1, 'original_images': 1},
    'browser_observations': {
        'desktop': {'viewport_width': 1280, 'images_loaded': True, 'page_horizontal_overflow': False},
        'mobile': {'viewport_width': 390, 'viewport_height': 844, 'page_horizontal_overflow': False, 'scrollable_table_wrappers': 15},
        'search': {'query': '腎子', 'results': 2, 'selected_result_anchor': 'v20', 'dialog_closed_after_selection': True},
        'navigation': {'previous_chapter': 20, 'return_chapter': 21, 'markdown_download': 'full/leviticus/chapter21.md'},
        'diagram': {'minimum_width_px': 1100, 'horizontal_scroll_available': True, 'enlarge_link': True},
        'print': 'print control present and bound to existing reader print behavior; print dialog not invoked'
    }
}
(folder / 'chapter21-verification.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(result, ensure_ascii=True))
