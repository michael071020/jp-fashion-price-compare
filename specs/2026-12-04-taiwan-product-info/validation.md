# 台灣商品資訊 — Validation

- 2026-12-08 驗收通過。Codex 使用 production build 驗證，使用者以 dev extension 實際確認四個商品樣本。
- 依據 [Requirements](./requirements.md) 與 [Plan](./plan.md)。

## 自動檢查

沿用現有 Vitest 的 Node 環境，以從頁面讀到的文字與狀態作為輸入測試資料轉換。DOM 元素定位與讀取由下方 Chrome 檢查驗證。

| 檢查 | 通過條件 |
| --- | --- |
| `npm run typecheck`、`npm run build`、`npm test` | 指令全部成功，Vitest 實際執行並通過本階段測試案例。沿用 README 記錄的 conda `ai` 環境。 |
| 網址與編號 | 辨識台灣 andST 商品詳情頁，拒絕站外或非商品頁。`12299916` 與 `828733` 分別保留為台灣商品編號和日本商品貨號。驗證商品描述是日本貨號的主要來源，品名後綴僅用於比對。缺漏或衝突依 Requirements 處理。 |
| 價格 | 單價案例保留目前售價，特價案例分別取得原價與特價。促銷附註或缺失的價格欄位不被當成商品價格。 |
| 規格 | 部分缺貨及全部售完的規格輸入能保留對應的可購買狀態。規格資料缺失時回傳未知狀態。 |
| Production Manifest | Popup 可載入，商品頁的權限、入口與經審查的讀取方案一致。以 production 產物檢查。 |

## Chrome 操作驗收

1. Codex 在 Chrome 載入 `.output/chrome-mv3`，用下方四個樣本核對實際 DOM 擷取與 popup 的品名、售價、顏色、尺寸及可購買狀態。用 popup 的 Chrome DevTools 核對兩種商品編號。
2. 在多規格樣本選取規格前後開啟 popup，確認清單完整、易讀。到另一個商品分頁重開 popup，確認資料屬於新分頁。
3. 在台灣 andST 列表頁與站外頁開啟 popup，確認顯示相應提示。檢查 extension Errors 和 popup Console 的未處理錯誤。
4. 使用者挑一至兩個商品頁開啟 popup，確認操作順暢，顯示資訊可讀且與當時網頁一致。

### 樣本與預期結果

以下是 2026-12-08 核對的價格及庫存。後續驗收以操作當下的頁面為準。若樣本已下架或情境改變，記錄差異並使用能覆蓋同一情境的頁面。

| 情境 | Chrome 驗證結果 | 樣本 |
| --- | --- | --- |
| 一般價 | HARE，台灣編號 `12299916`、日本貨號 `828733`，顯示單一售價 NT$3,990。 | [12299916](https://www.dot-st.tw/SalePage/Index/12299916) |
| 特價 | HARE，台灣編號 `12220874`、日本貨號 `1080364`，顯示原價 NT$3,990 和當時特價 NT$2,390。 | [12220874](https://www.dot-st.tw/SalePage/Index/12220874) |
| 多尺寸、部分缺貨 | GLOBAL WORK，台灣編號 `12235613`、日本貨號 `1063932`，列出 12 個規格組合。碳灰 XL 售完、碳灰 M 和 L 可購買。 | [12235613](https://www.dot-st.tw/SalePage/Index/12235613) |
| 全部售完 | RAGEBLUE，台灣編號 `12195616`、日本貨號 `1061623`，售價 NT$1,690，兩個 F 規格均顯示已售完。網站購買區顯示「貨到通知我」。 | [12195616](https://www.dot-st.tw/SalePage/Index/12195616) |

原全部售完樣本已導向找不到商品的頁面，popup 顯示開啟台灣 andST 商品頁的提示。全缺貨案例改用上表的 RAGEBLUE 樣本。[原樣本 12191210](https://www.dot-st.tw/SalePage/Index/12191210)

## Definition of Done

- [x] 使用者確認 Requirements、讀取方式及本驗收方案。
- [x] 自動檢查、production build 與 Codex 的 Chrome 操作驗收通過。
- [x] 使用者完成實際操作確認。已記錄樣本、執行結果與 Chrome 環境。
- [x] Roadmap、開發日誌與 Changelog 反映目前實作及驗收狀態。

## 驗證結果

- `npm run typecheck`、`npm test` 與 `npm run build` 均通過。Vitest 共 10 個案例通過。Production Manifest V3 的權限為 `activeTab`、`scripting`，popup 資產存在。
- Codex 使用獨立暫存設定檔，在 Chrome 158.0.8127.108 載入 `.output/chrome-mv3`。用 DevTools Protocol 觸發 extension 工具列動作，將四個商品頁的 popup 資料與當下網頁比對。
- 四個商品在 popup 的品名、價格、完整規格清單與可購買狀態均相符。兩種編號經開發工具檢視相符，日本貨號也與樣本的品名後綴一致。驗證改選規格後重開 popup 仍顯示完整清單、切換商品後顯示當前分頁的結果。
- 分類頁、站外頁和已關閉的商品頁均顯示提示。測試中 popup 無未處理例外或水平溢出，Chrome 擴充功能管理頁無 Errors 按鈕。
- 2026-12-08 使用者在自己的 Chrome 選擇 dev extension，回報上表四個樣本均能正確讀取，popup 可顯示規格列表。使用者的 Chrome 版本未另行提供。
- 網站仍在載入售價或規格時，popup 可能先顯示部分資料。這時等網頁顯示相應欄位，再重開 popup。[使用說明](../../README.md#型別檢查建置與-chrome-載入)
