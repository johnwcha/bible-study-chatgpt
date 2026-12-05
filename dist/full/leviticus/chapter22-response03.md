---

# 六、22:26–28　神對動物生命的保護

<AsyncImageGroup query={["newborn lamb feeding from mother ewe spring pasture","newborn calf resting beside mother cow field","mother goat nursing newborn baby goat"]} aspectRatio="5:4"/>

第26–28節具有特殊的意義。

前面經文討論甚麼樣的動物可以獻祭，現在卻開始限制人在甚麼時間可以宰殺這些動物。

神不僅規範人如何獻祭，也規範人如何對待祭牲的生命。

## 第26節：耶和華再次對摩西說話

這是本章第三次出現神諭開場。

從這裡開始，經文所關注的，不再只是祭牲身體是否完整，而是：

- 動物出生後的時間。
- 母獸與幼獸的關係。
- 宰殺動物的限制。
- 獻祭及享用祭肉的時間。

聖潔不單涉及物品的品質，也涉及人使用這些物品的方式和時間。

---

## 第27節：初生的動物要到第八天才可以獻祭

原文：

וְהָיָה שִׁבְעַת יָמִים תַּחַת אִמּוֹ

*Vehayah shivat yamim tachat immo.*

字面的意思是：

在牠母親以下七天。

這是表示依附母獸、留在母獸身邊的用語。

וּמִיּוֹם הַשְּׁמִינִי וָהָלְאָה

*Umiyyom hashemini vahal'ah.*

即從第八天起及以後。

<card gap={3}>
  <title>初生祭牲的八天時間表</title>
  <AsyncImage query="newborn white lamb lying safely beside mother sheep warm pastoral sunlight" aspectRatio="16:8"/>
  <grid columns={4} gap={2}>
    {#each Array.from({length:8},(_,i)=>i+1) as day}
      <grid-item>
        <box background={day===8?"#D9EDDF":"surface-secondary"} theme={day===8?"light":undefined} radius="md" padding={2} align="center" gap={1}>
          <caption>第</caption>
          <title size="xl">{day}</title>
          <caption>天</caption>
          <icon name={day===8?"check-circle":"heart"} color={day===8?"success":"secondary"}/>
        </box>
      </grid-item>
    {/each}
  </grid>
  <row align="center">
    <box flex={7} background="surface-secondary" radius="sm" padding={2}><text textAlign="center" size="sm">七天留在母獸身邊</text></box>
    <box flex={3} background="#D9EDDF" theme="light" radius="sm" padding={2}><text textAlign="center" size="sm">第八天起可獻祭</text></box>
  </row>
</card>

### 為甚麼是第八天？

經文沒有直接解釋原因，但值得注意的是，第八天在摩西五經的禮儀制度中多次出現。

| 經文 | 七天期間 | 第八天的事件 |
|---|---|---|
| 創17:12、利12:3 | 嬰兒出生後 | 行割禮 |
| 出22:30 | 初生牛羊留在母獸身邊 | 歸給神 |
| 利8:33–9:1 | 祭司承接聖職七天 | 正式開始相應事奉 |
| 利14:8–10 | Tzara'at 潔淨程序 | 獻相應的祭 |
| 利15:13–15 | 漏症痊癒後計算七天 | 完成獻祭程序 |
| 利22:27 | 初生動物留在母獸身邊 | 可以作祭牲 |
| 利23:36 | 住棚節七天 | 第八天聖會 |

### 第八天是否象徵新的開始？

從文學及神學角度，可以看見七天完成一個週期，第八天往往進入新的階段。

但是，經文並沒有說所有第八天都具有完全相同的象徵意義。

對第27節而言，最直接的重點是：

**即使動物最終將被獻給神，人也不能忽略牠出生後應有的生命階段。**

### 與出埃及記22:29–30對照

出埃及記22章對頭生的牛羊已有相似規定。

利未記22:27則將這項時間要求表達為祭牲蒙悅納的條件。

---

## 第28節：不可在同一天宰殺母獸與幼獸

原文：

אֹתוֹ וְאֶת־בְּנוֹ לֹא תִשְׁחֲטוּ בְּיוֹם אֶחָד

*Oto ve'et-beno lo tishchatu beyom echad.*

字面上是：

不可在同一天宰殺牠和牠的後代。

### 和合本的翻譯

和合本使用「母和子」。

值得注意的是，希伯來文在此使用陽性的語法形式，但猶太律法傳統主要將這項禁令理解為母獸與其後代的關係。

《塔木德》Chullin 82a說明，無論先宰殺母獸或先宰殺幼獸，都受到此項限制。<Cite ref="turn741767956search0"/>

<card gap={3}>
  <grid columns={2}>
    <grid-item>
      <box border radius="lg" padding={2} gap={2}>
        <AsyncImage query="mother ewe and young lamb together standing pasture" aspectRatio="4:3"/>
        **同一天**
        <row align="center"><icon name="x-circle" color="danger" size="lg"/><text color="danger" weight="medium">不可以</text></row>
        <caption>不可在同一天宰殺母獸和其幼獸。</caption>
      </box>
    </grid-item>
    <grid-item>
      <box border radius="lg" padding={2} gap={2}>
        <svg viewBox="0 0 150 112" width="100%">
          <rect x="6" y="10" width="63" height="85" rx="5" fill="#E4EBF2" stroke="#7892AC"/>
          <rect x="81" y="10" width="63" height="85" rx="5" fill="#E0EFE3" stroke="#79A584"/>
          <g fontSize="12" textAnchor="middle" fill="#334155">
            <text x="37" y="31">第一天</text><text x="112" y="31">另一天</text>
            <text x="37" y="78">母獸</text><text x="112" y="78">幼獸</text>
          </g>
          <g fill="#7892AC">
            <ellipse cx="36" cy="50" rx="17" ry="10"/><circle cx="53" cy="44" r="6"/>
            <rect x="24" y="55" width="4" height="10"/><rect x="44" y="55" width="4" height="10"/>
          </g>
          <g fill="#79A584">
            <ellipse cx="111" cy="53" rx="13" ry="8"/><circle cx="124" cy="47" r="5"/>
            <rect x="104" y="58" width="3" height="8"/><rect x="118" y="58" width="3" height="8"/>
          </g>
        </svg>
        **不同日子**
        <row align="center"><icon name="check-circle" color="success" size="lg"/><text color="success" weight="medium">不違反此項禁令</text></row>
        <caption>仍須符合其他宰殺及祭牲條例。</caption>
      </box>
    </grid-item>
  </grid>
</card>

### 與其他動物保護律法的對照

| 經文 | 規定 |
|---|---|
| 出23:5 | 幫助仇敵被重物壓倒的驢 |
| 出23:19 | 不可用山羊羔母親的奶煮山羊羔 |
| 利22:27 | 初生牛羊要留在母獸身邊七天 |
| 利22:28 | 不可同一天宰殺母獸和幼獸 |
| 申22:6–7 | 取鳥蛋或雛鳥時，要讓母鳥離去 |
| 申25:4 | 牛踹穀時不可籠住牠的嘴 |

### 猶太傳統對動物憐憫的理解

צַעַר בַּעֲלֵי חַיִּים

*Tza'ar ba'alei chayim.*

這是猶太律法中與避免動物遭受不必要痛苦有關的重要概念。

中世紀猶太思想家邁蒙尼德（Maimonides）在《迷途指津》3:48中，將一些限制宰殺母獸與幼獸的規定，與動物的痛苦及母獸對後代的感情聯繫起來。

這為理解第28節提供了一種倫理角度。

但經文本身沒有明說這是唯一的理由。尊重生命、限制人的權力、避免殘酷等，都是可以從相關律法思考的主題。

**人可以使用神所賜的動物作食物或祭物，卻不是對動物擁有毫無界線的支配權。**

---

# 七、22:29–30　感謝祭與敬拜的時間秩序

## 第29節：感謝祭也必須按照神的方式獻上

原文：

וְכִי־תִזְבְּחוּ זֶבַח־תּוֹדָה לַיהוָה

*Vekhi tizbechu zevach-todah la'Adonai.*

### Todah 的含義

<row align="center">
  <box border radius="lg" width="110px" padding={3} align="center">
    <title size="2xl">תּוֹדָה</title>
    <caption>Todah</caption>
  </box>
  <box flex={1}>
    **感謝、讚美、承認**

    現代希伯來語中的「謝謝」，也使用 Todah 這個字。
  </box>
</row>

感謝祭是平安祭的一種。

利未記7:11–15記載，感謝祭除了祭牲，還包括不同種類的餅。

### 感謝祭的組成

<grid columns={2} gap={3}>
  <grid-item>
    <AsyncImage query="healthy sheep lamb biblical sacrifice ancient Israel pastoral field" aspectRatio="5:3"/>
    **祭牲**
    <caption>感謝祭的主要祭物。</caption>
  </grid-item>
  <grid-item>
    <AsyncImage query="ancient Hebrew unleavened flat bread cakes olive oil biblical food" aspectRatio="5:3"/>
    **無酵餅與調油的餅**
    <caption>利未記7:12。</caption>
  </grid-item>
  <grid-item>
    <AsyncImage query="rustic ancient Israel leavened bread round loaf clay oven bread" aspectRatio="5:3"/>
    **有酵餅**
    <caption>利未記7:13也明確提及。</caption>
  </grid-item>
  <grid-item>
    <AsyncImage query="ancient biblical Israel family communal thanksgiving meal outdoor table illustration" aspectRatio="5:3"/>
    **共同享用**
    <caption>按平安祭相關條例分配及食用。</caption>
  </grid-item>
</grid>

### 有酵餅為甚麼可以出現在感謝祭中？

利未記2:11禁止將酵放在焚燒於祭壇上的相關供物中，但利未記7:13准許感謝祭帶來有酵餅。

兩者並不矛盾，因為：

- 獻給神的祭物不一定全部放上祭壇焚燒。
- 感謝祭的餅可以按照規定分配。
- 不同種類的供物有不同的處理條例。

這再次證明，不能把所有「獻給神」的事物都簡化成祭壇上焚燒的火祭。

### 「使你們蒙悅納」

לִרְצֹנְכֶם תִּזְבָּחוּ

*Lirtzonkhem tizbachu.*

意思是要以使你們蒙悅納的方式獻祭。

雖然感謝祭是出於感恩，但真誠的感恩仍然需要配合合宜的敬拜方式。

---

## 第30節：感謝祭必須在當天吃完

原文：

בַּיּוֹם הַהוּא יֵאָכֵל לֹא־תוֹתִירוּ מִמֶּנּוּ עַד־בֹּקֶר

*Bayom hahu ye'akhel, lo-totiru mimmennu ad-boker.*

要在那一天吃，不可留下到早晨。

### 不同祭物的食用時間

| 祭物 | 可以食用的時間 | 經文 |
|---|---|---|
| 逾越節羊羔 | 不可留到早晨 | 出12:10 |
| 感謝平安祭 | 獻祭當天，不可留到早晨 | 利7:15；22:30 |
| 還願祭 | 當天及次日 | 利7:16–17 |
| 甘心平安祭 | 當天及次日 | 利7:16–17 |
| 一般嗎哪 | 當天，另有安息日例外 | 出16:19–24 |

<card gap={3}>
  <title>平安祭祭肉的食用期限</title>
  <grid columns={3} gap={1}>
    <grid-item><caption textAlign="center" weight="medium">第一天</caption></grid-item>
    <grid-item><caption textAlign="center" weight="medium">第二天</caption></grid-item>
    <grid-item><caption textAlign="center" weight="medium">第三天</caption></grid-item>
  </grid>
  {#each [{name:"感謝祭",days:[1,0,0]},{name:"還願祭",days:[1,1,0]},{name:"甘心平安祭",days:[1,1,0]}] as item}
    <box gap={1}>
      **{item.name}**
      <grid columns={3} gap={1}>
        {#each item.days as allowed}
          <grid-item>
            <box background={allowed?"#D9EDDF":"#F3DFDB"} theme="light" radius="sm" padding={2} align="center">
              <icon name={allowed?"check":"x"} color={allowed?"success":"danger"}/>
              <text size="xs">{allowed?"可食用":"不可食用"}</text>
            </box>
          </grid-item>
        {/each}
      </grid>
    </box>
  {/each}
  <caption>感謝祭的明確截止界線是次日早晨；其他兩類平安祭在第三天不得再吃。</caption>
</card>

### 為甚麼感謝祭的期限特別短？

可能有幾方面的考量：

1. 保持祭肉在合宜的狀態下被享用。
2. 防止將聖物無限期保存，當作普通存糧。
3. 促進獻祭者與其他人的共同分享。
4. 確保感謝祭按照特定的禮儀時間完成。

其中第三點很有意思。一頭較大的祭牲若必須在短時間內吃完，獻祭者自然更有可能邀請家人、朋友或其他合資格的人一同分享。

不過，這是從律法所產生的可能社會效果來理解，並非經文明確說出的立法理由。

### 感謝祭與詩篇

| 經文 | 主題 |
|---|---|
| 詩50:14 | 以感謝為祭獻給神 |
| 詩50:23 | 獻感謝祭的人榮耀神 |
| 詩107:22 | 獻感謝祭並述說神的作為 |
| 詩116:17 | 獻感謝祭並求告耶和華 |

感謝祭不只是個人向神表達感謝，也讓神的作為在群體中被述說和記念。

### 與新約感恩概念的關聯

希伯來書13:15–16把讚美、行善與分享描述為神所喜悅的祭。

希臘文 Eucharistia（εὐχαριστία）也有感謝的意思，與基督教傳統中的 Eucharist（感恩祭、聖餐）名稱有關。

兩者可以作神學上的比較，但不能直接認定基督教聖餐就是利未記 Todah 祭在歷史及禮儀上的完全延續。

---

# 八、22:31–33　尊神的名為聖

最後三節不僅是第22章的總結，也揭示了《利未記》聖潔條例背後的目的。

## 第31節：遵守與實行

原文：

וּשְׁמַרְתֶּם מִצְוֹתַי וַעֲשִׂיתֶם אֹתָם

*Ushemartem mitzvotai va'asitem otam.*

### 三個重要字詞

| 原文 | 音譯 | 含義 |
|---|---|---|
| שָׁמַר | Shamar | 守護、遵守 |
| מִצְוָה | Mitzvah | 誡命、吩咐 |
| עָשָׂה | Asah | 做、實行 |

神使用兩個不同的動詞：守護及實行。

這表示以色列人不只是要記得神的誡命，也必須將誡命落實於日常生活中。

### 與申命記6章對照

申命記6:6–9要求以色列人：

- 將神的話記在心上。
- 教導兒女。
- 在家中和行路時談論。
- 將其融入日常生活。

### 與新約的關聯

雅各書1:22強調要行道，不可單單聽道。

約翰福音14:15則將愛耶穌與遵守祂的命令聯繫起來。

真正的敬拜不只表現在聽見真理的那一刻，而在於聽見之後怎樣生活。

---

## 第32節：不可褻瀆我的聖名

<badge color="success">全章核心經節</badge>

和合本：

> 你們不可褻瀆我的聖名；我在以色列人中，卻要被尊為聖。我是叫你們成聖的耶和華。

### 希伯來原文

וְלֹא תְחַלְּלוּ אֶת־שֵׁם קָדְשִׁי

וְנִקְדַּשְׁתִּי בְּתוֹךְ בְּנֵי יִשְׂרָאֵל

אֲנִי יְהוָה מְקַדִּשְׁכֶם

*Velo techallelu et-shem kodshi, venikdashti betokh benei Yisrael; ani Adonai mekaddishkhem.*

### 兩項猶太教極其重要的概念

<grid columns={2} gap={2}>
  <grid-item>
    <card gap={2}>
      <box background="#F5DFDA" theme="light" radius="lg" padding={3} align="center">
        <title size="xl" color="#913D34">חילול השם</title>
        <text color="#913D34" weight="medium">Chillul Hashem</text>
      </box>
      **褻瀆神的名**

      - 不尊重神
      - 以不義的行為羞辱神
      - 使別人因信徒的行為輕視神
    </card>
  </grid-item>
  <grid-item>
    <card gap={2}>
      <box background="#DCEDE1" theme="light" radius="lg" padding={3} align="center">
        <title size="xl" color="#286442">קידוש השם</title>
        <text color="#286442" weight="medium">Kiddush Hashem</text>
      </box>
      **尊神的名為聖**

      - 公開尊崇神
      - 按神的旨意生活
      - 藉正直的行為彰顯神的品格
    </card>
  </grid-item>
</grid>

猶太拉比 Jonathan Sacks 在其 Emor 講論 *Sanctifying the Name* 中指出，這節經文是猶太律法中褻瀆神之名與尊神之名為聖這兩項重要誡命的根據。<Cite ref="turn946296583search1"/>

### Hashem 是甚麼意思？

הַשֵּׁם（Hashem）

字面意思是「那名」。

在猶太傳統中，出於對神名的尊重，人們在日常談話中常以 Hashem 指稱神；在禱告或誦讀經文時，通常以 Adonai 代讀神的四字聖名 YHWH。

因此，Kiddush Hashem 不只是尊重一個稱呼或發音，而是尊重這個名字所代表的神。

### 和合本的「卻要被尊為聖」

原文：

וְנִקְדַּשְׁתִּי

*Venikdashti.*

是 קדש（Q-D-Sh）字根的 Niphal 形式，具有被尊為聖、被認為是聖的含義。

這裡並不是說神原本不聖潔，需要人使祂變得聖潔。

神本身就是聖潔的。

這項誡命的意思是，人應當使神本有的聖潔在群體中得到承認、尊崇和彰顯。

### 神使人成聖，人尊神為聖

本節具有非常美麗的雙向關係。

<card gap={2}>
  <svg viewBox="0 0 340 240" width="100%">
    <defs>
      <marker id="lv22down" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="#B78C49"/></marker>
      <marker id="lv22up" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="#478368"/></marker>
    </defs>
    <rect x="100" y="8" width="140" height="64" rx="11" fill="#EBDDC1" stroke="#B78C49"/>
    <text x="170" y="34" textAnchor="middle" fill="#654B2A" fontWeight="bold" fontSize="19">יהוה</text>
    <text x="170" y="55" textAnchor="middle" fill="#654B2A" fontSize="13">耶和華</text>
    <path d="M125 78 L125 157" stroke="#B78C49" strokeWidth="3" fill="none" markerEnd="url(#lv22down)"/>
    <path d="M215 157 L215 78" stroke="#478368" strokeWidth="3" fill="none" markerEnd="url(#lv22up)"/>
    <g fontSize="12" fill="currentColor">
      <text x="113" y="107" textAnchor="end">神使祂的</text>
      <text x="113" y="125" textAnchor="end">子民成聖</text>
      <text x="228" y="107">子民尊神</text>
      <text x="228" y="125">的名為聖</text>
    </g>
    <rect x="100" y="167" width="140" height="58" rx="11" fill="#DCEDE1" stroke="#478368"/>
    <text x="170" y="190" textAnchor="middle" fill="#2E5943" fontWeight="bold" fontSize="15">以色列子民</text>
    <text x="170" y="209" textAnchor="middle" fill="#2E5943" fontSize="12">בני ישראל</text>
  </svg>
</card>

神是聖潔身分的賜予者。

神的子民則是祂聖潔品格的見證者。

### 猶太歷史中的 Kiddush Hashem

在後來猶太歷史中，Kiddush Hashem 也與面對宗教迫害時忠於神、不放棄信仰的行為聯繫起來。

但尊神的名為聖不限於殉道。

在日常生活中：

- 公平交易。
- 誠實說話。
- 遵守承諾。
- 善待他人。
- 忠實履行責任。

都可以成為彰顯神聖名的方式。

反過來，一個宣稱自己相信神的人，如果在商業、人際關係或公共生活中行不義的事，也可能使別人因他而輕視神。

### 與以西結書36:20–28對照

這是理解利未記22:32最重要的先知書段落之一。

以色列人被分散在列國中，神的聖名受到褻瀆。神宣告祂要重新彰顯自己聖名的神聖性，並潔淨、更新祂的子民。

這裡再次出現兩個互相關聯的主題：

1. 神潔淨祂的子民。
2. 神藉祂子民的更新彰顯自己的聖名。

### 與主禱文的關聯

馬太福音6:9：

> 我們在天上的父，願人都尊你的名為聖。

希臘原文：

ἁγιασθήτω τὸ ὄνομά σου

*Hagiasthētō to onoma sou.*

意思是願你的名被尊為聖。

這與利未記22:32的思想高度一致。

<card gap={2}>
  <box border radius="lg" padding={3}>
    <caption>利未記22:32</caption>
    <title textAlign="center">וְנִקְדַּשְׁתִּי</title>
    <text textAlign="center">我必被尊為聖</text>
  </box>
  <row justify="center"><icon name="arrow-down-up" color="secondary"/></row>
  <box border radius="lg" padding={3}>
    <caption>猶太禱告傳統：Kaddish（ קדיש ）</caption>
    <title textAlign="center">יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא</title>
    <text textAlign="center">願祂偉大的名被尊崇、被尊為聖</text>
  </box>
  <row justify="center"><icon name="arrow-down-up" color="secondary"/></row>
  <box border radius="lg" padding={3}>
    <caption>馬太福音6:9</caption>
    <title textAlign="center">ἁγιασθήτω τὸ ὄνομά σου</title>
    <text textAlign="center">願人都尊你的名為聖</text>
  </box>
  <caption>三者具有共同的聖名神學主題；此圖不是在主張現存形式的 Kaddish 與主禱文之間已有確定的直接文字傳承關係。</caption>
</card>

### 新約其他相關經文

| 經文 | 與神聖名的關係 |
|---|---|
| 馬太福音5:16 | 藉好行為使人榮耀天父 |
| 羅馬書2:24 | 神的名因人的不義受到褻瀆 |
| 哥林多前書10:31 | 凡事為榮耀神而行 |
| 提摩太前書6:1 | 避免使神的名和道理被褻瀆 |
| 彼得前書2:12 | 藉良善行為使外邦人榮耀神 |
| 彼得前書3:15 | 在心中尊基督為聖 |

---

## 第33節：出埃及的真正目的

<AsyncImageGroup query={["Israelites crossing Red Sea Exodus Moses biblical historical painting","Mount Sinai Israelites encampment tabernacle wilderness biblical illustration"]} aspectRatio="5:3"/>

本節將整章的聖潔條例連接到出埃及的救贖事件。

### 原文

הַמּוֹצִיא אֶתְכֶם מֵאֶרֶץ מִצְרַיִם

לִהְיוֹת לָכֶם לֵאלֹהִים

*Hamotzi etkhem me'eretz Mitzrayim, lihyot lakhem le'Elohim.*

意思是：

那位把你們從埃及地領出來、為要作你們神的耶和華。

### 為甚麼在獻祭條例的結尾提到出埃及？

因為以色列人的聖潔生活，並不是為了換取出埃及的救恩。

他們已經被神領出埃及。

他們遵守聖潔條例，是對神救贖及揀選的回應。

<card gap={1}>
  <box background="surface-secondary" padding={3} radius="lg">
    <row align="center">
      <icon name="lock" size="xl"/>
      <box flex={1} gap={1}>**埃及的奴役**<caption>出埃及記1–5章</caption></box>
    </row>
  </box>
  <row justify="center"><icon name="arrow-down"/></row>
  <box background="surface-secondary" padding={3} radius="lg">
    <row align="center">
      <icon name="door-open" size="xl"/>
      <box flex={1} gap={1}>**逾越節與出埃及**<caption>出埃及記12–14章：神施行拯救</caption></box>
    </row>
  </box>
  <row justify="center"><icon name="arrow-down"/></row>
  <box background="surface-secondary" padding={3} radius="lg">
    <row align="center">
      <icon name="mountain" size="xl"/>
      <box flex={1} gap={1}>**西奈山立約**<caption>出埃及記19–24章：成為神的子民</caption></box>
    </row>
  </box>
  <row justify="center"><icon name="arrow-down"/></row>
  <box background="surface-secondary" padding={3} radius="lg">
    <row align="center">
      <icon name="tent" size="xl"/>
      <box flex={1} gap={1}>**會幕與聖潔生活**<caption>出埃及記25–40章及利未記</caption></box>
    </row>
  </box>
  <row justify="center"><icon name="arrow-down"/></row>
  <box background="#DCEDE1" theme="light" padding={3} radius="lg">
    <row align="center">
      <icon name="sun" size="xl" color="#397255"/>
      <box flex={1} gap={1}>
        **尊耶和華的名為聖**
        <caption>利未記22:32–33：彰顯救贖的目的</caption>
      </box>
    </row>
  </box>
</card>

### 與利未記其他神學宣告的對照

| 經文 | 神領以色列出埃及的目的 |
|---|---|
| 利11:45 | 作以色列人的神，因此百姓要聖潔 |
| 利19:36 | 百姓要使用公平的度量衡 |
| 利22:33 | 尊神為聖，讓祂作他們的神 |
| 利25:38 | 賜給他們迦南地 |
| 利25:55 | 以色列人是神所救贖的僕人 |
| 利26:13 | 使他們不再作埃及人的奴僕 |

神的救贖不只帶來脫離奴役的自由，也帶來在盟約中與神建立關係的責任。

### 新約對照：以弗所書2:8–10

保羅指出：

- 得救是本乎恩，也因著信。
- 不是出於行為，免得有人自誇。
- 得救的人是在基督裡被造成，為要行善。

兩者在救贖與生活回應的次序上具有重要呼應：

<grid columns={2} gap={2}>
  <grid-item>
    <card gap={1}>
      **摩西五經**
      <box background="surface-secondary" radius="md" padding={2} align="center">神拯救以色列</box>
      <row justify="center"><icon name="arrow-down"/></row>
      <box background="surface-secondary" radius="md" padding={2} align="center">建立盟約關係</box>
      <row justify="center"><icon name="arrow-down"/></row>
      <box background="#DCEDE1" theme="light" radius="md" padding={2} align="center">遵守聖潔的生活</box>
    </card>
  </grid-item>
  <grid-item>
    <card gap={1}>
      **以弗所書**
      <box background="surface-secondary" radius="md" padding={2} align="center">神在基督裡施恩</box>
      <row justify="center"><icon name="arrow-down"/></row>
      <box background="surface-secondary" radius="md" padding={2} align="center">在基督裡被造成</box>
      <row justify="center"><icon name="arrow-down"/></row>
      <box background="#DCEDE1" theme="light" radius="md" padding={2} align="center">實踐神預備的善行</box>
    </card>
  </grid-item>
</grid>

這是神學上的結構比較，不表示西奈盟約與新約在所有方面都完全相同。
