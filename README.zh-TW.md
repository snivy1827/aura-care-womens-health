# AURA Care Medicine

**員工自主取得支持，證據可以親自檢查。**

AI for Medicine 2026 的獨立參賽版本：在既有醫院員工支持入口上，新增外部 ECG 間期比對、固定文字案例及基準比較，以及瀏覽器可重算的評估頁。

[開啟評估展示](https://snivy1827.github.io/aura-care-medicine/?lang=zh#evaluation) · [英文完整報告](evaluation/REPORT.md) · [評審操作指南](docs/MEDICINE-JUDGES.md) · [English](README.md)

**[觀看新版展示影片：英文、約 3 分 49 秒、1080p](https://youtu.be/2_DRaJ7w2JY)** · [影片章節與製作說明](docs/MEDICINE-DEMO.md) · [已提交的 Devpost 作品](https://devpost.com/software/aura-care-medicine)

影片已發布，作品已正式提交 AI for Medicine；2026-11-30 台灣時間 11:05 讀回競賽管理清單為 **SUBMITTED**。[提交查核紀錄](docs/MEDICINE-SUBMISSION.md)。

## 這次確實完成的評估

- PhysioNet 全部 54 份公開 ECG 註記、每份三個預先指定片段，共 162 個五分鐘視窗；原始檔案雜湊均與來源清單相符。
- 平均心率、RMSSD 與 NeuroKit2 在保存精度下差異為零；樣本 SDNN 最大絕對差異小於 1e-9 毫秒。這只證明相同保留間期的計算一致，沒有驗證鏡頭、異常排除規則或心理疾病偵測。
- 152/162 個片段符合目前軟體品質規則，另外十個仍完整列入報告。
- 60 個平衡的單一需求合成案例：Naive Bayes 46/60、固定關鍵字 47/60、多數類別基準 12/60。沒有證明機器學習優於關鍵字。
- 模型中文為 29/30、英文為 17/30；混合需求、否定句及安全字詞問題均公開。額外四個否定／引用安全用語案例全數誤觸安全規則，不能宣稱可靠的危機辨識。

新文字案例由看過實作的同一個程式助理在開發後產生，沒有拿來訓練，也不是獨立真人或前瞻保留測試集。模型與門檻在這次評估後沒有調整。[固定評估規則](evaluation/PROTOCOL.md) · [逐案結果](evaluation/results.json)。

## 公開展示如何操作

1. 「評估與證據」選一個外部 ECG 片段，按「從公開間期重算這個片段」。結果在本頁計算，不放進個人紀錄。
2. 切到「資源導航評估」，比較三個方法、查看失敗案例，按「現在重跑」。
3. 「尋找支持」用虛構需求探索院內資源；服務、醫院與預約皆為模擬。
4. 個人紀錄預設只留本次記憶體，可自願啟用本機密語加密、備份與還原。本版本有獨立儲存名稱，不會自動載入前一版本的紀錄；它不是舊公開帳號站。

公開研究間期是真實的去識別研究資料，與虛構員工紀錄分開。沒有真實醫院、正式預約、SSO 或臨床成效驗證。錯誤分類可能延誤支持，否定句與安全字詞也會誤判；不作診斷、適任性或人事決策。[資料來源與授權](evaluation/DATA-NOTICE.md)。

## 執行與重現

Node.js 24+：`npm ci`、`npm run check`、`npm run dev`。檢查包含 TypeScript、軟體測試及評估結果／來源雜湊的重現。

另可在 Python 3.12 虛擬環境安裝 `evaluation/requirements-lock.txt`，執行 `python evaluation/prepare_reference.py --check`，重新下載並驗證公開原始註記、獨立重算 NeuroKit2 參考值；不覆寫已發布檔案。[完整說明](evaluation/REPORT.md)。

## 貢獻與下一步

保留團隊擁有的 MIT 基礎程式及原始授權／歷史。本次新增評估管線、外部資料授權與清單、基準比較、互動證據頁及競賽文稿。OpenAI Codex 協助程式、分析、合成案例、測試與文件，參賽者負責審閱與解釋。

下一步需要獨立文字標記、取得同意的虛構情境操作測試，以及同步參考裝置比對。尚未完成的研究不列為成果。原始碼 MIT；PhysioNet 衍生間期資料另依 ODC-By 1.0，署名與來源見資料說明。
