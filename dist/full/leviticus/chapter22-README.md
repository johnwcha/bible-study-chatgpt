# 利未記第22章：逐字封存

依 Verbatim-Chat-to-Site-Workflow.md，由本對話中可見的六則研讀回覆人工轉存。未與獨立對話匯出檔逐位元比對。

- response01：第22章標題至第9節結尾。
- response02：第10節至第25節結尾。
- response03：第26節至第33節結尾。
- response04：學者觀點至全章總結。
- response05：中斷後重述第31–33節的續答。
- response06：中斷後重述學者觀點、附錄及完成提示的續答。

保留重複段落與原始拼字；不以續答取代原答。周邊的連線狀態說明及同步工作進度不屬研讀正文。

`chapter22-response01.md` 至 `chapter22-response06.md` 各自保留一則原回覆。`chapter22.md` 依時間順序合併，僅加入段落間空行。來源保留原始版面與控制元件的描述、資料、SVG、圖片查詢、連結及引用標記。HTML 由 build-leviticus22.cjs 產生，並加入既有 chapters.js。

## 顯示轉換

- 版面元件轉成 HTML/CSS；原始標籤保留在來源檔。
- 原始 SVG 另存為 diagram-22-1.svg 至 diagram-22-5.svg。沒有 Mermaid 圖。
- 卡片圖解保留原有排列、標籤與箭頭；手機版會換行。
- 賠償計算器及討論卡改為原生網頁控制；公式保留原始 LaTeX 並以可讀算式顯示。
- 引用元件依已知工具結果轉為同一來源網址，對照表見 chapter22-citation-urls.json。
- 原始影片元件轉為原 YouTube 連結。

## 圖片缺件

共有55個圖片查詢位置（含續答重複圖片）。原回覆的圖片元件只提供搜尋描述，沒有可取回的原檔、附件ID或固定圖片網址。這些位置顯示「原圖片待補」及完整查詢描述；不重新搜尋、不生成替代圖。

詳細位置、查詢與預留檔名見 chapter22-images.json。日後將原圖片存到清單的 expected_path（相對於本目錄），圖片載入後自動取代佔位。缺圖不影響正文、表格與SVG的保存。

## 重建與驗證

需要 Node.js、Python 3 及 marked（可在專案安裝 `npm install --no-save marked`）。

```text
python prepare-leviticus22.py
node build-leviticus22.cjs
python verify-leviticus22.py
```

prepare 腳本只用於從已轉存的原始四則回覆，按可見續答的差異生成另外兩則來源及合併檔。每則檔案皆可獨立閱讀。雜湊與計數見 chapter22-audit.json；雜湊用來確認已捕捉檔案的身分，不代表已證明與對話匯出檔完全一致。

本次僅同步 GitHub，未操作 ChatGPT Site 發佈。GitHub Pages 的自動流程可能依儲存庫現有設定執行。
