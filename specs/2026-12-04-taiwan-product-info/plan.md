# 台灣商品資訊 — Plan

- 商品資訊讀取與呈現已實作，2026-12-08 通過驗收。[Validation](./validation.md)
- 需求與已確認的決策見 [Requirements](./requirements.md)。

## 1. 從正式 popup 讀取並顯示商品名稱

- [x] 確認 popup 顯示欄位與延後處理的項目。
- [x] Chrome 工具列開啟 popup 時用 `activeTab` 存取當前分頁。確認台灣 andST 商品網址後，用 `chrome.scripting.executeScript` 在主框架讀取 DOM 並回傳資料。Production Manifest 聲明 `activeTab` 和 `scripting`。[Chrome activeTab](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab) · [Chrome scripting](https://developer.chrome.com/docs/extensions/reference/api/scripting)
- [x] 從 `h1[data-qe-id="body-basic-info-title-text"]` 取得品名，用 Chrome 載入 production build 確認 popup 能顯示真實品名，再沿用該流程加入下列欄位。

## 2. 實作台灣商品擷取

- [x] 在既有讀取流程補上目前售價、可選的原價、規格組合與可購買狀態，以及兩種商品編號。資料擷取與正規化邏輯獨立於 React 呈現，編號以字串儲存。
- [x] 在 `.salepage-feature-li` 找台灣「商品編號」，並與網址末段核對。日本貨號只從 `.salepage-short-description` 讀取明確標示的「商品貨號」，驗收時用商品名稱後綴核對。編號缺失或衝突時保留未知。
- [x] 將解析限定在商品價格區，從 `.salepage-price` 取目前售價，有 `.salepage-suggestprice` 時再取原價。以臺幣解析數值，排除價格區外的首購、點數與免運文案。
- [x] 從購買區 `[data-qe-id="body-sku-level-1-list"]` 的規格清單擷取頁面明示的顏色與尺寸組合。用 `sold-out` 標記判定售完，從同一清單未標記缺貨的規格判定可購買。規格無法辨識時保留頁面標籤與未知狀態。
- [x] 注入時核對商品頁網址，避免分頁導向後顯示錯誤商品。頁面尚未提供商品資料時，顯示讀取失敗或部分資料。

## 3. 顯示商品資訊

- [x] 在已顯示品名的 React popup 補上一般售價或原價與特價，以及各規格的可購買狀態。依讀取結果呈現讀取中、非商品頁、部分缺失及讀取失敗的提示。

## 4. 測試與交付

- [x] 用現有 Vitest 的 Node 環境測試網址、編號、價格與規格的資料轉換，執行 typecheck 與 production build。
- [x] Codex 依 Validation 在 Chrome 核對四個樣本的 DOM 擷取與 popup 結果，並更新使用說明、Roadmap、開發日誌與 Changelog。
- [x] 使用者以 dev extension 實際核對四個樣本，並確認結果正確。已記錄結果並更新交付狀態。
