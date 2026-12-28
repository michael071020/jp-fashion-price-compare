# 技術選擇與工程原則

更新日期：2026-12-26。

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

選型參考：[WXT React 支援文件](https://wxt.dev/guide/essentials/frontend-frameworks.html)、[WXT 測試支援文件](https://wxt.dev/guide/essentials/unit-testing.html)。這些連結是 foundation 已記錄的依據。

## 執行方式與架構邊界

- 在台灣 HARE 商品頁點開 extension 時才觸發查詢，不在進入頁面時自動查詢。
- MVP 使用 popup 呈現查詢結果與日本商品連結；未來有明確需求時再評估側邊欄。
- 商品資料取得、配對與價格解析邏輯需與介面呈現分離，讓未來擴充品牌、來源或調整介面時可沿用核心邏輯。
- 保留多品牌與多來源的擴充能力；第一版只以 HARE 與台日 andST 官網為實作及驗收範圍。
- 若 browser-only 架構遇到實際限制，由 agent 提出選項、理由與成本，與使用者確認後再決定是否採用 backend。

此處只確立模組責任與原則；具體 extension 入口、模組配置與資料流在相關 feature 的規格中確認。

## 資料來源與結果原則

- 台灣與日本資料皆以 andST 官網商品頁為來源。
- 價格需對照日本官網商品頁實際呈現的原價與折扣價。
- 只有確認為公開同款時才提供日本商品連結。無法確認同款或確認查無商品時，顯示「未配對」及原因。
- 查詢失敗不能直接推論為日本商品已下架。
- 日本頁面未呈現原價、價格隨規格變動或帶有其他條件時，處理方式需先釐清，不能以猜測補值。

## Phase 3 日本資料取得決策（2026-12-17）

使用者確認直接以 GET 查詢日本 and ST 商品頁使用的商品詳情 API。此方式可避免背景分頁及載入整頁資源。只查當前商品，合併重複查詢、短期快取、限流時停止。官網頁面仍是價格與庫存的核對依據。此介面未確認有第三方授權，若受限先停止並討論。詳見[需求](./2026-12-17-japan-product-info/requirements.md)及[研究紀錄](./2026-12-17-japan-product-info/validation.md#前置研究)。

Phase 3 已在 Chrome 擴充功能中驗證 browser-only 資料取得流程。從台灣 HARE 商品頁開啟 popup，可讀取台灣商品資訊並查詢日本售價與庫存。詳見 [Phase 3 驗收紀錄](./2026-12-17-japan-product-info/validation.md#完成條件與紀錄)。

## Phase 4 商品配對決策（2026-12-23）

沿用一次商品詳情查詢，以品牌和日本貨號核對同款，另判斷商品是否公開。售完不影響同款判定。公開商品以官網呈現核對現價。不可見商品通過身分核對時，只允許將 API 保留的可靠金額列為歷史參考，不另抓商品頁或建立價格追蹤。

- 以商品層的 `visible` 判斷是否公開。公開商品核對商品層的 `brandNm`。只有不可見商品的品牌空白時，才可用規格層核對，且至少一筆須標示 HARE，所有規格均不得標示其他品牌。詳見[判定細節與限制](2026-12-23-product-matching/requirements.md#判定細節與限制)。
- [假設] `visible` 能可靠區分公開與不可見商品。[Chrome 實機](2026-12-23-product-matching/validation.md#chrome-實機)已核對三件公開商品。不可見商品僅有 [581375 的前置研究](2026-12-23-product-matching/validation.md#前置研究)與模擬驗收，仍需更多真實樣本。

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
| 如何辨識 API 明確表示查無商品的回應？ | 取得真實樣本並確認語意後再採用。空白回應、空商品清單或一般 HTTP 錯誤均顯示「查詢失敗」。 |
| 原價缺失、依規格變價或其他價格條件如何處理？ | Phase 5 對照實際頁面，確認需求與驗收方式。 |
| 各品牌的商品對應方式是否相同？ | 後續擴充品牌前驗證，不列入 HARE MVP 驗收。 |

驗收樣本與具體檢查步驟由相關 feature 的 `validation.md` 定義，不在 constitution 預先展開。

## 決策與文件更新

專案技術決策記入本文件；功能決策記入該 feature 的 `requirements.md` 的 Decisions。小型實作細節由 agent 自行處理；涉及 spec、架構、scope、資料來源或重大技術選擇時，先由使用者確認，再更新文件與實作。

研究與輔助文件依 [開發工作流程](../docs/development-workflow.md#研究與其他輔助文件) 處理，研究前需確認問題、範圍、方法、產出與完成條件。
