"""
Paints the tiling surface textures. Needs only numpy, which ships inside Blender:
  /Applications/Blender.app/Contents/Resources/5.2/python/bin/python3.13 tools/art/textures.py [stone moss brush]

Each file holds four greyscale sheets in a 2x2 grid, so lossy compression never bleeds one into another:
  stone, moss   slope x | slope y / height | tone
  brush         hemp strokes | axe cuts / moss dots | wash
"""
import os, struct, subprocess, sys, zlib
import numpy as np

N = 1024
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'src', 'art')
Y, X = np.mgrid[0:N, 0:N] / N


def spectral(beta, seed, lo=1, hi=N // 2, stretch=(1.0, 1.0)):
    """Tiling fractal noise with zero mean and unit deviation."""
    rng = np.random.default_rng(seed)
    fy, fx = np.meshgrid(np.fft.fftfreq(N) * N, np.fft.fftfreq(N) * N, indexing='ij')
    f = np.hypot(fx * stretch[0], fy * stretch[1])
    f[0, 0] = 1
    amp = f ** -beta * (f >= lo) * (f <= hi)
    out = np.fft.ifft2(np.fft.fft2(rng.standard_normal((N, N))) * amp).real
    return (out - out.mean()) / out.std()


def blur(a, sigma):
    fy, fx = np.meshgrid(np.fft.fftfreq(N), np.fft.fftfreq(N), indexing='ij')
    return np.fft.ifft2(np.fft.fft2(a) * np.exp(-2 * (np.pi * sigma) ** 2 * (fx * fx + fy * fy))).real


def ramp(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def cells(nx, ny, seed, warp=(0, 0), jitter=0.9):
    """Tiling Voronoi: distance to the seam, cell id, and offset from the cell's centre."""
    rng = np.random.default_rng(seed)
    jx, jy = rng.random((ny, nx)) * jitter, rng.random((ny, nx)) * jitter
    u, v = (X + warp[0]) * nx, (Y + warp[1]) * ny
    iu, iv = np.floor(u).astype(int), np.floor(v).astype(int)
    first, second = np.full((N, N), 99.0), np.full((N, N), 99.0)
    ident, ox, oy = np.zeros((N, N), int), np.zeros((N, N)), np.zeros((N, N))
    for dj in (-1, 0, 1):
        for di in (-1, 0, 1):
            cu, cv = iu + di, iv + dj
            mu, mv = cu % nx, cv % ny
            px, py = cu + jx[mv, mu] - u, cv + jy[mv, mu] - v
            d = np.hypot(px, py)
            closer = d < first
            second = np.where(closer, first, np.minimum(second, d))
            ident = np.where(closer, mv * nx + mu, ident)
            ox, oy = np.where(closer, -px, ox), np.where(closer, -py, oy)
            first = np.where(closer, d, first)
    return second - first, ident, ox, oy, first


def stone():
    wx, wy = spectral(1.7, 1, hi=40) * 0.012, spectral(1.7, 2, hi=40) * 0.010
    fx, fy = spectral(1.2, 3, lo=8, hi=160) * 0.0022, spectral(1.2, 4, lo=8, hi=160) * 0.0022
    h, tone = np.zeros((N, N)), np.zeros((N, N))
    broken = ramp(-0.9, 1.0, spectral(1.6, 5, hi=10))
    # split again and again: every block is a tilted plane with a chipped edge
    for level, (nx, ny, amp, tilt, seam) in enumerate([(4, 6, 1.0, 0.9, 0.05), (9, 15, 0.42, 1.0, 0.07), (21, 34, 0.17, 1.1, 0.10), (47, 70, 0.060, 1.2, 0.16)]):
        gap, ident, ox, oy, _ = cells(nx, ny, 20 + level, (wx + fx, wy + fy))
        rng = np.random.default_rng(40 + level)
        lift, tx, ty = (rng.random(nx * ny) - 0.5 for _ in range(3))
        plane = lift[ident] + (tx[ident] * ox + ty[ident] * oy) * tilt
        share = 1 if level == 0 else (0.25 + 0.75 * broken)
        h += amp * plane * share
        h -= amp * 0.30 * (1 - ramp(0, seam, gap)) * share
        tone += amp * lift[ident] * 0.9
    # beds of rock lying flat, of uneven thickness
    rng = np.random.default_rng(7)
    lines = np.sort(rng.random(17))
    at = (Y + wy * 2.2 + fy * 1.5) % 1
    bed = np.searchsorted(lines, at) % len(lines)
    edges = np.concatenate([lines, [lines[0] + 1]])
    low = np.where(np.searchsorted(lines, at) == 0, lines[-1] - 1, lines[np.maximum(np.searchsorted(lines, at) - 1, 0)])
    high = edges[np.minimum(np.searchsorted(lines, at), len(lines) - 1)]
    high = np.where(np.searchsorted(lines, at) == len(lines), lines[0] + 1, high)
    inside = (at - low) / (high - low)
    out = rng.random(len(lines)) - 0.5
    h += 0.36 * out[bed] + 0.16 * inside - 0.22 * (1 - ramp(0, 0.10, inside))
    tone += 0.5 * out[bed]
    # knock the sharpest corners off, then weather what is left
    h = np.minimum(h, blur(h, 5) + 0.055)
    h = np.minimum(h, blur(h, 1.6) + 0.018)
    crack = np.abs(spectral(1.5, 8, hi=60) + 0.25 * spectral(1.0, 9, lo=20, hi=200))
    crack = (1 - ramp(0.0, 0.055, crack)) * ramp(-0.3, 0.8, spectral(1.5, 10, hi=14))
    h -= crack * 0.13
    h += spectral(1.25, 11, lo=12) * 0.016 + spectral(0.5, 12, lo=120) * 0.0045
    pits = ramp(1.5, 2.6, spectral(0.7, 13, lo=60, hi=260))
    h -= pits * 0.035
    cavity = np.clip((h - blur(h, 9)) * 2.6, -1, 1) * 0.6 + np.clip((h - blur(h, 3)) * 5.5, -1, 1) * 0.4
    streak = spectral(1.3, 14, lo=3, stretch=(1.0, 0.18))
    tone = 0.5 + 0.13 * tone / tone.std() + 0.26 * cavity + 0.045 * streak + 0.03 * spectral(0.6, 15, lo=40) - 0.18 * crack
    sheet('stone', h, tone, steep=26, limit=1.6)


def moss():
    wx, wy = spectral(1.6, 101, hi=60) * 0.010, spectral(1.6, 102, hi=60) * 0.010
    h, tips = np.zeros((N, N)), np.zeros((N, N))
    for level, (n, amp) in enumerate([(7, 1.0), (17, 0.55), (39, 0.30), (92, 0.15)]):
        _, ident, _, _, first = cells(n, n, 120 + level, (wx, wy), 1.0)
        size = 0.55 + 0.6 * np.random.default_rng(130 + level).random(n * n)
        dome = np.sqrt(np.clip(1 - (first / size[ident]) ** 2, 0, 1))
        h += amp * dome * (0.6 + 0.4 * np.random.default_rng(140 + level).random(n * n)[ident])
        tips += amp * dome
    # fine leaves all over
    leaf = spectral(0.35, 150, lo=70, hi=300)
    h += leaf * 0.030 + spectral(1.2, 151, lo=8) * 0.05
    cavity = np.clip((h - blur(h, 12)) * 1.5, -1, 1) * 0.55 + np.clip((h - blur(h, 3)) * 4, -1, 1) * 0.45
    tone = 0.46 + 0.34 * cavity + 0.05 * leaf + 0.07 * spectral(1.4, 152, hi=20)
    sheet('moss', h, tone, steep=22, limit=1.6)


class Brush:
    """A sheet where every mark carries the darkness at which it starts to show."""

    def __init__(self, seed):
        self.ink = np.zeros((N, N))
        self.rng = np.random.default_rng(seed)
        grain = np.random.default_rng(seed + 1)
        self.hair = np.convolve(grain.random(4096), np.ones(3) / 3, 'same')

    def stroke(self, points, widths, show, dry=0.4, soft=1.2):
        """points: (n, 2) pixels along the spine; widths: half width at each point."""
        n = len(points)
        reach = int(widths.max() + 4)
        x0, y0 = np.floor(points.min(0)).astype(int) - reach
        x1, y1 = np.ceil(points.max(0)).astype(int) + reach
        gy, gx = np.mgrid[y0:y1 + 1, x0:x1 + 1].astype(float)
        best, along, side, half = np.full(gx.shape, 1e9), np.zeros(gx.shape), np.zeros(gx.shape), np.ones(gx.shape)
        for i in range(n - 1):
            a, b = points[i], points[i + 1]
            e = b - a
            length = e @ e or 1
            t = np.clip(((gx - a[0]) * e[0] + (gy - a[1]) * e[1]) / length, 0, 1)
            px, py = gx - a[0] - e[0] * t, gy - a[1] - e[1] * t
            d = np.hypot(px, py)
            w = widths[i] + (widths[i + 1] - widths[i]) * t
            closer = d / np.maximum(w, 0.3) < best
            best = np.where(closer, d / np.maximum(w, 0.3), best)
            along = np.where(closer, (i + t) / (n - 1), along)
            side = np.where(closer, np.sign(px * e[1] - py * e[0]) * d, side)
            half = np.where(closer, w, half)
        cover = ramp(1.0, 1.0 - soft / np.maximum(half, soft), best) if soft else (best < 1).astype(float)
        # hairs of the brush run out of ink toward the tail
        offset = self.rng.integers(0, 4000)
        hair = self.hair[(offset + np.round(side * 1.6)).astype(int) % 4096]
        gaps = ramp(0.62, 0.30, hair) * ramp(0.25, 0.95, along) * dry
        value = cover * (1 - gaps) * show
        ys, xs = np.arange(y0, y1 + 1) % N, np.arange(x0, x1 + 1) % N
        self.ink[np.ix_(ys, xs)] = np.maximum(self.ink[np.ix_(ys, xs)], value)

    def curve(self, start, angle, length, bend, wobble=0.0, steps=9):
        t = np.linspace(0, 1, steps)
        turn = angle + bend * t + wobble * np.sin(t * 5 + self.rng.random() * 6)
        step = length / (steps - 1)
        return np.stack([start[0] + np.cumsum(np.cos(turn)) * step, start[1] + np.cumsum(np.sin(turn)) * step], 1)


def hemp():
    """披麻皴: long fibres falling from a ridge, side by side, thick at the head and thin at the tail."""
    b = Brush(201)
    t = np.linspace(0, 1, 9)
    for _ in range(150):
        x, y = b.rng.random(2) * N
        lean, bend, show = b.rng.normal(0, 0.20), b.rng.normal(0, 0.30), b.rng.random()
        for k in range(b.rng.integers(4, 8)):
            start = (x + (k - 3) * b.rng.uniform(13, 22), y + abs(k - 3) * 9 + b.rng.normal(0, 16))
            path = b.curve(start, np.pi / 2 + lean + (k - 3) * 0.055, b.rng.uniform(95, 240), bend, 0.07)
            width = b.rng.uniform(2.0, 4.6) * np.where(t < 0.12, 0.55 + t * 3.7, (1 - t) ** 0.55 * 1.05 + 0.10)
            b.stroke(path, width, 0.12 + 0.88 * np.clip(show * 0.6 + b.rng.random() * 0.4, 0, 1), 0.55)
    return b.ink


def axe():
    """斧劈皴: the side of the brush pressed and dragged, leaving hard-edged wedges."""
    b = Brush(202)
    t = np.linspace(0, 1, 6)
    for _ in range(620):
        x, y = b.rng.random(2) * N
        angle = b.rng.choice([1.15, 2.05]) + b.rng.normal(0, 0.16)
        path = b.curve((x, y), angle, b.rng.uniform(34, 100), b.rng.normal(0, 0.18), steps=6)
        width = b.rng.uniform(5, 13) * (1 - t) ** 0.75 * np.where(t < 0.05, 0.8, 1) + 0.4
        b.stroke(path, width, b.rng.uniform(0.12, 1), 0.95, 0.9)
    return b.ink


def dots():
    """點苔: wet dabs in clumps."""
    b = Brush(203)
    for _ in range(420):
        x, y = b.rng.random(2) * N
        show = b.rng.random()
        for _ in range(b.rng.integers(2, 8)):
            at = (x + b.rng.normal(0, 24), y + b.rng.normal(0, 13))
            size = b.rng.uniform(3.5, 9.5)
            path = b.curve(at, b.rng.normal(0, 0.25), size * 1.5, 0, steps=3)
            b.stroke(path, np.array([size * 0.8, size, size * 0.7]) * 0.8, 0.12 + 0.88 * np.clip(show * 0.7 + b.rng.random() * 0.3, 0, 1), 0.12, 1.6)
    return b.ink


def wash():
    """Pigment settling: pools with darker rims."""
    pool = spectral(1.55, 210, hi=60)
    rims = np.exp(-(np.abs(pool - 0.45) / 0.055) ** 2) * 0.55 + np.exp(-(np.abs(pool + 0.55) / 0.05) ** 2) * 0.4
    grain = spectral(0.35, 211, lo=60)
    return np.clip(0.5 + 0.15 * pool + 0.12 * blur(rims, 0.8) + 0.045 * grain, 0, 1)


def sheet(name, h, tone, steep, limit):
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / 2 * steep
    dy = (np.roll(h, 1, 0) - np.roll(h, -1, 0)) / 2 * steep
    low, high = np.percentile(h, [0.5, 99.5])
    print(name, 'slope p50 %.2f p95 %.2f' % tuple(np.percentile(np.hypot(dx, dy), [50, 95])), 'tone', tone.mean().round(2), tone.std().round(2))
    save(name, dx / limit / 2 + 0.5, dy / limit / 2 + 0.5, (h - low) / (high - low), tone)


def save(name, a, b, c, d):
    grid = np.vstack([np.hstack([a, b]), np.hstack([c, d])])
    pixels = (np.clip(grid, 0, 1) * 255 + 0.5).astype(np.uint8)
    rows = b''.join(b'\0' + row.tobytes() for row in pixels)
    chunk = lambda kind, data: struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data))
    path = os.path.join(OUT, name)
    with open(path + '.png', 'wb') as f:
        f.write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', N * 2, N * 2, 8, 0, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(rows, 6)) + chunk(b'IEND', b''))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path + '.png', '-c:v', 'libwebp', '-quality', '88', '-compression_level', '5', path + '.webp'], check=True)
    os.remove(path + '.png')
    print(name, os.path.getsize(path + '.webp') // 1024, 'KB')


if __name__ == '__main__':
    wanted = sys.argv[1:] or ['stone', 'moss', 'brush']
    if 'stone' in wanted: stone()
    if 'moss' in wanted: moss()
    if 'brush' in wanted: save('brush', hemp(), axe(), dots(), wash())
