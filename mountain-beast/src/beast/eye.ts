import { BufferAttribute, BufferGeometry, DoubleSide, Mesh, ShaderMaterial, Vector3, type Data3DTexture, type IUniform, type Texture } from 'three'
import { DESERT } from '../level'
import { AIR, FOG, NOISE } from '../look/paint'
import { EYE } from './field'

/** How far the lids stand apart at a place along the slit; positive outside the opening. */
const LIDS = /* glsl */`
  uniform vec3 look, along, up; uniform float shut;
  /** x: outside the opening, y: distance below the upper lid. */
  vec2 lids(vec3 d) {
    float x = dot(d, along), y = dot(d, up), arch = max(1. - pow(abs(x + .06) / .90, 2.4), -.6) * ${(EYE.open ?? 1).toFixed(3)};
    float low = -.33 * arch - .02 * x, high = mix(.40 * arch + .07 * x, low + .02, shut);
    float o = max(y - high, low - y);
    return vec2(dot(d, look) < 0. ? 1. : o, high - y);
  }`

/** An old amber eye behind lids of stone, calm enough to be half asleep. It blinks now and then. */
export class Eye {
  readonly mesh: Mesh
  private readonly shut: IUniform<number> = { value: 0 }
  private readonly gaze: Vector3
  private readonly look: Vector3

  constructor(side: number, scale: number, noise: Data3DTexture, stone: Texture) {
    this.gaze = new Vector3(EYE.facing[0] * side, EYE.facing[1], EYE.facing[2]).normalize()
    this.look = this.gaze.clone()
    const slit = new Vector3(EYE.along[0] * side, EYE.along[1], EYE.along[2])
    const along = slit.clone().addScaledVector(this.gaze, -this.gaze.dot(slit)).normalize()
    const up = new Vector3().crossVectors(this.gaze, along)
    if (up.dot(new Vector3(...EYE.up)) < 0) up.negate()
    this.mesh = new Mesh(front(this.gaze, along, up, EYE.radius * scale), new ShaderMaterial({
      side: DoubleSide,
      uniforms: { shut: this.shut, look: { value: this.look }, along: { value: along }, up: { value: up }, noiseMap: { value: noise }, stoneMap: { value: stone }, haze: { value: 1 } },
      vertexShader: `${LIDS}
        varying vec3 vWay, vWorld, vOut;
        vec3 place(vec3 d) {
          float o = lids(d).x;
          return d * (1. + .135 * smoothstep(-.01, .085, o) - .050 * smoothstep(.12, .17, o) * (1. - smoothstep(.18, .27, o)) - .34 * smoothstep(.24, .62, o));
        }
        void main() {
          vec3 d = normalize(position), a = normalize(cross(d, abs(d.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), b = cross(d, a);
          vec3 p = place(d), n = normalize(cross(place(normalize(d + a * .012)) - p, place(normalize(d + b * .012)) - p));
          if (dot(n, d) < 0.) n = -n;
          vWay = d; vOut = mat3(modelMatrix) * n;
          vec4 world = modelMatrix * vec4(p * length(position), 1.);
          vWorld = world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,
      fragmentShader: `${AIR}\n${NOISE}\n${FOG}\n${LIDS}\n${PAINT}`,
    }))
    this.mesh.matrixAutoUpdate = false
  }

  update(time: number): void {
    const beat = time % 7.3
    this.shut.value = Math.max(0, 1 - Math.abs(beat - 0.22) / 0.2) ** 0.7
  }
}

/** The outward part of the ball, finely divided along the lids; the rest is buried in the skull. */
const front = (gaze: Vector3, along: Vector3, up: Vector3, radius: number): BufferGeometry => {
  const across = 112, high = 84, position = new Float32Array((across + 1) * (high + 1) * 3), index: number[] = []
  const p = new Vector3()
  for (let j = 0; j <= high; j++) for (let i = 0; i <= across; i++) {
    const u = (i / across - 0.5) * 2.50, v = (j / high - 0.5) * 2.30, n = j * (across + 1) + i
    p.copy(gaze).multiplyScalar(Math.cos(u) * Math.cos(v)).addScaledVector(along, Math.sin(u) * Math.cos(v)).addScaledVector(up, Math.sin(v))
    p.normalize().multiplyScalar(radius).toArray(position, n * 3)
    if (i && j) index.push(n - across - 2, n - across - 1, n, n - across - 2, n, n - 1)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(position, 3))
  g.setIndex(index)
  return g
}

const PAINT = /* glsl */`
  uniform sampler2D stoneMap; uniform mat4 modelMatrix; uniform float haze;
  varying vec3 vWay, vWorld, vOut;
  void main() {
    vec3 d = normalize(vWay), V = normalize(cameraPosition - vWorld);
    vec2 lid = lids(d);
    mat3 turn = mat3(modelMatrix);
    vec3 N = normalize(turn * d), c;
    float seen = distance(cameraPosition, vWorld);
    if (lid.x < 0.) {
      // the iris lies a little way below the clear front of the eye
      vec2 e = vec2(dot(d, along), dot(d, up)) - vec2(dot(V, turn * along), dot(V, turn * up)) * .09 + vec2(.02, .01);
      float r = length(e), a = atan(e.y, e.x);
      float fibre = texture(noiseMap, vec3(cos(a), sin(a), r * .5) * 1.1).a * .55 + texture(noiseMap, vec3(cos(a) * 2.7, sin(a) * 2.7, r * .8 + .3)).a * .45;
      float ring = smoothstep(.15, .50, r + (fibre - .5) * .26);
      float pupil = 1. - smoothstep(.88, 1.06, length(e * ${DESERT ? 'vec2(4.4)' : 'vec2(2.9, 6.6)'}));
      float rim = smoothstep(.47, .58, r);
      float under = smoothstep(.0, .22, lid.y);
      #ifdef INK
        c = wash(PAPER, vec4(.05 + .30 * (1. - fibre) * ring + rim * .9 + pupil * 2.2 + (1. - under) * .9, 0., mix(.55, 1.25, ring), 0.));
      #else
        c = mix(vec3(.98, .66, .20), vec3(.46, .15, .030), ring) * (.42 + 1.05 * fibre);
        c = mix(c, vec3(.045, .022, .010), rim);
        c = mix(c, vec3(.004, .004, .005), pupil);
        c *= (.42 + .50 * max(dot(N, SUN_DIR), 0.)) * mix(.16, 1., under) * 1.5;
        c = toDisplay(c);
        // the sky, and one bright window of it, lie on the wet surface
        vec3 R = reflect(-V, N);
        float slant = pow(1. - max(dot(N, V), 0.), 4.);
        c = mix(c, airColor(normalize(vec3(R.x, abs(R.y), R.z))) * (R.y > 0. ? 1. : .35), (.055 + .55 * slant) * under);
        c += vec3(.80, .82, .78) * smoothstep(.955, .985, dot(R, normalize(turn * (look * .80 + up * .55 - along * .28)))) * under * .75;
      #endif
    } else {
      vec3 q = d * 1.7, w = pow(abs(d), vec3(4.)); w /= w.x + w.y + w.z;
      vec4 grain = texture2D(stoneMap, q.zy) * w.x + texture2D(stoneMap, q.xy) * w.z + texture2D(stoneMap, q.xz) * w.y;
      N = normalize(normalize(vOut) - turn * vec3(grain.x - .5, grain.y - .5, 0.) * .9);
      float edge = smoothstep(.0, .05, lid.x), fold = smoothstep(.10, .155, lid.x) * (1. - smoothstep(.19, .26, lid.x));
      float tone = grain.w * edge * (1. - .60 * fold);
      float light = max(dot(N, SUN_DIR), 0.) * 1.9 + (.62 + .45 * N.y);
      #ifdef INK
        c = wash(PAPER, vec4(.18 + .75 * (1. - tone) * .7 + (1. - edge) * 1.2 + fold * .5, 0., .35, .1));
      #else
        vec4 mid = texture(noiseMap, d * .55 + .3);
        c = mix(${DESERT ? 'vec3(.110, .055, .032), vec3(.560, .380, .235)' : 'vec3(.028, .029, .025), vec3(.250, .232, .188)'}, smoothstep(.10, .92, tone)) * mix(vec3(1.12, .96, .78), vec3(.9, .96, .92), mid.r);
        c = toDisplay(mix(c, vec3(.120, .135, .055) * (.4 + grain.w), smoothstep(.45, .70, mid.a * .6 + dot(d, up) * .5) * smoothstep(.10, .30, lid.x)) * light * .92);
      #endif
    }
    float keep = exp(-haze * fogDepth(vWorld - cameraPosition, cameraPosition.y));
    // what light it has of its own reaches further through the haze than its stone lids do
    gl_FragColor = vec4(mix(airColor(-V), c, lid.x < 0. ? mix(keep, 1., .22) : keep), 1.);
  }`
