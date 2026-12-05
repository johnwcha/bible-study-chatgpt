# 九、小組查經討論問題

以下分為經文觀察、原文理解、神學思考及實際應用四個階段。

{@body const groups=[{title:"經文觀察",items:[["第18、19、20章的主要目的有甚麼分別？","第18章確立禁令，第19章教導聖潔生活，第20章說明違背相關誡命的後果。"],["第20章為甚麼首先討論摩洛崇拜，而不是性倫理？","整章的根本是對神的忠誠，其他生活規範也建立在這個立約關係上。"],["第6節與第27節有甚麼不同？","一節主要針對求問者，另一節針對從事通靈活動的人。"],["第24至26節重複使用哪一個希伯來文字根？","בדל（Badal），即分別、區隔。"]]},{title:"原文與經文難題",items:[["第7節的「自潔成聖」與第15章的潔淨是同一個概念嗎？","不是。20:7使用成聖的字根 קדש，而不是表示潔淨的 טהר。"],["剪除（Karet）是否一定等於司法死刑？","不一定。部分經文明確表示剪除是神施行的審判，其具體形式有不同解釋。"],["為甚麼利未記20:21禁止娶兄弟之妻，申命記25章卻要求這樣做？","前者是一般禁令，後者是在兄弟死亡而無後裔等條件下的特殊條例。"],["利未記15:24與20:18的後果為甚麼不同？","兩段經文分別強調禮儀不潔淨及違背誡命的責任，傳統解經也涉及故意與無意的區別。"]]},{title:"神學思考",items:[["第7節要求人成聖，第8節卻說神使人成聖，兩者如何協調？","神的揀選及恩典是基礎，人的順服是對神呼召的回應。"],["為甚麼個人在聖所外犯罪仍然會玷污聖所？","因為群體的聖潔和神住在群體中間的關係密不可分。"],["以色列被揀選，是否代表神不會審判以色列？","不是。20:22警告以色列若效法列國，也可能被土地吐出。"],["聖潔的最終目的是與別人不同，還是歸屬神？","20:26指出目的在於成為屬神的人，分別只是其中一個重要方面。"]]},{title:"實際生活應用",items:[["今天的教會是否也可能犯第4節「佯為不見」的錯誤？","例如為維護組織形象而掩蓋虐待、欺詐或其他嚴重傷害。"],["教會如何同時維護聖潔、公義與恩典？","需要保護受害者、查明事實、適當究責，也為悔改及挽回保留空間。"],["當神沒有立刻回答禱告時，我們會不會像掃羅一樣轉向不適當的方法尋求答案？","討論信靠神、耐心等候及尋求合宜指引的實際困難。"],["你在甚麼日常生活細節中，最能意識到自己是屬神的？","例如金錢使用、說話、家庭關係、工作誠信及對弱小者的態度。"]]}]}
{@body const [opened,setOpened]=DIL.useState({})}
<card gap={3}>
  <row align="center">
    <title size="lg">互動查經討論卡</title>
    <spacer/>
    <badge>16道問題</badge>
  </row>
  <caption>帶領小組時可先自由討論，再點選問題查看參考方向。</caption>
  {#each groups as group,g}
    <box gap={2}>
      <title size="md">{g+1}. {group.title}</title>
      {#each group.items as item,i}
        <box border radius="md" padding={3} gap={2} key={g*4+i}>
          <pressable onClick={()=>setOpened(old=>({...old,[g*4+i]:!old[g*4+i]}))}>
            <row align="center">
              <text color="secondary" weight="medium" tabularNums={true}>{String(g*4+i+1).padStart(2,"0")}</text>
              <box flex={1}><text weight="medium">{item[0]}</text></box>
              <icon name={opened[g*4+i]?"chevron-up":"chevron-down"} color="secondary"/>
            </row>
          </pressable>
          {#if opened[g*4+i]}
            <divider color="subtle"/>
            <caption color="success" weight="medium">參考方向</caption>
            {item[1]}
          {/if}
        </box>
      {/each}
    </box>
  {/each}
  <row>
    <button color="secondary" variant="outline" onClick={()=>setOpened(Object.fromEntries(Array.from({length:16},(_,i)=>[i,true])))}>展開所有答案</button>
    <button color="secondary" variant="outline" onClick={()=>setOpened({})}>收起所有答案</button>
  </row>
</card>

## 建議小組查經流程（90分鐘）

| 時間 | 研讀內容 |
|---|---|
| 10分鐘 | 回顧第18、19章 |
| 15分鐘 | 20:1–6：敬拜的忠誠及群體責任 |
| 10分鐘 | 20:7–8：神使人成聖 |
| 15分鐘 | 20:9–16：家庭與性倫理 |
| 15分鐘 | 20:17–21：親屬關係及經文難題 |
| 15分鐘 | 20:22–27：分別歸神 |
| 10分鐘 | 新約對照、討論與禱告 |

---

# 十、參考資料

## A. 希伯來文聖經及猶太傳統註釋

<box gap={3}>
  <row align="start">
    <AsyncImage query="Biblia Hebraica Stuttgartensia Hebrew Bible scholarly edition cover" aspectRatio="3:4" maxWidth="73px" fit="contain"/>
    <box flex={1} gap={1}>
      **Biblia Hebraica Stuttgartensia（BHS）**
      <caption>希伯來文聖經學術版本</caption>
      適合核對馬所拉文本、希伯來文詞彙及文法。
      <Link url="https://www.sefaria.org/Leviticus.20">Sefaria 線上希伯來文經文</Link>
    </box>
  </row>
  <divider/>
  <row align="start">
    <AsyncImage query="Sifra Torat Kohanim Hebrew Jewish midrash book cover" aspectRatio="3:4" maxWidth="73px" fit="contain"/>
    <box flex={1} gap={1}>
      **Sifra — Torat Kohanim**
      <caption>ספרא／תורת כהנים</caption>
      利未記重要的古代拉比法律米德拉什，尤其適合研讀20:2、25及26。
      <Link url="https://www.sefaria.org/Sifra">Sifra 線上文本</Link>
    </box>
  </row>
  <divider/>
  <row align="start">
    <AsyncImage query="Rashi Torah commentary Hebrew Chumash vintage book cover" aspectRatio="3:4" maxWidth="73px" fit="contain"/>
    <box flex={1} gap={1}>
      **Rashi on Leviticus 20**
      <caption>Rabbi Shlomo Yitzchaki（1040–1105）</caption>
      經常引用 Sifra、米德拉什及塔木德，有助於理解古典猶太釋經。
      <Link url="https://www.chabad.org/library/bible_cdo/aid/9921/showrashi/true">第20章希伯來文及 Rashi 註釋</Link>
    </box>
  </row>
  <divider/>
  <row align="start">
    <AsyncImage query="Targum Onkelos Aramaic Torah book cover Hebrew" aspectRatio="3:4" maxWidth="73px" fit="contain"/>
    <box flex={1} gap={1}>
      **Targum Onkelos**
      <caption>《昂克羅斯亞蘭文譯本》</caption>
      有助比較猶太傳統對原文詞彙及律法的理解。
      <Link url="https://www.sefaria.org/Onkelos_Leviticus.20">Onkelos Leviticus 20</Link>
    </box>
  </row>
  <divider/>
  <row align="start">
    <AsyncImage query="Mishnah Sanhedrin Koren Hebrew English Jewish law book cover" aspectRatio="3:4" maxWidth="73px" fit="contain"/>
    <box flex={1} gap={1}>
      **Mishnah Sanhedrin 7**
      <caption>《米示拿》公會篇</caption>
      研究猶太司法傳統對不同死刑案件的分類。
      <Link url="https://www.sefaria.org/Mishnah_Sanhedrin.7">Sanhedrin 第7章</Link>
      <Link url="https://www.sefaria.org/Mishnah_Makkot.1.10">Makkot 1:10</Link>
    </box>
  </row>
</box>

## B. 現代猶太及學術註釋

<box gap={3}>
  <row align="start">
    <AsyncImage query="Jacob Milgrom Leviticus 17-22 Anchor Bible commentary book cover" aspectRatio="3:4" maxWidth="80px" fit="contain"/>
    <box gap={1} flex={1}>
      **<Entity value="Leviticus 17–22" category="book" disambig="Jacob Milgrom Anchor Bible commentary"/>**

      Jacob Milgrom

      <caption>Anchor Bible, Volume 3A</caption>
      適合深入研究聖潔法典、祭司神學、土地的污穢及剪除等概念。
    </box>
  </row>
  <divider/>
  <row align="start">
    <AsyncImage query="Baruch A Levine Leviticus JPS Torah Commentary book cover" aspectRatio="3:4" maxWidth="80px" fit="contain"/>
    <box gap={1} flex={1}>
      **<Entity value="Leviticus: The JPS Torah Commentary" category="book"/>**

      Baruch A. Levine

      適合研究希伯來文法律用語，以及古代近東文化背景。
    </box>
  </row>
  <divider/>
  <row align="start">
    <AsyncImage query="Etz Hayim Torah and Commentary book cover" aspectRatio="3:4" maxWidth="80px" fit="contain"/>
    <box gap={1} flex={1}>
      **<Entity value="Etz Hayim: Torah and Commentary" category="book"/>**

      猶太傳統妥拉註釋，結合現代猶太學術與倫理討論。

      <Link url="https://www.rabbinicalassembly.org/sites/default/files/2021-04/Aharei%20Mot%20Kedoshim%20ETZ%20HAYIM.pdf">Acharei Mot–Kedoshim 註釋 PDF</Link>
    </box>
  </row>
</box>

## C. Messianic Jewish 參考資料

| 作者／機構 | 參考文章 |
|---|---|
| Dr. Vered Hillel | <Link url="https://www.umjc.org/commentary/2021/4/20/it-takes-courage-to-be-holy">It Takes Courage to Be Holy</Link> |
| Rabbi Stuart Dauermann | <Link url="https://www.umjc.org/commentary/2023/4/26/what-is-this-thing-called-love">What Is This Thing Called Love?</Link> |
| Dave Nichol | <Link url="https://www.umjc.org/commentary/2024/5/8/sweat-the-small-stuff">Sweat the Small Stuff</Link> |
| First Fruits of Zion | <Link url="https://ffoz.org/torahportions/parashah/kedoshim">Kedoshim Torah Portion</Link> |

延伸閱讀：

<row align="start">
  <AsyncImage query="David H Stern Complete Jewish Bible Jewish New Testament Commentary book covers" aspectRatio="3:4" maxWidth="105px" fit="contain"/>
  <box gap={1}>
    **David H. Stern**

    - 《Complete Jewish Bible》
    - 《Jewish New Testament Commentary》

    可用於進一步研究利未記與哥林多前書5章、使徒行傳15章及彼得前書1–2章的關係。
  </box>
</row>

上述延伸書目列作後續研究資源，本次沒有核實其每一頁的詳細註釋，因此未將未查閱的特定論點直接歸於相關作者。文中圖片則用於輔助理解歷史與文化背景，後世藝術作品不應視為摩西時代的直接歷史證據。

---

# 十一、第20章總結

<card gap={3}>
  <title size="xl" textAlign="center">Holiness — 聖潔</title>
  <caption textAlign="center">利未記20章的五大核心信息</caption>
  <svg viewBox="0 0 340 316" width="100%">
    {#each [{x:170,y:42,t:"專一敬拜",s:"1–6、27節",c:"#B68E4E"},{x:275,y:122,t:"家庭界線",s:"9–21節",c:"#668AB5"},{x:234,y:253,t:"土地責任",s:"22–24節",c:"#B77962"},{x:106,y:253,t:"潔淨分辨",s:"25節",c:"#8B78B7"},{x:65,y:122,t:"神使人成聖",s:"7–8節",c:"#659478"}] as p}
      <line x1="170" y1="154" x2={p.x} y2={p.y} stroke={p.c} strokeWidth="2" opacity=".65"/>
      <rect x={p.x-57} y={p.y-26} width="114" height="52" rx="10" fill={p.c} fillOpacity=".13" stroke={p.c}/>
      <text x={p.x} y={p.y-2} textAnchor="middle" fontSize="13" fontWeight="bold" fill="currentColor">{p.t}</text>
      <text x={p.x} y={p.y+15} textAnchor="middle" fontSize="11" fill="currentColor" opacity=".8">{p.s}</text>
    {/each}
    <circle cx="170" cy="154" r="48" fill="#BF9F55" stroke="#A98940" strokeWidth="2"/>
    <text x="170" y="145" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="bold">分別歸神</text>
    <text x="170" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="13">לִהְיוֹת לִי</text>
    <text x="170" y="181" textAnchor="middle" fill="#FFFFFF" fontSize="10">20:26</text>
    <text x="170" y="304" textAnchor="middle" fontSize="13" fill="currentColor">成為屬神的百姓</text>
  </svg>
</card>

## 本章最重要的五個原則

1. **聖潔始於對神的專一忠誠。** 不可將自己或神所賜的生命交給其他敬拜對象。

2. **聖潔既是個人的責任，也是群體的責任。** 對嚴重傷害視而不見，可能使整個群體背離神的呼召。

3. **神的恩典與人的順服並不矛盾。** 神使百姓成聖，百姓也應當活出聖潔。

4. **聖潔需要分辨與界線。** 包括敬拜、家庭、性倫理、飲食及日常生活。

5. **聖潔最終是一種歸屬關係。** 神的目的不只是使以色列與其他民族不同，而是使他們成為屬祂的百姓。

---

## 本章金句

<box border radius="xl" padding={4} gap={3} align="center">
  <caption>利未記 20:26</caption>
  <title size="xl" textAlign="center">你們要歸我為聖，因為我耶和華是聖的。</title>
  <divider/>
  <title size="lg" textAlign="center">לִהְיוֹת לִי</title>
  *Lihyot li*
  <text color="secondary" textAlign="center">To be Mine</text>
  <title size="lg" textAlign="center">成為屬我的</title>
</box>

第19章告訴我們聖潔的人應當怎樣生活；第20章告訴我們為甚麼必須維護這樣的生活。

神的最終目的，不只是建立一個遵守眾多規條的民族，而是建立一個真正屬於祂、彰顯祂的聖潔、慈愛與公義的立約群體。

接下來的《利未記》第21章，將從全體以色列百姓的聖潔，進一步轉向祭司及大祭司特殊的聖潔要求，說明親近神、事奉神的人為甚麼需要承擔更嚴格的責任。
