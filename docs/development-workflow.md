# 開發工作流程

更新日期：2026-11-17。
狀態：先手動熟悉流程，暫不導入 skill 或套件。

## 快速操作手冊

### 專案開始

1. 討論目標、MVP 範圍與限制 → 確認後建立 `mission.md`。
2. 討論技術方案，補足必要研究 → 確認後建立 `tech-stack.md`。
3. 拆分開發階段、順序與完成條件 → 確認後建立 `roadmap.md`。
4. 記錄 constitution 建立結果到開發日誌，將交付文件摘要加入 changelog 的 `Unreleased` → 選定下一個 feature → 進入功能開發流程。

### 每個 feature

1. 開一個功能對話，讀取相關文件與程式碼。
2. 討論功能範圍、決策與背景 → 釐清主要疑問。
3. 建立功能分支與三份文件：`requirements.md`、`plan.md`、`validation.md`。
4. 審查並確認規格 → 開始實作。
5. 依驗收條件檢查並實際操作 → 修正至通過。
6. 驗收通過後更新 roadmap、開發日誌與 changelog 的 `Unreleased`，依約定提交與合併 → 選下一個 feature。

### 過程中需要研究或改變方案

- 需要研究：先確認問題、範圍與產出 → 研究 → 討論結論 → 記入相關文件。
- 重要方案變動：先討論確認 → 更新規格 → 繼續實作。

## 目的與依據

- SDD 文件與主要順序依照 [DeepLearning.AI 課程範例](https://github.com/https-deeplearning-ai/sc-spec-driven-development-files/tree/main)。
- [project-foundation.md](./project-foundation.md) 提供初始目標、範圍、限制與背景；constitution 建立後，現行目標、技術與規劃以三份 constitution 文件為依據。本文件記錄操作流程。
- 已確認的需求、決策與驗收方式寫回 repo 文件，供跨對話接手。

## 課程文件結構

```text
specs/
├── mission.md
├── tech-stack.md
├── roadmap.md
└── YYYY-MM-DD-<feature-name>/
    ├── requirements.md
    ├── plan.md
    └── validation.md
```

- **Constitution（專案指引）**：
  - `mission.md`：目標、對象、價值與成功條件。
  - `tech-stack.md`：技術選擇、理由、限制與工具。
  - `roadmap.md`：階段、順序、完成條件與進度。
- **Feature 規格**：
  - `requirements.md`：Scope、Out of Scope、Decisions、Context。
  - `plan.md`：依順序排列的任務群組與子任務。
  - `validation.md`：自動與手動檢查、Definition of Done、驗證結果。
- 專案技術決策記入 `tech-stack.md`；功能決策記入 `requirements.md` 的 Decisions。
- 課程依據：[constitution prompts](https://github.com/https-deeplearning-ai/sc-spec-driven-development-files/blob/main/prompts/Lesson_04_prompts.md)、[feature-spec](https://github.com/https-deeplearning-ai/sc-spec-driven-development-files/blob/main/skills/feature-spec/SKILL.md)。

## 文件分工與更新

| 文件 | 用途與更新時機 |
| --- | --- |
| `docs/project-foundation.md` | 提供初始需求與背景；需要時澄清或修正其中的基礎資訊。 |
| `specs/mission.md`、`tech-stack.md`、`roadmap.md` | 維護現行目標、技術決策、開發順序與進度；依已確認的變更更新。 |
| Feature 的 `requirements.md`、`plan.md`、`validation.md` | 維護該功能的需求與決策、實作計畫、驗收方式與結果。 |
| [docs/devlog.md](./devlog.md) | 按工作事件記錄成果、重要發現、改動理由、限制與下一步，供回顧與跨對話接手。 |
| [CHANGELOG.md](../CHANGELOG.md) | 按版本整理已交付的程式與重要文件變更；發布前先累積在 `Unreleased`。 |

- 建立 constitution 時，預設讀取 foundation 作為輸入。若發現 foundation 有缺漏、矛盾或錯誤，先說明問題與擬修改範圍，依使用者指示處理。
- Foundation 保留基礎需求與背景；開發階段拆分、排序及設計寫入 constitution 或相關 feature 規格。
- Constitution 建立後，實作進度由 roadmap 維護；完成工作、研究與決策的歷程摘要記入開發日誌。
- 正式內容寫入對應規格，日誌記錄摘要與連結。若文件互相衝突，先指出問題並確認處理方式。

## 開發日誌

採用 [docs/devlog.md](./devlog.md)。每次有實際成果、重要研究結論、已確認的決策或影響後續工作的問題時新增一筆；範圍包含 constitution、規格、工作流程與程式開發，不逐輪記錄對話或工具操作。

### 記錄時機與責任

- 建立或調整 constitution、完成一段有成果的工作、完成研究，或 feature 收尾時，記錄工作摘要。
- 未完成但需要交接時，記錄已完成部分、阻礙、驗證狀態與下一步；不將未驗收的工作寫成完成。
- 一般工作摘要由 coding agent 整理；需求與重大決策依「分工與決策」確認後，才標示為已確認。提案與未決事項需明確區分。
- 日誌以新增紀錄保留歷程；後續改變決策時，新增原因及相關文件連結。誤記事實需標明更正，單純文字錯誤可直接修正。
- Git commits／PR 保存具體變更，日誌補充背景與接手資訊。連結已有的規格及驗證結果，避免複製全文。

### 每筆內容

每筆以日期與工作主題為標題，包含完成事項、重要發現與決策理由、驗證結果與限制、下一步，以及相關文件或 commit／PR 連結。尚未確認的內容標為「待確認」，尚未執行的檢查標為「未驗證」。

```markdown
## YYYY-MM-DD — 工作主題

- 完成事項：
- 重要發現／決策與理由：
- 驗證結果與限制：
- 下一步／待確認事項：
- 相關文件／commit／PR：
```

較長的研究另依下方「研究與其他輔助文件」記錄來源與分析，日誌只保留結論及連結。重大架構決策先在 `tech-stack.md` 保留背景、理由與影響；需要獨立 ADR 文件時另行討論。[ADR 參考](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions)

## 版本變更紀錄

採用根目錄的 [CHANGELOG.md](../CHANGELOG.md)，以 `Unreleased` 累積尚未發布的交付變更，發布後按版本號與日期保存摘要。內容包含新增功能、行為調整、修正及重要文件變更，例如建立 constitution、調整重要規格或開發流程。

- **有成果的工作完成時**：更新開發日誌；若形成可交付的程式或重要文件變更，同時更新 `Unreleased`。建立 constitution 及完成工作流程文件也適用，不必等到 feature 或產品版本發布。
- **Feature 收尾時**：驗收通過後、提交／合併前，確認日誌、roadmap 與 `Unreleased` 已反映實際成果。避免重複加入同一變更。
- **正式發布時**：依使用者確認的版本號與發布日期，將 `Unreleased` 內容整理成版本區段，再保留空的 `Unreleased` 供後續累積。尚未發布時不填版本號或發布日期。
- 依內容使用 `Added`、`Changed`、`Fixed` 等分類；只保留有內容的分類，以易讀摘要及相關文件／PR 連結說明變更。
- 同一工作可出現在日誌與 changelog：日誌記錄歷程、理由及限制，changelog 摘要交付內容。單純研究或尚未採用的提案記入日誌，不列為已交付的版本變更。
- 由 coding agent 在上述時機依流程維護，屬於已授權工作的一部分；實際需求與重大決策仍依「分工與決策」確認。此流程未設置 Git hook、CI 或自動產生腳本。

格式依 [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) 的版本摘要方式，包含本專案的重要文件變更；課程按日期彙整 Git commits 的 changelog 作為參考，並未導入其自動產生工具。[課程範例](https://github.com/https-deeplearning-ai/sc-spec-driven-development-files/blob/main/skills/changelog/SKILL.md)

## 專案與 roadmap 流程

1. **釐清方向**：閱讀 foundation，討論目標、MVP 範圍與限制；確認後撰寫並審查 `mission.md`。
2. **確認技術方向**：列出未知事項，依需要進行研究；有足夠依據選擇第一階段做法後，確認並記入 `tech-stack.md`，標示待解問題。
3. **建立 roadmap**：拆成小階段，列出成果、完成條件與依賴順序；確認後寫入 `roadmap.md`，先不展開所有 feature 的詳細規格。
4. **完成下一個 feature**：依 roadmap 選定一個明確成果，走下方 feature 流程。
5. **更新與重新規劃**：驗收後更新進度；依新發現討論並調整 constitution 或 roadmap，再選下一個 feature。
6. **重複循環**：直到 MVP 成功條件達成。

## 每個 feature 的流程

1. **開始功能對話**：讀取相關文件與程式碼，確認這次要完成的成果。
2. **釐清需求**：討論 Scope、Decisions、Context；主要疑問有答案後確認範圍。需要研究時先確認研究範圍再執行；已確認的答案直接引用核對。
3. **建立規格**：準備功能分支與日期目錄，撰寫 `requirements.md`、`plan.md`、`validation.md`。
4. **審查後實作**：確認需求、任務與驗收一致；使用者確認需求、重大技術選擇及驗收方式後，依 `plan.md` 執行。
5. **同步變動**：若需求、資料來源、架構或重要技術假設改變，先討論確認，再同步文件與程式。
6. **驗證與驗收**：依 `validation.md` 測試、手動檢查與審查；記錄結果和限制，修正未通過項目，使用者操作確認。
7. **收尾**：完成條件通過後，更新 roadmap、開發日誌與 changelog 的 `Unreleased`，依約定提交與合併，再選下一個 feature。

## 研究與其他輔助文件

- 研究前先提出問題、範圍、方法、產出與完成條件；使用者確認後執行。
- 需要研究筆記時，先討論是否採用課程的 `backlog/YYYY-MM-DD-<topic>.md`；記錄來源、觀察、選項、限制與建議，確認的決策寫回規格。[課程範例](https://github.com/https-deeplearning-ai/sc-spec-driven-development-files/tree/main/Video14_Agents_replaceability/backlog)
- 開發日誌與 changelog 已依上方規則採用。需要 `prompts/`、`skills/`、獨立 ADR 或其他輔助文件時，先討論用途與時機。

## 分工與決策

- 使用者確認需求、範圍、資料來源、架構與重大技術選擇；Codex 提供選項與依據。
- Codex 自行處理小型實作細節，回報修改與驗證結果。
- 新階段、研究、建立文件或重要決策變更：先說明步驟、文件用途與工作，再討論確認後執行。
- 需要留存知識時，Codex 提醒應更新哪份文件及原因。
- 先手動走過幾次課程流程；日後導入 `grill-me`、Spec Kit、OpenSpec 等輔助工具時另行討論。

## Codex 對話與工作目錄

- 規劃對話：專案方向、跨功能決策與流程調整。
- 功能對話：每個 feature 一個對話，涵蓋規格、實作與驗收。
- VS Code：讀程式、看差異、手動編輯與測試；局部問題可用 IDE Codex。
- 同一工作目錄的同一功能避免兩個對話同時修改；獨立平行工作使用不同 Git worktree。
- 新對話先讀相關 constitution、feature 規格與程式碼，並參考最近的 [開發日誌](./devlog.md)，確認現況和本次成果。

## 目前進度與下一步

- 已有 foundation、工作流程與第一版 constitution：[mission.md](../specs/mission.md)、[tech-stack.md](../specs/tech-stack.md)、[roadmap.md](../specs/roadmap.md)。Phase 1 的 [功能規格](../specs/2026-10-12-extension-foundation/requirements.md)、WXT／React 基礎實作、自動檢查與 Chrome 手動及使用者驗收已完成，以本地 commit 交付，合併待處理。
- 已建立 [開發日誌](./devlog.md) 與 [changelog](../CHANGELOG.md)，記錄已確認的初期工作與重要文件交付；尚未發布版本。
- 已確認 HARE MVP 範圍、台日 andST 官網資料來源、TypeScript／React／WXT／Vitest 技術組合及七個 Phase 的 roadmap。
- 下一步：依使用者指示處理 Phase 1 的合併，再進行 Phase 2「台灣商品資訊」的需求釐清與規格建立。
- 待確認與待驗證：Git 流程、正式配對與取價策略、實際 extension 的 browser-only 可行性，以及 feature 層級的異常處理與驗收細節。
- 既有商品樣本屬初步觀察，尚未形成正式配對與取價實作決策；後續進度以 roadmap 為準。
