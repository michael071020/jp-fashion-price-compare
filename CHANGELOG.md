# Changelog

按版本記錄程式與重要文件的交付變更。尚未發布的內容先累積於 `Unreleased`；更新時機與格式見 [開發工作流程](docs/development-workflow.md#版本變更紀錄)，工作歷程見 [開發日誌](docs/devlog.md)。

目前尚未發布版本。初始內容依現有文件與已確認對話整理，並非從 Git commit 歷史產生。

## [Unreleased]

### Added

- 建立 [專案基石](docs/project-foundation.md)，記錄 HARE 台日比價 MVP 的目標、範圍、來源、限制及前置觀察。
- 建立第一版 constitution：[mission.md](specs/mission.md)、[tech-stack.md](specs/tech-stack.md)、[roadmap.md](specs/roadmap.md)，記錄目標、技術方向與開發規劃。
- 建立 [開發工作流程](docs/development-workflow.md) 與 [AGENTS.md](AGENTS.md)，提供規劃、feature 開發、研究、驗收及跨對話接手指引。
- 建立 [開發日誌](docs/devlog.md)，補記可確認的初期工作、研究與重要決策。

### Changed

- 將 [roadmap](specs/roadmap.md) 重寫為七個具體實作 Phase，並同步技術文件的處理時機與工作流程的現況。
- 釐清 foundation 的初始背景角色、constitution 的現行規劃角色及 feature 規格的功能責任；工作歷程與進度由日誌及 roadmap 分別維護。
- 明定 agent 的開發日誌與 changelog 更新義務，涵蓋重要文件變更；交付成果加入 `Unreleased`，發布時整理版本號與日期。
