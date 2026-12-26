/**
 * The patchwork coat, traced from the child's drawing this beast comes from: striped = forest,
 * dotted = grass, squared = stone. Outlines are in pixels of that picture (844 x 1280).
 */
import { noise3, smoothstep } from '../sdf'

type Outline = readonly (readonly [number, number])[]

const GRASS: Outline[] = [
  [[497, 556], [565, 505], [569, 580], [508, 624]],
  [[567, 584], [640, 580], [662, 650], [575, 765], [516, 704], [558, 640]],
  [[662, 650], [765, 784], [755, 938], [636, 888], [634, 740]],
  [[508, 842], [497, 1002], [452, 955]],
  [[355, 978], [400, 985], [413, 1060], [398, 1185], [350, 1185]],
  [[482, 1086], [500, 1185], [424, 1185], [440, 1112]],
  [[215, 512], [270, 520], [347, 660], [298, 790], [200, 700]],
]
const STONE: Outline[] = [
  [[347, 655], [380, 672], [386, 800], [298, 790]],
  [[412, 768], [506, 768], [506, 842]],
  [[682, 902], [718, 915], [702, 1075], [698, 1190], [660, 1190], [670, 1000]],
]

/** The page is squarer than the beast: from its columns to metres along the body, stretched so that there is a back to run on. */
const ALONG: readonly (readonly [number, number])[] = [[215, 130], [240, 121], [272, 108], [345, 92], [377, 80], [430, 42], [500, 22], [635, -30], [695, -47], [762, -72], [805, -101]]
const GROUND = 1170, PIXEL = 200 / 1030

const column = (z: number): number => {
  let i = 1
  while (i < ALONG.length - 1 && z < ALONG[i][1]) i++
  const [a, b] = [ALONG[i - 1], ALONG[i]]
  return a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1])
}

/** Pixels inside an outline, negative outside. */
const inside = (outline: Outline, x: number, y: number): number => {
  let gap = Infinity, within = false
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [ax, ay] = outline[j], [bx, by] = outline[i]
    if (by > y !== ay > y && x < ((ax - bx) * (y - by)) / (ay - by) + bx) within = !within
    const ex = bx - ax, ey = by - ay, t = Math.min(1, Math.max(0, ((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey)))
    gap = Math.min(gap, Math.hypot(x - ax - ex * t, y - ay - ey * t))
  }
  return within ? gap : -gap
}

/** Metres inside the nearest patch of grass and of stone, negative outside; everything else is forest. */
export const patches = (x: number, y: number, z: number): { grass: number; stone: number } => {
  // borders wander like the edge of a wood, and a little differently on either flank
  const wander = noise3(x / 11 + 3, y / 11, z / 11) * 2.4 + noise3(x / 4.5, y / 4.5 + 9, z / 4.5) * 0.9
  const px = column(z), py = GROUND - y / PIXEL
  const deepest = (outlines: Outline[]) => Math.max(...outlines.map((o) => inside(o, px, py))) * PIXEL + wander
  return { grass: deepest(GRASS), stone: deepest(STONE) }
}

/** 1 in stone, fading over a metre or so. */
export const stoneAt = (x: number, y: number, z: number): number => smoothstep(-0.7, 0.7, patches(x, y, z).stone)
