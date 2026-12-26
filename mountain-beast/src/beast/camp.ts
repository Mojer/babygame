import { Color, DoubleSide, Group, Mesh, MeshLambertMaterial, Quaternion, Vector3 } from 'three'
import { Form } from '../look/forms'
import { CAMP, JOINTS, SUMMIT, boneIndex } from './field'
import type { BeastMotion } from './motion'
import type { Anchor, BeastSurface } from './surface'

const paint = (r: number, g: number, b: number): Color => new Color(r, g, b)
const UP = new Vector3(0, 1, 0)

/** Someone lives on the beast's back: a hut to rest beside, and its keeper, who shows the way with a trident. */
export class Camp {
  readonly group = new Group()
  private readonly hut: Resident
  private readonly keeper: Resident
  private readonly arm: Mesh
  private readonly head: Mesh
  private readonly spine: number
  private turn = 0
  private raised = 0
  private time = 0

  constructor(private readonly motion: BeastMotion, private readonly surface: BeastSurface) {
    const { hut, keeper } = CAMP!, k = motion.scale
    const settle = (at: readonly number[]): Resident => {
      const group = new Group(), anchor = surface.anchorAtBind(new Vector3(at[0], at[1], at[2]).multiplyScalar(k))
      this.group.add(group)
      return { group, anchor }
    }
    this.spine = boneIndex('hips')
    const skin = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide })
    const solid = (form: Form): Mesh => {
      const mesh = new Mesh(form.build().toNonIndexed(), skin)
      mesh.geometry.computeVertexNormals()
      mesh.castShadow = mesh.receiveShadow = true
      return mesh
    }
    this.hut = settle(hut)
    this.hut.group.add(solid(hutForm()))
    this.keeper = settle(keeper)
    this.arm = solid(armForm())
    this.arm.position.set(0.46, 1.62, 0.05)
    this.head = solid(headForm())
    this.head.position.set(0, 2.02, 0)
    this.keeper.group.add(solid(robeForm()), this.arm, this.head)
  }

  update(dt: number, visitor: Vector3): void {
    this.time += dt
    const bone = this.motion.world[this.spine], body = new Quaternion().setFromRotationMatrix(bone)
    this.surface.point(this.hut.anchor, this.hut.group.position)
    this.hut.group.quaternion.copy(body).multiply(new Quaternion().setFromAxisAngle(UP, 1.05))

    const { group, anchor } = this.keeper
    this.surface.point(anchor, group.position)
    // toward the tip of the horn, in the frame of the back
    const away = new Vector3(SUMMIT[0] - JOINTS.hips[0], 0, SUMMIT[2] - JOINTS.hips[2])
    const horn = Math.atan2(away.x, away.z)
    const to = visitor.clone().sub(group.position), near = to.length() < 30 && Math.abs(to.y) < 12
    to.applyQuaternion(body.clone().invert())
    const wanted = near ? Math.atan2(to.x, to.z) : horn
    const gap = Math.atan2(Math.sin(wanted - this.turn), Math.cos(wanted - this.turn)), ease = 1 - Math.exp(-2.2 * dt)
    // the head looks round first, the body follows about half the way
    this.turn += gap * ease
    this.raised += ((near ? 1 : 0) - this.raised) * ease
    group.quaternion.copy(body).multiply(new Quaternion().setFromAxisAngle(UP, horn + (this.turn - horn) * 0.45))
    this.head.rotation.set(0.05 * Math.sin(this.time * 0.8), (this.turn - horn) * 0.55, 0.03 * Math.sin(this.time * 0.5))
    // at rest the trident stands on the ground; to a visitor it points up along the way to the horn
    this.arm.quaternion.setFromAxisAngle(UP, -(this.turn - horn) * 0.45 * this.raised).multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), 1.02 * this.raised + 0.03 * Math.sin(this.time * 1.3)))
  }

  get keeperAt(): Vector3 {
    return this.keeper.group.position
  }
}

interface Resident { group: Group; anchor: Anchor }

const CLAY = paint(0.56, 0.34, 0.19), CLAY_LIT = paint(0.68, 0.45, 0.27), WOOD = paint(0.17, 0.095, 0.05), WOOD_LIT = paint(0.34, 0.20, 0.105), GLOW = paint(2.6, 1.45, 0.42)
const THATCH = paint(0.24, 0.17, 0.065), THATCH_LIT = paint(0.56, 0.43, 0.185), STONE = paint(0.30, 0.22, 0.155), STONE_LIT = paint(0.50, 0.385, 0.27)

/** Mud walls on a stone foot, a thatched roof, and the window with its cross just as it was drawn. Its front looks along +z. */
const hutForm = (): Form => {
  const f = new Form(), w = 1.95, d = 1.65, h = 2.35
  const ring = (y: number, s: number) => [[-w * s, y, -d * s], [w * s, y, -d * s], [w * s, y, d * s], [-w * s, y, d * s]]
  f.block([...ring(-1.6, 1.12), ...ring(0.28, 1.09)], STONE, STONE_LIT)
  f.block([...ring(0.28, 1), ...ring(h, 0.90)], CLAY, CLAY_LIT)
  // door on the front, window on either side wall and one beside the door
  f.box(-0.72, 0.28, d * 0.965, 0.92, 1.62, 0.12, WOOD, WOOD_LIT)
  for (let i = 0; i < 4; i++) f.box(-1.06 + i * 0.225, 0.32, d * 0.965 + 0.05, 0.20, 1.52, 0.07, i % 2 ? WOOD_LIT : WOOD)
  const window = (x: number, y: number, z: number, side: boolean) => {
    const s = 0.72, box = (a: number, b: number, aw: number, bh: number, thick: number, c: Color) => (side ? f.box(x, y + b, z + a, thick, bh, aw, c) : f.box(x + a, y + b, z, aw, bh, thick, c))
    box(0, 0, s, s, 0.10, GLOW)
    for (const e of [-1, 0, 1]) {
      box(e * s * 0.5, -0.04, 0.085, s + 0.08, 0.22, WOOD_LIT)
      box(0, s * 0.5 + e * s * 0.5 - 0.04, s + 0.16, 0.085, 0.22, WOOD_LIT)
    }
  }
  window(0.82, 1.12, d * 0.955, false)
  window(w * 0.955, 1.12, 0, true)
  window(-w * 0.955, 1.12, 0, true)
  // beams sticking out under the eaves
  for (let i = -2; i <= 2; i++) f.tube([[i * 0.72, h - 0.10, -d - 0.5, 0.075], [i * 0.72, h - 0.10, d + 0.5, 0.075]], 6, WOOD, WOOD_LIT)
  // shaggy layers of palm straw
  for (let l = 0; l < 5; l++) {
    const y = h - 0.18 + l * 0.33, s = 1.36 - l * 0.255, n = 30
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1.3) / n) * Math.PI * 2, drop = 0.10 + 0.17 * (((i * 7 + l * 3) % 5) / 5)
      const p = (a: number, r: number, yy: number) => {
        // a rounded rectangle, like the house below
        const c = Math.cos(a), q = Math.sin(a), m = (Math.abs(c) ** 3.4 + Math.abs(q) ** 3.4) ** (-1 / 3.4)
        return [c * m * w * r, yy, q * m * d * r]
      }
      const out0 = p(a0, s, y - drop), out1 = p(a1, s, y - drop), in1 = p(a1, s - 0.34, y + 0.36), in0 = p(a0, s - 0.34, y + 0.36)
      f.block([out0, out1, [out1[0], out1[1] + 0.06, out1[2]], [out0[0], out0[1] + 0.06, out0[2]], in0, in1, in1, in0], THATCH, THATCH_LIT)
    }
  }
  f.ball(0, h + 1.36, 0, 0.30, 0.20, 0.26, 0, THATCH, THATCH_LIT)
  // a jar and a bench beside the door
  f.tube([[-1.55, -0.3, 2.15, 0.20], [-1.55, 0.10, 2.15, 0.27], [-1.55, 0.36, 2.15, 0.15], [-1.55, 0.45, 2.15, 0.19]], 10, CLAY, CLAY_LIT)
  f.box(0.75, 0.30, 2.12, 1.25, 0.09, 0.40, WOOD_LIT)
  for (const x of [0.25, 1.25]) f.box(x, -0.5, 2.12, 0.10, 0.82, 0.32, WOOD)
  return f
}

const ROBE = paint(0.055, 0.125, 0.145), ROBE_LIT = paint(0.12, 0.27, 0.285), SASH = paint(0.62, 0.21, 0.07), BONE = paint(0.50, 0.40, 0.27), BONE_LIT = paint(0.80, 0.70, 0.52), DARK = paint(0.020, 0.016, 0.018), BRONZE = paint(0.34, 0.185, 0.055), BRONZE_LIT = paint(0.74, 0.46, 0.17)

const robeForm = (): Form => new Form()
  .tube([[0, -0.4, 0, 0.66], [0, 0.25, 0, 0.58], [0, 0.85, 0, 0.44], [0, 1.18, 0, 0.36], [0, 1.55, 0, 0.42], [0, 1.80, 0, 0.30], [0, 1.95, 0, 0.13]], 12, ROBE, ROBE_LIT, true, 0.88)
  .tube([[0, 1.10, 0, 0.40], [0, 1.24, 0, 0.40]], 12, SASH, SASH)
  .tube([[-0.36, 1.68, 0, 0.17], [-0.52, 1.30, 0.06, 0.14], [-0.42, 1.02, 0.24, 0.10]], 8, ROBE_LIT, ROBE)
  .ball(-0.40, 0.98, 0.28, 0.09, 0.09, 0.09, 0, DARK, DARK, 6, 4)

/** A hooded face with lit eyes and two horns, looking along +z. */
const headForm = (): Form => {
  const f = new Form().ball(0, 0.18, -0.03, 0.29, 0.34, 0.30, 0, ROBE, ROBE_LIT, 12, 8).ball(0, 0.14, 0.13, 0.20, 0.23, 0.17, 0, DARK, DARK, 10, 7)
  for (const s of [-1, 1]) {
    f.ball(s * 0.085, 0.17, 0.275, 0.042, 0.030, 0.030, 0, GLOW, GLOW, 6, 4)
    f.tube([[s * 0.17, 0.40, 0, 0.082], [s * 0.34, 0.52, 0, 0.070], [s * 0.42, 0.72, 0.03, 0.050], [s * 0.36, 0.93, 0.07, 0.012]], 8, BONE, BONE_LIT)
  }
  return f
}

/** The arm with the trident, turning about the shoulder. The shaft stands straight up at rest. */
const armForm = (): Form => {
  const f = new Form().tube([[-0.08, 0.05, 0, 0.17], [0.12, -0.30, 0.10, 0.14], [0.20, -0.42, 0.34, 0.10]], 8, ROBE_LIT, ROBE).ball(0.21, -0.42, 0.42, 0.09, 0.09, 0.09, 0, DARK, DARK, 6, 4)
  const x = 0.21, z = 0.44
  f.tube([[x, -1.55, z, 0.034], [x, 1.35, z, 0.034]], 6, WOOD, WOOD_LIT)
  f.tube([[x, 1.30, z, 0.065], [x, 1.42, z, 0.065]], 8, BRONZE, BRONZE_LIT)
  f.tube([[x - 0.30, 1.52, z, 0.034], [x, 1.42, z, 0.042], [x + 0.30, 1.52, z, 0.034]], 6, BRONZE, BRONZE)
  for (const [dx, tall] of [[-0.30, 0.52], [0, 0.72], [0.30, 0.52]]) f.tube([[x + dx, 1.44 + Math.abs(dx) * 0.25, z, 0.036], [x + dx, 1.44 + tall * 0.7, z, 0.042], [x + dx, 1.46 + tall, z, 0.004]], 6, BRONZE, BRONZE_LIT)
  return f
}
