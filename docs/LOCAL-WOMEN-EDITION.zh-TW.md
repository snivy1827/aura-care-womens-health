# AURA Care Women’s Health｜女性健康版

以 **AURA Care Medicine** 為基底，讓同時承擔輪班與家庭照顧的人，自願記錄生活與女性健康情境、探索個人線索、找到支持資源。保留原有實驗量測、資料控制與可重現評估。

**狀態：2026-12-10 GitHub Pages版。未投稿；InnovateHER是否接受既有作品改版仍待主辦確認。使用者已指定先不寄信。**

## 開啟

公開網站：[繁體中文](https://snivy1827.github.io/aura-care-womens-health/?lang=zh#caregiver) · [English](https://snivy1827.github.io/aura-care-womens-health/?lang=en#caregiver)，不需登入。本機預覽：<http://127.0.0.1:4178/?lang=zh#caregiver>，需本機服務持續執行。

Node.js 24+、已安裝依賴後，在此目錄執行：

```powershell
node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4178 --strictPort
```

一般環境可用`npm ci`、`npm run dev -- --host 127.0.0.1 --port 4178`。本輪沿用Medicine已安裝依賴的副本，沒有新增套件。瀏覽器中文與英文均可切換。

## 本次新增

- 2026-12-10新增中英文第一次使用引導、六組用途總覽、隨比較項目切換的填寫／判讀說明、逐欄範例與螢幕閱讀器描述、圖表與係數解讀及無結果原因。一鍵示範與清空移至表單前方；計算規則不變。文字明確定義家庭照顧不含受薪工作、同時照顧不重複計時，休息時數為清醒可自行安排時間、不含睡眠。
- 「照顧與健康分析」獨立頁面；首頁與導覽改為女性輪班照顧者方向。
- 每日自評新增整組自願、每欄可略過的情境：過去24小時家庭照顧時數、可自行安排休息時數、最近睡眠被照顧責任打斷次數、不適影響、協調心理負荷、取得支持困難。
- 可自行標記班別、經期、孕期、產後／哺乳／復工、更年期情境，並複選支持需求。不詢問性別、月經日期或診斷；未填不推定沒有情境，也不由AI／量測推測。
- 六組同日描述性比較：照顧×睡眠恢復感、休息×精力、中斷×睡眠恢復感、不適×精力、心理負荷×心情、求助障礙×支持感。原有六組生理量測比較保留在「數據關聯與紀錄」。
- 同班別／健康情境篩選、配對表與散點圖。每日期最多一筆；以較新版本為準；模擬、無同意及未填欄位排除，0不等於留白。
- 至少7個不同配對日且數值有變化才顯示Pearson係數。這是顯示規則，不是統計顯著、因果或篩檢效度證明；有序自評的係數只供探索。
- 獨立14天虛構範例不寫入個人紀錄；填入表單的示範也保留模擬標記、排除個人分析。
- 需求選項直接導向支持類別；官方女性健康／家庭照顧連結與虛構院內服務分開。不呼叫新模型或付費API。
- 新情境隨自評及舊版本備份／還原／刪除；可單獨清除此醫院／角色所有結構化情境（含舊版本）。原五題及自填備註保留，若備註含健康資訊需另刪整筆。已下載備份需自行管理。

## 資料與證據界線

展示請只用虛構資料。預設訪客記憶體；自願啟用密語加密後才存於本機。新儲存key與Medicine版分開，`public/runtime.json`維持`backend:false`。舊公開模擬帳號規則拒絕新情境欄位，未替新健康資料接上舊雲端後端。院方洞察仍是獨立虛構資料，沒有讀取新健康標記。

本輪沒有真人／醫院試用，也未驗證女性健康成效。新項目是自訂反思，沒有疾病、懷孕、荷爾蒙或適任性預測。原有ECG算術比對與文字分類結果是繼承的證據，不能用來宣稱新模組有效；原分類器的混合需求／英文及安全字詞限制保留。

## 驗證與來源

`npm run check`：型別、軟體測試與原Medicine固定評估重現。無npm指令時可執行：

```powershell
node node_modules/typescript/bin/tsc -b
node --test tests/*.test.mjs
node evaluation/run.mjs --check
node node_modules/vite/bin/vite.js build
```

新增測試涵蓋同意／範圍／異常匯入、零與缺值、同日版本、模擬排除、配對門檻、班別／健康情境、加密還原、情境撤回及防止舊帳號上傳。

[參賽與語言狀態](COMPETITION-NOTES.md) · [English guide](WOMENS-HEALTH-GUIDE.md) · [外部來源](WOMEN-SOURCES.md)

## 繼承與歸屬

基準commit：`063ac3a7f45f4dbe2366fefc44605f7df8c6ac26`。新目錄保留Medicine Git歷史與MIT授權，分支`codex/women-shift-caregivers`；沒有修改或發布原本的AURA Care／Medicine網站。本版另使用獨立GitHub儲存庫 aura-care-womens-health，保留Medicine來源歷史。main通過檢查後會建置並部署GitHub Pages；PR只檢查與建置。

舊Medicine投稿及影片紀錄屬歷史：[原英文README](INHERITED-MEDICINE-README.md)、[原中文README](INHERITED-MEDICINE-README.zh-TW.md)。舊文件及影片不代表本次已投稿。

OpenAI Codex依使用者方向協助程式、合成案例、測試與文件。參賽者仍需審閱、能解釋方法，並揭露既有與新增工作。原始碼MIT；原PhysioNet衍生資料另依ODC-By 1.0，保留`evaluation/DATA-NOTICE.md`。
