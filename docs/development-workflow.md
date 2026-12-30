# 開發工作流程

更新日期：2026-12-30。

## 工作分類

開始開發或修正前，Codex 依工作目的、影響範圍及需要重新確認的決策，簡述建議分類與理由。修改行數、檔案數量與工時只供參考。

| 判斷項目 | Feature（功能開發） | Patch（修正與改善） | Minor Fix（微小修正） |
| --- | --- | --- | --- |
| 適用情境 | 新功能，或重新設計重要行為、架構或資料來源 | 既有功能的局部修正或改善，需要確認部分規則 | 既有需求明確，可直接判斷結果是否正確 |
| 需求討論 | 完整確認範圍、決策與驗收方式 | 確認受影響的行為及驗收條件 | 確認預期結果與修改範圍 |
| 新增 Phase | 依 roadmap 決定 | 不需要 | 不需要 |
| 新增規格 | 三份功能規格 | 一份 [Patch 文件](#patch-文件規範) | 不新增 |
| 既有規格 | 必要時同步更新 | 行為改變時同步更新 | 必要時修正 |
| 測試與驗收 | 完整功能驗收 | 受影響範圍及回歸測試 | 必要檢查 |
| 分支與 PR | 需要 | 需要 | 需要 |
| 開發日誌 | 記錄成果 | 記錄成果 | 簡短記錄 |
| Changelog | 依交付內容 | 依交付內容 | 依交付內容 |

### 分類範例

- **Feature** 包括新增匯率換算與台日價差比較、支援其他日本品牌。
- **Patch** 包括改善既有的價格缺失處理規則、調整庫存狀態判斷方式。
- **Minor Fix** 包括修復網站 DOM 變動造成的單一欄位讀取失敗且原需求不變，以及修正錯字、間距或文字截斷。

### 分類與範圍調整

- 已完成 Phase 的修正依本次內容分類。若與 roadmap 中尚未完成的 Phase 高度重疊，先評估是否納入該 Phase，避免重複規劃。
- 分類不明、與既有 Phase 重疊或工作範圍擴大時，先說明原因，與使用者確認分類及需補充的文件後再繼續。
- 已透過 Codex Plan 或其他方式確認的需求與決策直接沿用，整理到對應文件。
- 獨立文件維護、研究與開發流程調整沿用各自的文件管理規則，不強制建立功能規格。
- 各類工作都遵循 [Git 工作流程](#git-工作流程)，每項操作須先取得對應指示。

## 快速操作手冊

### 專案開始

1. 討論目標、MVP 範圍與限制 → 確認後建立 `mission.md`。
2. 討論技術方案，補足必要研究 → 確認後建立 `tech-stack.md`。
3. 拆分開發階段、順序與完成條件 → 確認後建立 `roadmap.md`。
4. 記錄 constitution 建立結果到開發日誌，將交付文件摘要加入 changelog 的 `Unreleased` → 選定下一個 feature → 進入功能開發流程。

### Feature — 功能開發

詳細步驟見[每個 feature 的流程](#每個-feature-的流程)。

1. 開一個功能對話，讀取相關文件與程式碼。
2. 討論功能範圍、決策與背景 → 釐清主要疑問。
3. 建立功能分支與三份文件：`requirements.md`、`plan.md`、`validation.md`。
4. 審查並確認規格 → 開始實作。
5. 依驗收條件檢查並實際操作 → 修正至通過。
6. 驗收通過後更新 roadmap、開發日誌與 changelog 的 `Unreleased`，依 [Git 工作流程](#git-工作流程) 提交與 PR 合併 → 選下一個 feature。

### Patch — 修正與改善

1. 確認問題、重現條件、根因及影響範圍。
2. 討論修正方向、預期行為及驗收條件。
3. 建立修正分支，依 [Patch 文件規範](#patch-文件規範)撰寫一份文件。
4. 使用者確認 Patch 內容後開始實作。
5. 針對受影響範圍執行測試、回歸測試及必要的操作驗收。
6. 在 Patch 文件補上驗證結果與限制，同步受影響的既有規格。
7. 更新開發日誌，依交付內容更新 changelog，必要時調整 roadmap。
8. 依 [Git 工作流程](#git-工作流程)提交並透過 PR 合併。

### Minor Fix — 微小修正

1. 確認問題、預期行為及修改範圍。
2. 建立修正分支。
3. 實作並執行必要檢查。
4. 必要時補充測試及修正既有文件。
5. 簡短記錄開發日誌，依交付內容更新 changelog。
6. 依 [Git 工作流程](#git-工作流程)提交並透過 PR 合併。

若發現需要重新決定功能行為，回到[工作分類](#工作分類)重新評估。

### 過程中需要研究或改變方案

- 需要研究：先確認問題、範圍與產出 → 研究 → 討論結論 → 記入相關文件。
- 重要方案變動：先討論確認 → 更新規格 → 繼續實作。

## 目的與依據

- SDD 文件與主要順序依照 [DeepLearning.AI 課程範例](https://github.com/https-deeplearning-ai/sc-spec-driven-development-files/tree/main)。
- [project-foundation.md](./project-foundation.md) 提供初始目標、範圍、限制與背景；constitution 建立後，現行目標、技術與規劃以三份 constitution 文件為依據。本文件記錄操作流程。
- 已確認的需求、決策與驗收方式寫回 repo 文件，供跨對話接手。

## SDD 文件地圖

這張圖用來理解本專案的 SDD 文件位置與用途，只列文件角色，省略程式碼與工具設定。`YYYY-MM-DD-<feature-name>/` 代表每個功能各自建立的規格目錄，不是實際目錄名稱。

```text
專案根目錄/
│
├── README.md                  # 專案入口：這是什麼、如何安裝與執行
├── AGENTS.md                  # Agent 指引：協作規則、該讀哪些文件
├── CHANGELOG.md               # 交付紀錄：新增或改變了什麼
├── .agents/skills/docs-maintenance/SKILL.md  # 本專案的文件檢查與整理流程
│
├── docs/                      # 背景與工作方式
│   ├── project-foundation.md  # 初始想法：為什麼做、原始需求與限制
│   ├── development-workflow.md
│   │                          # 開發流程：如何討論、寫規格、實作與驗收
│   └── devlog.md              # 工作歷程：做了什麼、原因、結果與下一步
│
└── specs/                     # 現行規格：開發所依據的內容
    │
    │   ┌─ 專案層級（Constitution）
    ├── mission.md             # 做什麼：目標、範圍、成功條件
    ├── tech-stack.md          # 用什麼做：技術選擇、理由與架構限制
    ├── roadmap.md             # 按什麼順序做：各階段成果與目前進度
    │
    │   ┌─ 功能層級（每個功能各有一組）
    ├── YYYY-MM-DD-<feature-name>/
    │   ├── requirements.md    # 這次要做什麼：需求、範圍與已確認決策
    │   ├── plan.md            # 這次怎麼做：實作步驟與待辦任務
    │   └── validation.md      # 怎樣算完成：驗收方法、條件與實際結果
    │
    └── patches/               # 首次有 Patch 時建立
        └── YYYY-MM-DD-<patch-name>.md
```

閱讀關係是：**背景 → 專案方向 → 功能規格 → 程式實作 → 驗收**。`devlog.md` 與 `CHANGELOG.md` 記錄過程與交付成果，幫助中斷後重新接上進度；現行進度仍以 `roadmap.md` 為準。

本節集中維護文件地圖，README 以連結導向本節。文件新增、移動、改名或用途調整時，由該次變更的執行者同步更新地圖與相關連結；新增個別 feature 時沿用目錄範本，不逐一列入，也不展開程式檔案。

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

## Patch 文件規範

每次獨立修正使用一份 `specs/patches/YYYY-MM-DD-<patch-name>.md`，例如 `specs/patches/2026-12-29-product-stock-handling.md`。第一次需要 Patch 時才建立目錄。

### 文件範本

依工作規模調整內容，省略不適用的項目。

```markdown
# <修正名稱>

## 問題與背景

- 問題描述與重現情境。
- 根因及影響範圍。
- 相關功能規格或參考資料。

## 修正範圍與決策

- 預期行為。
- 已確認的修改方向。
- 限制及維持不變的行為。

## 實作計畫

- [ ] 修改項目。
- [ ] 測試項目。
- [ ] 相關文件同步。

## 驗收條件

- [ ] 原始問題已解決。
- [ ] 相關既有功能正常。
- [ ] 其他必要驗收條件。

## 驗證結果

- 實際測試及操作結果。
- 未驗證項目與已知限制。
```

### 與既有規格的關係

Patch 文件保留單次修正的背景、理由與歷程。接手者應能直接從功能規格了解現行行為，無須逐一追溯歷次 Patch。

- 功能行為改變時，同步更新相關 `requirements.md`。
- 驗收條件改變或新增重要案例時，同步更新相關 `validation.md`。
- 保留已完成的實作計畫與歷史驗收紀錄，必要時補上後續變更連結。
- 涉及重要架構或專案方向變更時，重新評估分類，確認是否需更新 constitution。

## 文件分工與更新

使用者要求整理文件或在 Phase 收尾檢查文件時，可用本專案的 [docs-maintenance](../.agents/skills/docs-maintenance/SKILL.md)。例如「用 `$docs-maintenance` 檢查本次 Phase 已解決的待辦，先列出建議」。確認修改清單後，可在同一對話指定要套用的項次。

| 文件 | 用途與更新時機 |
| --- | --- |
| `docs/project-foundation.md` | 提供初始需求與背景；需要時澄清或修正其中的基礎資訊。 |
| `specs/mission.md`、`tech-stack.md`、`roadmap.md` | 維護現行目標、技術決策、開發順序與進度；依已確認的變更更新。 |
| Feature 的 `requirements.md`、`plan.md`、`validation.md` | 維護該功能的需求與決策、實作計畫、驗收方式與結果。 |
| [Patch 文件](#patch-文件規範) | 記錄單次修正的問題、決策、實作方式及驗證結果。 |
| Minor Fix 紀錄 | 透過開發日誌、測試及 Git 紀錄留存，不新增規格文件。 |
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
3. **建立規格**：準備功能分支與日期目錄，撰寫 `requirements.md`、`plan.md`、`validation.md`。MVP 各階段將受影響的畫面與操作依 [MVP 介面驗收標準](../specs/roadmap.md#mvp-介面驗收)列入該功能的 `validation.md`。
4. **審查後實作**：確認需求、任務與驗收一致；使用者確認需求、重大技術選擇及驗收方式後，依 `plan.md` 執行。
5. **同步變動**：若需求、資料來源、架構或重要技術假設改變，先討論確認，再同步文件與程式。
6. **驗證與驗收**：依 `validation.md` 測試、手動檢查與審查；記錄結果和限制，修正未通過項目，使用者操作確認。
7. **收尾**：完成條件通過後，更新 roadmap、開發日誌與 changelog 的 `Unreleased`，依 [Git 工作流程](#git-工作流程) 提交與 PR 合併，再選下一個 feature。
   - 每個 Phase 驗收通過後、提交前，Codex 主動提醒使用者可以用 [`$docs-maintenance`](../.agents/skills/docs-maintenance/SKILL.md) 檢查本階段相關文件。使用者同意檢查後，先列出已解決的待辦與建議修改項目，再依確認的範圍修改。

## Git 工作流程

已確認規則，採用日期：2026-11-18。適用於使用者與 coding agent 的專案協作。

### 授權與提醒

- **使用者決定操作，Codex 提醒與準備內容**：到適合的時機，Codex 先說明建議動作、理由、變更範圍與目標，等使用者明確指示後才執行。
- 所有 Git 操作均依上述方式授權，包含狀態查詢、fetch／pull、建立或切換分支、commit、push、建立或更新 PR、合併、刪除分支及 tag。要求開發功能或修改文件，不視為已授權這些操作。
- 已授權操作所需的狀態與範圍檢查可一併完成；例如要求 commit，可檢查並暫存該次變更後提交。授權 commit 不包含 push，授權 push 不包含建立 PR 或合併；先前工作的指示不套用到下一項工作。
- 使用者可一次明確指示多項操作；Codex 在該範圍內執行，範圍不明或遇到需改變方案的狀況時先釐清。
- 提醒要具體：commit 提供檔案範圍與訊息草案；push 提供遠端與分支；PR 提供來源／目標分支、標題與內容；合併提供 PR、驗收結果與 Merge commit 方式。提醒後保持待指示，不自行接續下一項操作。

### 分支與 SDD

| 工作分類 | 分支命名 |
| --- | --- |
| Feature | `codex/<feature-name>` |
| Patch | `codex/patch-<topic>` |
| Minor Fix | `codex/fix-<topic>` |
| 獨立文件維護 | `codex/docs-<topic>` |

- 每項獨立工作使用對應分支與一個 PR。透過 PR 合併至 `main`，不直接在 `main` 開發或日常 push `main`。
- 同一工作的規格、程式、測試與收尾文件放在同一分支。尚未合併且屬原工作範圍的驗收問題可沿用原分支。無關變更分開處理，平行工作依 [Codex 對話與工作目錄](#codex-對話與工作目錄) 使用 worktree。
- 依[工作分類](#工作分類)確認規格或預期行為後才實作。重要需求或方案變更先討論並同步規格。可先提交已確認的規格，再逐步提交實作與測試。
- 各類工作均遵循[授權與提醒](#授權與提醒)。

### 操作順序與完成條件

以下各步驟的 Git 動作都須先取得對應指示，不因列在流程中就自動執行。

| 時機 | Codex 提醒與準備 | 授權後的動作／完成條件 |
| --- | --- | --- |
| 開始獨立工作 | 提議檢查工作目錄、同步 `main` 與建立分支；說明分支名稱。 | 依指示查詢、同步與建立分支，確認從最新 `main` 出發，保留未提交工作；有衝突或不明變更先釐清。 |
| 規格確認或一段工作完成 | 建議將一項說得清楚、可獨立回顧的變更 commit，提供範圍與訊息。 | 檢查暫存內容、提交，回報 commit ID 與剩餘未提交變更；不必等整項工作完成。 |
| 有需要備份或同步的 commits | 提醒可 push 工作分支，說明遠端、分支與是否尚未驗收。 | 依指示 push 並確認結果；push 只表示同步，不表示功能完成或產品發布。 |
| 需要回饋或準備交付 | 提供 PR 草稿，包含變更摘要、適用的規格或修正紀錄連結、檢查結果及限制。 | 依指示建立 PR；未完成時使用 Draft PR，驗收完成後再依指示轉為可審查狀態。 |
| 實作與驗收通過 | 確認實作符合已確認的需求，準備相關檢查與使用者驗收證據，提醒可合併。 | 使用者明確指示後，透過 PR 以 **Merge commit** 合併至 `main`，保留分支內每筆 commit；回報合併結果。 |
| 合併完成 | 提醒可更新本地 `main`，說明來源分支狀態與下一個工作。 | 依指示更新本地 `main`；工作分支先保留，刪除也等待使用者指示。下一項獨立工作使用新分支。 |

### Commit 內容與格式

- 一筆 commit 對應一項有意義的變更，避免混入無關工作；spec 與實作可分開提交，提交時仍需清楚標示當時的完成狀態。
- 訊息採 `類型: 說明`，以英文簡短描述變更；常用 `feat`、`fix`、`docs`、`test`、`refactor`、`chore`。Codex 每次先提供適合本次內容的訊息供使用者確認。
- 例如：`docs: define Taiwan product information requirements`、`feat: extract Taiwan HARE product details`、`test: cover missing product identifiers`。
- 依 `.gitignore` 排除套件、建置產物及本機設定；lockfile 隨依賴變更提交。既有且與本次無關的使用者變更，先說明範圍再決定是否納入。

### 合併前檢查與紀錄

- 依分類核對範圍及驗收結果。Feature 對照三份功能規格，Patch 對照修正文件與受影響的規格，Minor Fix 對照既有需求與已確認的預期行為。完成必要的自動與手動檢查，涉及操作驗收時由使用者實際確認。
- 檢查依變更內容選擇：程式變更執行相關型別、建置及測試；純文件變更檢查一致性、格式與連結，不需重跑整套程式測試。無測試案例不視為測試通過。
- 合併前在 PR 的變更中完成 roadmap、devlog 與 changelog 的必要更新。Roadmap 記錄實作與驗收進度；提交與合併歷程以 Git／PR 為準，不為更新「已合併」狀態直接修改 `main`。
- 功能驗收、commit、push、合併與產品發布是不同狀態；完成前一項不表示後續項目已完成或已授權。

這套流程透過文件約定執行。若要透過 GitHub 分支保護、CI 或 Git hook 自動化，另行討論。

流程參考：[GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow)、[Merge commit](https://docs.github.com/en/pull-requests/reference/pull-request-merges)、[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)。授權範圍與 SDD 整合方式為本專案已確認的協作決策。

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
