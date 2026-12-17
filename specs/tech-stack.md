# 技術選擇與工程原則

更新日期：2026-12-17。

本文件是專案 constitution 的技術決策依據，整理自 [project-foundation.md](../docs/project-foundation.md) 的已確認方向。目標與範圍見 [mission.md](./mission.md)，階段與進度見 [roadmap.md](./roadmap.md)。前置觀察與正式決策分開記錄；尚未驗證的策略不視為已確定的實作。

## 已確認的技術組合

| 項目 | 選擇 | 用途與理由 |
| --- | --- | --- |
| 執行平台 | Chrome Extension | 在使用者瀏覽台灣商品頁時提供查價與日本商品連結。 |
| 執行架構 | browser-only | 在瀏覽器內完成 MVP，不自建後端，符合低 recurring cost 限制。 |
| 語言 | TypeScript | 用於核心邏輯與 extension 程式碼，以型別協助維護資料模型與模組邊界。 |
| 介面 | React | 用於 popup，符合前端框架學習目標，讓呈現層與核心邏輯分離。 |
| 開發與建置 | WXT | 處理 extension 入口與建置配置。 |
| 測試 | Vitest | 用於核心配對、價格解析及必要的流程測試。 |

以上組合已由使用者確認。實際版本與小型工具配置依相容性決定；重大替換仍需討論。Phase 1 已使用使用者指定的 conda `ai` env，由 conda 提供 Node.js 24／npm、npm 管理專案內的 JS 套件；版本及檢查結果見 [feature validation](./2026-10-12-extension-foundation/validation.md)，開發指令見 [README](../README.md)。使用者曾有半完成的 v0，但尚未將該版本作為本專案的技術依據。

選型參考：[WXT React 支援文件](https://wxt.dev/guide/essentials/frontend-frameworks.html)、[WXT 測試支援文件](https://wxt.dev/guide/essentials/unit-testing.html)。這些連結是 foundation 已記錄的依據；建置時仍需確認實際版本相容性。

## 執行方式與架構邊界

- 在台灣 HARE 商品頁點開 extension 時才觸發查詢，不在進入頁面時自動查詢。
- MVP 使用 popup 呈現查詢結果與日本商品連結；未來有明確需求時再評估側邊欄。
- 商品資料取得、配對與價格解析邏輯需與介面呈現分離，讓未來擴充品牌、來源或調整介面時可沿用核心邏輯。
- 保留多品牌與多來源的擴充能力；第一版只以 HARE 與台日 andST 官網為實作及驗收範圍。
- 先在實際 extension 中驗證 browser-only 完整流程。若遇到實際限制，由 agent 提出選項、理由與成本，與使用者確認後再決定是否採用 backend。

此處只確立模組責任與原則；具體 extension 入口、模組配置與資料流在相關 feature 的規格中確認。

## 資料來源與結果原則

- 台灣與日本資料皆以 andST 官網商品頁為來源。
- 價格需對照日本官網商品頁實際呈現的原價與折扣價。
- 正式比價流程在配對成功後才提供對應日本商品連結（Phase 3 驗證區另提供標明尚未確認同款的核對連結）；無法確認同商品或找不到對應商品時，回報「未配對」。
- 查詢失敗不能直接推論為日本商品已下架。找不到、下架與查詢失敗的具體判定及呈現，在資料取得 feature 中確認。
- 日本頁面未呈現原價、價格隨規格變動或帶有其他條件時，處理方式需先釐清，不能以猜測補值。

## Phase 3 日本資料取得決策（2026-12-17）

使用者確認直接以 GET 查詢日本 and ST 商品頁使用的商品詳情 API。此方式可避免背景分頁及載入整頁資源。只查當前商品，合併重複查詢、短期快取、限流時停止。官網頁面仍是價格與庫存的核對依據。此介面未確認有第三方授權，若受限先停止並討論。詳見[需求](./2026-12-17-japan-product-info/requirements.md)及[研究紀錄](./2026-12-17-japan-product-info/validation.md#前置研究)。

## 前置驗證觀察

以下整理自 [foundation 的前置驗證觀察（2026-10-07）](../docs/project-foundation.md#前置驗證觀察2026-10-07)。僅讀取一組商品的 HTML、公開引用程式碼及 GET 資料，尚未建立或執行 extension。

| 觀察 | 對後續工作的意義與限制 |
| --- | --- |
| 台灣樣本名稱與描述中的日本商品貨號為 `660971`，對應日本商品網址；台灣賣場 ID 為 `11730110`。 | 商品貨號可作為配對線索，需區分日本貨號與台灣 `SalePageId`；正式擷取與配對策略仍待確認。 |
| 日本樣本的價格由動態資料載入，頁面使用 `/async/cb/item/main/` 的 GET 資料，當次無登入讀取成功。 | 單純讀取模板文字不足以取價；需在實際 extension 與更多樣本驗證資料取得方式。 |
| 模板使用 `firstPriceInTax` 呈現折扣時的原價、`realPriceWoSecretSale` 呈現一般公開售價，並含顏色與特殊促銷條件。 | 欄位是取價線索，正式解析需對照實際頁面；不能只抓第一個數字。 |
| Chrome 官方文件提供 extension 跨來源請求與 content script 讀取頁面 DOM 的初步依據。 | 支持先驗證 browser-only；一般 HTTP 讀取成功不代表實際 extension 的流程與權限已通過。 |

Chrome 文件依據：[跨來源請求](https://developer.chrome.com/docs/extensions/develop/concepts/network-requests)、[content script](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts)。具體執行位置與權限配置留待 Phase 2–3 的資料取得 feature 確認。

上述資料路徑與欄位是當時的觀察，不是供第三方使用的穩定 API 承諾；尚未驗證其他品牌、原價商品、下架情況、權限流程及網站限制。

## 工程與品質原則

- 可維護性優先於快速 hardcode。
- 測試採中等程度，核心配對、價格解析與關鍵流程應有測試。
- 型別、安全性與錯誤處理遵循所使用技術生態的一般工程最佳實務。
- 維持零或極低 recurring cost，不預設 backend 或 database。
- 公開 GitHub repo 需具備可供接手與展示的文件；MVP 驗收時補齊安裝與開發說明。
- MVP 不要求 Chrome Web Store 發布，但保留未來發布可能性。

## 待確認與待驗證

| 問題 | 處理時機 |
| --- | --- |
| 真實 extension 是否能完成台灣商品資訊與日本價格的 browser-only 取得流程？ | Phase 2–3 驗證；受限時先討論方案再推進。 |
| 如何確認同商品並完善價格解析？ | Phase 2–3 驗證資料取得，Phase 4–5 依更多樣本完善配對與價格解析。 |
| 如何區分未配對、下架與查詢失敗？ | 資料取得與配對 feature 確認判定，Phase 6 整合呈現。 |
| 原價缺失、依規格變價或其他價格條件如何處理？ | Phase 5 對照實際頁面，確認需求與驗收方式。 |
| 各品牌的商品對應方式是否相同？ | 後續擴充品牌前驗證，不列入 HARE MVP 驗收。 |
| 使用哪些版本與小型工具配置？ | 建立專案時依相容性決定；重大選型變更需使用者確認。 |

驗收樣本與具體檢查步驟由相關 feature 的 `validation.md` 定義，不在 constitution 預先展開。

## 決策與文件更新

專案技術決策記入本文件；功能決策記入該 feature 的 `requirements.md` 的 Decisions。小型實作細節由 agent 自行處理；涉及 spec、架構、scope、資料來源或重大技術選擇時，先由使用者確認，再更新文件與實作。

研究與輔助文件依 [開發工作流程](../docs/development-workflow.md#研究與其他輔助文件) 處理，研究前需確認問題、範圍、方法、產出與完成條件。
