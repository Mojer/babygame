import {
  CanvasTexture, CircleGeometry, DirectionalLight, FogExp2, HemisphereLight, Mesh, MeshLambertMaterial, Scene, Vector3,
  type Camera, type Data3DTexture, type Texture,
} from 'three'
import { Sky } from './look/atmosphere'
import { Meadow } from './look/meadow'
import { SUN } from './look/paint'
import type { Sheets } from './look/sheets'
import { Sunlight } from './look/sunlight'

/** Texels along each side of a shadow map; phones get by with fewer. */
const SHADOW_SIZE = matchMedia('(pointer: coarse)').matches ? 2048 : 3072

/** Light, air and ground. */
export class World {
  readonly sun = new Sunlight(0xffd9a0, 4.6)
  private readonly sky: Sky
  private readonly meadow: Meadow

  constructor(scene: Scene, noise: Data3DTexture, sheets: Sheets, leaves: Texture) {
    scene.fog = new FogExp2(0xffffff, 1)
    scene.add(new HemisphereLight(0xc6d2d2, 0x938860, 2.55))
    // light scattered back from the open sky opposite the sun, so the shaded side keeps its form
    const bounce = new DirectionalLight(0xa9bfc9, 0.85)
    bounce.position.set(0.75, 0.45, 0.6)
    scene.add(bounce)

    this.sun.position.copy(SUN)
    this.sun.castShadow = true
    this.sun.shadow.mapSize.set(SHADOW_SIZE, SHADOW_SIZE)
    this.sun.shadow.bias = -0.0004
    this.sun.shadow.normalBias = 0.06
    this.sky = new Sky(noise, sheets.sky)
    this.meadow = new Meadow(noise, sheets, leaves)
    scene.add(this.sun, this.sky.mesh, this.meadow.group)
  }

  /** Keeps the endless parts centred on the viewer and the wide shadow on the beast. */
  follow(dt: number, camera: Camera, player: Vector3, beast: Vector3, reach: number): void {
    this.sky.update(dt, camera.position)
    this.meadow.update(dt, camera.position, camera.getWorldDirection(new Vector3()), player)
    this.sun.shadow.beast.set(beast.x, reach * 0.4, beast.z)
    this.sun.shadow.reach = reach
  }
}

export const blobShadow = (): Mesh => {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const g = canvas.getContext('2d')!
  const fade = g.createRadialGradient(32, 32, 2, 32, 32, 32)
  fade.addColorStop(0, 'rgba(20,28,20,.55)')
  fade.addColorStop(1, 'rgba(20,28,20,0)')
  g.fillStyle = fade
  g.fillRect(0, 0, 64, 64)
  const mesh = new Mesh(
    new CircleGeometry(0.55, 24),
    new MeshLambertMaterial({ map: new CanvasTexture(canvas), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }),
  )
  return mesh
}
