import { ClampToEdgeWrapping, DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat } from 'three'
import { download } from '../download'
import brushUrl from '../art/brush.webp'
import mossUrl from '../art/moss.webp'
import skyUrl from '../art/sky.webp'
import stoneUrl from '../art/stone.webp'

/** Pictures made of grey sheets, one per channel here: tiling ones by tools/art/textures.py, the sky by tools/art/sky.mjs. */
export interface Sheets { stone: DataTexture; moss: DataTexture; brush: DataTexture; sky: DataTexture }

export const loadSheets = async (): Promise<Sheets> => {
  const [stone, moss, brush, sky] = await Promise.all([unpack(stoneUrl), unpack(mossUrl), unpack(brushUrl), unpack(skyUrl, 1, 3)])
  sky.wrapT = ClampToEdgeWrapping
  return { stone, moss, brush, sky }
}

const unpack = async (url: string, across = 2, down = 2): Promise<DataTexture> => {
  const image = new Image()
  image.src = URL.createObjectURL(await download(url))
  await image.decode()
  URL.revokeObjectURL(image.src)
  const canvas = document.createElement('canvas')
  canvas.width = image.width
  canvas.height = image.height
  const g = canvas.getContext('2d', { willReadFrequently: true })!
  g.drawImage(image, 0, 0)
  const from = g.getImageData(0, 0, image.width, image.height).data
  const width = image.width / across, height = image.height / down, data = new Uint8Array(width * height * 4)
  for (let channel = 0; channel < across * down; channel++) {
    const left = (channel % across) * width, top = Math.floor(channel / across) * height
    // the picture is painted top down, texture rows run bottom up
    for (let row = 0; row < height; row++) for (let x = 0; x < width; x++) {
      data[((height - 1 - row) * width + x) * 4 + channel] = from[((top + row) * image.width + left + x) * 4]
    }
  }
  const texture = new DataTexture(data, width, height, RGBAFormat)
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.magFilter = LinearFilter
  texture.minFilter = LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.anisotropy = 8
  texture.needsUpdate = true
  return texture
}
