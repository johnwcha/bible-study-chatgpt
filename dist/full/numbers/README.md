# 《民數記》第一章原始研讀封存

- 原始對話：開始研讀民數記 — Numbers 1
- 讀者路徑：`#/read/numbers/1`；全書概覽：`#/read/numbers/0`。
- **chapter1.md** 是完整、未修改的原始 ChatGPT 訊息文字。九個連續區段逐字拼接，SHA-256 與原訊息擷取游標提供的雜湊一致（51,166 Unicode 字元；104,279 UTF-8 bytes）。
- **chapter1-record.json** 是符合現有聖經研讀 reader 的 JSON 章節記錄（`n`、`html`、`headings`、`markdown`、`summary`）。
- **chapter1.html**、**chapters.js** 是從原文衍生的閱讀版；所有表格、引文、清單、希伯來文、標題和先後次序均保留。54 個經節 anchor（v1–v54）依原有逐節標題設定。
- **diagrams/** 包含 15 個原始 Mermaid 定義與 15 張依原內容重繪的 SVG（13 個流程圖、2 張數據圖）。圖解的原始定義不變，SVG 是閱讀版而非原 ChatGPT 畫面截圖。
- **chapter1-diagrams.json**、**chapter1-citations.json**、**chapter1-audit.json** 記錄圖解、原引用 ID、完整性檢查和限制。
- 擷取內容有 12 組引用卡、9 個不同引用 ID，但沒有原引用卡網址。6 個 ID 可對應原回覆參考資料中的既有網址；其餘 3 個明確標示「引用待補」。原 Markdown 保留所有引用 ID 與參考資料；無替代或猜測來源。
- 擷取訊息沒有圖片連結或附件，未虛構圖片或新增來源。

在有 Node.js、marked 和 Graphviz dot 的環境，執行 `node build-numbers1.cjs` 可重新產生衍生資料；不會更動原 Markdown。

## 第四章原始研讀封存

- 原始研讀：<https://chatgpt.com/c/6b2ee035-5f00-83e8-8c4f-758260330617?messageId=f828596d-ea0f-53d1-97b3-d8144eef66ff>。
- `chapter4.md` 是完整原始回覆，50,449 Unicode 字元、101,016 UTF-8 bytes，SHA-256 `62d8b3e2973de348ecffea93e0e184a46f522281deee84defa8bec3f03ff9f8a`。
- `chapter4-record.json`、`chapter4.html` 和 `chapters.js` 保留逐節研讀與原始次序，共 49 個經節 anchor、81 個表格、26 個原始 Mermaid 定義及對應 SVG、6 個公式。
- 原始引用 ID 全部留存於 Markdown 及 `chapter4-citations.json`，缺少原引用卡網址，閱讀版標示「引用待補」。參考資料的原有網址完整保留。
- 以 `node build-numbers4.cjs` 重建衍生檔案；需 Node.js、marked 与 Graphviz dot。完整性檢查詳見 `chapter4-audit.json`。
