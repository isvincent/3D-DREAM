# 專案架構與維護

這是原生HTML、CSS、JavaScript模組網站，無後端、無帳號、無npm執行時依賴。根目錄的 `index.html` 是唯一首頁。根目錄檔案為編輯來源，`dist/` 是 `npm run build` 產生的發布副本，請勿在 `dist/` 修改教材。

## 檔案結構

```text
dream-1963/
├── index.html                 # 首頁、語意標記、教學面板與PWA視窗
├── styles.css                 # 既有視覺設計
├── responsive.css             # RWD、觸控、safe area、橫向手機、列印
├── plus.css                   # 單元、測驗、儀表板、點讀、學習歷程樣式
├── app.js                     # 分頁、語音、學習進度、寫作與匯出
├── pwa.js                     # 安裝、離線狀態、更新與重新載入
├── manifest.webmanifest       # 應用名稱、相對路徑、圖示與獨立視窗
├── service-worker.js          # 快取、離線回應、作用範圍與更新
├── precache-manifest.js       # 自動產生的版本與離線資源清單
├── offline.html               # 離線時未知網址的回復頁
├── source-text.json           # 六組完整英文課文
├── coursebook.js              # 全文中文翻譯與中英對照
├── speech.js                  # 八幕情境演講、理解活動與英語練習
├── chinese-ui.js              # 中文導覽、教學說明與回饋
├── chinese-views.js            # 各教學分頁的呈現
├── content.js                 # 地點、字詞、題目與來源
├── lesson-data.js             # 英語導讀與句型
├── facts.js                   # 演講小知識
├── stories.js                 # MLK中文故事
├── video.js                   # 指定YouTube影片與觀看任務
├── scene.js                   # Three.js場景、鏡頭與互動
├── fidelity.js                # 材質、樹木、人群與模型效能
├── scene-plus.js              # 轉播台、攝影塔即時畫面、監視器、課文顯示板、巴士、鳥群、互動人物
├── scene-data.js              # 3D人物與物品的英文台詞與中文說明
├── dashboard.js               # HTML現場儀表板（讀取scene-plus遙測資料）
├── units.js                   # 六個教學單元與3D意境設定
├── exam.js                    # 配對、聽力、綜合與單元測驗
├── pointread.js               # 全站點讀發音（Intl.Segmenter斷詞斷句）
├── learning-log.js            # 學習歷程事件、統計、CSV/JSON/HTML匯出
├── assets/                    # 本機材質、日光環境、史料照片、CREDITS
├── vendor/                    # 固定版本函式庫與授權資訊
├── icons/                     # SVG、180/192/512及maskable圖示
├── scripts/
│   ├── runtime-files.mjs      # 網站公開檔案清單
│   ├── build.mjs              # 版本雜湊、離線清單與dist發布副本
│   ├── check.mjs              # 語法、資源及教材完整性檢查
│   ├── generate-icons.ps1     # Windows選用：重製圖示
│   ├── import-source.mjs      # 選用：匯入指定格式的原始課文
│   ├── download-vendor.mjs    # 選用：重新取得固定版本函式庫
│   └── fidelity-assets.mjs    # 選用：重新取得通用材質
├── tests/pwa.test.mjs          # 離線、子路徑、快取隔離與更新測試
├── .github/workflows/pages.yml # GitHub Pages檢查與部署
├── .nojekyll
├── .gitignore
├── .gitattributes
├── package.json
├── serve.mjs                  # 本機伺服器及GitHub子路徑模擬
├── Start-Dream.cmd            # Windows啟動入口
├── README.md
└── docs/ARCHITECTURE.md
```

## RWD規則

| 情境 | 呈現方式 |
| --- | --- |
| 寬度大於760px | 3D場景加側邊教材；閱讀放大時可中英雙欄 |
| 寬度760px以下 | 場景在上、教材抽屜在下；可收合或放大閱讀 |
| 寬度359px以下 | 精簡品牌與間距，保留主要控制按鈕 |
| 高度560px以下且寬度600px以上 | 橫向手機使用側邊教材，保留場景與正文空間 |
| 列印 | 隱藏3D及控制列，列印目前選取的教學內容；課文可先全部展開 |

使用動態視窗單位、safe-area inset、可捲動閱讀區、觸控操作及減少動態偏好。3D模型依初次載入裝置寬度選擇人物數量；畫布會隨容器尺寸調整。

## PWA資料流

1. `build.mjs` 對公開檔案產生內容雜湊，寫入離線清單，再產生 `dist/`。
2. 首次載入時，`pwa.js` 註冊同目錄的Service Worker，下載完整本機教材。
3. `OFFLINE_STATUS` 查驗每一筆資源後，才顯示離線教材已就緒；若儲存被瀏覽器清除，可重新檢查。
4. 已列入清單的資源優先使用同一版本快取，避免課文與程式版本混用。
5. 新版本先完整下載並等待。使用者按「更新教材，重新載入」後才啟用；進度與草稿保留在localStorage。
6. 安裝失敗會清除未完成的新快取，保留舊版。啟用時只清除此專案作用範圍的舊快取。

所有網址採 `./` 相對路徑，因此同時支援網域根目錄與GitHub Pages的儲存庫子目錄。快取名稱包含作用路徑，同網域的其他專案不受影響。影片與外部網站不進入快取。

離線使用需先成功開啟並完成儲存，且瀏覽器仍保留快取。英文朗讀使用裝置的SpeechSynthesis語音；是否可離線發音依裝置語音而定。點讀模組（pointread.js）可依文字語言選用英文或中文語音朗讀任何字詞與句子。

## 更新教材

編輯根目錄檔案後執行：

```sh
npm run build
npm run check
npm test
```

請一併提交更新後的 `precache-manifest.js`。若使用附帶的GitHub Actions，雲端也會自動重建，並只發布 `dist/`。不要在程式中填入 `https://使用者.github.io/儲存庫/` 等固定網址。

更改 `source-text.json` 時，應同步檢查 `coursebook.js` 的翻譯與 `speech.js` 的段落對應；資料檢查會確認每段都有翻譯且所有演講節錄都被涵蓋。原始課文匯入指令為 `node scripts/import-source.mjs 檔案路徑`，不是一般啟動步驟。

## 3D擴充介面

`scene.js` 的 `createScene()` 回傳 `three`（scene、camera、renderer、controls）、`onFrame(fn)`、`onPick(fn)` 與 `fly()`。`scene-plus.js` 透過這些介面加入物件：`onFrame` 每格更新動畫，`onPick` 先於原有地點選取處理點擊。新增的3D物件位置需同步加入 `fidelity.js` 的群眾空地與 `scene.js` 的樹木排除範圍，避免被遮擋。

## 學習歷程資料

`learning-log.js` 以 `dream-learning-log-v1` 儲存最多3000筆事件（time、type、detail、correct、score、total、percent），學生資料存於 `dream-student-profile-v1`，專注時間只在頁面可見時累計。原有進度仍存於 `dream-b1-v1`（新增 unitsDone、unitAnswers、examBest、examCount）。
