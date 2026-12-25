import { Data3DTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat } from 'three'

const SIZE = 64

/**
 * One tiling block of noise that the hide, grass and sky are all painted from.
 * r: soft clouds, g: flat dabs of random value, b: distance to the seam between dabs, a: fine clouds.
 */
export const noiseTexture = (): Data3DTexture => {
  const data = new Uint8Array(SIZE ** 3 * 4)
  const soft = [lattice(4, 1), lattice(8, 2), lattice(16, 3)], fine = [lattice(16, 4), lattice(32, 5)]
  const cells = 8, points = Array.from({ length: 4 }, (_, i) => randoms(cells ** 3, 10 + i))
  let at = 0
  for (let z = 0; z < SIZE; z++) for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const u = x / SIZE, v = y / SIZE, w = z / SIZE
    const r = soft[0](u, v, w) * 0.57 + soft[1](u, v, w) * 0.29 + soft[2](u, v, w) * 0.14
    const a = fine[0](u, v, w) * 0.6 + fine[1](u, v, w) * 0.4

    const cx = u * cells, cy = v * cells, cz = w * cells
    const ix = Math.floor(cx), iy = Math.floor(cy), iz = Math.floor(cz)
    let first = 9, second = 9, dab = 0
    for (let k = -1; k <= 1; k++) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const c = ((ix + i + cells) % cells) + ((iy + j + cells) % cells) * cells + ((iz + k + cells) % cells) * cells * cells
      const dx = ix + i + points[0][c] - cx, dy = iy + j + points[1][c] - cy, dz = iz + k + points[2][c] - cz
      const d = dx * dx + dy * dy + dz * dz
      if (d < first) {
        second = first
        first = d
        dab = points[3][c]
      } else if (d < second) second = d
    }
    data[at++] = spread(r) * 255
    data[at++] = dab * 255
    data[at++] = Math.min(1, Math.sqrt(second) - Math.sqrt(first)) * 255
    data[at++] = spread(a) * 255
  }
  const texture = new Data3DTexture(data, SIZE, SIZE, SIZE)
  texture.format = RGBAFormat
  texture.wrapS = texture.wrapT = texture.wrapR = RepeatWrapping
  texture.magFilter = LinearFilter
  texture.minFilter = LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.needsUpdate = true
  return texture
}

/** Summed octaves bunch up around the middle; this uses the whole range again. */
const spread = (v: number): number => Math.min(1, Math.max(0, (v - 0.5) * 1.7 + 0.5))

const randoms = (count: number, seed: number): Float32Array => {
  const out = new Float32Array(count)
  let s = seed * 7919 + 1
  for (let i = 0; i < count; i++) {
    s = Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x9e3779b9
    out[i] = ((s ^ (s >>> 13)) >>> 0) / 4294967296
  }
  return out
}

const lattice = (n: number, seed: number) => {
  const values = randoms(n ** 3, seed)
  const at = (x: number, y: number, z: number) => values[(x % n) + (y % n) * n + (z % n) * n * n]
  const ease = (t: number) => t * t * (3 - 2 * t)
  return (u: number, v: number, w: number): number => {
    const x = u * n, y = v * n, z = w * n
    const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z)
    const a = ease(x - i), b = ease(y - j), c = ease(z - k)
    const row = (jj: number, kk: number) => at(i, jj, kk) * (1 - a) + at(i + 1, jj, kk) * a
    const face = (kk: number) => row(j, kk) * (1 - b) + row(j + 1, kk) * b
    return face(k) * (1 - c) + face(k + 1) * c
  }
}
