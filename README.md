# 今天要幹嘛？生活決策小幫手

解決日常小決策疲勞的 Web App，讓使用者快速做選擇。

## 功能特色

- ✅ 選擇目前狀態（時間、天氣、心情）
- ✅ 一鍵產生「今天建議行程」
- ✅ 每次結果都不一樣（隨機但合理）
- ✅ 「不滿意，再給我一個」功能
- ✅ LocalStorage 記住上次選擇
- ✅ 完整 RWD 設計（手機好用）

## 技術棧

- HTML / CSS / JavaScript (Vanilla)
- Bootstrap 5.3.0
- JavaScript 模組化資料結構
- LocalStorage

## 使用方式

1. 直接在瀏覽器開啟 `index.html` 即可使用
2. 或使用本地伺服器（建議）：
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (需先安裝 http-server)
   npx http-server
   ```
   然後在瀏覽器開啟 `http://localhost:8000`

## 專案結構

```
today-what-to-do/
├── index.html          # 首頁
├── selection.html      # 選擇頁
├── result.html         # 結果頁
├── styles.css          # 樣式檔案
├── selection.js        # 選擇頁邏輯
├── result.js           # 結果頁邏輯
├── activities.js       # 活動資料（結構化格式）
└── README.md          # 說明文件
```

## 頁面流程

1. **首頁** → 點擊「開始」按鈕
2. **選擇頁** → 選擇時間、天氣、心情 → 點擊「產生今日建議行程」
3. **結果頁** → 查看建議 → 「再給我一個」或「回首頁」

## 注意事項

- 使用 LocalStorage 儲存使用者選擇，清除瀏覽器資料會重置
- 活動資料使用 JavaScript 物件格式，包含詳細的 tags 資訊（energy, social, budget, mood, time, indoor）

