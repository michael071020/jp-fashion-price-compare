# Extension 基礎 — Validation

- 狀態：功能驗收通過（2026-11-06）；已合併至本地 `main`（2026-11-17）。
- 依據：[Requirements](./requirements.md)、[Plan](./plan.md)。
- 目的：驗證 Phase 1 可開發、建置、在 Chrome 載入並開啟 React popup；商品資料與 browser-only 查價能力留待後續驗證。

## 自動檢查

| 檢查 | 預期結果 |
| --- | --- |
| 依 lockfile 與 README 安裝 dependencies | 安裝成功；記錄實際 runtime 與 package manager。 |
| `typecheck` script | 結束碼 0，無 TypeScript 錯誤。 |
| `build` script | 結束碼 0，產生 Chrome Manifest V3 extension。 |
| 建置產物檢查 | Manifest 的 popup 入口及其 assets 存在，可供 Chrome Load unpacked。 |
| 權限與入口核對 | 沒有為後續商品資料取得預加的 host permissions 或無用途入口。 |

- 實際指令：`npm ci`、`npm run typecheck`、`npm run build`；先 `conda activate ai`，或以 `conda run -n ai --no-capture-output npm ...` 執行。
- Production build 路徑為 `.output/chrome-mv3`；dev 路徑為 `.output/chrome-mv3-dev`。詳細操作見 [README](../../README.md)。
- 權限檢查以 production build 為準。WXT 開發模式自動加入 localhost、reload 用 background 及開發權限，不代表商品資料取得架構已定案。
- Vitest 先配置後續測試基礎；尚無核心邏輯時，記錄「未執行：尚無測試案例」，不建立占位測試或把零案例當成通過。

## 手動檢查

1. **開發流程**
   - 依 README 啟動 dev，確認開發產物可載入 Chrome。
   - 暫時修改 popup 文字，依實際 WXT 開發更新機制確認變更可見，再還原。
   - 記錄是否需要重新載入 extension 或重開 popup。
2. **Production build 載入**
   - 使用 build 的產物，於 `chrome://extensions` 開啟 Developer mode → Load unpacked。
   - 確認載入成功、名稱正確；記錄 Chrome 版本與實際產物路徑。
3. **Popup 行為**
   - 點擊工具列 extension 圖示，確認顯示「日牌比價」及「商品查價功能尚未開放」。
   - 關閉後再次開啟，內容仍正常；無空白、截斷或多餘捲軸。
   - 確認不呈現模擬價格或可誤認為已可查價的操作。
4. **錯誤檢查與使用者確認**
   - 檢查 extension Errors 與 popup console，無本 feature 造成的未處理錯誤。
   - 由使用者依說明完成載入並操作 popup，記錄確認結果。

## Definition of Done／Merge Gate

- [x] 三份 spec 的範圍、工程配置與驗收標準已由使用者確認。
- [x] 原始碼與配置符合 Phase 1 scope；popup 的實際呈現另依下方 Chrome 檢查驗收。
- [x] Dependencies 可安裝、typecheck 與 production build 通過。
- [x] 開發更新與 production build 的 Chrome 手動檢查通過。
- [x] 使用者確認 production build 可載入 Chrome 並看到 popup。
- [x] 使用者實際操作（基本顯示、開發更新）與 Agent 的重開／版面／錯誤檢查通過。
- [x] 驗證結果含環境、操作、證據與限制；沒有未通過或未驗證的本階段功能驗收項目。
- [x] README、roadmap、開發日誌與 changelog 反映實際交付。
- [x] 使用者於 2026-11-17 確認將目前變更提交至功能分支。
- [x] 依使用者 2026-11-17 指示，將功能分支 fast-forward 合併至本地 `main`；確認 `main` 包含 commit `87d6705`。

## 驗證結果

| 項目 | 結果 | 證據／限制 |
| --- | --- | --- |
| Spec 一致性與本地連結 | 通過（文件檢查） | 已核對 scope／plan／驗收對應、5 個編號任務群組；本地文件連結與空白格式檢查通過。 |
| 規格確認 | 通過 | 使用者於 2026-10-12 對 Q1–Q3 均回答「是」。 |
| Conda 環境 | 通過 | `conda run -n ai` 可執行；Node `24.14.0`／npm `11.9.0` 路徑均來自 `ai/bin`；npm registry ping 通過。 |
| Dependencies 安裝 | 通過 | `npm install` 及 `npm ci --offline --no-audit` 均結束碼 0，postinstall 的 `wxt prepare` 成功；安裝時 audit 回報 0 vulnerabilities。 |
| Typecheck／production build | 通過 | 2026-10-19 重新執行 `npm run typecheck`、`npm run build`，結束碼均為 0；產物位於 `.output/chrome-mv3`。 |
| Manifest／popup assets／權限 | 通過 | Manifest V3，`action.default_popup` 為 `popup.html`；HTML 引用的 JS／CSS 存在；沒有 production permissions、host permissions、content scripts 或 background。 |
| Vitest 配置 | 通過（配置載入） | `npm exec -- vitest list` 結束碼 0、無案例；WXT 整合需要本機 socket，沙箱外載入成功。 |
| 核心邏輯測試 | 未執行 | 本階段尚無測試案例；沒有占位測試或 `passWithNoTests`。 |
| Dev server 啟動 | 通過 | `npm run dev -- --host 127.0.0.1 --port 3000` 啟動成功並產生 `.output/chrome-mv3-dev`；檢查後已停止。 |
| Chrome production 載入／popup 基本顯示 | 通過（使用者回報） | 使用者依本對話的 `.output/chrome-mv3` 載入說明測試後，於 2026-10-12 回報「我已測試，可以看到」。 |
| Popup 重開／版面／Errors／console | 通過 | 2026-10-19 Agent 在實際 Chrome 重新載入 production extension，開啟、Escape 關閉並再次開啟，畫面正常。Console 顯示 0 messages；管理頁的本 extension 沒有 Errors 按鈕。DOM 量測 viewport 與 content 均為 320 × 113，沒有溢出。 |
| Chrome dev 更新 | 通過（使用者回報） | 2026-11-06 使用者在收到文字修改、可見更新與還原的測試步驟後確認「我剛剛就測完了」。已核對 App.tsx 為原始說明「商品查價功能尚未開放」。是否曾需手動重新載入未細述，不推定為無須重開 popup 的即時更新。 |
| 使用者功能驗收 | 通過 | 使用者已確認基本顯示與最後的開發更新測試；production 的重開、版面與錯誤檢查由 Agent 於 2026-10-19 完成。 |

實作環境為本機 macOS arm64、conda `ai`，使用 WXT `0.21.4`、React／React DOM `19.3.0`、React module `1.2.2`、TypeScript `5.9.3`、Vitest `4.1.11`、Vite `8.3.4`；完整依賴版本見 `package-lock.json`。

最近驗收更新：2026-11-06。自動與 production 操作檢查沿用 2026-10-19 結果，開發更新依使用者回報記錄；本次沒有重跑建置或重新操作瀏覽器。2026-10-12 記錄的 Chrome 安裝版本為 `153.0.8010.55`（Info.plist）；2026-10-19 操作的 production extension ID 為 `pmldddlmlhkkggpbhdofmjbaakkklgdk`，使用者本次測試的 Chrome 版本未另行提供。
