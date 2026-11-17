# Extension 基礎 — Plan

- 狀態：實作與驗收完成（2026-11-06）；已合併至本地 `main`（2026-11-17）。
- 依據：[Requirements](./requirements.md)、[Validation](./validation.md)。
- 使用者於 2026-10-12 確認 popup 內容、工程配置與驗收標準。

## 1. 確認需求與驗收

- [x] 釐清 requirements 的 Q1–Q3，記錄已確認內容。
- [x] 核對 scope、任務與 merge gate 一致，取得使用者對規格共識的確認。
- [x] 確認本次不提前決定 Phase 2–3 的資料取得架構或權限。

## 2. 建立專案與開發配置

- [x] 在根目錄初始化 TypeScript／React／WXT，保留既有文件。
- [x] 使用 conda `ai` 的 Node／npm，確認實際版本相容性並記錄於 README／validation／lockfile。
- [x] 配置 Chrome Manifest V3 建置、popup 入口及必要 manifest metadata。
- [x] 提供 dev／build／typecheck scripts、lockfile 與 Vitest 基本配置。
- [x] 更新 .gitignore，排除 dependency、建置與工具產物。
- [x] Production build 只包含 popup；商品資料取得配置留待相關 feature。

## 3. 建立基本 React Popup

- [x] 依 requirements 建立「日牌比價」標題、尚未開放查價的說明與簡單樣式，沒有 scaffold 示範內容。
- [x] 使用者確認 popup 可開啟並看到基本內容；程式沒有查價操作或模擬價格。
- [x] 確認 popup 無截斷或多餘捲軸；2026-10-19 實際畫面與 DOM 尺寸檢查通過。
- [x] 保持呈現層清楚；資料擷取、配對與價格解析於後續 feature 獨立實作。

## 4. 完成開發及 Chrome 驗證

- [x] 依 validation 執行 dependency 安裝、typecheck 與 production build。
- [x] 確認 WXT dev server 能啟動並產生開發 extension；確認 Vitest 配置能載入。
- [x] 驗證 Chrome 的 dev 流程與修改後更新；2026-11-06 使用者確認已完成最後測試。
- [x] 由使用者從 production build 載入 Chrome，確認可開啟並看到 popup。
- [x] 檢查關閉及再次開啟 popup。
- [x] 檢查 extension 與 popup 錯誤，記錄 Console 與管理頁檢查結果。
- [x] 完成開發更新的實際操作確認；popup 原始碼已還原，其他 production 檢查已通過。

## 5. 文件與交付

- [x] 補齊最小 README：環境、安裝、開發、建置、Chrome 載入及本階段限制。
- [x] 同步 spec、validation 結果、開發日誌、roadmap 現況及 changelog。
- [x] 全部驗收通過後將 roadmap 的 Phase 1 標示為實作與驗收完成。
- [x] 本地提交方式已確認：依使用者 2026-11-17 指示，將目前變更提交至 `codex/extension-foundation`。
- [x] 依使用者 2026-11-17 指示，將功能分支 fast-forward 合併至本地 `main`，包含 commit `87d6705`。
