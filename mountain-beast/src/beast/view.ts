import { Bone, Group, Matrix4, Skeleton, SkinnedMesh, Vector3, type Data3DTexture, type Texture } from 'three'
import { carvingTexture } from '../look/carving'
import type { Sheets } from '../look/sheets'
import { Camp } from './camp'
import { Eye } from './eye'
import { Grove } from './grove'
import { hideMaterial } from './hide'
import { BONE_COUNT, CAMP, EYE, JOINTS, boneIndex } from './field'
import type { BeastMotion } from './motion'
import type { Anchor, BeastSurface } from './surface'
import type { Forest } from './trees'
import { Undergrowth } from './undergrowth'

const HEAD = new Vector3(...JOINTS.head), FAR_OFF = new Vector3(0, -1e6, 0)

export class BeastView {
  readonly group = new Group()
  readonly skinMesh: SkinnedMesh
  private readonly bones = Array.from({ length: BONE_COUNT }, () => new Bone())
  private readonly eyes: { eye: Eye; offset: Vector3 }[]
  private time = 0
  private readonly grove: Grove
  private readonly undergrowth: Undergrowth
  readonly camp?: Camp

  constructor(private readonly motion: BeastMotion, surface: BeastSurface, forest: Forest, noise: Data3DTexture, sheets: Sheets, leaves: Texture) {
    const skeleton = new Skeleton(this.bones, this.bones.map(() => new Matrix4()))
    const scale = motion.scale

    this.skinMesh = new SkinnedMesh(surface.geometry, hideMaterial(noise, sheets, carvingTexture(), scale))
    this.skinMesh.bind(skeleton, new Matrix4())
    this.skinMesh.frustumCulled = false
    this.skinMesh.castShadow = this.skinMesh.receiveShadow = true
    this.grove = new Grove(surface, forest, skeleton, noise, leaves)
    this.undergrowth = new Undergrowth(surface, skeleton, noise, leaves)
    this.group.add(this.skinMesh, this.grove.group, this.undergrowth.group)

    this.eyes = [1, -1].map((side) => {
      const eye = new Eye(side, scale, noise, sheets.stone)
      this.group.add(eye.mesh)
      return { eye, offset: new Vector3(EYE.at[0] * side, EYE.at[1], EYE.at[2]).sub(HEAD).multiplyScalar(scale) }
    })
    if (CAMP) {
      this.camp = new Camp(motion, surface)
      this.group.add(this.camp.group)
    }
    this.sync()
  }

  /** Copies the simulation's bone transforms to the GPU skeleton. `near` is the skin the player is closest to. */
  sync(dt = 0, near: Anchor | null = null, visitor = FAR_OFF): void {
    const s = this.motion.skin
    this.bones.forEach((bone, i) => {
      const m = i * 12
      bone.matrixWorld.set(
        s[m], s[m + 1], s[m + 2], s[m + 3], s[m + 4], s[m + 5], s[m + 6], s[m + 7],
        s[m + 8], s[m + 9], s[m + 10], s[m + 11], 0, 0, 0, 1,
      )
    })
    this.grove.update(dt)
    this.undergrowth.update(dt, near)
    this.time += dt
    this.camp?.update(dt, visitor)
    const head = this.motion.world[boneIndex('head')]
    for (const { eye, offset } of this.eyes) {
      eye.update(this.time)
      eye.mesh.matrix.copy(head).multiply(new Matrix4().makeTranslation(offset.x, offset.y, offset.z))
    }
  }
}
