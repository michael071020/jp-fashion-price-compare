# 專案基石

更新日期：2026-10-11。

本文件整理已確認的初始目標、MVP 範圍與限制，作為依照 [開發工作流程](./development-workflow.md) 建立 constitution 的輸入與背景。Constitution 建立後，現行目標、技術及規劃以 [mission.md](../specs/mission.md)、[tech-stack.md](../specs/tech-stack.md)、[roadmap.md](../specs/roadmap.md) 為依據。尚未確認的事項需討論或驗證，不可當作既定決策。

- **Problem**：台灣瀏覽 HARE 商品時，很難快速知道同商品在日本的售價與狀態。
- **Value**：
    - 判斷台灣溢價程度。
    - 判斷台灣折扣後是否已值得購買。
    - 日本缺貨時，辨識台灣現貨可能具有購買價值。
- **Target User**：
    - MVP：自己。
    - 第二階段：朋友。
    - 長期：有機會公開發布給一般使用者。
- **MVP Scope**：
    - 在台灣 HARE 商品頁時，能找到對應的日本商品。
    - 以 HARE 作為第一版平時操作與驗證的品牌；其他品牌留待後續確認，不列入第一版驗收範圍。
    - 顯示日本商品原價。
    - 若有折扣，顯示日本商品折扣價。
    - 價格以日本官網商品頁實際呈現的內容為準。
    - 提供前往對應日本商品頁的連結。
- **商品來源**：
    - 台灣與日本皆使用 andST 官網商品頁。
    - 台灣商品頁範例：[HARE 商品](https://www.dot-st.tw/SalePage/Index/11730110)。
    - 日本商品頁範例：[HARE 商品](https://www.dot-st.com/hare/disp/item/660971/)。
    - 上述連結為使用者提供的樣本，已完成下方小規模唯讀驗證；仍需在實際 extension 與其他 HARE 樣本中驗證。
- **使用流程與配對結果**：
    - 使用者在台灣商品頁點開 extension 時才觸發查詢；進入商品頁時不自動查詢。
    - 無法確認同商品或找不到對應商品時，顯示「未配對」；MVP 不提供候選商品供使用者挑選。
    - 台灣可能販售日本過季商品，日本商品可能已下架。找不到、下架與查詢失敗的具體判定及呈現，留待資料取得 feature 依實際頁面資訊確認；不可只因讀取失敗就斷言日本已下架。
    - 第一版結果呈現在 extension 彈出視窗（popup）；目前的查價與商品連結需求以彈窗為主。
    - 未來有明確的持續顯示或較複雜操作需求時，再評估側邊欄；不預先要求第一版支援兩種介面。
- **Out of Scope（目前）**：
    - 從日本商品頁反查台灣商品。
- **Post-MVP**：
    - 匯率與台幣換算。
    - 顏色、尺寸與庫存狀態。
    - ZOZOTOWN 價格。
- **Project Constraints**
    - MVP 採 **Chrome Extension**。
    - 優先 **browser-only**，不預設 backend / database。
    - backend 並非禁止採用；若 browser-only 遇到實際限制，由 agent 說明選項、理由與成本，再與使用者討論確認。
    - MVP 維持 **零或極低 recurring cost**。
    - Repo **公開 GitHub**，需適合作為 portfolio。
    - MVP **不要求 Chrome Web Store 發布**，但保留未來發布可能性。
- **Engineering Principles**：
    - 可維護性優先於快速 hardcode。
    - 架構需保留未來擴充到多品牌／多來源的能力，目前主要考慮 andST 旗下、台灣有引進的品牌。
    - 商品資料取得、配對與價格解析邏輯需與介面呈現分離，讓未來擴充品牌、來源或改用側邊欄時可沿用核心邏輯。
    - 測試採中等程度：核心邏輯與關鍵流程應有測試。
    - 型別、安全性、錯誤處理等，遵循所使用技術生態中一般常見的工程最佳實務。
    - Coding Agent 可自行處理不影響需求與架構的小型實作決策；若涉及 spec、架構、scope、資料來源或重大技術選擇，需先詢問。

## 技術選擇與學習目標

- 使用者曾有一個比對商品的半完成 v0，仍在學習 Chrome Extension 開發；該版本尚未作為本專案的技術依據。
- 語言、框架與工具由 coding agent 提出方案及理由，再由使用者確認。
- 若涉及前端或後端，使用者希望學習當下較流行的框架；選擇仍需符合 MVP、可維護性及成本限制。

### 已確認的第一版技術方向

- **browser-only 優先**：先在實際 extension 驗證讀取台灣商品資訊及日本價格的完整流程；若遇到實際限制，再討論 backend，不因樣本 HTTP 讀取成功就省略此驗證。
- **TypeScript**：用於核心邏輯與 extension 程式碼，透過型別協助維護資料模型及模組邊界。
- **React**：用於 popup 介面，符合前端框架學習目標，讓呈現層與核心邏輯分開。
- **WXT**：作為 extension 開發與建置框架，處理 extension 入口與建置配置。[React 支援文件](https://wxt.dev/guide/essentials/frontend-frameworks.html)
- **Vitest**：用於核心配對、價格解析及必要的流程測試。[WXT 測試支援文件](https://wxt.dev/guide/essentials/unit-testing.html)
- 以上組合已由使用者確認；實際版本與小型工具配置可在建立專案時由 agent 依相容性決定，重大替換仍需討論。

## MVP 成功條件與驗收方向

- Extension 能在 Chrome 載入，並在實際 extension 中驗證台灣商品資訊與日本價格的 browser-only 取得流程。若遇到實際限制，由使用者確認後續方案。
- 在台灣 HARE 商品頁點開 extension，能取得對應日本商品的價格；有折扣時能顯示原價與折扣價。
- 配對成功時提供可前往對應日本商品頁的連結。
- 以一批 HARE 樣本驗收，涵蓋原價、折扣與未配對情況，核對商品及價格正確，再由使用者實際操作確認。
- 核心配對與價格解析測試通過。
- 提供安裝與開發說明。
- 樣本數、具體商品、異常情況與檢查步驟在相關 feature 的 `validation.md` 中確定，不在此預先展開。

## 目前狀態

第一版 constitution 已建立。實作進度見 [roadmap.md](../specs/roadmap.md)，工作歷程見 [開發日誌](./devlog.md)，版本交付摘要見 [CHANGELOG.md](../CHANGELOG.md)。Post-MVP 項目保留為後續方向，尚未確認實作順序。

## 前置驗證觀察（2026-10-07）

本次僅做使用者同意的小規模唯讀檢查，讀取上述台日樣本的 HTML、日本頁面公開引用的程式碼及其使用的 GET 資料；尚未建立或執行 extension。

- **商品編號線索**：使用者提供日本網址中的 `660971` 作為配對線索。台灣樣本的商品名稱及商品描述中的「商品貨號：660971」也有相同數字；頁面上標示「商品編號」的欄位則綁定台灣 `SalePageId`，需區分日本貨號與台灣賣場 ID `11730110`。
- **日本取價線索**：[日本商品頁](https://www.dot-st.com/hare/disp/item/660971/) 的價格由動態資料載入，單純讀取模板文字不足以取價。頁面使用 `/async/cb/item/main/` 的 GET 資料，這次無登入讀取成功，回應商品編號為 `660971`。
- **價格欄位觀察**：頁面模板使用 `firstPriceInTax` 呈現折扣時的原價、`realPriceWoSecretSale` 呈現一般公開售價；樣本回應含相應數值。模板也含按顏色及特殊促銷切換的條件，正式取價策略需對照實際頁面驗證，不能只抓第一個數字。
- **browser-only 初步依據**：[Chrome 官方文件](https://developer.chrome.com/docs/extensions/develop/concepts/network-requests) 說明 extension 的 service worker 或 extension 頁面在取得對應 host permissions 後可發送跨來源請求；[content script](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts) 可讀取使用者正在瀏覽的頁面 DOM。這支持先評估 browser-only，但此次 HTTP 讀取成功不等於實際 extension 流程已通過。
- **限制**：僅驗證一組商品，未驗證其他品牌、原價商品、下架情況、權限流程及網站限制。資料路徑與欄位是當下觀察，並非供第三方使用的穩定 API 承諾。

## 待確認與待驗證

- **跨品牌配對假設**：使用者初步認為 andST 旗下各品牌的對應方式相同；目前尚未驗證，後續再確認其他品牌。
- **資料取得與配對策略**：以商品貨號配對及頁面動態資料取價已有樣本依據；正式策略、更多樣本與實際 extension 可行性仍待確認。
- **價格特殊情況**：日本頁面未呈現原價、價格隨規格變動或具有其他價格條件時，處理方式尚未確認。
- **Feature 層級的待決細節**：異常情況、取價特殊情況、驗收樣本及具體介面操作留待相關 feature 確認；重大方案若需改變，仍由使用者確認後同步 constitution。

## 建立第一版 constitution 的依據

本文件已具備建立第一版 constitution 的方向與範圍；coding agent 應整理已確認內容，區分決策與前置觀察，不將待驗證事項寫成已完成或已確定的實作。

| 文件 | 本文件提供的依據 |
| --- | --- |
| `specs/mission.md` | Problem、Value、Target User、MVP Scope、Out of Scope、Post-MVP，以及 MVP 成功條件。 |
| `specs/tech-stack.md` | 專案限制、工程原則、已確認技術組合與理由、邏輯與介面分離，以及前置觀察和待驗證風險。 |
| `specs/roadmap.md` | MVP 範圍、成功條件、專案限制、待驗證事項與目前狀態。 |

待驗證事項可列入 `tech-stack.md` 的未決問題及相關 roadmap 階段；不需為了建立 constitution，先完成所有 feature 的設計或研究。建立文件後仍依工作流程審查，未來隨 feature 的新發現更新。
