import { CanvasTexture, LinearFilter, LinearMipmapLinearFilter, NoColorSpace, RepeatWrapping } from 'three'
import { INK } from './style'

const CELL = 512, COLUMNS = 4, ROWS = 2

/** Bottom-left corner of each painted leaf in texture space; every cell is [1/4, 1/2] wide and high. */
export const LEAF = {
  bough: [0, 0.5], pad: [0.25, 0.5], fur: [0.5, 0.5], grass: [0.75, 0.5],
  frond: [0, 0], spray: [0.25, 0], tuft: [0.5, 0], meadow: [0.75, 0],
} as const
export const LEAF_SIZE = [1 / COLUMNS, 1 / ROWS] as const
/** Share of a cell's height that is safe to show: seen small, its upper rim takes on paint from the cell above. */
export const LEAF_TOP = 0.93

/**
 * Leaves painted at start-up. Red is how light the leaf is, green marks seed heads and flowers,
 * alpha is the outline. The ink version uses fewer, blunter marks, as a brush would.
 */
export const foliageTexture = (): CanvasTexture => {
  const canvas = document.createElement('canvas')
  canvas.width = CELL * COLUMNS
  canvas.height = CELL * ROWS
  const g = canvas.getContext('2d', { willReadFrequently: true })!
  g.lineCap = 'round'
  let s = 7
  const rnd = (a = 0, b = 1) => {
    s = Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x9e3779b9
    return a + (((s ^ (s >>> 13)) >>> 0) / 4294967296) * (b - a)
  }
  const shade = (tone: number, kind = 0) => {
    const v = Math.round(255 * Math.min(1, Math.max(0, tone)))
    return `rgb(${v},${Math.round(255 * kind)},${v})`
  }
  const mark = (x0: number, y0: number, x1: number, y1: number, width: number, tone: number, kind = 0) => {
    g.strokeStyle = shade(tone, kind)
    g.lineWidth = width
    g.beginPath()
    g.moveTo(x0, y0)
    g.quadraticCurveTo((x0 + x1) / 2 + rnd(-2, 2), (y0 + y1) / 2 + rnd(-1, 3), x1, y1)
    g.stroke()
  }
  /** A strand that swells after its root and runs out to a point, bending as it goes. */
  const strand = (x: number, y: number, angle: number, bend: number, length: number, width: number, from: number, to: number, swell = 0.25) => {
    const left: number[][] = [], right: number[][] = [], n = 12
    let px = x, py = y, a = angle
    for (let i = 0; i <= n; i++) {
      const t = i / n, w = (width / 2) * (t < swell ? 0.55 + 0.45 * (t / swell) : ((1 - t) / (1 - swell)) ** 0.75)
      left.push([px + Math.cos(a) * w, py - Math.sin(a) * w])
      right.unshift([px - Math.cos(a) * w, py + Math.sin(a) * w])
      px += (Math.sin(a) * length) / n
      py += (Math.cos(a) * length) / n
      a += bend / n
    }
    const paint = g.createLinearGradient(x, y, px, py)
    paint.addColorStop(0, shade(from))
    paint.addColorStop(1, shade(to))
    g.fillStyle = paint
    g.beginPath()
    for (const [u, v] of [...left, ...right]) g.lineTo(u, v)
    g.fill()
    return [px, py]
  }
  const cell = (x: number, y: number, paint: () => void) => {
    g.save()
    g.beginPath()
    g.rect(x * CELL, y * CELL, CELL, CELL)
    g.clip()
    g.translate(x * CELL, y * CELL)
    paint()
    g.restore()
  }
  const thick = INK ? 2.1 : 1, many = INK ? 0.42 : 1

  // a skirt of fir boughs hanging from the trunk (top) to their tips (bottom); wraps sideways
  cell(0, 0, () => {
    if (INK) {
      // level dabs stacked into boughs, with air between them
      for (let b = 0; b < 5; b++) {
        const x = (b + rnd(0.2, 0.8)) * (CELL / 5), length = CELL * rnd(0.72, 0.98)
        for (let i = 0; i < 11; i++) {
          const t = (i + 0.5) / 11, wide = CELL * 0.13 * Math.sin(Math.PI * (0.15 + 0.75 * t)), y = t * length, px = x + rnd(-10, 10)
          for (const wrap of [-CELL, 0, CELL]) for (const side of [-1, 1]) {
            mark(px + wrap + side * 3, y, px + wrap + side * wide * rnd(0.7, 1.25), y + wide * rnd(0.10, 0.42), rnd(9, 17), rnd(0, 0.42))
          }
        }
      }
      return
    }
    for (let layer = 0; layer < 3; layer++) {
      const boughs = [9, 8, 7][layer], base = [0.06, 0.20, 0.36][layer]
      for (let b = 0; b < boughs; b++) {
        const x = (b + 0.4 * layer + rnd(-0.25, 0.25)) * (CELL / boughs), length = rnd(0.60, 0.97) * CELL * (0.86 + 0.07 * layer), sway = rnd(-46, 46)
        const twigs: number[][] = [], rows = Math.round(26 * (INK ? 0.7 : 1))
        for (let i = 0; i < rows; i++) for (const side of [-1, 1]) twigs.push([0.05 + 0.95 * ((i + rnd(-0.4, 0.4)) / rows), side, rnd(0.55, 1.15), rnd(0.35, 1.0), rnd(-0.1, 0.12)])
        for (const wrap of [-CELL, 0, CELL]) {
          const at = (t: number): [number, number] => [x + wrap + sway * t * t + 6 * Math.sin(t * 7 + b), -10 + length * t]
          mark(...at(0), ...at(0.9), 5, base * 0.7)
          for (const [t, side, far, drop, light] of twigs) {
            const [px, py] = at(t), reach = 62 * Math.sin(Math.PI * (0.18 + 0.74 * t)) ** 0.6 * far
            const tx = px + side * reach * 0.86, ty = py + reach * drop
            mark(px, py, tx, ty, 2.4 * thick, base + 0.05)
            const needles = Math.round((reach / 6.5) * many) + 2
            for (let k = 0; k <= needles; k++) {
              const u = k / needles, nx = px + (tx - px) * u, ny = py + (ty - py) * u, l = 13 * (1.15 - 0.5 * u)
              mark(nx, ny, nx + side * l * 0.55, ny + l, 2.7 * thick, base + 0.16 * t + 0.20 * u + light)
              mark(nx, ny, nx + side * l, ny - l * 0.18, 2.5 * thick, base + 0.16 * t + 0.26 * u + light)
            }
          }
        }
      }
    }
  })
  // a pad of pine needles seen from above: tufts fanning from many twigs, lit toward the rim
  cell(1, 0, () => {
    const tufts = Math.round(150 * (INK ? 0.5 : 1))
    for (let i = 0; i < tufts; i++) {
      const u = i / tufts, r = Math.sqrt(1 - u) * CELL * 0.37 * rnd(0.86, 1.08), a = i * 2.39996 + rnd(-0.1, 0.1)
      const x = CELL / 2 + Math.cos(a) * r, y = CELL / 2 + Math.sin(a) * r
      const needles = Math.round(17 * (INK ? 0.62 : 1))
      for (let k = 0; k < needles; k++) {
        const turn = a + (k / (needles - 1) - 0.5) * 3.7 + rnd(-0.16, 0.16), length = rnd(24, 54)
        mark(x, y, x + Math.cos(turn) * length, y + Math.sin(turn) * length, rnd(2.2, 3.6) * thick, 0.20 + 0.45 * (1 - u) + rnd(-0.14, 0.2))
      }
    }
  })
  // long moss hanging from the top edge, in locks that thin out into single hairs
  cell(2, 0, () => {
    if (INK) {
      for (let i = 0; i < 15; i++) strand(CELL * (0.14 + 0.72 * ((i + rnd(0.1, 0.9)) / 15)), rnd(0, 60), rnd(-0.12, 0.12), rnd(-0.55, 0.55), CELL * rnd(0.35, 0.90), rnd(5, 12), rnd(0, 0.1), rnd(0.2, 0.7), 0.35)
      return
    }
    // dark ones far down and few light ones on top, so that a lock is a round thing with gaps to look into
    for (let layer = 0; layer < 4; layer++) for (let l = 0, locks = [13, 12, 10, 8][layer]; l < locks; l++) {
      const x = CELL * (0.12 + 0.76 * ((l + rnd()) / locks)), side = Math.abs(x / CELL - 0.5) * 2, root = [0.04, 0.10, 0.17, 0.24][layer], tip = [0.12, 0.26, 0.48, 0.74][layer] + rnd(-0.07, 0.07)
      const top = CELL * (0.02 + 0.26 * side * side) + rnd(0, 60), length = (CELL - top) * rnd(0.50, 1) * (1 - 0.30 * side * side), curl = rnd(-0.28, 0.28)
      for (let h = 0; h < 8; h++) {
        const off = (h / 7 - 0.5) * 2
        strand(x + off * 8, top + rnd(-14, 26) + 10 * off * off, off * 0.06 + rnd(-0.05, 0.05), curl - off * 0.14 + rnd(-0.16, 0.16), length * rnd(0.60, 1),
          4.6 * rnd(0.7, 1.25), root + rnd(-0.03, 0.05), tip * (1 - 0.38 * off * off) + rnd(-0.07, 0.09), 0.4)
      }
    }
  })
  // grass standing on a ledge
  const grass = (blades: number, tall: number, spread: number, seeds: number) => {
    for (let i = 0; i < blades; i++) {
      const u = i / blades, x = CELL * (0.5 + (rnd() - 0.5) * 0.62), lean = ((x / CELL - 0.5) * 1.1 + rnd(-0.22, 0.22)) * spread
      const length = CELL * tall * rnd(0.45, 1) * (0.80 + 0.2 * u)
      strand(x, CELL + 4, Math.PI - lean * 0.35, -lean * rnd(0.6, 1.8), length, (INK ? rnd(5, 11) : 6) * rnd(0.7, 1.25), 0.05 + 0.10 * u, 0.36 + 0.34 * u + rnd(-0.12, 0.14), 0.35)
    }
    for (let i = 0; i < seeds; i++) {
      const x = CELL * rnd(0.25, 0.75), lean = (x / CELL - 0.5) * 0.9 + rnd(-0.2, 0.2), [tx, ty] = strand(x, CELL + 4, Math.PI - lean * 0.3, -lean, CELL * rnd(0.78, 0.96), 4.5 * thick, 0.2, 0.55, 0.1)
      for (let k = 0; k < 11; k++) mark(tx + rnd(-3, 3), ty + k * 8, tx + rnd(-9, 9), ty + k * 8 + 9, 5.5 * (INK ? 1.3 : 1), rnd(0.55, 0.85), 1)
    }
  }
  cell(3, 0, () => grass(INK ? 17 : 92, 0.92, 1, 0))
  cell(3, 1, () => grass(INK ? 15 : 96, 0.80, 0.8, INK ? 2 : 7))
  // one fern frond growing upward
  cell(0, 1, () => {
    const x = CELL / 2, rows = INK ? 15 : 27
    for (let i = 0; i < rows; i++) {
      const t = i / rows, y = CELL - 10 - t * CELL * 0.90, reach = CELL * 0.44 * Math.sin(Math.PI * Math.min(1, 0.14 + t * 0.90)) ** 0.75
      for (const side of [-1, 1]) {
        // each leaflet is a little feather of its own
        const angle = side * (1.85 + 0.25 * t), l = reach * rnd(0.92, 1.06)
        strand(x, y, angle, -side * 0.35, l, INK ? 15 : 9, 0.16, 0.5, 0.3)
        const teeth = INK ? 0 : Math.round(l / 9)
        for (let k = 1; k < teeth; k++) {
          const f = k / teeth, px = x + Math.sin(angle - side * 0.17 * f) * l * f, py = y + Math.cos(angle - side * 0.17 * f) * l * f
          for (const s2 of [-1, 1]) strand(px, py, angle + s2 * 0.95, 0, 17 * (1.05 - f * 0.7), 8, 0.22 + 0.25 * f, 0.42 + 0.3 * f, 0.4)
        }
      }
    }
    mark(x, CELL, x, CELL * 0.10, 5, 0.24)
  })
  // a round spray of small leaves
  cell(1, 1, () => {
    const leaves = Math.round(560 * (INK ? 0.45 : 1))
    for (let i = 0; i < leaves; i++) {
      const u = i / leaves, r = Math.sqrt(1 - u) * CELL * 0.43 * rnd(0.80, 1.06), a = i * 2.39996
      const x = CELL / 2 + Math.cos(a) * r, y = CELL / 2 + Math.sin(a) * r, turn = rnd(0, 6.28), tone = 0.10 + 0.40 * (1 - u) + rnd(-0.08, 0.2)
      strand(x, y, turn, rnd(-0.7, 0.7), rnd(24, 38), rnd(10, 16) * (INK ? 1.3 : 1), tone, tone + 0.25, 0.4)
    }
  })
  // short springy moss with a few spore stalks
  cell(2, 1, () => {
    const count = INK ? 14 : 150
    for (let i = 0; i < count; i++) {
      const u = i / count, x = CELL * (0.5 + (rnd() - 0.5) * 0.72), hill = Math.sqrt(Math.max(0, 1 - ((x / CELL - 0.5) / 0.44) ** 2)), lean = (x / CELL - 0.5) * 1.5 + rnd(-0.3, 0.3)
      strand(x, CELL + 4 - u * 0 , Math.PI - lean * 0.4, -lean * 0.8, CELL * (0.30 + 0.52 * hill) * rnd(0.6, 1), (INK ? 17 : 9) * rnd(0.7, 1.2), 0.03 + 0.10 * u, 0.36 + 0.32 * u + rnd(-0.12, 0.14), 0.5)
    }
  })

  const pixels = g.getImageData(0, 0, canvas.width, canvas.height)
  const d = pixels.data
  if (!INK) {
    // a hanging lock grows out of the moss above it: its first strands start as thinly as the last ones end
    const left = LEAF.fur[0] * canvas.width, top = Math.round(CELL * (1 - LEAF_TOP)), deep = Math.round(CELL * LEAF_TOP * 0.42)
    const cover = (x: number, y: number) => (y * canvas.width + left + x) * 4 + 3, whole = d.slice(0, canvas.width * CELL * 4)
    for (let y = 0; y < top + deep; y++) for (let x = 0; x < CELL; x++) {
      const t = Math.max(0, y - top) / deep, end = whole[cover(CELL - 1 - x, Math.round((CELL - 1) * (1 - LEAF_TOP * 0.62 * t)))] / 255
      d[cover(x, y)] *= end + (1 - end) * Math.max(0, t * 5 - 4)
    }
  }
  // spread the paint under the outline, so shrinking the picture never pulls in black
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] === 0) {
    d[i] = d[i + 2] = 90
    d[i + 1] = 0
  }
  g.putImageData(pixels, 0, 0)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = NoColorSpace
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.magFilter = LinearFilter
  texture.minFilter = LinearMipmapLinearFilter
  texture.anisotropy = 4
  return texture
}

/** Reads a leaf (tone, seed or flower, cover) so that it neither thins out nor vanishes with distance. */
export const LEAF_GLSL = /* glsl */`
  uniform sampler2D leafMap;
  vec3 leaf(vec2 uv) {
    const vec2 TEXELS = vec2(${CELL * COLUMNS}., ${CELL * ROWS}.);
    vec2 dx = dFdx(uv) * TEXELS, dy = dFdy(uv) * TEXELS;
    float shrink = clamp(.5 * log2(max(dot(dx, dx), dot(dy, dy))), 0., 7.);
    vec4 t = texture2D(leafMap, uv);
    float a = t.a * (1. + shrink * .32);
    return vec3(t.r, t.g, clamp((a - .42) / max(fwidth(a), .04) + .5, 0., 1.));
  }
  /** Where the player is seen: middle in pixels, distance, and how wide a gap to keep open. */
  uniform vec4 hero;
  /** Lets what stands right in front of the lens dissolve, and what stands between it and the player. */
  float clearOfLens(float seen, float from, float to) {
    float open = seen < hero.z ? smoothstep(.45, 1., distance(gl_FragCoord.xy, hero.xy) / hero.w) : 1.;
    open *= smoothstep(from, to, seen);
    // a pixel can only be covered in quarters, so a little grain hides the steps
    float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
    return clamp(open + (grain - .5) * .22 * step(open, .99), 0., 1.) * step(.08, open);
  }`
