# Changelog

按版本記錄程式與重要文件的交付變更。尚未發布的內容先累積於 `Unreleased`；更新時機與格式見 [開發工作流程](docs/development-workflow.md#版本變更紀錄)，工作歷程見 [開發日誌](docs/devlog.md)。

目前尚未發布版本。初始內容依現有文件與已確認對話整理，並非從 Git commit 歷史產生。

## [Unreleased]

### Added

- HARE 商品依品牌與日本貨號配對。公開同款即使售完仍提供官網連結。未配對時說明原因，已不可見的同款僅列可確認的歷史參考價。查詢失敗或受限時保留台灣資訊。[Phase 4 驗收紀錄](specs/2026-12-23-product-matching/validation.md)

- 新增 Phase 4 商品配對的[需求](specs/2026-12-23-product-matching/requirements.md)、[實作計畫](specs/2026-12-23-product-matching/plan.md)、[驗收方案](specs/2026-12-23-product-matching/validation.md)，同步 [Mission](specs/mission.md)、[技術決策](specs/tech-stack.md)與 [Roadmap](specs/roadmap.md)，記錄同款判定、歷史參考價及驗收請求限制。驗收後補充各樣本的驗證方式，釐清快取、同貨號請求共用與冷卻的順序。[查詢情境與畫面對照表](specs/2026-12-23-product-matching/requirements.md#查詢情境與畫面對照表)彙整各情境的觸發條件、結果與 popup 提示。[驗收紀錄](specs/2026-12-23-product-matching/validation.md#離線預覽重現方式)補充四種離線預覽情境的重現方式。

- 新增本專案的 [docs-maintenance](.agents/skills/docs-maintenance/SKILL.md)，可檢查過時待辦、文件衝突與連結，並依確認的清單整理文件。

- 在台灣 HARE 商品頁開啟 popup，可依貨號查詢日本品名、含稅售價、折扣與各色尺寸的線上庫存。庫存並列官網符號與中文。同貨號共用查詢，成功結果快取 5 分鐘。[Phase 3 驗收紀錄](specs/2026-12-17-japan-product-info/validation.md)
- 新增 Phase 3 日本商品資訊的[需求](specs/2026-12-17-japan-product-info/requirements.md)、[實作計畫](specs/2026-12-17-japan-product-info/plan.md)與[驗收方案](specs/2026-12-17-japan-product-info/validation.md)，說明本階段的功能邊界、HARE 查詢條件及降低官網負擔的措施（含 5 分鐘快取、請求間隔、逾時及限流處理）。在 [README](README.md#使用聲明) 加入資料來源與使用聲明。

- 在台灣 andST 商品頁點開 popup 時，顯示品名、台灣售價與各規格的可購買狀態。特價商品同時顯示原價及特價，並擷取兩種商品編號供後續配對。四個商品樣本已通過 Chrome 與使用者驗收。[Phase 2 驗收紀錄](specs/2026-12-04-taiwan-product-info/validation.md)
- 建立 Phase 2「台灣商品資訊」的 [需求](specs/2026-12-04-taiwan-product-info/requirements.md)、[實作計畫](specs/2026-12-04-taiwan-product-info/plan.md) 與 [驗收方案](specs/2026-12-04-taiwan-product-info/validation.md)。同步 [Mission](specs/mission.md) 與 [Roadmap](specs/roadmap.md)，將台灣商品名稱、售價及各顏色與尺寸組合的可購買狀態納入 MVP。
- 建立 Chrome Manifest V3 的 TypeScript／React／WXT 專案、靜態「日牌比價」popup、開發／建置／型別檢查 scripts、Vitest 基本配置與 npm lockfile；Phase 1 功能驗收通過，包含 production 的 Chrome 載入、重開、版面、Console 及使用者確認的開發更新。
- 新增 [README](README.md)，說明 conda `ai` 的 Node／npm、專案依賴安裝、開發、production build 與 Chrome 手動載入方式。
- 建立並確認 Phase 1「Extension 基礎」的 [requirements](specs/2026-10-12-extension-foundation/requirements.md)、[plan](specs/2026-10-12-extension-foundation/plan.md) 與 [validation](specs/2026-10-12-extension-foundation/validation.md)，記錄靜態 popup、基本工程／Vitest 配置、實作與驗收結果。
- 新增 `.gitignore` 排除本地 Obsidian 設定、dependencies、WXT／建置產物與本機檔案。
- 建立 [專案基石](docs/project-foundation.md)，記錄 HARE 台日比價 MVP 的目標、範圍、來源、限制及前置觀察。
- 建立第一版 constitution：[mission.md](specs/mission.md)、[tech-stack.md](specs/tech-stack.md)、[roadmap.md](specs/roadmap.md)，記錄目標、技術方向與開發規劃。
- 建立 [開發工作流程](docs/development-workflow.md) 與 [AGENTS.md](AGENTS.md)，提供規劃、feature 開發、研究、驗收及跨對話接手指引。
- 建立 [開發日誌](docs/devlog.md)，補記可確認的初期工作、研究與重要決策。

### Changed

- [開發工作流程](docs/development-workflow.md#工作分類)採用 Feature、Patch、Minor Fix 三層分類，依修改範圍調整規格文件及驗收方式。

- 在 [AGENTS.md](AGENTS.md#臨時檔案管理) 加入專案外檔案的告知、任務結束時的盤點與刪除前的確認規則。

- 在[開發工作流程的收尾步驟](docs/development-workflow.md#每個-feature-的流程)加入 Phase 驗收通過後、提交前的 `$docs-maintenance` 文件檢查提醒。

- 清理 Phase 1～3 已解決的待確認事項，補上台灣商品頁共用 DOM 的驗證結果與 HARE 品牌辨識規則。[開發日誌](docs/devlog.md#2026-12-20--清理-phase-13-已解決的待確認事項)

- 移除開發工作流程與 README 中重複的階段進度，標明專案基石中的立項紀錄，並在技術文件補上 browser-only 資料取得的驗收結果。[開發日誌](docs/devlog.md#2026-12-20--移除文件中重複的階段進度)

- 更新 [Mission](specs/mission.md)、[Roadmap](specs/roadmap.md) 與[技術決策](specs/tech-stack.md)，將日本顏色、尺寸及庫存納入 MVP，記錄商品詳情 API 選擇。

- 擴充開發工作流程的 [SDD 文件地圖](docs/development-workflow.md#sdd-文件地圖)，以簡化樹狀圖說明文件位置與用途，訂明維護時機，並在 README 加入導覽連結。
- 訂定 [Git 工作流程](docs/development-workflow.md#git-工作流程)：每個 feature 經 PR 以 Merge commit 合併，Git 操作先提醒時機與建議內容並等待使用者明確指示；同步 AGENTS.md 導引。
- [Roadmap](specs/roadmap.md) 將 MVP 從七個階段調整為六個。各階段依[共同標準](specs/roadmap.md#mvp-介面驗收)檢查介面，Phase 6 負責整體驗收與文件，popup 整體設計優化移至 Post-MVP。
- 釐清 foundation 的初始背景角色、constitution 的現行規劃角色及 feature 規格的功能責任；工作歷程與進度由日誌及 roadmap 分別維護。
- 明定 agent 的開發日誌與 changelog 更新義務，涵蓋重要文件變更；交付成果加入 `Unreleased`，發布時整理版本號與日期。
