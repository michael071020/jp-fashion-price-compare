# Extension 基礎 — Requirements

- 日期：2026-10-12。
- 狀態：實作與驗收完成（2026-11-06）；已合併至本地 `main`（2026-11-17）。
- 對應：[roadmap Phase 1](../roadmap.md#phase-1--extension-基礎)。
- Branch：`codex/extension-foundation`。

## Goals

- 使用者在 Chrome 點擊 extension 圖示，可開啟 React popup，看到「日牌比價」及「商品查價功能尚未開放」。
- 開發者可依 README 安裝、開發與建置專案，並將 production build 載入 Chrome。
- 建立 Phase 2–3 可沿用的 extension 基礎；本 feature 的成功條件為建置與 popup 操作通過，不包含商品查價。

## Scope

依 Phase 1 已確定的成果：

- 在 repo 根目錄建立 TypeScript／React／WXT 專案及基本開發、建置配置，保留既有文件。
- 建立 React popup，點擊 Chrome 工具列的 extension 圖示可開啟並呈現基本內容。
- 成功產生 Chrome extension 建置產物，並以 Chrome 實際載入、開啟 popup 驗證。

使用者於 2026-10-12 確認的配置與內容：

- Popup 採簡單靜態版面，顯示「日牌比價」標題及「商品查價功能尚未開放」說明。
- 提供 `dev`、`build`、`typecheck` scripts、dependency lockfile，以及最小開發／載入說明。
- 同步建立 Vitest 基本配置；尚無核心邏輯時不建立占位測試，也不把無測試結果當成通過。

## Constraints

- 沿用已確認的 Chrome／TypeScript／React／WXT／Vitest；採 Chrome Manifest V3，使用 browser-only 架構，不新增 backend 或 database。
- 保留既有專案文件，維持零或極低 recurring cost；本階段不需外部付費服務。
- 僅加入本階段必要入口與權限，商品網站存取配置由 Phase 2–3 確認。
- 相容性以實作時記錄的 runtime、依賴版本與 Chrome 驗證環境為依據；不把未測試的版本列為已支援。
- 程式驗收包含使用者實際操作；尚未執行的檢查必須保留「未驗證」。

## Out of Scope

- 台灣商品資訊擷取、日本查詢、配對、價格解析與真實商品價格：依 Phase 2–5 推進。
- 查詢載入中、成功、未配對及錯誤等完整互動。後續驗收方式見 [Roadmap](../roadmap.md#mvp-介面驗收)。
- 預先確定資料取得入口、content script／service worker 用途及商品網站權限。
- Backend、database、匯率、庫存、其他品牌、側邊欄與 Chrome Web Store 發布。
- 正式視覺設計、自訂品牌圖示、CI 與額外 lint／format 工具。

## Decisions

| 決策 | 狀態／依據 |
| --- | --- |
| 下一個 feature 為 Phase 1 Extension 基礎 | 已確定；依 roadmap 順序及使用者本次指示。 |
| Chrome、TypeScript、React、WXT、Vitest | 已確認；沿用 tech-stack。 |
| 本次只建立基礎，不提前實作後續 Phase | 依 roadmap 的 Phase 邊界。 |
| 技術版本及小型工具細節 | 實作時依相容性決定並記錄；重大替換需使用者確認。 |
| 使用既有 conda `ai` env | 使用者指定；Node／npm 由 conda 管理，JS 依賴由 npm 安裝在專案內。 |
| Node.js 24、npm、手動載入開發產物 | Codex 的實作細節；實際版本見 validation。WXT 設定 `webExt.disabled: true`，不自動啟動瀏覽器。 |
| Popup 靜態內容與簡單版面 | 使用者於 2026-10-12 確認 Q1；當時規劃將完整查價互動留到原 Phase 6。 |
| 最小開發工具、Vitest 配置及說明文件 | 使用者於 2026-10-12 確認 Q2；CI 與額外 lint／format 工具暫緩。 |
| Production build、開發流程及 Chrome 手動檢查作為 merge gate | 使用者於 2026-10-12 確認 Q3；包含使用者實際操作，細節見 validation。 |

## Context

- [mission](../mission.md) 要求 Chrome Extension 在 popup 呈現 HARE 台日比價結果。
- [tech-stack](../tech-stack.md) 已確認 TypeScript／React／WXT／Vitest，優先 browser-only。
- 本 feature 開始時，repo 只有專案文件，沒有 extension 程式、package.json 或既有 feature spec；背景中的 v0 尚未作為本專案技術依據。
- 本 feature 建立可實際載入 Chrome 的基礎，讓 Phase 2–3 能在 extension 中驗證商品資料取得。

## 執行者可決定的細節

- 使用 conda `ai` 的 Node.js 24／npm；依相容性選定依賴版本並維護 `package-lock.json`，環境與指令記錄於 README。
- 配置 scripts 的實際命令、目錄結構、Vitest 設定及必要 manifest metadata；extension 顯示名稱沿用「日牌比價」。
- 決定簡單版面的字體、間距與 popup 尺寸，須符合 validation 的可讀性要求。
- 本輪 Q1–Q3 均已確認，沒有剩餘的功能範圍問題；後續若發現需要改變 scope 或重大技術方案，先提出問題並由使用者確認。

## 相關文件

- [Plan](./plan.md)：依序執行的任務群組。
- [Validation](./validation.md)：檢查步驟、merge gate 與驗證結果。
- [開發工作流程](../../docs/development-workflow.md)：規格確認、實作、驗收與收尾方式。
