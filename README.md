# 日牌比價 — JP Fashion Price Compare

在台灣 andST 商品頁開啟 Chrome Extension，即可查看品名、台灣售價及各顏色與尺寸組合的可購買狀態。若麵包屑第二層明確標示 HARE，且描述中只有一個相異的日本貨號，popup 會查詢日本商品資訊。日本品牌與貨號相符且商品公開時，顯示日本資訊及「前往日本官網」連結。未配對時說明原因。已不可見的同款商品只列可確認的歷史參考價。查詢失敗時保留台灣資訊。

開發進度見 [Roadmap](specs/roadmap.md)。

## 使用聲明

本專案是個人學習與非營利比價工具，與 and ST、HARE 及其相關企業沒有合作或隸屬關係。商品資訊來自[台灣 and ST](https://www.dot-st.tw/)與[日本 and ST](https://www.dot-st.com/)。相關商標、圖片及受保護的內容歸各權利人所有。專案程式碼的使用條件不涵蓋第三方內容。

價格、優惠條件及庫存可能隨時變動。查詢結果僅供參考，購買前請核對官網。日本查詢使用官網商品頁自身的資料介面，尚未確認該介面是否授權第三方使用，介面也可能變更或停止提供。

請遵守來源網站的使用規範，包括[日本 and ST 使用條款](https://www.dot-st.com/cp/kiyaku)。請限於手動查詢當前商品，避免頻繁或大量擷取，不繞過存取限制，也請勿將取得的資料用於營利或未經許可的轉載。如有資料或權利疑慮，請透過本專案的 GitHub Issues 聯絡維護者。

日本查詢只在開啟 popup 時觸發。相同貨號重用 5 分鐘內的結果，庫存以顯示的查詢時間為準。商品資料只留在瀏覽器工作階段，只有 HTTP 429 的暫停期限會跨工作階段保存。詳見[查詢限制](specs/2026-12-17-japan-product-info/requirements.md#降低官網負擔)。

## 文件導覽

想了解 SDD 各份文件的位置、用途與關係，先看 [SDD 文件地圖](docs/development-workflow.md#sdd-文件地圖)。地圖集中在開發工作流程文件維護。

## 環境與安裝

- Node.js 24，由 conda 管理；npm 隨 conda-forge 的 `nodejs` 提供。
- 本機使用既有的 `ai` env，已驗證 Node.js `24.14.0`／npm `11.9.0`。
- React／WXT／TypeScript／Vitest 等套件由 npm 安裝在專案的 `node_modules`；版本由 `package-lock.json` 固定。
- 已安裝的 Chrome，開啟 Developer mode 後載入 unpacked extension。

若 `ai` 尚無 Node.js，可先檢查 conda 的安裝計畫，再安裝：

```sh
conda install -n ai -c conda-forge nodejs=24 --dry-run
conda install -n ai -c conda-forge nodejs=24
```

進入 repo 目錄後執行：

```sh
conda activate ai
node --version
npm --version
npm ci
```

可用 `command -v node`／`command -v npm` 確認路徑來自 `ai/bin`。Agent 或未啟用 conda 的 shell 可使用 `conda run -n ai --no-capture-output npm <command>` 執行同一環境的工具。

## 開發

```sh
npm run dev
```

- WXT 啟動 dev server，產物放在 `.output/chrome-mv3-dev`。
- 本專案採手動載入，不會自動另開瀏覽器。
- 在 Chrome 開啟 `chrome://extensions` → Developer mode → Load unpacked，選擇 `.output/chrome-mv3-dev`。
- 從工具列 Extensions 選單開啟「日牌比價」，可選擇釘選以便操作。
- 保持 dev server 執行；修改 popup 後重新開啟檢查。若內容未更新，在 extension 管理頁按 Reload，再開啟 popup。
- 修改 manifest 或入口配置後，重新載入 extension。
- `Ctrl+C` 停止 dev server；開發產物需要 dev server，平時操作請使用 production build。

## 型別檢查、建置與 Chrome 載入

```sh
npm run typecheck
npm run build
```

1. 在 `chrome://extensions` 開啟 Developer mode。
2. 點選 Load unpacked，選擇 repo 內的 **`.output/chrome-mv3`**，不是 repo 根目錄或 dev 目錄。
3. 打開 [台灣 andST HARE 商品樣本](https://www.dot-st.tw/SalePage/Index/12299916)，從工具列的 Extensions 選單開啟「日牌比價」。確認品名、售價與規格狀態符合當時的網頁。
4. 如果商品有特價，popup 會同時列出原價與特價。可另開 [特價樣本](https://www.dot-st.tw/SalePage/Index/12220874) 或 [部分規格缺貨樣本](https://www.dot-st.tw/SalePage/Index/12235613)，關閉重開 popup 後核對目前分頁的內容。
5. 開啟 [HARE 11730110](https://www.dot-st.tw/SalePage/Index/11730110)，核對日本區的貨號、售價與庫存，5 分鐘內重開確認查詢時間維持不變，再點「前往日本官網」核對同款。詳見[驗收紀錄](specs/2026-12-23-product-matching/validation.md)。
6. 檢查 extension 管理頁的 Errors；右鍵 popup → Inspect，在 Console 確認沒有本功能造成的未處理錯誤。

商品頁剛開啟時，等網頁顯示售價與規格，再開啟 popup。重建後在 extension 管理頁按 Reload。Production build 可獨立執行，不需要 dev server。

## 測試

```sh
npm test
```

Vitest 使用自製資料與模擬請求，核對台日商品解析、查詢條件、快取、逾時及限流。

## 程式與文件

| 路徑 | 用途 |
| --- | --- |
| `entrypoints/popup/` | HTML 入口、React 掛載、商品資訊介面與樣式。 |
| `entrypoints/background.ts`、`utils/japan-*.ts` | 日本查詢、解析、快取、限流與測試。 |
| `utils/taiwan-product*.ts` | 台灣商品頁讀取、資料轉換與測試。 |
| `wxt.config.ts` | Chrome Manifest V3、React module 與手動載入開發模式。 |
| `vitest.config.ts` | WXT／Vitest 測試基礎。 |
| `.output/`、`.wxt/` | 自動產生的建置與型別檔案，不提交 Git。 |

開啟 popup 時，extension 使用 `activeTab` 臨時存取目前分頁，再用 `scripting` 讀取商品頁內容。頁面讀取與資料轉換獨立於 React 介面。

WXT 的開發產物會自動加入 localhost 權限、開發用 background 及 reload 功能；這些不會出現在 production build。

- [Mission](specs/mission.md)：產品目標與範圍。
- [Tech stack](specs/tech-stack.md)：技術選擇與原則。
- [Roadmap](specs/roadmap.md)：開發階段與進度。
- [Phase 1 requirements](specs/2026-10-12-extension-foundation/requirements.md)、[plan](specs/2026-10-12-extension-foundation/plan.md)、[validation](specs/2026-10-12-extension-foundation/validation.md)：本階段規格與驗收紀錄。
- Phase 2 見 [需求](specs/2026-12-04-taiwan-product-info/requirements.md)、[實作計畫](specs/2026-12-04-taiwan-product-info/plan.md) 與 [驗收紀錄](specs/2026-12-04-taiwan-product-info/validation.md)。
- Phase 3 見 [需求](specs/2026-12-17-japan-product-info/requirements.md)、[實作計畫](specs/2026-12-17-japan-product-info/plan.md) 與 [驗收紀錄](specs/2026-12-17-japan-product-info/validation.md)。
- Phase 4 見 [需求](specs/2026-12-23-product-matching/requirements.md)、[實作計畫](specs/2026-12-23-product-matching/plan.md) 與 [驗收紀錄](specs/2026-12-23-product-matching/validation.md)。

尚未發布；package／manifest 的 `0.0.1` 是開發用版本值。
