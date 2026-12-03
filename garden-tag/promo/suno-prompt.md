# Suno 配樂提示（花園鬼抓人 30s 宣傳片）

**Style（貼到 Style of Music）**
cartoon chase, comedic orchestral pop-rock, 150 BPM, tight punchy drums, bouncy oom-pah bass, xylophone and pizzicato runs, bright brass stabs, slide whistle, ticking clock, playful and tense, kids game trailer, instrumental

**Lyrics / 結構（Instrumental 模式下貼到 Lyrics 當結構提示）**
[Intro: ticking clock, low drone, heartbeat, snare roll build - 8 beats]
[Verse: bouncy major-key groove, brass stab every bar - 24 beats]
[Break: one beat of total silence]
[Build: three orchestra hits, snare roll]
[Drop: frantic minor-key chase groove, 16th hi-hats - 20 beats]
[Breakdown: heartbeat and ticking, rising tension - 6 beats]
[Silence]
[Final Chorus: bright, triumphant, big brass - 10 beats]
[Button ending]

拿到音檔後放到 `promo/out/suno.mp3`，執行 `python3 fit_suno.py` 偵測拍點並重排 beats.json，再重新渲染。
