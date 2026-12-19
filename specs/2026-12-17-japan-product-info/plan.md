# Phase 3 日本商品資訊 — Plan

2026-12-19 已完成實作並通過使用者驗收。以[需求](requirements.md)及[驗收條件](validation.md)為準。

## 1. 確認查詢條件

- [x] 核對台灣 HARE 與 GLOBAL WORK 商品的品牌標示，找出可區分的頁面欄位。必要時擴充 [台灣商品讀取](../../utils/taiwan-product.ts)與[資料模型](../../utils/taiwan-product-data.ts)。若無可靠訊號，提出樣本討論，不擴大查詢範圍。
- [x] 僅接受當前分頁讀取成功、品牌明確為 HARE、商品描述只有一個相異數字貨號的結果。保留字串及前導零，測試六位與七位貨號。

## 2. 解析日本回應

- [x] 用自製最小 JSON 範例先測試純函式。檢查回應成功、商品唯一且 `resultDtl.item[0].itemCd` 與請求相符，取 `itemNm`，以已核對的數字貨號組成 `https://www.dot-st.com/hare/disp/item/{貨號}/`。
- [x] 逐筆讀取 `goodsBeanList` 的 `colorNm`、`sizeNm`、`stockMark` 及 `reserve`。只列實際組合，保留色號。預購標記須先核對頁面，不能單靠庫存符號判定。
- [x] 核對 `realPriceWoSecretSale`、`firstPriceInTax`、`discRtFromFirstPrStringWoSecretSale` 與官網顯示。只接受有效日圓金額，處理百分號的字元參照。比較各規格，避免只取第一筆。所有回應只當資料處理，不渲染外部 HTML。

## 3. 控制請求及權限

- [x] 在 [WXT 設定](../../wxt.config.ts)保留台灣頁面既有權限，新增限定 `https://www.dot-st.com/*` 的 host permission。建議以 MV3 service worker 協調不同 popup 的請求，以 `storage` 權限搭配 `chrome.storage.session` 保留短期結果與冷卻時間，讓 popup 重開或 worker 重啟時仍能沿用。只有 429 的全站暫停截止時間寫入 `chrome.storage.local`，到期即清除，不持久保存商品或瀏覽紀錄。
- [x] 訊息只接受本擴充功能 popup 傳來的合格貨號。固定 HTTPS 主機、路徑 `/async/cb/item/main/`、`shopDir=hare` 與 `itemCd`，不接受任意網址。GET 使用 `credentials: 'omit'`、`redirect: 'error'`，不帶會員憑證或台灣頁面內容。
- [x] 依[負載限制](requirements.md#降低官網負擔)先檢查全站暫停與有效快取，再合併同貨號請求，序列化發送前檢查及記錄。只保存必要的解析結果、時間和限流狀態，清除過期資料。若關閉 popup，已發送的單筆查詢可在原期限內結束，不另開查詢。
- [x] 以 AbortController 控制單次 10 秒逾時。辨識拒絕、429、驗證頁、非 JSON 與格式異常，落實暫停與零自動重試。使用替身測試，不對官網製造錯誤流量。

## 4. 接上驗證區並驗收

- [x] 在 [popup](../../entrypoints/popup/App.tsx) 保留台灣區塊，獨立處理日本查詢中、成功、部分缺失、暫停與失敗。結果綁定當次商品，避免快速切換後顯示舊資料。核對連結僅由使用者點擊才開啟。
- [x] 完成[驗收](validation.md)，記錄結果與限制。使用者確認後才更新完成狀態與交付紀錄。
