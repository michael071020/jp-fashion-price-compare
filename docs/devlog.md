# 開發日誌

記錄有成果的工作、重要發現、決策理由、驗證限制與下一步，最新紀錄在前。格式與更新時機見 [開發工作流程](./development-workflow.md#開發日誌)，版本交付摘要見 [CHANGELOG.md](../CHANGELOG.md)，實作進度以 [roadmap.md](../specs/roadmap.md) 為準。

本文件於 2026-10-11 建立。標示「補記」的項目依既有文件記載與已確認對話整理，涵蓋可確認的初期成果；未以未確認資訊重建完整歷程。建立時 repo 尚無 commit，未有可引用的 commit／PR，也尚未發布版本。

## 2026-12-30 — 建立三層制開發流程

- 討論日本商品缺價問題時，發現既有 SDD 流程缺少小型修正的文件與執行規則。使用者確認依工作目的、需求變更及影響範圍採用[三層分類](./development-workflow.md#工作分類)，並同步更新 [AGENTS.md](../AGENTS.md#文件導引)。
- Feature 維持三份規格，Patch 使用[單一修正文件](./development-workflow.md#patch-文件規範)，Minor Fix 不新增規格文件。各類工作均沿用 Git 授權規則，依受影響範圍測試與驗收。
- 日本商品價格修正與 [Phase 5](../specs/roadmap.md#phase-5--價格解析與測試) 高度重疊。使用者確認納入該階段並沿用已討論的規劃，本次只更新流程文件。

## 2026-12-26 — 新增臨時檔案管理規則

- 為避免對話結束後遺忘專案外的檔案，依使用者確認的草稿新增[臨時檔案管理](../AGENTS.md#臨時檔案管理)規則。後續任務依規則盤點檔案，刪除前取得使用者同意。
- 已核對三條規則與章節連結。本次僅更新文件，未建立臨時檔案。

## 2026-12-26 — Phase 4 離線預覽結案

- 使用者確認第 9 項結案。離線預覽僅供當次驗收，已刪除專案外的 HTML，日後有需要再產生。
- 刪除前已核對四種情境的提示與金額，並在[驗收紀錄](../specs/2026-12-23-product-matching/validation.md#離線預覽重現方式)補上模擬輸入與呈現方式。已確認原檔不存在，未變更程式與測試。

## 2026-12-26 — 調整 MVP 階段與介面驗收

- 使用者確認第 8 項調整。Phase 4 已整合配對與查詢結果，MVP 優先完成功能，取消獨立的 popup 查價流程階段。原 Phase 7 改為 Phase 6，負責整體驗收與文件。整體 UI／UX 優化移至 Post-MVP。
- 已同步 [Mission](../specs/mission.md)、[Roadmap](../specs/roadmap.md#mvp-介面驗收)、[開發流程](development-workflow.md#每個-feature-的流程)及相關規格引用。已核對階段編號與本地連結，未變更程式或既有驗收結果。
- Phase 5 規劃時將價格顯示與特殊情境納入驗收。第 9 項離線預覽保存方式仍待討論。

## 2026-12-26 — Phase 4 驗收後文件整理

- 依使用者確認的第 1～7 項，移除舊驗證區連結例外，更新[技術決策](../specs/tech-stack.md#phase-4-商品配對決策2026-12-23)、[驗收樣本](../specs/2026-12-23-product-matching/validation.md#驗收樣本與請求限制)、README 導覽及[忙碌與冷卻條件](../specs/2026-12-23-product-matching/requirements.md#查詢情境與畫面對照表)。
- 已對照驗收紀錄與查詢程式，檢查文件格式及本地連結。僅更新文件，未重跑程式測試。第 8 項 Phase 6 範圍與第 9 項離線預覽保存方式留待討論。

## 2026-12-26 — Phase 4 商品配對驗收通過

- 使用者確認 660971 的配對、折扣與官網連結，828733 的一般價格及庫存，以及離線預覽中的未配對、歷史價格與查詢失敗畫面均符合預期。
- 特殊情境採模擬驗收。查無商品的實際 API 格式仍未知，空白回應維持查詢失敗。詳見[驗收紀錄](../specs/2026-12-23-product-matching/validation.md#使用者操作驗收)。
- 已同步 [Roadmap](../specs/roadmap.md) 與 [Unreleased](../CHANGELOG.md#unreleased)。下一步依流程確認提交範圍，後續進入 Phase 5 價格解析與測試。

## 2026-12-26 — 集中整理 Phase 4 查詢情境

- 依使用者確認，將[查詢情境與畫面對照表](../specs/2026-12-23-product-matching/requirements.md#查詢情境與畫面對照表)放在需求目標之後，標出離線預覽的四種情境，方便對照觸發條件、結果與畫面提示。
- 已核對 popup 提示、表格與連結。僅整理文件，配對規則不變。仍待使用者操作驗收。

## 2026-12-26 — Phase 4 商品配對實作，待使用者驗收

- 依[已確認需求](../specs/2026-12-23-product-matching/requirements.md)分辨台灣查詢條件、日本商品身分與公開狀態。只有公開同款提供連結。不可見商品核對成功後只保留可靠的歷史金額，避免把規格價格當成現價。
- 型別、41 項 Vitest 與 production build 通過。Chrome 核對 3 組 HARE 台日商品與 1 件 GLOBAL WORK。109760 僅核對日本端，581375 沿用研究樣本模擬。庫存抽查、請求數與未驗證限制見[驗收紀錄](../specs/2026-12-23-product-matching/validation.md#2026-12-26-驗收紀錄)。
- 下一步為使用者操作確認。待驗收通過後再依[實作計畫](../specs/2026-12-23-product-matching/plan.md)更新 Roadmap、Unreleased 與收尾紀錄。

## 2026-12-26 — Phase 4 商品配對規格審閱通過

- 使用者已確認[需求](../specs/2026-12-23-product-matching/requirements.md)、[實作計畫](../specs/2026-12-23-product-matching/plan.md)與[驗收方案](../specs/2026-12-23-product-matching/validation.md)。已同步 [Roadmap](../specs/roadmap.md)。
- 日本商品層的 `visible` 能否可靠判斷商品是否公開，仍待驗證。API 完全查無商品的實際回應格式仍未知。
- 尚未實作或執行功能驗收，待使用者指示後開始實作。

## 2026-12-23 — Phase 4 商品配對規格草案

- 建立[需求](../specs/2026-12-23-product-matching/requirements.md)、[實作計畫](../specs/2026-12-23-product-matching/plan.md)、[驗收方案](../specs/2026-12-23-product-matching/validation.md)，同步目標、技術決策與進度。使用者確認以品牌及貨號配對，保留現有版面，未配對時說明原因。
- [前置研究](../specs/2026-12-23-product-matching/validation.md#前置研究)發現 581375 的商品頁回傳 404，API 仍有同貨號及規格價格。使用者確認這類金額僅列歷史參考，不列折扣幅度或商品連結。
- 六件為驗收目標。581375 不找台灣頁，109760 全部售完仍待核對。樣本不足可模擬並記錄限制，不增加不必要的日本站請求。
- 本次只建立與同步文件，已核對九份文件的本地連結、章節錨點及表格。下一步審閱判定細節及驗收限制，尚未實作或執行功能驗收。

## 2026-12-20 — 加入 Phase 收尾的文件檢查提醒

- 依使用者確認，在[開發工作流程第 7 步](./development-workflow.md#每個-feature-的流程)加入提醒。每個 Phase 驗收通過後、提交前，Codex 主動提醒可用 `$docs-maintenance` 檢查本階段相關文件。
- 使用者同意檢查後先列出建議，再依確認的範圍修改。本次為文件流程調整，核對第 7 步的順序、格式與本地連結。

## 2026-12-20 — 導入專案文件維護 Skill

- 使用者決定先在本專案使用並迭代 [docs-maintenance](../.agents/skills/docs-maintenance/SKILL.md)。檢查時列出證據與建議，套用時依使用者確認的項次修改。
- Skill 格式驗證通過。以既有文件試查，保留立項時的歷史問題與多品牌查詢待辦，並修正[開發流程](./development-workflow.md#文件分工與更新)中「暫不導入 skill」的舊說明。
- 後續依實際使用中的誤判或遺漏調整。跨專案擴充時機待確認。

## 2026-12-20 — 清理 Phase 1～3 已解決的待確認事項

- 依使用者確認的 10 處修改，移除已完成的版本相容性與資料取得驗證待辦。早期研究保留在[專案基石](./project-foundation.md#前置驗證觀察2026-10-07)。
- 將台灣商品頁共用 DOM 與 HARE 品牌辨識的假設更新為[Phase 2 驗收結果](../specs/2026-12-04-taiwan-product-info/validation.md#驗證結果)和[Phase 3 品牌辨識規則](../specs/2026-12-17-japan-product-info/requirements.md#決策與限制)。
- 本次檢查文件內容、格式及本地連結。正式配對、查詢異常判定、特殊價格與多品牌查詢仍待確認，詳見 [Roadmap](../specs/roadmap.md)。

## 2026-12-20 — 移除文件中重複的階段進度

- 依使用者確認的範圍，移除開發流程中的階段進度與首次同步安排，並讓 README 連到 Roadmap 查閱進度。
- 專案基石標明立項時的待確認事項。技術文件移除已解決的兩項問題，並連到 Phase 3 的 browser-only 驗收結果。
- 純文件變更，檢查章節、格式與本地連結。進度仍由 [Roadmap](../specs/roadmap.md) 維護，交付摘要見 [Changelog](../CHANGELOG.md)。

## 2026-12-19 — Phase 3 日本商品資訊驗收通過

- 使用者實測多件商品，確認重開同一商品可立即看到日本資訊，並確認新增的庫存符號正常顯示。使用者已確認 Phase 3 驗收通過。
- 型別檢查、25 項測試與建置通過。Chrome 樣本的 15 組庫存與官網相符，重開共 1 次日本查詢。一般價、規格變價、特殊促銷及預購仍缺真實樣本，詳見[驗收紀錄](../specs/2026-12-17-japan-product-info/validation.md)。
- 已更新[進度](../specs/roadmap.md)與[交付紀錄](../CHANGELOG.md)。下一步依使用者指示提交及整合 Phase 3，再進入 Phase 4「商品配對」。

## 2026-12-19 — 日本庫存並列官網符號與中文

- 使用者實測多件商品與重開速度後，要求方便對照日本官網。已加入「○ 有貨」、「△ 庫存少」、「× 售完」，台灣顯示與查詢流程不變。
- 型別、25 項測試與建置通過。待確認新版 popup，詳見[驗收紀錄](../specs/2026-12-17-japan-product-info/validation.md)。

## 2026-12-18 — Phase 3 日本商品查詢實作與樣本驗證

- 台灣樣本的結構化品牌相同，改以商品麵包屑第二層核對 HARE。加入日本商品驗證區、背景查詢、工作階段快取及全站限流。429 截止時間跨工作階段保存，逾期資料在下一次查詢清除，無背景輪詢。
- 型別、25 項測試與建置通過。Chrome 驗證 GLOBAL WORK 不查詢，HARE 重開共 1 次 GET，核對 15 組庫存與含稅價格相符。預購判定未驗證，保留未知狀態。
- 下一步由使用者操作確認，通過後再收尾。詳見[驗收結果](../specs/2026-12-17-japan-product-info/validation.md)。

## 2026-12-17 — Phase 3 規格審閱與查詢限制確認

- 使用者已讀完三份規格，確認採用[日本站查詢限制](../specs/2026-12-17-japan-product-info/requirements.md#降低官網負擔)。同時最多 1 筆，請求開始至少相隔 3 秒，10 秒逾時，不自動重試。429 至少暫停 5 分鐘，遵守更長的 Retry-After。403 或驗證挑戰則停止本次工作階段的日本查詢。
- 已核對[驗收條件](../specs/2026-12-17-japan-product-info/validation.md)。功能尚未實作或驗收，下一步依[計畫](../specs/2026-12-17-japan-product-info/plan.md)核對台灣商品頁的品牌標示。

## 2026-12-17 — 確認日本商品快取

- 使用者確認[日本商品查詢結果快取 5 分鐘](../specs/2026-12-17-japan-product-info/requirements.md#降低官網負擔)，減少重開 popup 時的重複請求。已核對[驗收草案](../specs/2026-12-17-japan-product-info/validation.md)的到期條件，尚未實作。請求間隔、逾時與限流參數待審查。

## 2026-12-17 — Phase 3 需求審查：範圍與品牌

- 修訂[需求](../specs/2026-12-17-japan-product-info/requirements.md)，列出配對、價格與 popup 本次做到的程度及後續工作。台灣商品維持跨品牌讀取，日本查詢目前僅驗證過 HARE 參數。
- [Roadmap](../specs/roadmap.md) 記下台灣端品牌辨識優化，時程待定。品牌標示的可靠性尚待驗證，快取提案留待後續審查。

## 2026-12-17 — Phase 3 日本商品資訊規格草稿

- Phase 2 已經 PR #2 合併（a6ba132）。使用者確認日本規格庫存納入 MVP，採用商品詳情 API，README 加入非官方與非營利使用聲明。
- 兩件樣本的前置測試中，DOM 與 API 的 25 組規格一致。API 可省去額外分頁及整頁資源，未量測官網伺服器負載。
- 已整理[需求](../specs/2026-12-17-japan-product-info/requirements.md)、[實作計畫](../specs/2026-12-17-japan-product-info/plan.md)與[驗收方案](../specs/2026-12-17-japan-product-info/validation.md)。品牌辨識、快取與限流參數、驗收方式待審查。正式 extension 尚未實作或驗收。

## 2026-12-08 — Phase 2 使用者驗收通過

- 使用者切換至目前的 dev extension 後，確認一般價、特價、部分規格缺貨及全部售完四個商品樣本均能正確讀取，popup 的規格列表可見。Codex 的 production build Chrome 驗證已於本次實作完成。
- 已同步 [驗收紀錄](../specs/2026-12-04-taiwan-product-info/validation.md)、[實作計畫](../specs/2026-12-04-taiwan-product-info/plan.md)、[Roadmap](../specs/roadmap.md) 與 [Changelog](../CHANGELOG.md)。Phase 2 功能驗收完成，待依專案 Git 流程提交與合併。

## 2026-12-08 — 實作並驗證台灣商品資訊

- 已在 Chrome popup 顯示台灣 andST 商品名稱、一般價或原價與特價，以及各顏色與尺寸組合的可購買狀態。開啟 popup 時才用 `activeTab` 與 `scripting` 讀取頁面。經使用者確認，日本貨號只讀商品描述的「商品貨號」，缺少時保留未知。
- Typecheck、production build 與 10 個 Vitest 案例通過。Chrome 158.0.8127.108 用實際 production extension 查驗四個商品、分頁切換、選規格後重開與非商品頁提示。原特價樣本的價格已變動，依當下頁面核對。原全缺貨樣本已關閉，改用 RAGEBLUE `12195616`，兩個規格均售完。
- 已更新 [使用說明](../README.md)、[Phase 2 驗收紀錄](../specs/2026-12-04-taiwan-product-info/validation.md)、[Roadmap](../specs/roadmap.md) 與 [Changelog](../CHANGELOG.md)。下一步由使用者挑一至兩個商品頁確認操作與顯示。

## 2026-12-07 — 精簡 Phase 2 的實作與驗收流程

- 使用者確認先讓正式 popup 顯示目前商品的品名，並沿用同一段程式補上價格、規格與兩種編號。用現有 Vitest 測資料轉換，Codex 負責四個 Chrome 樣本的完整檢查，使用者挑一至兩頁驗收操作與顯示。
- 已同步 [實作計畫](../specs/2026-12-04-taiwan-product-info/plan.md) 與 [驗收方案](../specs/2026-12-04-taiwan-product-info/validation.md)。本次為文件更新，實作與 Chrome 功能驗收尚未執行。

## 2026-12-07 — 確認日本商品貨號的主要來源

- 使用者確認以台灣商品描述標示的「商品貨號」為主，品名後綴只作輔助比對。若商品描述未提供貨號，是否可改用明細的「貨號」仍待確認。
- 已同步 [需求](../specs/2026-12-04-taiwan-product-info/requirements.md)、[實作計畫](../specs/2026-12-04-taiwan-product-info/plan.md) 與 [驗收方案](../specs/2026-12-04-taiwan-product-info/validation.md)。本次為規格決策，貨號擷取功能待實作與驗證。

## 2026-12-04 — 確認 Phase 2 範圍並建立規格

- 使用者確認 popup 顯示台灣商品名稱、售價，以及各顏色與尺寸組合的可購買狀態，並擷取兩種商品編號供後續核對與配對。銷量、商品尺寸表、材質說明與 DETAIL 保留至後續討論。
- 台灣商品資訊依 andST 共用頁面結構擷取。延續 12/01 的頁面研究，GLOBAL WORK 樣本直接納入多尺寸和部分缺貨的驗收案例。HARE 仍是完整台日比價的主要驗收情境。
- 已建立 Phase 2 三份規格並同步 Mission、Roadmap 與 Changelog。讀取方案與驗收細節待審查，extension 實作與功能驗證尚未開始。
- 相關文件見 [Requirements](../specs/2026-12-04-taiwan-product-info/requirements.md)、[Plan](../specs/2026-12-04-taiwan-product-info/plan.md)、[Validation](../specs/2026-12-04-taiwan-product-info/validation.md)、[Mission](../specs/mission.md)、[Roadmap](../specs/roadmap.md) 與 [Changelog](../CHANGELOG.md)。

## 2026-12-01 — 查驗台灣 andST 商品頁的價格、庫存與商品明細

- 在 Chrome 檢查三個台灣商品頁載入後的 DOM。HARE 特價樣本 `12220874` 的原價 NT$3,990 與特價 NT$3,390 分別出現在 `.salepage-suggestprice` 和 `.salepage-price`。HARE 全部售完樣本 `12191210` 初始已顯示「貨到通知我」，三個規格都有 `sold-out` 標記，購物車與結帳按鈕也未出現。
- GLOBAL WORK 樣本 `12235613` 初始列出 12 個顏色與尺寸組合。碳灰 XL 售完，碳灰 M／L 可購買。頁面可讀到「已賣出 23 件」及尺寸、材質說明、DETAIL 的 HTML 表格。三個樣本的明細欄位有差異，例如「全長」與「衣長」、「材質」與「材質成分」，重量也只在其中一頁出現。
- 本次唯讀檢查頁面 DOM，並以選取部分規格核對按鈕狀態。實際 extension 的讀取流程與 HARE 多尺寸組合仍待驗證。銷量、尺寸表、材質與 DETAIL 的研究結果可供後續確認顯示範圍。
- 樣本來源見 [部分缺貨與商品明細](https://www.dot-st.tw/SalePage/Index/12235613)、[HARE 特價](https://www.dot-st.tw/SalePage/Index/12220874) 和 [HARE 全部售完](https://www.dot-st.tw/SalePage/Index/12191210)。

## 2026-11-27 — 加入 SDD 文件地圖

- 完成事項：將已討論的簡化樹狀圖加入開發工作流程，擴充原有的課程文件結構章節；README 新增入口連結，並同步 changelog。
- 重要發現／決策與理由：依使用者要求保存並持續維護文件地圖，選擇既有的開發工作流程作為維護位置，與文件分工放在一起；README 以連結導引，避免重複維護圖。地圖省略程式碼，以範本表示各功能規格目錄。
- 驗證結果與限制：已核對地圖與現有文件分工、路徑一致，檢查本次四份文件的 Markdown 格式與本地連結；純文件變更，未執行程式測試。
- 下一步／待確認事項：文件位置或用途改變時，由該次變更的執行者同步更新地圖與連結；Git 提交與後續操作仍依使用者指示辦理。
- 相關文件：[SDD 文件地圖](./development-workflow.md#sdd-文件地圖)、[README](../README.md#文件導覽)、[CHANGELOG](../CHANGELOG.md)。

## 2026-11-18 — Git 工作流程文件本地提交

- 完成事項：依使用者「先 commit 這一個改動」指示，將 AGENTS.md、開發工作流程、本日誌及 changelog 的規則變更以 `docs: define Git collaboration workflow` 提交；本筆紀錄隨同保存。
- 重要發現／決策與理由：這次為新規則的首次啟用文件，依目前工作目錄在本地 `main` 保存；日後變更依已確認的功能分支／PR／Merge commit 流程辦理。本次授權只包含 commit。
- 驗證結果與限制：已檢查四份文件的提交範圍、格式與本地連結，沒有程式變更或重跑功能測試；未 push、建立 PR 或修改 GitHub 設定。
- 下一步／待確認事項：提醒可進行首次 GitHub 同步，待使用者指示後再確認遠端與待推送範圍。
- 相關文件：[Git 工作流程](./development-workflow.md#git-工作流程)、[AGENTS.md](../AGENTS.md)、[CHANGELOG](../CHANGELOG.md)。

## 2026-11-18 — 訂定 Git 工作流程

- 完成事項：依使用者確認，將完整 Git 流程寫入工作流程文件，在 AGENTS.md 加入簡短授權規則與導引，並同步本日誌及 changelog。
- 重要發現／決策與理由：每個 feature 使用功能分支與 PR，以 Merge commit 保留 SDD 各筆提交歷程。Codex 提醒 commit／push 等時機並提供具體範圍、訊息與目標；所有 Git 動作均等待使用者明確指示，各項授權分開。保留 Phase 1 既有歷史，首次同步遠端另行授權。
- 驗證結果與限制：本次只修改文件，檢查格式、連結、授權語句與既有流程一致性；未執行 Git 操作、程式測試或修改 GitHub 設定。新規則尚未提交或推送。
- 下一步／待確認事項：提醒可保存本次文件，建議 commit message 為 `docs: define Git collaboration workflow`；等使用者指示後再進行 Git 查詢、分支／提交安排及首次 push。
- 相關文件：[Git 工作流程](./development-workflow.md#git-工作流程)、[AGENTS.md](../AGENTS.md)、[CHANGELOG](../CHANGELOG.md)。

## 2026-11-17 — Phase 1 合併至本地 Main

- 完成事項：依使用者「可以合併」指示，將 `codex/extension-foundation` fast-forward 合併至本地 `main`，包含功能 commit `87d6705`；同步規格、roadmap、README 與工作流程的交付狀態，本筆紀錄隨收尾文件 commit 保存。
- 重要發現／決策與理由：合併前工作目錄乾淨，`main` 是功能分支的祖先，可直接 fast-forward，沒有衝突；保留功能分支，不執行 push。
- 驗證結果與限制：確認本地 `main` 包含功能 commit；本次只進行合併與文件收尾，沿用既有驗收，沒有重跑功能測試。Phase 1 已完成，尚未發布或同步遠端。
- 下一步／待確認事項：依使用者後續指示處理遠端同步，並進行 Phase 2「台灣商品資訊」的規格討論。
- 相關文件：[validation](../specs/2026-10-12-extension-foundation/validation.md)、[plan](../specs/2026-10-12-extension-foundation/plan.md)、[roadmap](../specs/roadmap.md)、功能 commit `87d6705`。

## 2026-11-17 — Phase 1 本地 Commit 交付

- 完成事項：依使用者「commit 變更」指示，整理 Phase 1 程式、lockfile、規格、驗收與專案文件，以及既有且已確認的 AGENTS.md 文件規範變更，隨本筆紀錄提交至 `codex/extension-foundation`；同步目前交付狀態。
- 重要發現／決策與理由：本次授權為本地 commit；保留功能分支，不進行 push 或合併。提交訊息為 `feat: initialize Chrome extension foundation`，本筆紀錄與成果同屬該 commit。
- 驗證結果與限制：沿用已通過的自動、Chrome 及使用者驗收，本次檢查提交範圍、格式、本地文件連結與 lockfile 宣告，沒有重跑功能測試。Dependencies、WXT／建置產物及 Obsidian 設定由 .gitignore 排除；尚未發布。
- 下一步／待確認事項：依使用者後續指示處理 push／PR／合併，再推進 Phase 2。
- 相關文件：[validation](../specs/2026-10-12-extension-foundation/validation.md)、[plan](../specs/2026-10-12-extension-foundation/plan.md)、[roadmap](../specs/roadmap.md)、[CHANGELOG](../CHANGELOG.md)。

## 2026-11-06 — Phase 1 開發更新驗收與文件收尾

- 完成事項：使用者確認最後的開發更新測試已完成；核對 App.tsx 已還原為原始說明，將 Phase 1 記為實作與驗收完成，同步 requirements／plan／validation、roadmap、README、工作流程現況及 changelog。
- 重要發現／決策與理由：最後測試依使用者回報記為通過，不重複要求測試。是否需手動重新載入未細述，不推定為全程即時同步；這項細節不影響可見更新的驗收結果。沿用既有自動及 production 操作結果，沒有新增套件或修改程式。
- 驗證結果與限制：本階段功能驗收項目均通過；本次只核對原始碼與收尾文件，沒有重跑建置或瀏覽器測試。核心測試配置已建立，但本階段沒有測試案例，不將零案例當成測試通過。變更尚未提交／合併，也尚未發布；AGENTS.md 既有修改保持原狀。
- 下一步／待確認事項：確認 Git 提交／合併方式並完成 Phase 1 交付；之後進行 Phase 2「台灣商品資訊」規格討論。
- 相關文件：[validation](../specs/2026-10-12-extension-foundation/validation.md)、[plan](../specs/2026-10-12-extension-foundation/plan.md)、[roadmap](../specs/roadmap.md)、[README](../README.md)、[CHANGELOG](../CHANGELOG.md)。

## 2026-10-19 — Phase 1 Production 最後驗收

- 完成事項：依使用者指示重跑 conda `ai` 的 typecheck／build，並在實際 Chrome 重新載入 production extension，完成 popup 關閉重開、版面與 Console 檢查；更新驗收與進度文件。
- 重要發現／決策與理由：Popup 畫面完整，DOM 的 viewport／content 均為 320 × 113；Console 初始為 0 messages，管理頁的本 extension 未顯示 Errors。這些結果已由實際操作確認。
- 驗證結果與限制：typecheck／build 與 production 檢查通過。Dev server 啟動成功，但 Computer Use 隨後因目前 DevTools URL 不允許操作而終止工作階段；未能載入開發版驗證文字更新。已停止 dev server，原始碼沒有臨時修改。Phase 1 尚未達全部驗收條件，未提交或合併。
- 下一步／待確認事項：補驗 README 的開發版文字修改、可見更新與還原流程，通過後再完成 Phase 1 收尾；提交／合併方式仍依約定處理。
- 相關文件：[validation](../specs/2026-10-12-extension-foundation/validation.md)、[plan](../specs/2026-10-12-extension-foundation/plan.md)、[README](../README.md)、[roadmap](../specs/roadmap.md)。

## 2026-10-12 — 使用者確認 Chrome 載入與 Popup 基本顯示

- 完成事項：使用者依本對話的 production build 載入說明測試後回報「我已測試，可以看到」；將 Chrome 載入與 popup 基本顯示記為通過，同步 spec、roadmap 現況、README 與 changelog。
- 重要發現／決策與理由：已確認實際 Chrome 可載入並顯示基礎 popup；回報只涵蓋基本顯示，不將未回報的重開、版面、Errors／console 或 dev 更新推定為通過。
- 驗證結果與限制：使用者操作的基本顯示通過；本機 Chrome 安裝版本 `153.0.8010.55` 由 app 的 Info.plist 取得。其餘手動驗收未完成，Phase 1 仍為進行中；本次只更新紀錄，未改程式或重跑建置。
- 下一步／待確認事項：確認 popup 關閉重開及版面、Errors／console、dev 產物的修改更新；完成後再收尾與提交／合併。
- 相關文件：[validation](../specs/2026-10-12-extension-foundation/validation.md)、[plan](../specs/2026-10-12-extension-foundation/plan.md)、[README](../README.md)、[roadmap](../specs/roadmap.md)、[CHANGELOG](../CHANGELOG.md)。

## 2026-10-12 — 建立 Extension 基礎與 conda 開發環境

- 完成事項：依使用者指示開始實作；在既有 conda `ai` env 安裝 Node.js `24.14.0`／npm `11.9.0`，於 repo 建立 WXT／React popup、TypeScript／Vitest 配置、scripts、lockfile、README 及忽略規則；同步 feature spec、tech-stack、roadmap、工作流程現況與 changelog。
- 重要發現／決策與理由：初次進入 `ai` 時尚無 Node／npm，會沿用 Homebrew。先做 conda dry-run，保留既有 OpenSSL／憑證版本後實際新增 Node 與 8 個必要依賴，安裝交易沒有移除或更新套件。後續 Node／npm 路徑均確認來自 `ai/bin`，npm registry ping 通過。JS 依賴使用專案 `node_modules`；WXT 開發模式採手動載入，production build 僅有 popup，開發用 background／localhost 權限由 WXT 產生。
- 驗證結果與限制：npm 安裝、lockfile 的離線 npm ci、typecheck、production build、Manifest／資產檢查與 Vitest 配置載入通過；dev server 能啟動。沙箱的本機 socket 限制以授權執行處理。Chrome 電腦操作權限未獲批准，內建瀏覽器預覽被 client 阻擋，因此 popup 畫面、Chrome dev 更新、production 載入及 console 未驗證。尚無核心測試案例；不將零案例視為測試通過。暫時的開發文字修改已還原，dev server 已停止；Phase 1 尚未驗收或合併。
- 下一步／待確認事項：由使用者依 README 載入 `.output/chrome-mv3`，確認 popup、重開與錯誤狀態，並以 dev 產物檢查修改更新；記錄 Chrome 版本與操作結果。通過後才將 roadmap 的 Phase 1 標示完成，提交／PR／合併依約定處理。
- 相關文件：[README](../README.md)、[requirements](../specs/2026-10-12-extension-foundation/requirements.md)、[plan](../specs/2026-10-12-extension-foundation/plan.md)、[validation](../specs/2026-10-12-extension-foundation/validation.md)、[roadmap](../specs/roadmap.md)、[CHANGELOG](../CHANGELOG.md)。

## 2026-10-12 — 確認 Extension 基礎規格

- 完成事項：依使用者對 Q1–Q3 的確認，同步 requirements／plan／validation 為 Confirmed，完成 plan 的規格確認任務群組，並更新 changelog。
- 重要發現／決策與理由：採靜態 popup 顯示「日牌比價」及尚未開放查價的說明；包含 dev／build／typecheck、lockfile、Vitest 基本配置與最小 README；以開發更新、production build 的 Chrome 載入與 popup 操作、錯誤檢查及使用者實際操作作為驗收條件。新增明確 Goals／Constraints 與執行者可決定的細節，依現行 AGENTS 文件規範整理。
- 驗證結果與限制：規格確認與文件一致性檢查完成；尚未實作 extension，安裝、建置與 Chrome 功能驗收均未驗證，Phase 1 尚未完成。使用者的 AGENTS.md 修改保持原狀；本次規格更新尚未 commit／push。
- 下一步／待確認事項：規格問題已釐清，下一步為依 plan 建立專案與 popup。提交／PR／合併依使用者約定處理。
- 相關文件：[requirements](../specs/2026-10-12-extension-foundation/requirements.md)、[plan](../specs/2026-10-12-extension-foundation/plan.md)、[validation](../specs/2026-10-12-extension-foundation/validation.md)、[CHANGELOG](../CHANGELOG.md)。

## 2026-10-12 — 啟動 Extension 基礎規格

- 完成事項：依 roadmap 選定 Phase 1「Extension 基礎」，建立日期目錄與 requirements／plan／validation 草稿；同步 changelog。
- 重要發現／決策與理由：本地與遠端均無 commits；取得遠端狀態後，以既有文件及排除 Obsidian 設定的 .gitignore 建立本地 main 初始 commit `0beb2d2`，清除尚無對應遠端分支的 upstream，建立 `codex/extension-foundation`。規格沿用已確認技術組合，popup 內容、工具配置與驗收細節標示為待確認。
- 驗證結果與限制：遠端查核成功且無 branches；既有文件已保存在本地 commit。三份 spec 的 scope／plan／驗收對應、5 個編號任務群組、Draft 狀態，以及 spec／日誌／changelog 的 48 個本地文件連結與空白格式檢查通過。未安裝 dependencies、未實作或驗證 extension，Phase 1 尚未完成。本次尚未 push，新規格草稿尚未 commit。
- 下一步／待確認事項：以 grilling 分輪釐清 Q1–Q3，依回答同步 spec；使用者確認規格共識後才實作。提交／PR／合併方式另依約定處理。
- 相關文件：[requirements](../specs/2026-10-12-extension-foundation/requirements.md)、[plan](../specs/2026-10-12-extension-foundation/plan.md)、[validation](../specs/2026-10-12-extension-foundation/validation.md)、[roadmap](../specs/roadmap.md)、[CHANGELOG](../CHANGELOG.md)。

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
