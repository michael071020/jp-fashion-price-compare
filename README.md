# 日牌比價 — JP Fashion Price Compare

在台灣 andST 商品頁開啟 Chrome Extension，即可查看品名、台灣售價及各顏色與尺寸組合的可購買狀態。HARE 的日本價格與商品連結會在後續階段加入。

Phase 1「Extension 基礎」已完成並合併至本地 `main`。Phase 2 採用現有 TypeScript／React／WXT popup 讀取台灣商品資訊，實作與驗收進度見 [Roadmap](specs/roadmap.md)。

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
5. 檢查 extension 管理頁的 Errors；右鍵 popup → Inspect，在 Console 確認沒有本功能造成的未處理錯誤。

商品頁剛開啟時，等網頁顯示售價與規格，再開啟 popup。重建後在 extension 管理頁按 Reload。Production build 可獨立執行，不需要 dev server。

## 測試

```sh
npm test
```

Vitest 使用現有 WXT 整合與 Node 環境，核對台灣商品網址、兩種商品編號、價格與規格狀態的資料轉換。

## 程式與文件

| 路徑 | 用途 |
| --- | --- |
| `entrypoints/popup/` | HTML 入口、React 掛載、商品資訊介面與樣式。 |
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

尚未發布；package／manifest 的 `0.0.1` 是開發用版本值。
