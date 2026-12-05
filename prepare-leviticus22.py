from pathlib import Path
import re
p=Path(__file__).parent/'dist/full/leviticus'
for i in range(1,5):
    f=p/f'chapter22-response{i:02}.md'
    f.write_text(f.read_text(encoding='utf8'),encoding='utf8',newline='\n')
s=(p/'chapter22-response03.md').read_text(encoding='utf8')
s=s[s.index('# 八、'):]
s=s.replace('# 八、22:31–33　尊神的名為聖','# 八、22:31–33　尊神的名為聖（續）',1).replace('《利未記》聖潔條例背後的目的。','《利未記》所有聖潔條例背後的目的。',1).replace('Kaddish（ קדיש ）','Kaddish（קדיש）')
s=re.sub(r'<Cite\b[^>]*?/>','',s)
(p/'chapter22-response05.md').write_text(s,encoding='utf8',newline='\n')
s=(p/'chapter22-response04.md').read_text(encoding='utf8')
s=s.replace('以能查證的著作及講論為基礎。','以先前查證的著作及講論為基礎。',1)
s=re.sub(r'<Cite\b[^>]*?/>','',s)
s=s.replace('<AsyncVideo ref="turn894761547youtube34"/>','講道影片：<Link url="https://www.youtube.com/watch?v=qSfylvZKF0Y">Lesson 32 — Leviticus 22</Link>。')
diagram='''<card gap={2}>
  <grid columns={2}>
    <grid-item>
      <AsyncImage query="Aaron biblical high priest breastplate tabernacle sacred vestments illustration" aspectRatio="4:5"/>
      **利未記第21章**
      <caption>合宜的祭司</caption>
    </grid-item>
    <grid-item>
      <AsyncImage query="spotless white sacrificial lamb pastoral biblical setting" aspectRatio="4:5"/>
      **利未記第22章**
      <caption>合宜的祭物</caption>
    </grid-item>
  </grid>
  <row justify="center" gap={12}>
    <icon name="arrow-down-right" size="2xl"/>
    <icon name="arrow-down-left" size="2xl"/>
  </row>
  <box background="#E0EDE3" theme="light" radius="lg" padding={4} align="center">
    <title size="xl">Yeshua — 耶穌基督</title>
    **既是大祭司，也是祭物**
    <caption>希伯來書7:26–28；9:11–14</caption>
  </box>
</card>

'''
anchor='| 利未記 | 希伯來書及其他新約經文 |'
s=s.replace(anchor,diagram+anchor,1).replace('maxWidth="78px"','maxWidth="88px"')
s=re.sub(r'n:"0[1-5]",','',s).replace('}] as item}', '}] as item,i}').replace('item.n!=="05"','i<4')
s+='''
<box background="surface" border radius="lg" padding={3} gap={2}>
  <row align="center">
    <icon name="check-circle-filled" color="success" size="lg"/>
    **第22章研讀已全部完成**
  </row>
  <caption>包括全部33節經文、希伯來原文、猶太傳統註釋、彌賽亞猶太觀點、圖解、翻譯比較、小組討論及參考資料。</caption>
</box>
'''
(p/'chapter22-response06.md').write_text(s,encoding='utf8',newline='\n')
parts=[(p/f'chapter22-response{i:02}.md').read_text(encoding='utf8') for i in range(1,7)]
(p/'chapter22.md').write_text('\n\n'.join(s.rstrip() for s in parts)+'\n',encoding='utf8',newline='\n')
print([(i+1,len(s)) for i,s in enumerate(parts)])
