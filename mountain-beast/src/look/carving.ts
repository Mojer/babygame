import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat } from 'three'

const SIZE = 512, CELL = SIZE / 2

/**
 * Squared spirals cut into stone (雲雷紋), two by two and mirrored so that the lines run on.
 * r, g: slope across and up; b: height, 0 at the bottom of a groove; a: how open to light.
 */
export const carvingTexture = (): DataTexture => {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SIZE
  const g = canvas.getContext('2d', { willReadFrequently: true })!
  g.fillStyle = '#fff'
  g.fillRect(0, 0, SIZE, SIZE)
  g.strokeStyle = '#000'
  g.lineWidth = 19
  g.lineJoin = 'miter'
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    g.save()
    g.translate(i * CELL + CELL / 2, j * CELL + CELL / 2)
    g.scale(i ? -1 : 1, j ? -1 : 1)
    g.translate(-CELL / 2, -CELL / 2)
    g.beginPath()
    const margin = 24, step = 43
    g.moveTo(margin, CELL)
    for (let k = 0; k * step < CELL / 2 - margin; k++) {
      const a = margin + k * step, b = CELL - margin - k * step
      g.lineTo(a, a)
      g.lineTo(b, a)
      g.lineTo(b, b)
      g.lineTo(a + step, b)
    }
    g.stroke()
    g.restore()
  }
  const pixels = g.getImageData(0, 0, SIZE, SIZE).data
  const drawn = Float32Array.from({ length: SIZE * SIZE }, (_, i) => pixels[(SIZE - 1 - Math.floor(i / SIZE)) * SIZE * 4 + (i % SIZE) * 4] / 255)
  const height = blur(blur(drawn, 2), 2), wide = blur(blur(height, 11), 11)
  const at = (x: number, y: number) => height[(y & (SIZE - 1)) * SIZE + (x & (SIZE - 1))]
  const data = new Uint8Array(SIZE * SIZE * 4), byte = (v: number) => Math.round(255 * Math.min(1, Math.max(0, v)))
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const i = y * SIZE + x
    data[i * 4] = byte(0.5 + (at(x + 1, y) - at(x - 1, y)) * 1.5)
    data[i * 4 + 1] = byte(0.5 + (at(x, y + 1) - at(x, y - 1)) * 1.5)
    data[i * 4 + 2] = byte(height[i])
    data[i * 4 + 3] = byte(0.62 + (height[i] - wide[i]) * 0.9)
  }
  const texture = new DataTexture(data, SIZE, SIZE, RGBAFormat)
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.magFilter = LinearFilter
  texture.minFilter = LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.anisotropy = 8
  texture.needsUpdate = true
  return texture
}

/** A tiling box blur, across and then down. */
const blur = (from: Float32Array, reach: number): Float32Array => {
  const pass = (source: Float32Array, step: number, line: number): Float32Array => {
    const out = new Float32Array(source.length)
    for (let l = 0; l < SIZE; l++) for (let i = 0; i < SIZE; i++) {
      let sum = 0
      for (let k = -reach; k <= reach; k++) sum += source[l * line + ((i + k) & (SIZE - 1)) * step]
      out[l * line + i * step] = sum / (reach * 2 + 1)
    }
    return out
  }
  return pass(pass(from, 1, SIZE), SIZE, 1)
}
