# Key the #00FF00 generations to transparent PNGs in cut/
import numpy as np, os
from PIL import Image, ImageFilter
os.makedirs('cut', exist_ok=True)
for n in ['cherry','mushroom','nut','zombie','sunflower','pea','zombie_reach','sunflower_shock']:
    a = np.asarray(Image.open(f'gen/{n}/generated.png').convert('RGB')).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    k = g - np.maximum(r, b)
    alpha = 1 - np.clip((k - 70) / 70, 0, 1)
    alpha[(g > 200) & (r < 60) & (b < 60)] = 0
    m = Image.fromarray((alpha < .99).astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(7))
    edge = (np.asarray(m) > 0)
    g2 = np.where(edge, np.minimum(g, np.maximum(r, b) + 8), g)
    al = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7))
    out = np.dstack([r, g2, b, np.asarray(al).astype(np.float32)]).clip(0, 255).astype(np.uint8)
    im = Image.fromarray(out, 'RGBA')
    im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox())
    im.thumbnail((900, 900), Image.LANCZOS)
    im.save(f'cut/{n}.png'); print(n, im.size)
