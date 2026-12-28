# Roadmap

每個 Phase 交付一項可單獨實作、審查與驗證的具體成果，依序推進。Phase 1 已完成並合併至本地 `main`。Phase 2 已通過驗收並經 PR #2 合併。Phase 3 已於 2026-12-19 通過驗收。Phase 4 已於 2026-12-26 通過驗收。Phase 5–7 尚未開始。

---

## Phase 1 — Extension 基礎

- 狀態：已完成。2026-11-06 驗收通過，2026-11-17 合併至本地 `main`。結果與證據見 [feature validation](./2026-10-12-extension-foundation/validation.md)。
- 建立 TypeScript／React／WXT 專案與基本開發、建置配置。
- 建立能開啟並呈現基本內容的 React popup。
- 確認建置成功，extension 可在 Chrome 載入並開啟 popup。

## Phase 2 — 台灣商品資訊

- 使用者在台灣 andST 商品詳情頁開啟 extension 時，從目前分頁取得台灣「商品編號」與日本「商品貨號」，供後續核對與配對。
- Popup 顯示商品名稱與台灣售價，有特價時同時顯示原價與特價，並列出各顏色與尺寸組合的可購買狀態。
- 擷取邏輯依 andST 共用的商品頁結構實作，並與 popup 呈現分離。以真實樣本驗證一般價、特價、部分規格缺貨與全部售完。
- 規格見 [Requirements](./2026-12-04-taiwan-product-info/requirements.md)、[Plan](./2026-12-04-taiwan-product-info/plan.md) 與 [Validation](./2026-12-04-taiwan-product-info/validation.md)。

## Phase 3 — 日本商品資訊

- 在台灣 HARE 商品頁開啟 popup，沿用 Phase 2 的日本貨號，透過 browser-only 查詢日本官網商品詳情 API，不自動開新分頁。
- 在驗證區核對日本品名、貨號、含稅原價、特價與折扣幅度、商品頁連結及各顏色與尺寸的線上庫存。正式同款判定留至 Phase 4。
- 驗證真實台日商品、快取、請求次數與限流處理。取得受限時停止並討論。
- [需求](./2026-12-17-japan-product-info/requirements.md)、[實作計畫](./2026-12-17-japan-product-info/plan.md)與[驗收紀錄](./2026-12-17-japan-product-info/validation.md)。

## Phase 4 — 商品配對

- 依品牌及日本貨號判定同款。公開商品配對成功時直接顯示日本資訊與正式連結，售完仍可配對。
- 未配對時說明原因。不可見商品若仍能核對身分與價格，只列歷史參考金額。查詢失敗或受限另行提示。
- 41 項 Vitest 測試通過。Chrome 核對 3 組 HARE 台日配對與 1 件其他品牌商品。使用者確認兩件 HARE 商品及離線預覽的特殊情境。
- [需求](./2026-12-23-product-matching/requirements.md)、[實作計畫](./2026-12-23-product-matching/plan.md)、[驗收紀錄](./2026-12-23-product-matching/validation.md)。

## Phase 5 — 價格解析與測試

- 完善日本原價與折扣價解析，核對原價商品與折扣商品的頁面呈現。
- 遇到原價缺失、依規格變價或特殊促銷條件時，先確認處理方式，再納入解析與驗收。
- 以 Vitest 測試價格解析與必要的配對取價流程，確認核心測試通過。

## Phase 6 — Popup 查價流程

- 在台灣 HARE 商品頁點開 extension 時，將台灣商品資訊與日本配對、取價整合為同一次操作。
- 在 React popup 整合日本品名、貨號、含稅售價與折扣幅度、各規格庫存及配對成功的商品連結。
- 呈現未配對與查詢異常結果，具體狀態與操作依已確認的 feature 規格整合。
- 核對從開啟 popup 到取得結果的完整操作流程，資料取得、配對與價格解析邏輯維持與介面分離。

## Phase 7 — MVP 驗收與文件

- 核對台灣商品資訊和 HARE 台日比價結果，涵蓋原價、折扣、台日規格缺貨與未配對情況。
- 依相關 feature 的 `validation.md` 完成自動與手動檢查，記錄結果與限制。
- 由使用者實際操作確認查價與日本商品連結流程。
- 補齊安裝與開發說明。

---

## 後續優化與擴充

- 擴充多品牌查詢時，評估如何依台灣商品頁的品牌選擇日本商品資料來源。
- 後續階段包含匯率與台幣換算及 ZOZOTOWN 價格。朋友使用、其他品牌的完整台日比價與公開發布的具體範圍另行確認。
