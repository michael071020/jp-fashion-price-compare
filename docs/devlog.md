# 開發日誌

記錄有成果的工作、重要發現、決策理由、驗證限制與下一步，最新紀錄在前。格式與更新時機見 [開發工作流程](./development-workflow.md#開發日誌)，版本交付摘要見 [CHANGELOG.md](../CHANGELOG.md)，實作進度以 [roadmap.md](../specs/roadmap.md) 為準。

本文件於 2026-10-11 建立。標示「補記」的項目依既有文件記載與已確認對話整理，涵蓋可確認的初期成果；未以未確認資訊重建完整歷程。建立時 repo 尚無 commit，未有可引用的 commit／PR，也尚未發布版本。

## 2026-10-11 — 重寫 roadmap 的實作 Phase

- 完成事項：依使用者確認的方向，將 roadmap 重寫為 Extension 基礎、台灣商品資訊、日本商品價格、商品配對、價格解析與測試、Popup 查價流程、MVP 驗收與文件七個 Phase；同步 tech-stack 的處理時機、工作流程的現況與 changelog。
- 重要發現／決策與理由：以具體、可單獨實作與驗證的成果拆分工作，沿用課程 roadmap 的 Phase 標題與簡潔條列格式。既有 HARE MVP 範圍、技術組合與 browser-only 優先方向維持；資料取得方式、權限配置、配對策略與價格特殊情況留待相關 feature 確認。
- 驗證結果與限制：已核對七個 Phase 的順序、完成條件與現行 mission／tech-stack 一致，並檢查修改文件的本地連結與格式；七個 Phase 皆未開始，尚未建立或驗證 extension。
- 下一步／待確認事項：選定 Phase 1「Extension 基礎」的首個 feature，確認範圍與驗收方式，依工作流程建立功能規格；Git 提交與合併流程仍待確認。
- 相關文件：[roadmap.md](../specs/roadmap.md)、[tech-stack.md](../specs/tech-stack.md)、[工作流程](./development-workflow.md)、[CHANGELOG.md](../CHANGELOG.md)。

## 2026-10-11 — 建立工作與版本紀錄制度

- 完成事項：建立本日誌及根目錄 changelog；更新 AGENTS.md 的記錄義務、工作流程的記錄時機與格式，以及 foundation 的現行文件導引。
- 重要發現／決策與理由：使用者確認一般工作歷程與版本交付分開記錄，範圍包含程式及重要文件；constitution 與流程文件的交付也需加入 `Unreleased`。由 agent 依工作流程維護，尚未導入 Git hook、CI 或自動產生腳本。
- 驗證結果與限制：已檢查 8 份 Markdown 文件的格式與 63 個本地文件／章節連結，均通過；文件分工與更新時機已核對一致。未進行 extension 功能驗證，未提交或發布版本。
- 下一步／待確認事項：核對 roadmap 的 Phase 粒度並確認首個 feature；後續 feature 依三份規格開發與驗收。Git 提交與合併流程仍待確認。
- 相關文件：[AGENTS.md](../AGENTS.md)、[工作流程](./development-workflow.md)、[foundation](./project-foundation.md)、[CHANGELOG.md](../CHANGELOG.md)。

## 2026-10-11 — 建立 constitution 與修正文件分工（補記）

- 完成事項：建立 mission.md、tech-stack.md、roadmap.md，並同步來源文件的狀態描述；依使用者要求移除 foundation 中的 roadmap 拆分與排序內容，將完成要求保留於成功條件。
- 重要發現／決策與理由：constitution 對話曾將 foundation 的四個概念性階段直接沿用為 Phase。使用者要求以具體、可實作及驗證的成果規劃，並確認 foundation 保留基礎需求與背景，規劃與設計由 constitution 承接。
- 驗證結果與限制：三份 constitution 文件已存在；目前 roadmap 仍呈現四個階段，Phase 粒度的調整尚待處理。文件建立不代表實作、功能驗收或 browser-only 驗證已完成。
- 下一步／待確認事項：在規劃對話核對 roadmap 的拆分與依賴，再選定首個 feature；本紀錄不預先確定新的 Phase 設計。
- 相關文件：[mission.md](../specs/mission.md)、[tech-stack.md](../specs/tech-stack.md)、[roadmap.md](../specs/roadmap.md)、[foundation](./project-foundation.md)。

## 2026-10-11 — 完成 MVP 基石整理（補記）

- 完成事項：彙整 2026-10-07 至 2026-10-11 的已確認目標與限制，補足 foundation，供建立 constitution。
- 重要發現／決策與理由：MVP 以本人使用及 HARE 驗證為主，點開 extension 才查詢台日 andST 商品；呈現日本頁面價格及商品連結，未確認同商品時回報未配對。採 browser-only 優先與 TypeScript／React／WXT／Vitest，配對及取價邏輯與介面分離，第一版使用 popup。
- 驗證結果與限制：使用者接受以 HARE 原價、折扣及未配對樣本加實際操作驗收；未確定樣本數與完整異常處理。其他品牌共用配對方式仍屬待驗證假設，backend 可於有實際限制時討論。
- 下一步／待確認事項：現行需求、技術與實作規劃由 constitution 維護，取價特殊情況及驗收細節留待相關 feature。
- 相關文件：[foundation](./project-foundation.md)、[mission.md](../specs/mission.md)、[tech-stack.md](../specs/tech-stack.md)。

## 2026-10-08 — 比較 popup、側邊欄與 Trancy（補記）

- 完成事項：比較 Chrome popup 與原生 Side Panel；依使用者要求安排 sub agent 查閱 Trancy 官方資料並彙整。
- 重要發現／決策與理由：popup 點回商品頁即關閉，原生側邊欄可持續呈現；Trancy 官方提到一般面板及影片 Read Mode，名稱不足以判定其是否採用 Chrome Side Panel API。提出先以 popup 滿足簡單查價、未來有持續呈現需求再評估側邊欄的建議；選擇於後續討論確認。
- 驗證結果與限制：電腦操作工具未取得權限，未能查看使用者安裝的 Trancy；一般面板的實作方式未確認。
- 下一步／待確認事項：目前無需為 Trancy 再進行實作研究；若未來決定採用側邊欄，再比較具體機制及需求。
- 相關文件／來源：[Chrome popup](https://developer.chrome.com/docs/extensions/develop/ui/add-popup)、[Chrome Side Panel](https://developer.chrome.com/docs/extensions/reference/api/sidePanel)、[Trancy 更新日誌](https://www.trancy.org/changelog)、[Trancy Read Mode](https://manual.trancy.org/en/get-started/use-extension/bilingual-subtitles/read-mode)。

## 2026-10-07 — 台日商品配對與取價前置驗證（補記）

- 完成事項：唯讀檢查一組台日 HARE 商品 HTML、日本頁面公開引用的程式碼及頁面使用的 GET 資料。
- 重要發現／決策與理由：台灣商品名稱與描述包含日本貨號 `660971`，需與台灣賣場 ID `11730110` 區分；日本價格動態載入，公開 GET 資料當次可無登入讀取，取得相應商品編號與價格欄位，支持先驗證 browser-only 的方向。
- 驗證結果與限制：僅一組商品的 HTTP 讀取成功，尚未在 extension 驗證權限與完整流程。顏色、促銷、原價商品、下架情況及其他品牌未驗證，資料路徑與欄位不視為穩定 API 承諾。
- 下一步／待確認事項：在實際 extension 驗證資料取得，再依更多樣本確認正式配對與取價策略。
- 相關文件：[foundation 的前置觀察](./project-foundation.md#前置驗證觀察2026-10-07)、[tech-stack.md](../specs/tech-stack.md)。
