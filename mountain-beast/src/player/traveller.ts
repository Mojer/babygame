import {
  Bone, BufferAttribute, BufferGeometry, Group, Matrix4, Mesh, MeshDepthMaterial, MeshLambertMaterial, RGBADepthPacking, Skeleton, SkinnedMesh, Vector3,
  type Data3DTexture, type IUniform, type WebGLProgramParametersWithUniforms,
} from 'three'
import { unpack } from '../beast/shape'
import { BACKLIGHT, NOISE } from '../look/paint'
import { INK } from '../look/style'
import { twoBone, type Avatar, type Limb } from './avatar'
import { ARM_DIR, FIGURE_BONES, FIGURE_PARTS, LEG_DIR, REST, SHIN, THIGH, type FigureShape } from './body'
import { COLUMNS, ROWS } from './cape'

const v3 = (x = 0, y = 0, z = 0): Vector3 => new Vector3(x, y, z)
const FINE = 5, WIDE = (COLUMNS - 1) * FINE + 1, LONG = (ROWS - 1) * FINE + 1

/** A frame whose y axis runs along the bone, turned so that x leans toward `hint`. */
const frame = (origin: Vector3, along: Vector3, hint: Vector3, out = new Matrix4()): Matrix4 => {
  const y = along.clone().normalize(), x = hint.clone().addScaledVector(y, -hint.dot(y)).normalize()
  return out.makeBasis(x, y, v3().crossVectors(x, y)).setPosition(origin)
}

/** The traveller and cape as they are drawn, hung on the joints that `Avatar` moves. */
export class Traveller {
  readonly group = new Group()
  private readonly bones = Array.from({ length: FIGURE_BONES }, () => new Bone())
  private readonly rest: Matrix4[]
  private readonly glow: IUniform<number> = { value: 1 }
  /** How many times wider than at rest the cape is held. */
  private readonly unfold: IUniform<number> = { value: 1 }
  private readonly cloth: Mesh
  private readonly points = new Float32Array(WIDE * LONG * 3)

  constructor(private readonly avatar: Avatar, buffer: ArrayBuffer, noise: Data3DTexture) {
    const shape = unpack<FigureShape>(FIGURE_PARTS, buffer)
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(shape.position, 3))
    g.setAttribute('skinIndex', new BufferAttribute(shape.skinIndex, 4))
    g.setAttribute('skinWeight', new BufferAttribute(shape.skinWeight, 4, true))
    g.setAttribute('tint', new BufferAttribute(shape.tint, 4, true))
    g.setAttribute('open', new BufferAttribute(shape.open, 1, true))
    g.setIndex(new BufferAttribute(shape.index, 1))
    g.computeVertexNormals()
    const uniforms = { noiseMap: { value: noise }, glow: this.glow, unfold: this.unfold }

    for (const bone of this.bones) bone.matrixAutoUpdate = bone.matrixWorldAutoUpdate = false
    this.rest = this.restFrames().map((m) => m.invert())
    const body = new SkinnedMesh(g, clothMaterial(uniforms, BODY_VERTEX, BODY_PAINT, 'body'))
    body.bind(new Skeleton(this.bones, this.bones.map(() => new Matrix4())), new Matrix4())

    this.cloth = new Mesh(capeGeometry(this.points), clothMaterial(uniforms, CAPE_VERTEX, CAPE_PAINT, 'cape'))
    this.cloth.customDepthMaterial = capeShadow(uniforms)
    for (const mesh of [body, this.cloth]) {
      mesh.frustumCulled = false
      mesh.castShadow = mesh.receiveShadow = true
      this.group.add(mesh)
    }
  }

  draw(): void {
    const a = this.avatar
    a.solve()
    this.pose(a)
    this.drape(a)
    const p = a.player
    const flicker = p.stamina < 25 ? 0.5 + 0.5 * Math.sin(a.time * 14) : 1
    this.unfold.value = 1 + 1.5 * a.cape.open
    this.glow.value = (0.05 + (p.stamina / 100) * (p.bracing ? 1.7 : 0.9)) * flicker
  }

  private pose(a: Avatar): void {
    const { player: p, up, right, forward } = a, climbing = p.climbing
    const spine = v3().subVectors(a.chest, a.pelvis)
    const put = (bone: number, live: Matrix4) => this.bones[bone].matrixWorld.multiplyMatrices(live, this.rest[bone])
    put(0, frame(a.pelvis, spine, right))
    put(1, frame(a.chest, spine.clone().normalize().add(up), right))
    // the climber watches the next hold, the walker the way ahead
    const gaze = up.clone().addScaledVector(forward, climbing ? -0.42 : p.gliding ? -0.25 : 0.05)
    put(2, frame(a.head, gaze, right))
    a.limbs.forEach((limb, i) => {
      const at = 3 + i * 3
      let { tip, joint } = limb
      if (!limb.hand) {
        // while climbing the toes meet the rock, so the ankle stays off it
        const ankle = climbing ? tip.clone().addScaledVector(p.normal, 0.085 * (1 - a.swing)) : tip.clone()
        joint = v3()
        twoBone(limb.root, ankle, THIGH, SHIN, limb.pole.clone(), joint)
        tip = ankle
      }
      const upper = v3().subVectors(joint, limb.root), lower = v3().subVectors(tip, joint)
      put(at, frame(limb.root, upper, limb.pole))
      put(at + 1, frame(joint, lower, limb.pole))
      put(at + 2, limb.hand ? this.hand(a, limb, lower, tip) : this.foot(a, lower, tip))
    })
  }

  private hand(a: Avatar, limb: Limb, forearm: Vector3, wrist: Vector3): Matrix4 {
    const { player: p, up, right } = a
    // open on the rock with the fingers up, otherwise loose at the end of the arm
    if (p.climbing) return frame(wrist, up.clone().addScaledVector(right, limb.side * 0.22), p.normal.clone().negate())
    return frame(wrist, forearm, right.clone().multiplyScalar(-limb.side).addScaledVector(up, p.gliding ? -2 : 0))
  }

  private foot(a: Avatar, shin: Vector3, ankle: Vector3): Matrix4 {
    const { player: p, up, right, forward } = a
    const leg = shin.clone().normalize().negate()
    const tall = p.mode === 'air' ? leg.addScaledVector(forward, 0.75) : p.climbing ? up.clone().addScaledVector(p.normal, -0.25).lerp(leg, a.swing) : p.normal.clone().lerp(leg, 0.35)
    return frame(ankle, tall, right)
  }

  /** The same frames in the pose the body was sculpted in, where x is right, y up and z back. */
  private restFrames(): Matrix4[] {
    const of = (p: readonly number[], side = 1) => v3(p[0] * side, p[1], p[2])
    const X = v3(1), Y = v3(0, 1), frames = [frame(of(REST.pelvis), Y, X), frame(of(REST.chest), Y, X), frame(of(REST.head), v3(0, 1, -0.05), X)]
    for (const side of [1, -1]) {
      const arm = of(ARM_DIR, side), pole = v3(side, -0.9, 0.4)
      frames.push(frame(of(REST.shoulder, side), arm, pole), frame(of(REST.elbow, side), arm, pole), frame(of(REST.wrist, side), arm, v3(-0.6 * side, -0.8)))
    }
    for (const side of [1, -1]) {
      const leg = of(LEG_DIR, side), pole = v3(side * 0.1, 0, -1)
      frames.push(frame(of(REST.hip, side), leg, pole), frame(of(REST.knee, side), leg, pole), frame(of(REST.ankle, side), Y, X))
    }
    return frames
  }

  /** Smooths the simulated net into fine cloth and gives it the pleats the net is too coarse for. */
  private drape(a: Avatar): void {
    const { now, open } = a.cape, origin = now[0], out = this.points
    const rows = new Float64Array(ROWS * WIDE * 3)
    for (let r = 0; r < ROWS; r++) for (let i = 0; i < WIDE; i++) {
      const c = Math.min(COLUMNS - 2, Math.floor(i / FINE)), w = spline(i / FINE - c)
      const p = [Math.max(0, c - 1), c, c + 1, Math.min(COLUMNS - 1, c + 2)].map((k) => now[r * COLUMNS + k])
      const at = (r * WIDE + i) * 3
      rows[at] = w[0] * p[0].x + w[1] * p[1].x + w[2] * p[2].x + w[3] * p[3].x - origin.x
      rows[at + 1] = w[0] * p[0].y + w[1] * p[1].y + w[2] * p[2].y + w[3] * p[3].y - origin.y
      rows[at + 2] = w[0] * p[0].z + w[1] * p[1].z + w[2] * p[2].z + w[3] * p[3].z - origin.z
    }
    for (let j = 0; j < LONG; j++) {
      const r = Math.min(ROWS - 2, Math.floor(j / FINE)), w = spline(j / FINE - r)
      const k = [Math.max(0, r - 1), r, r + 1, Math.min(ROWS - 1, r + 2)].map((n) => n * WIDE * 3)
      for (let i = 0; i < WIDE * 3; i++) out[j * WIDE * 3 + i] = w[0] * rows[k[0] + i] + w[1] * rows[k[1] + i] + w[2] * rows[k[2] + i] + w[3] * rows[k[3] + i]
    }
    const g = this.cloth.geometry
    this.cloth.position.copy(origin)
    g.computeVertexNormals()
    const normal = g.attributes.normal as BufferAttribute
    const depth = 0.030 * (1 - 0.85 * open)
    for (let j = 0; j < LONG; j++) for (let i = 0; i < WIDE; i++) {
      const u = i / (WIDE - 1) - 0.5, v = j / (LONG - 1), n = j * WIDE + i
      const pleat = depth * (0.12 + 0.88 * v) * (Math.sin(u * 34 + 1.4 * Math.sin(v * 4 + u * 5)) + 0.45 * Math.sin(u * 61 + 2 + v * 3))
      out[n * 3] += normal.getX(n) * pleat
      out[n * 3 + 1] += normal.getY(n) * pleat
      out[n * 3 + 2] += normal.getZ(n) * pleat
    }
    g.computeVertexNormals()
    g.attributes.position.needsUpdate = true
  }
}

const spline = (t: number): number[] => [
  0.5 * (-t + 2 * t * t - t * t * t), 0.5 * (2 - 5 * t * t + 3 * t * t * t), 0.5 * (t + 4 * t * t - 3 * t * t * t), 0.5 * (t * t * t - t * t),
]

const capeGeometry = (points: Float32Array): BufferGeometry => {
  const g = new BufferGeometry(), uv = new Float32Array(WIDE * LONG * 2), index: number[] = []
  for (let j = 0; j < LONG; j++) for (let i = 0; i < WIDE; i++) {
    uv.set([i / (WIDE - 1), j / (LONG - 1)], (j * WIDE + i) * 2)
    if (i && j) {
      const d = j * WIDE + i
      index.push(d - WIDE - 1, d - 1, d - WIDE, d - WIDE, d - 1, d)
    }
  }
  g.setAttribute('position', new BufferAttribute(points, 3))
  g.setAttribute('uv', new BufferAttribute(uv, 2))
  g.setIndex(index)
  return g
}

const BODY_VERTEX = {
  declare: 'attribute vec4 tint; attribute float open; varying vec4 vTint; varying float vOpen; varying vec3 vCloth;',
  set: 'vTint = tint * tint; vOpen = open; vCloth = position;',
}
const CAPE_VERTEX = { declare: 'varying vec2 vWeave;', set: 'vWeave = uv;' }

const BODY_PAINT = /* glsl */`
  vec3 local = vTint.rgb; float shine = vTint.a, sheer = 0.;
  vec4 worn = texture(noiseMap, vCloth * 2.3), thread = texture(noiseMap, vCloth * vec3(26., 9., 26.));
  local *= (.78 + .44 * worn.r) * (.90 + .20 * thread.a);
  float sky = vOpen;`

/** A frayed hem, two lines of trim, and a crest between the shoulders: antlers holding the sun, in a ring. */
const CAPE_SHAPE = /* glsl */`
  float tine(vec2 p, vec2 a, vec2 b, float ra, float rb) {
    vec2 e = b - a;
    float t = clamp(dot(p - a, e) / dot(e, e), 0., 1.);
    return length(p - a - e * t) - mix(ra, rb, t);
  }
  // metres from the middle, y down
  float crest(vec2 p) {
    float r = length(p), d = min(abs(r - .140) - .0062, abs(r - .124) - .0022);
    d = min(d, length(p - vec2(0., -.038)) - .023);
    p.x = abs(p.x);
    d = min(d, tine(p, vec2(.008, .072), vec2(.040, .050), .0090, .0085));
    d = min(d, tine(p, vec2(.040, .050), vec2(.066, .010), .0085, .0074));
    d = min(d, tine(p, vec2(.066, .010), vec2(.073, -.038), .0074, .0058));
    d = min(d, tine(p, vec2(.073, -.038), vec2(.050, -.088), .0058, .0020));
    d = min(d, tine(p, vec2(.050, .038), vec2(.094, .042), .0062, .0020));
    d = min(d, tine(p, vec2(.066, .008), vec2(.030, .004), .0060, .0020));
    d = min(d, tine(p, vec2(.071, -.022), vec2(.103, -.040), .0054, .0018));
    return min(d, (p.x * 1.7 + abs(p.y - .084) - .031) * .5);
  }
  float hem(vec2 w) { return .985 - .018 * texture(noiseMap, vec3(w.x * 3.1, .2, .4)).r - .020 * pow(texture(noiseMap, vec3(w.x * 13., .7, .1)).g, 2.); }`
const CAPE_PAINT = /* glsl */`
  vec2 w = vWeave;
  if (w.y > hem(w)) discard;
  float sheer = .85, sky = 1., shine = 0.;
  vec4 worn = texture(noiseMap, vec3(w * vec2(1.3, 2.1), .3)), thread = texture(noiseMap, vec3(w * vec2(38., 9.), .6));
  vec3 local = mix(vec3(.400, .046, .026), vec3(.250, .030, .022), smoothstep(.35, .75, worn.r * .7 + w.y * .35));
  local *= .90 + .20 * thread.a;
  local = mix(local, vec3(.115, .070, .045), smoothstep(.80, 1.02, w.y + (worn.g - .5) * .16) * .55);
  // trim: two lines with a running fret between them
  float cellAt = w.x * 17., inCell = fract(cellAt), tall = (w.y - .845) / .058;
  float line = step(abs(tall + .14), .07) + step(abs(tall - 1.14), .07);
  float fret = step(abs(tall - .5), .5) * max(max(step(abs(inCell - .14), .10), step(abs(tall - .92), .13) * step(inCell, .84)), max(step(abs(inCell - .74), .10) * step(.34, tall), step(abs(tall - .40), .12) * step(.42, inCell) * step(inCell, .84)));
  // in metres, so the ring stays round on a cape that widens downward and opens in flight
  float away = crest(vec2((w.x - .5) * mix(.372, .744, w.y) * unfold, w.y - .37)) + (thread.r - .5) * .003;
  float soft = max(fwidth(away), .0012), mark = 1. - smoothstep(-soft, soft, away);
  float thin = smoothstep(.10, .45, worn.b * .6 + thread.a * .4);
  local = mix(local, vec3(.560, .400, .190), clamp(line + fret + mark, 0., 1.) * (.55 + .45 * thin) * .92);`

const MIST_FINISH = /* glsl */`
  reflectedLight.indirectDiffuse *= mix(vec3(.24, .28, .34), vec3(1.), sky);
  reflectedLight.directDiffuse += backlight(normal, normalize(vViewPosition), .35) * mix(vec3(1.), local * 3., .6);
  totalEmissiveRadiance += vec3(1., .52, .14) * shine * shine * glow * .62;`

/** Any colour laid down as a wash: thin in the light, pooled in the shade. */
const INK_FINISH = /* glsl */`
  float lit = dot(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse * mix(.4, 1., sky), vec3(.33)) / max(dot(local, vec3(.33)), .02);
  float dark = 1. - smoothstep(.12, .95, lit);
  vec3 hue = clamp(pow(local, vec3(.45)), .05, .93);
  vec3 painted = PAPER * exp(log(hue / PAPER) * mix(.55, 1.45, dark));
  painted = mix(painted, vec3(.96, .72, .28), shine * clamp(glow, 0., 1.) * .75);
  gl_FragColor = vec4(painted, 1.);`

const clothMaterial = (uniforms: Record<string, IUniform>, vertex: { declare: string; set: string }, paint: string, key: string): MeshLambertMaterial => {
  const material = new MeshLambertMaterial({ side: 2 })
  if (INK) material.defines = { PAINTED: '' }
  material.customProgramCacheKey = () => key
  material.onBeforeCompile = (shader: WebGLProgramParametersWithUniforms) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${vertex.declare}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${vertex.set}`)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${vertex.declare.replace(/attribute[^;]*;/g, '')} uniform float glow, unfold; ${NOISE}${key === 'cape' ? CAPE_SHAPE : ''}`)
      // thin cloth lets some of the sun through to the side away from it
      .replace('#include <lights_lambert_pars_fragment>', `#include <lights_lambert_pars_fragment>
        ${BACKLIGHT}
        float sheerCloth;
        void RE_Direct_Cloth(const in IncidentLight light, const in vec3 at, const in vec3 n, const in vec3 view, const in vec3 coat, const in LambertMaterial m, inout ReflectedLight r) {
          float d = dot(n, light.direction);
          r.directDiffuse += (saturate(d) * m.diffuseColor + saturate(-d) * sheerCloth * m.diffuseColor * vec3(1.5, 1.1, .9)) * light.color * RECIPROCAL_PI;
        }
        #undef RE_Direct
        #define RE_Direct RE_Direct_Cloth`)
      .replace('#include <color_fragment>', `${paint}\ndiffuseColor.rgb = local; sheerCloth = sheer;`)
      .replace(INK ? '#include <opaque_fragment>' : '#include <aomap_fragment>', INK ? INK_FINISH : MIST_FINISH)
  }
  return material
}

const capeShadow = (uniforms: Record<string, IUniform>): MeshDepthMaterial => {
  const material = new MeshDepthMaterial({ depthPacking: RGBADepthPacking, side: 2 })
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${CAPE_VERTEX.declare}`).replace('#include <begin_vertex>', `#include <begin_vertex>\n${CAPE_VERTEX.set}`)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${CAPE_VERTEX.declare}${NOISE}${CAPE_SHAPE}`)
      .replace('#include <map_fragment>', 'if (vWeave.y > hem(vWeave)) discard;')
  }
  return material
}
