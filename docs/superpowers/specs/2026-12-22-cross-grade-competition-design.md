# 跨年級競賽 設計（含實作步驟）

老師有三、四年級一起上課的組別，想讓兩個年級比賽（老師 2026-12-22 同意本設計）。
明年學生升上四、五年級後也要能混合比賽，所以**任選兩個年級**（二～六），預設三、四年級。

## 做法
- 考慮過：A. 左右兩個 iframe，各開一個年級網站（**採用**）；B. 另做頁面把兩年級題庫抓來混用（課次編號 L01 相撞、圖片路徑、後台都要另外處理，不採用）。
- 總控頁在學習樂園 `sedu.learnspace/versus/`，下方兩個 iframe 開 `../<年級網站>/#/vs`。
- 各年級網站用自己的題目、圖片、全班錯題（classStats）、全班恐龍；不用更新後台。

## 玩法
- 開場：選兩個年級（不能相同），各年級勾一課或好幾課。
- 第一個年級是紅隊、第二個是藍隊，不用選人。
- 共 10 題、兩隊輪流，各答自己年級的題目；全班常錯優先；各年級說說看最多 1 題。
- 倒數、暫停、換人再試（一半分）、難題 2 分（兩邊 2 分題數量取較少的那邊，才公平）、拔河、掉食物：同團隊競賽。
- 結束：各年級全班恐龍得食物，贏的多一個黃金果實（平手兩隊都有）。多課時給所選課次中最後一課的恐龍。
- 比賽結果不送後台、不算個人星星和錯題複習。

## 通訊（同網域 postMessage，只收 location.origin 的訊息）
子→總控：`{vs:'hello', lessons:[{id,name}]}`、`{vs:'ready', count, hard}`、`{vs:'score', points}`、`{vs:'turnDone'}`、`{vs:'rewarded'}`
總控→子：`{vs:'hello?'}`、`{vs:'build', lessons:[id], count}`、`{vs:'ask', i, team, name, last, hardMax}`、`{vs:'wait', text}`、`{vs:'end', score, win}`

## 實作步驟
1. `core/team.js`：`pickQuestions(cands, stats, rnd, n, maxSpeak)`。
2. `pages/team.js`：把一題的流程抽成共用 `turn()`；新增 `H3A.pages.vs`；router 加 `#/vs`；`petsUi.sync` 匯出。
3. 學習樂園 `versus/` 頁、首頁卡片、說明。
4. 同步 2a、4a、5a、6a，測試、上線。
