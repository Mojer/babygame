/**
 * The desert the horned beast walks through: dunes, oases and cacti, always in the same places.
 * What is drawn and what is walked on both come from here. World metres; the beast circles MIDDLE.
 */
import { hash, smoothstep } from './beast/sdf'

const MIDDLE = [-600, 0] as const, PATH = 600
/** Either side of the beast's path the sand is trodden flat. */
const TRODDEN = 130

export interface Oasis { x: number; z: number; radius: number; seed: number }
export const OASES: readonly Oasis[] = [
  { x: 165, z: 330, radius: 34, seed: 1 }, { x: 250, z: -210, radius: 26, seed: 2 }, { x: -230, z: 830, radius: 30, seed: 3 },
  { x: -420, z: 60, radius: 38, seed: 4 }, { x: -760, z: -930, radius: 34, seed: 5 }, { x: -1420, z: 260, radius: 30, seed: 6 },
]

/** Metres from the edge of an oasis' water, negative in it. */
export const shore = (o: Oasis, x: number, z: number): number => {
  const a = Math.atan2(z - o.z, x - o.x)
  return Math.hypot(x - o.x, z - o.z) - o.radius * (1 + 0.20 * Math.sin(2 * a + o.seed) + 0.10 * Math.sin(3 * a + o.seed * 2.3) + 0.04 * Math.sin(7 * a + o.seed))
}

/** The ground is a grid of triangles, and feet stand on those very triangles. */
export const GRID = { cell: 8, across: 320, x: MIDDLE[0] - 1280, z: MIDDLE[1] - 1280 }

const dune = (x: number, z: number): number => {
  const far = Math.hypot(x - MIDDLE[0], z - MIDDLE[1])
  let open = smoothstep(TRODDEN, TRODDEN + 170, Math.abs(far - PATH)) * (1 - smoothstep(1080, 1240, far))
  for (const o of OASES) open *= smoothstep(o.radius * 1.35, o.radius * 1.35 + 95, Math.hypot(x - o.x, z - o.z))
  if (!open) return 0
  // long crests that wander, steeper on the side away from the wind
  const u = x * 0.0118 + z * 0.0056 + 1.1 * Math.sin(z * 0.0071 + 0.7) + 0.5 * Math.sin(x * 0.0051 - z * 0.0027)
  const wave = Math.sin(u + 0.35 * Math.sin(u)), crest = Math.max(0, 1 - Math.sqrt(wave * wave + 0.006))
  const small = 1 - Math.abs(Math.sin(x * 0.031 - z * 0.043 + 1.4 * Math.sin(z * 0.013)))
  return open * (19 * crest ** 1.5 * (0.7 + 0.3 * Math.sin(x * 0.0043 + z * 0.0061)) + 2.2 * small * small)
}

let heights: Float32Array | undefined
/** Height at every corner of the grid, row by row along z. */
export const groundHeights = (): Float32Array => {
  if (heights) return heights
  const n = GRID.across + 1
  heights = new Float32Array(n * n)
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) heights[j * n + i] = dune(GRID.x + i * GRID.cell, GRID.z + j * GRID.cell)
  return heights
}

export const groundAt = (x: number, z: number): number => {
  const h = groundHeights(), n = GRID.across + 1
  const u = (x - GRID.x) / GRID.cell, v = (z - GRID.z) / GRID.cell, i = Math.floor(u), j = Math.floor(v)
  if (i < 0 || j < 0 || i >= GRID.across || j >= GRID.across) return 0
  const s = u - i, t = v - j, at = j * n + i
  const a = h[at], b = h[at + 1], c = h[at + n], d = h[at + n + 1]
  return s + t < 1 ? a + (b - a) * s + (c - a) * t : d + (c - d) * (1 - s) + (b - d) * (1 - t)
}

export type CactusKind = 'pillar' | 'barrel' | 'paddle' | 'rock'
export interface Cactus { x: number; y: number; z: number; size: number; turn: number; kind: CactusKind; radius: number }

/** One place for a cactus in every square of this side. */
export const PLOT = 21
const plots = new Map<string, Cactus | null>()

export const cactusIn = (i: number, j: number): Cactus | null => {
  const key = `${i},${j}`
  let found = plots.get(key)
  if (found !== undefined) return found
  found = grow(i, j)
  plots.set(key, found)
  return found
}

const grow = (i: number, j: number): Cactus | null => {
  const luck = hash(i, j, 11), x = (i + 0.15 + 0.7 * hash(i, j, 12)) * PLOT, z = (j + 0.15 + 0.7 * hash(i, j, 13)) * PLOT
  const far = Math.hypot(x - MIDDLE[0], z - MIDDLE[1])
  // they stand in loose groups, never where the beast sets its feet or in the water
  const crowd = 0.5 + 0.5 * Math.sin(x * 0.021 + 2 * Math.sin(z * 0.016)) * Math.sin(z * 0.019 + 1.3)
  if (luck > 0.22 + 0.62 * crowd || Math.abs(far - PATH) < 64 || far > 1300) return null
  if (OASES.some((o) => shore(o, x, z) < 14)) return null
  const size = hash(i, j, 14), pick = hash(i, j, 15)
  const kind: CactusKind = pick < 0.46 ? 'pillar' : pick < 0.66 ? 'barrel' : pick < 0.84 ? 'paddle' : 'rock'
  const scale = { pillar: 5 + 5.5 * size * size, barrel: 0.8 + 0.7 * size, paddle: 1.5 + 1.3 * size, rock: 0.7 + 1.9 * size * size }[kind]
  const radius = { pillar: 0.42, barrel: 0.62, paddle: 0.55, rock: 0.85 }[kind] * (kind === 'pillar' ? 0.55 + scale * 0.055 : scale) + 0.3
  return { x, y: groundAt(x, z), z, size: scale, turn: hash(i, j, 16) * 6.283, kind, radius }
}

/** The trunks of the palms round an oasis stand in the way as well. */
export interface Palm { x: number; z: number; height: number; turn: number }
export const palmsOf = (o: Oasis): Palm[] => {
  const out: Palm[] = []
  for (let k = 0; out.length < o.radius * 0.95 && k < 400; k++) {
    const a = hash(k, o.seed, 21) * 6.283, r = o.radius * (0.85 + 0.95 * hash(k, o.seed, 22) ** 1.5)
    const x = o.x + Math.cos(a) * r, z = o.z + Math.sin(a) * r, dry = shore(o, x, z)
    if (dry < 1.6 || dry > 18 || out.some((p) => Math.hypot(p.x - x, p.z - z) < 3.4)) continue
    out.push({ x, z, height: 7.5 + 6.5 * hash(k, o.seed, 23), turn: hash(k, o.seed, 24) * 6.283 })
  }
  return out
}
const palms = OASES.map(palmsOf)

/** Slides a walker round whatever stands in the way. */
export const keepClear = (p: { x: number; y: number; z: number }): void => {
  const push = (x: number, z: number, radius: number) => {
    const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz)
    if (d >= radius) return
    p.x = x + (d > 1e-4 ? dx / d : 1) * radius
    p.z = z + (d > 1e-4 ? dz / d : 0) * radius
  }
  const i = Math.floor(p.x / PLOT), j = Math.floor(p.z / PLOT)
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
    const c = cactusIn(i + a, j + b)
    if (c && p.y < c.y + c.size) push(c.x, c.z, c.radius)
  }
  OASES.forEach((o, k) => {
    if (Math.hypot(p.x - o.x, p.z - o.z) < o.radius * 2.2) for (const t of palms[k]) push(t.x, t.z, 0.6)
  })
}

const float = (n: number): string => n.toFixed(4)
/** Metres from the nearest water, for shaders. */
export const SHORE = /* glsl */`
  const vec4 OASES[${OASES.length}] = vec4[${OASES.length}](${OASES.map((o) => `vec4(${[o.x, o.z, o.radius, o.seed].map(float).join(', ')})`).join(', ')});
  float shoreAt(vec2 p) {
    float best = 1e4;
    for (int i = 0; i < ${OASES.length}; i++) {
      vec4 o = OASES[i]; vec2 d = p - o.xy; float r = length(d);
      if (r > o.z * 3.) { best = min(best, r - o.z); continue; }
      float a = atan(d.y, d.x);
      best = min(best, r - o.z * (1. + .20 * sin(2. * a + o.w) + .10 * sin(3. * a + o.w * 2.3) + .04 * sin(7. * a + o.w)));
    }
    return best;
  }`
