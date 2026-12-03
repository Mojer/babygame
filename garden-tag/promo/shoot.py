# python3 shoot.py snaps 3,10,20   → out/snap/*.png + out/sheet.jpg
# python3 shoot.py render          → out/frames/NNNN.png (resumes; restarts a stalled Chrome)
import os, shutil, subprocess, sys, tempfile, time, json
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
URL = "http://127.0.0.1:5251/promo/"
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
def chrome(q):
    d = tempfile.mkdtemp()
    return d, subprocess.Popen([CHROME, "--headless=new", f"--user-data-dir={d}", "--window-size=1920,1200", "--hide-scrollbars", "--mute-audio",
        "--disable-background-timer-throttling", "--disable-renderer-backgrounding", URL + "?" + q + os.environ.get("EXTRA", "")], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
if sys.argv[1] == "snaps":
    bs = sys.argv[2].split(","); snap = "out/snap"
    for b in bs:
        p = f"{snap}/{float(b):g}.png"
        if os.path.exists(p): os.remove(p)
    d, p = chrome("snap=" + ",".join(bs)); t = time.time()
    while time.time() - t < 90 and not all(os.path.exists(f"{snap}/{float(b):g}.png") for b in bs): time.sleep(.5)
    time.sleep(.5); p.kill(); p.wait(); shutil.rmtree(d, True)
    from PIL import Image
    ims = [Image.open(f"{snap}/{float(b):g}.png").convert("RGB") for b in bs]
    cols = 3 if len(ims) > 4 else 2 if len(ims) > 1 else 1; rows = (len(ims) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * 640, rows * 360), "#000")
    for i, im in enumerate(ims): sheet.paste(im.resize((640, 360)), ((i % cols) * 640, (i // cols) * 360))
    sheet.save("out/sheet.jpg", quality=88); print("sheet", len(ims))
else:
    beats = json.load(open("beats.json")); TOTAL = round(beats["beats"] * 60 / beats["bpm"] * beats["fps"])
    have = lambda: {int(f[:4]) for f in os.listdir("out/frames") if f.endswith(".png")}
    while len(have() & set(range(TOTAL))) < TOTAL:
        n = next(i for i in range(TOTAL) if i not in have())
        d, p = chrome(f"render&from={n}&to={TOTAL}"); last, t = len(have()), time.time()
        while time.time() - t < 20:
            time.sleep(2); c = len(have())
            if c >= TOTAL: break
            if c != last: last, t = c, time.time()
        p.kill(); p.wait(); shutil.rmtree(d, True); print(n, "->", len(have()), flush=True)
    print("frames complete", TOTAL)
