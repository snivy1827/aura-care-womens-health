# AURA Care Women’s Health｜女性健康版

以 AURA Care Medicine 為基底：自願記錄照顧負荷、休息、女性健康情境，探索個人線索與支持資源。

**2026-12-10 GitHub Pages版：[直接開啟繁體中文網站](https://snivy1827.github.io/aura-care-womens-health/?lang=zh#caregiver) · [English](https://snivy1827.github.io/aura-care-womens-health/?lang=en#caregiver)。未投稿，既有作品改版資格待主辦確認；依使用者要求未寄信。**

[本機預覽](http://127.0.0.1:4178/?lang=zh#caregiver)（需服務執行） · [完整功能與操作](docs/LOCAL-WOMEN-EDITION.zh-TW.md) · [English guide](docs/WOMENS-HEALTH-GUIDE.md) · [參賽與語言狀態](docs/COMPETITION-NOTES.md)

新增六個可略過的數值項目、班別與自願健康情境標記、六組描述性比較、篩選／散點圖／配對表、獨立14天虛構範例、需求導向支持、備份還原及含舊版本的結構化情境移除。原有量測與評估保留。

Node.js 24+，安裝依賴後執行 `npm run dev -- --host 127.0.0.1 --port 4178`；或 `node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4178 --strictPort`。檢查 `npm run check`，建置 `npm run build`。

資料預設只留頁面記憶體，可自願加密保存本機，與原Medicine版儲存key分開。展示只用虛構紀錄；未串接新雲端帳號。未填不補0，模擬排除，至少7個不同配對日且有變異才顯示係數；這不是疾病、懷孕、荷爾蒙或工作適任性判讀。未做真人／醫院或女性健康成效驗證。

基準 `063ac3a7f45f4dbe2366fefc44605f7df8c6ac26`；MIT與Git歷史保留。分支 `codex/women-shift-caregivers`，本版使用獨立儲存庫 https://github.com/snivy1827/aura-care-womens-health ，保留原Medicine歷史與署名。main通過型別、測試與可重現評估後建置並部署GitHub Pages；PR只檢查與建置。

[原Medicine README（歷史）](docs/INHERITED-MEDICINE-README.zh-TW.md) · [資料授權](evaluation/DATA-NOTICE.md) · [外部資訊來源](docs/WOMEN-SOURCES.md)

OpenAI Codex協助程式、合成案例、測試與文件；使用者負責審閱與解釋。原ECG及分類評估不代表新模組有效。
