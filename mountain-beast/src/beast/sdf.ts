export type Vec3 = readonly [number, number, number]

export const smin = (a: number, b: number, k: number): number => {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}

export const smoothstep = (a: number, b: number, x: number): number => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export const ellipsoid = (
  x: number, y: number, z: number,
  cx: number, cy: number, cz: number,
  rx: number, ry: number, rz: number,
): number => {
  const px = x - cx, py = y - cy, pz = z - cz
  const k0 = Math.hypot(px / rx, py / ry, pz / rz)
  const k1 = Math.hypot(px / (rx * rx), py / (ry * ry), pz / (rz * rz))
  return k1 < 1e-9 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1
}

export const capsule = (x: number, y: number, z: number, a: Vec3, b: Vec3, ra: number, rb: number): number => {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2]
  const px = x - a[0], py = y - a[1], pz = z - a[2]
  const t = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)))
  return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - (ra + (rb - ra) * t)
}

export const hash = (x: number, y: number, z: number): number => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}

export const noise3 = (x: number, y: number, z: number): number => {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z)
  const fx = x - xi, fy = y - yi, fz = z - zi
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), w = fz * fz * (3 - 2 * fz)
  const layer = (k: number): number => {
    const a = hash(xi, yi, k), b = hash(xi + 1, yi, k)
    const c = hash(xi, yi + 1, k), d = hash(xi + 1, yi + 1, k)
    const p = a + (b - a) * u
    return p + (c + (d - c) * u - p) * v
  }
  const near = layer(zi)
  return (near + (layer(zi + 1) - near) * w) * 2 - 1
}
