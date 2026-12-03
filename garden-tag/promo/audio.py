"""Placeholder score + SFX for the 花園鬼抓人 promo (until the Suno track replaces the music bed).
Reads beats.json (same grid film.js draws), writes out/music.wav, out/sfx.wav and out/soundtrack.wav.
Cartoon chase: 150 BPM, oom-pah bass, xylophone, brass stabs, slide whistle; freeze, silence and drops on the cut list.
"""
import json, wave
from pathlib import Path
import numpy as np
from scipy.signal import lfilter, butter

HERE = Path(__file__).resolve().parent
BE = json.loads((HERE / 'beats.json').read_text())
SR, SPB = 48000, 60 / BE['bpm']
LEN = int((BE['beats'] * SPB + 1.5) * SR)
R = np.random.default_rng(7)
music, sfx = np.zeros((2, LEN)), np.zeros((2, LEN))
S = lambda b: int(round(b * SPB * SR))
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
tt = lambda n: np.arange(n) / SR


def add(bus, b, sig, pan=0., gain=1.):
    s = S(b)
    if s < 0 or s >= LEN: return
    sig = sig[:LEN - s] * gain
    a = (pan + 1) * np.pi / 4
    bus[0, s:s + len(sig)] += sig * np.cos(a) * 1.414
    bus[1, s:s + len(sig)] += sig * np.sin(a) * 1.414


def env(n, a=.003, d=.2):
    t = tt(n); return np.minimum(1, t / a) * np.exp(-t / d)


def tone(f, dur, kind='sine', d=.2, a=.003, harm=8):
    n = int(dur * SR); t = tt(n); o = np.zeros(n)
    if kind == 'sine': o = np.sin(2 * np.pi * f * t)
    else:
        for k in range(1, harm + 1):
            if kind == 'square' and k % 2 == 0: continue
            o += np.sin(2 * np.pi * k * f * t) / k
    return o * env(n, a, d)


def noise(dur, lo=None, hi=None, d=.1, a=.001):
    n = int(dur * SR); x = R.standard_normal(n)
    if lo or hi:
        b, a2 = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band') if lo and hi else butter(2, (hi or lo) / (SR / 2), 'low' if hi else 'high')
        x = lfilter(b, a2, x)
    return x * env(n, a, d)


def mx(*a):
    n = max(len(x) for x in a); o = np.zeros(n)
    for x in a: o[:len(x)] += x
    return o


def kick(g=1.):
    n = int(.35 * SR); t = tt(n); f = 50 + 110 * np.exp(-t / .03)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .001, .16) * g


snare = lambda: mx(noise(.22, 1500, 7000, .08) * .7, tone(190, .15, d=.05) * .5)
hat = lambda d=.03: noise(.08, hi=None, lo=7000, d=d) * .35
wood = lambda f=1400: mx(tone(f, .12, d=.03) * .6, tone(f * 2.7, .08, d=.015) * .2)
xylo = lambda n: mx(tone(hz(n), .5, d=.18) * .55, tone(hz(n) * 3.9, .2, d=.03) * .15)
pizz = lambda n: tone(hz(n), .35, 'saw', d=.09, harm=6) * .35


def brass(n, dur=.35, g=1.):
    m = int(dur * SR); t = tt(m); o = np.zeros(m)
    for v in (0, 4, 7):
        f = hz(n + v); o += sum(np.sin(2 * np.pi * k * f * t * (1 + .002 * v)) / k for k in range(1, 9))
    e = np.minimum(1, t / .015) * np.clip(1 - (t - dur + .08) / .08, 0, 1)
    return o * e * .18 * g


def boom(g=1.):
    return mx(kick(1.4), noise(1.4, 30, 400, .5) * .8, tone(hz(29), 1.6, d=.7) * .8)


def crash(d=1.2): return noise(d * 1.5, lo=4000, d=d) * .45


def whoosh(dur=.45, up=True):
    n = int(dur * SR); x = R.standard_normal(n); out = np.zeros(n); t = tt(n)
    f = np.linspace(400, 4000, n) if up else np.linspace(4000, 300, n)
    for i in range(0, n, 512):
        b, a = butter(2, [max(50, f[i] * .7) / (SR / 2), min(SR / 2 - 100, f[i] * 1.3) / (SR / 2)], 'band')
        out[i:i + 512] = lfilter(b, a, x[i:i + 512])
    return out * np.sin(np.pi * t / dur) ** 2 * .9


def slide(f0, f1, dur=.5):
    n = int(dur * SR); f = np.geomspace(f0, f1, n); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) + .2 * np.sin(2 * ph)) * np.minimum(1, tt(n) / .02) * np.clip((dur - tt(n)) / .05, 0, 1) * .4


def brush(): return noise(.18, 600, 3000, .05, .03) * .35


# ---------------- arrangement ----------------
MAJ = [(53, [53, 57, 60]), (58, [58, 62, 65]), (60, [60, 64, 67]), (53, [53, 57, 60])]       # F Bb C F
MIN = [(50, [50, 53, 57]), (46, [46, 50, 53]), (48, [48, 52, 55]), (45, [45, 49, 52])]       # Dm Bb C A
MEL_MAJ = [77, 76, 74, 72, 74, 76, 77, 81, 79, 77, 76, 74, 72, 74, 76, 72]
MEL_MIN = [74, 77, 76, 74, 73, 74, 76, 77, 81, 79, 77, 76, 74, 73, 74, 69]


def groove(b0, b1, prog, mel, hats16=False, lead=True, gain=1.):
    for bar in range(int(b0), int(b1), 4):
        root, ch = prog[(bar - int(b0)) // 4 % 4]
        for k in range(4):
            b = bar + k
            if b >= b1: break
            add(music, b, kick(.9 if k % 2 == 0 else .0) if k % 2 == 0 else snare(), gain=.8 * gain)
            add(music, b, tone(hz(root - 12 + (7 if k % 2 else 0)), .3, 'saw', d=.12, harm=5) * .5, gain=gain)    # oom
            add(music, b + .5, mx(*[pizz(n) for n in ch]) * .5, pan=.3, gain=gain)                                     # pah
            for h in (range(4) if hats16 else range(2)):
                add(music, b + h / (4 if hats16 else 2), hat(), pan=-.4, gain=gain)
            if lead:
                i = ((bar - int(b0)) % 16) // 4 * 4 + k
                add(music, b, xylo(mel[i % len(mel)]), pan=-.2, gain=.8 * gain)
                if k == 3: add(music, b + .5, xylo(mel[(i + 1) % len(mel)] + 2), pan=-.2, gain=.6 * gain)


# intro b0–8: ticking, low drone, heartbeat boom, snare roll build
for b in range(8): add(music, b, wood(1500 if b % 2 == 0 else 1100), pan=.2)
add(music, 0, tone(hz(38), 3.2, 'saw', d=3, a=.6, harm=6) * .25)
add(music, 2, boom(.9))
add(music, 3, tone(hz(50), 1.6, 'square', d=.8, harm=5) * .2)
for i in range(32):
    b = 4 + i / 8; add(music, b, snare() * (.15 + .6 * i / 32), pan=.1)
for i, n in enumerate([60, 62, 64, 65, 67, 69, 71, 72]): add(music, 4 + i * .5, xylo(n), gain=.7)
add(music, 7, brass(65, .3)); add(music, 7.5, brass(67, .3))
add(music, 8, crash()); add(music, 8, boom(.6))

# roster b8–32: bouncy major groove, brass stab on each card
groove(8, 32, MAJ, MEL_MAJ)
for i in range(6): add(music, 8 + i * 4, brass([65, 70, 72, 65, 70, 72][i], .28, 1.2))
add(music, 30, brass(62, .5, 1.4)); add(music, 30, slide(1200, 300, .6), gain=.6)

# b32 freeze: music stops; b33–35 hits, b36 drop
for b, n in [(33, 50), (34, 53), (35, 56)]:
    add(music, b, boom(.8)); add(music, b, brass(n, .45, 1.6))
for i in range(16): add(music, 35 + i / 16, snare() * (.2 + .7 * i / 16))
add(music, 36, crash()); add(music, 36, boom())

# chase b36–44 minor, 16th hats
groove(36, 44, MIN, MEL_MIN, hats16=True)
for b in range(36, 44, 2): add(music, b + 1.5, brass(62, .2, .9))
# triptych b44–48: stabs, then heartbeat
for b, n in [(44, 57), (45, 58), (46, 59)]: add(music, b, brass(n, .3, 1.5)); add(music, b, kick(1.1))
for i in range(8): add(music, 46 + i / 4, hat() * 2)
add(music, 47, kick(1.2)); add(music, 47.3, kick(.8))
# tag b48: big hit, slide whistle, ding
add(music, 48, boom(1.2)); add(music, 48, crash(1.6)); add(music, 48, brass(62, .6, 1.8))
add(music, 48.4, slide(2200, 500, .5)); add(music, 48.7, mx(xylo(84), xylo(88))); add(music, 49, brass(65, .4, 1.4))
# chase b50–56
groove(50, 56, MIN, MEL_MIN[4:] + MEL_MIN[:4], hats16=True)
add(music, 52, brass(62, .25)); add(music, 54, brass(65, .25)); add(music, 55, brass(69, .4, 1.4))
# countdown b56–62: thinner, heartbeat, ticking, rising tremolo
for b in range(56, 62):
    add(music, b, kick(1.1 if b % 2 == 0 else .7)); add(music, b + .28, kick(.6))
    add(music, b, wood(1800), pan=.3); add(music, b + .5, wood(1300), pan=-.3)
rise = np.zeros(int(6 * SPB * SR)); tr = tt(len(rise))
f = np.geomspace(hz(50), hz(62), len(rise)); rise = np.sin(2 * np.pi * np.cumsum(f) / SR) * (.5 + .5 * np.sin(2 * np.pi * 14 * tr)) * np.linspace(.05, .35, len(rise))
add(music, 56, rise)
for b in (56, 58, 60): add(music, b, brass([62, 63, 64][(b - 56) // 2], .3, 1.3))
# b62–64 real silence, one glint
add(music, 62.5, mx(tone(hz(96), 1.0, d=.4) * .3, tone(hz(103), .8, d=.3) * .15))
# finale b64–75: bright major chorus
add(music, 64, boom(1.2)); add(music, 64, crash(1.8))
groove(64, 72, MAJ, MEL_MAJ, hats16=True, gain=1.1)
for b in range(64, 72, 2): add(music, b, brass([65, 70, 72, 65][(b - 64) // 2 % 4], .35, 1.1))
add(music, 72, brass(65, .25, 1.5)); add(music, 72.5, brass(67, .25, 1.5)); add(music, 73, brass(69, .25, 1.5))
add(music, 73.5, brass(70, .2, 1.5)); add(music, 74, brass(65, 1.2, 1.8)); add(music, 74, boom(1.1)); add(music, 74, crash(2))
add(music, 74, mx(xylo(89), xylo(93), xylo(96)))

# ---------------- SFX on the cut list ----------------
for b, amp, kind in BE['hits']:
    if kind == 'impact': add(sfx, b, mx(noise(.5, 80, 2500, .12) * 1.2, kick(1.3))); add(sfx, b - .3, whoosh(.3), gain=.8)
    elif kind == 'boom': add(sfx, b, noise(.4, 60, 1200, .1) * .8)
    elif kind == 'whoosh': add(sfx, b - .25, whoosh(.35), pan=.4)
    elif kind == 'flash': add(sfx, b, noise(.12, 2000, 9000, .03) * .6)
    elif kind == 'slam': add(sfx, b, noise(.2, 200, 3000, .05) * .9)
    elif kind == 'whistle':
        n = int(.55 * SR); tw = tt(n); fw = 2900 + 120 * np.sin(2 * np.pi * 38 * tw)
        w1 = np.sin(2 * np.pi * np.cumsum(fw) / SR) * np.minimum(1, tw / .01) * np.clip((.55 - tw) / .05, 0, 1) * .35
        add(sfx, b, w1); add(sfx, b, noise(.3, 80, 2500, .1) * .6)
    elif kind == 'heart': add(sfx, b, kick(.8)); add(sfx, b + .25, kick(.5))
for b in range(8, 32, 4):                     # ink-brush foley for panels
    add(sfx, b - .05, brush()); add(sfx, b + 1.7, brush(), pan=.4)
for b in (.25, 1.0, 38.5, 41, 50.4, 57): add(sfx, b - .04, brush(), pan=-.3)


M = BE.get('music')
if M:
    with wave.open(str(HERE / M['file'])) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, 2).T / 32768
    x = x[:, int(M['trim'] * SR):][:, :LEN]
    music = np.zeros((2, LEN)); music[:, :x.shape[1]] = x * 1.6
    tail = S(BE['beats'] - .6); fade = LEN - tail
    music[:, tail:] *= np.linspace(1, 0, fade) ** 2


def mix():
    out = music * .55 + sfx * .5
    # hard silences: freeze beat, quiet panel
    for b0, b1 in ([] if M else [(32, 32.95), (62, 64)]):
        s0, s1 = S(b0), S(b1); fade = int(.01 * SR)
        out[:, s0:s1] = sfx[:, s0:s1] * .5 * (np.arange(s1 - s0) >= S(62.4) - s0) if b0 == 62 else 0
        if b0 == 62 and not M: out[:, s0:s1] += music[:, s0:s1] * .55 * (np.arange(s1 - s0) > S(62.5) - s0)
        out[:, s0 - fade:s0] *= np.linspace(1, 0, fade)
    peak = np.abs(out).max(); out = np.tanh(out / peak * 1.6) * .89
    return out


def save(name, x):
    x = (np.clip(x, -1, 1) * 32767).astype('<i2').T.copy()
    with wave.open(str(HERE / 'out' / name), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(x.tobytes())


(HERE / 'out').mkdir(exist_ok=True)
save('soundtrack.wav', mix())
save('sfx.wav', sfx / max(1e-6, np.abs(sfx).max()) * .9)
print('ok', LEN / SR)
