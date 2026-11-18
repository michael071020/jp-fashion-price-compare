# 專案 Agent 指引

## 文件導引

| 工作情境 | 文件與操作 |
| --- | --- |
| 了解初始需求與背景 | 參考 [project-foundation.md](docs/project-foundation.md)。 |
| 確認現行目標、技術與開發進度 | 參考 [mission.md](specs/mission.md)、[tech-stack.md](specs/tech-stack.md)、[roadmap.md](specs/roadmap.md)。 |
| 進行專案規劃或功能開發 | 遵循 [開發工作流程](docs/development-workflow.md)，讀取本次工作相關的規格與程式碼。 |
| 研究、建立文件或變更重要決策 | 遵循 [分工與決策](docs/development-workflow.md#分工與決策) 與 [研究與其他輔助文件](docs/development-workflow.md#研究與其他輔助文件)。 |
| 開新對話或平行工作 | 參考 [Codex 對話與工作目錄](docs/development-workflow.md#codex-對話與工作目錄)。 |
| 功能規格建立後進行實作與驗收 | 以該功能的 `requirements.md`、`plan.md`、`validation.md` 作為依據。 |

## 討論與執行

- 使用者要求討論、說明或呈現草稿時，只提供內容；收到執行指示後才修改文件或程式。
- 修改範圍不明時，先釐清是新增、修改或替換內容。
- 規劃或執行 Git 操作時，先遵循 [Git 工作流程](docs/development-workflow.md#git-工作流程)：提醒適當時機、範圍與建議內容，取得使用者對該操作的明確指示後才執行；各項授權分開。
- 需要留存知識時，依 [分工與決策](docs/development-workflow.md#分工與決策) 提醒適合更新的文件及原因。
- 有實際工作成果時記錄開發日誌；交付變更時更新 changelog，範圍包含程式與重要文件。依 [開發日誌](docs/development-workflow.md#開發日誌) 與 [版本變更紀錄](docs/development-workflow.md#版本變更紀錄) 執行。
- 當發現問題或是衝突時，直接提出問題所在。不要用猜的。
## 文件撰寫風格與規範 (Design Document Guidelines)

撰寫設計文件、規格書或架構說明時，請遵循以下原則：

### 1. 語言風格 (Style & Tone)
* **平實直白**：使用直白且精準的語言。可以使用必要的技術術語，但避免使用晦澀的工程俚語或無意義的管理流程贅詞（Process Jargon）。
* **開門見山**：永遠把最關鍵的資訊與決策放在最前面，避免冗長無重點的前言。
* **情境錨定**：拒絕抽象描述。使用具體的情境、畫面或使用者實際觸發的流程來說明需求。

### 2. 權責與假設標示 (Decision Ownership & Assumptions)
* **明確區分權責**：清清楚楚標示哪些是使用者說的，哪些是 AI/代理人提出的預設決策（Your Call / Sensible Default）。
* **顯式標註假設**：任何未經確認的推論或假設，必須明確加上 `[假設]` 或 `[Guess]` 標籤，不得當作既定事實。

### 3. 邊界與限制定義 (Scope & Boundaries)
視專案規模定義以下欄位（小型改動可僅保留「目標」與「限制」）：

* **目標 (Goals)**：【必填】成功時應該長怎樣、要解決什麼問題。
* **限制條件 (Constraints)**：【必填】時程、架構、效能、相容性或資源上的限制。
* **非目標 (Non-goals)**：【建議填寫】本次刻意不做、範疇之外的事項，用來避免範圍蔓延 (Scope Creep)。
* **反目標 (Anti-goals)**：【大型/複雜專案必填】做了反而算失敗、即便技術可行也絕不能發生的事項。

### 4. 執行者導向與完整性 (Builder-Ready Completeness)
* **獨立完整**：文件的終極目標是「讓接手的工程師或執行者無需再跑回頭詢問細節」，即可直接規劃與實作。
* **保留與給定**：明確交待哪些細節是已經決定的，哪些是留給執行者自由發揮的空間。


## AGENTS.md 的迭代

- 發現明確長期偏好或重複協作問題時，提出候選規則、理由與適用範圍；使用者確認後才更新本文件。
- 每個 feature 收尾時，簡短檢查是否需要新增、調整或刪除規則；沒有需要就略過。
- 已有文件的內容以連結導引；新增規則保持簡短、具體，避免重複、衝突與單次任務細節。
