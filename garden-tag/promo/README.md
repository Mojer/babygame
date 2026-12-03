# 花園鬼抓人 宣傳片（32.8s 1080p60）

漫畫分格運鏡（全彩）：分格墨入、出格角色、集中線/速度線、狀聲字砸入、衝擊幀、凍結拍、靜止格。
所有時間以 `beats.json`（150 BPM，82 拍）為準，`film.js` 與 `audio.py` 共用。

| 拍 | 段落 |
|---|---|
| 0–8 | 開場：虛線空格 → 殭屍伸手「咚！」→ 分格爆發 1→2→4→8「誰會是鬼？！」 |
| 8–32 | 六位角色各 4 拍：出格動態姿勢、名字砸入、英文標、台詞框、IN GAME 小格 |
| 32–36 | 凍結拍「預備──」→ 3、2、1 |
| 36–44 | 實機追逐（確定性模擬，鬼=小殭屍）「開抓！」+ 規則字幕 |
| 44–50 | 三連格（追/逃/伸手）→ 衝擊幀「抓到了！」+1、換你當鬼 |
| 50–62 | 新鬼追逐 → 逃跑蒙太奇 → 倒數 3/2/1 秒 |
| 62–64 | 靜止格（真靜音） |
| 64–82 | 封面拉遠 + 標語 + Baby Games 按鈕，第 80 拍收尾重擊 |

## 重製
0. 字型不進版控：把 GenSenRounded2TW-H.otf、NotoSansTC-Black.otf、SF-Pro-Display-BlackItalic.otf 複製到 fonts/
1. `python3 prep.py`（gen/*/generated.png 去綠幕 → cut/）
2. 啟動 launch.json `gardenpromo`（5251）
3. `python3 shoot.py snaps 9,30.6,48.5` 預覽 → out/sheet.jpg
4. `python3 audio.py` → `python3 shoot.py render` → `sh build.sh`

配樂：Suno「Garden Tag Chase」(id 3f3e55f2…, 150.1 BPM, 第一拍 0.205s) 存於 out/suno/clip0.wav，beats.json `music` 設定裁切位移；audio.py 疊上音效並在第 32、62–64 拍切靜音。另一首候選在 out/suno/clip1.wav。
