import {
  BufferAttribute, BufferGeometry, DataTexture, DataUtils, Group, HalfFloatType, LinearFilter, RedFormat, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, MeshLambertMaterial,
  PlaneGeometry, Vector3, type Data3DTexture, type IUniform, type Texture,
} from 'three'
import { GRID, SHORE, groundAt, groundHeights } from '../land'
import { DESERT } from '../level'
import { LEAF, LEAF_GLSL, LEAF_SIZE, LEAF_TOP } from './foliage'
import { leafMaterial } from './cornerlight'
import { NOISE } from './paint'
import type { Sheets } from './sheets'
import { INK } from './style'

/** Grass in rings around the viewer: fine clumps, then taller ones gone to seed, then broad ones. */
interface Ring {
  /** Side of the square that is filled, in metres. */
  area: number
  count: number
  height: [number, number]
  leaf: keyof typeof LEAF
  /** Up to this height above the ground it is worth drawing. */
  from: number
}
const RINGS: Ring[] = INK
  ? [{ area: 44, count: 3600, height: [0.26, 0.60], leaf: 'grass', from: 16 }, { area: 150, count: 2600, height: [0.45, 0.85], leaf: 'meadow', from: 16 }]
  : [
    { area: 25, count: 12100, height: [0.17, 0.38], leaf: 'grass', from: 16 },
    { area: 110, count: 14400, height: [0.30, 0.56], leaf: DESERT ? 'grass' : 'meadow', from: 16 },
    { area: 460, count: 12100, height: [0.60, 1.00], leaf: DESERT ? 'grass' : 'meadow', from: 16 },
  ]

/** Sand, greener toward the water. `lushAt` is how thickly things grow, `rise` how high the ground lies. */
const SAND = /* glsl */`
  uniform sampler2D duneMap;
  float rise(vec2 p) { return texture2D(duneMap, ((p - vec2(${GRID.x}., ${GRID.z}.)) / ${GRID.cell}. + .5) / ${GRID.across + 1}.).r; }
  float lushAt(vec2 p, float dry) { return smoothstep(40., 7., dry + (texture(noiseMap, vec3(p / 47., .6)).r - .5) * 46.); }
  vec3 meadow(vec2 p) {
    vec4 wide = texture(noiseMap, vec3(p / 420., .1)), patchy = texture(noiseMap, vec3(p / 47., .6));
    vec3 c = mix(vec3(.430, .262, .130), vec3(.610, .420, .235), smoothstep(.25, .8, wide.r * .6 + patchy.r * .4));
    c = mix(c, vec3(.400, .205, .100), smoothstep(.55, .85, wide.a * .7 + patchy.g * .3) * .42);
    float dry = shoreAt(p);
    vec3 turf = mix(vec3(.098, .142, .045), vec3(.215, .235, .080), smoothstep(.3, .7, patchy.a));
    c = mix(c, turf, lushAt(p, dry) * .88);
    return c * mix(.42, 1., smoothstep(-.4, 3.2, dry));
  }`

/** Grass colour and wind by world position, shared so the blades melt into the ground under them. */
const FIELD = /* glsl */`
  uniform float time;
  float gustAt(vec2 p) {
    return texture(noiseMap, vec3(p.x / 190. + time * .012, p.y / 120. + time * .021, .35)).r;
  }
  ${DESERT ? SHORE + SAND : `vec3 meadow(vec2 p) {
    vec4 wide = texture(noiseMap, vec3(p / 420., .1)), patchy = texture(noiseMap, vec3(p / 47., .6));
    vec3 c = mix(vec3(.104, .138, .066), vec3(.212, .214, .108), smoothstep(.25, .8, wide.r * .6 + patchy.r * .4));
    c = mix(c, vec3(.092, .124, .062), smoothstep(.50, .8, patchy.a) * .6);
    c = mix(c, vec3(.268, .212, .120), smoothstep(.62, .9, wide.a * .7 + patchy.g * .3) * .7);
    return c * (.86 + .5 * smoothstep(.45, .85, gustAt(p)));
  }`}`

const TUFT = 'varying float vTip; varying vec3 vTone; varying float vLuck; varying vec2 vLeaf;'

const GROW = /* glsl */`
  attribute vec4 tuft; uniform vec3 centre, eye, walker; uniform float area, above; uniform vec2 tall, from; ${TUFT}${NOISE}${FIELD}
  void main() {
    // the same few thousand tufts are laid out again around the viewer wherever they go
    vec2 off = mod(tuft.xy - centre.xz, area) - area * .5, at = centre.xz + off;
    float edge = max(abs(off.x), abs(off.y)) / (area * .5), seen = distance(at, eye.xz);
    float size = smoothstep(1., .80, edge) * smoothstep(from.x, from.y, seen) ${INK ? '* smoothstep(62., 24., seen)' : ''}
      // looked down on from high up a tuft is only a dot, so the painted ground takes over
      * smoothstep(above, above * .36, eye.y);
    // seen at a slant the far ones stand behind each other, so fewer and broader ones do
    float share = mix(1.1, ${INK ? '1.1' : '.36'}, smoothstep(from.y * .5 + area * .06, area * .52, seen)), crowd = fract(tuft.w * 13.7 + tuft.z * 3.1);
    size *= smoothstep(crowd - .10, crowd, share) * (1. + .35 * (1.1 - share));
    ${DESERT ? `// thick by the water, elsewhere a dry tuft here and there
    float dry = shoreAt(at), lush = lushAt(at, dry), straw = step(fract(tuft.w * 91.7 + tuft.z), .035 * smoothstep(.42, .60, texture(noiseMap, vec3(at / 61., .8)).r));
    straw *= smoothstep(120., 70., seen);
    size *= smoothstep(.0, .6, dry) * max((1. + .5 * smoothstep(20., 60., seen)) * smoothstep(fract(tuft.w * 37.1), fract(tuft.w * 37.1) + .1, lush) * (1. + .9 * smoothstep(5., .5, dry)), straw * .9);` : ''}
    if (size < .02) { gl_Position = vec4(2., 2., 2., 1.); return; }
    float patchy = texture(noiseMap, vec3(at / 47., .6)).r;
    size *= mix(tall.x, tall.y, tuft.w * tuft.w * .6 + patchy * .5) * mix(.60, 1.20, smoothstep(.30, .70, texture(noiseMap, vec3(at / 8.5, .3)).r));
    float c = cos(tuft.z), s = sin(tuft.z);
    vec3 p = vec3(position.x * c - position.z * s, position.y, position.x * s + position.z * c) * size;
    float gust = gustAt(at), up = position.y * position.y * .8;
    p.xz += vec2(.42, .72) * up * (.06 + .85 * gust * gust + .05 * sin(time * 3.1 + tuft.z * 9. + at.x * .7)) * size;
    // feet part the grass
    vec2 aside = at - walker.xz;
    float pressed = smoothstep(1.05, .15, length(aside)) * step(walker.y, 1.);
    p.xz += normalize(aside + 1e-4) * pressed * position.y * .30;
    p.y *= 1. - .55 * pressed;
    p.y -= .04 * size;
    p.xz += at;
    ${DESERT ? 'p.y += rise(at);' : ''}
    vec4 mv = viewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;
    vTip = position.y; vLuck = tuft.w; vLeaf = uv;
    vec3 fromEye = p - cameraPosition;
    haze(fromEye);
    // a blade is lit like the ground it grows from, and shines when the sun is behind it
    const vec3 UP = vec3(0., 1., 0.);
    float through = pow(max(dot(fromEye / vSeen, SUN_DIR), 0.), 4.);
    vLight = sunlight(p, UP, -mv.z) * (1. + ${INK ? '0.' : '1.5'} * through * smoothstep(.1, .9, vTip)) + skylight(UP);
    vTone = ${INK ? 'vec3(1.)' : 'meadow(at) * mix(vec3(.88, .98, .86), vec3(1.18, 1.05, .92), tuft.w) * (.30 + .92 * smoothstep(0., .9, vTip))'};
    ${DESERT && !INK ? 'vTone = mix(vTone, vec3(.40, .31, .15) * (.5 + .6 * vTip), straw * (1. - lush)); vTone = mix(meadow(at), vTone, smoothstep(.0, .55, vTip));' : ''}
  }`

const BLADE = `${TUFT}${LEAF_GLSL}
  void main() {
    vec3 l = leaf(vLeaf);
    if (l.z < .02) discard;
    ${INK ? /* glsl */`
    float lit = dot(vLight, vec3(.33));
    // a few wet strokes among many dry ones, all of them giving way to blank paper
    float wet = step(.78, fract(vLuck * 7.3)), thin = fract(vLuck * 3.7), far = exp(-vSeen / 34.);
    vec4 pigment = vec4(mix(.10 + .30 * thin, .95, wet) * (1.15 - .65 * vTip), mix(.75 - .35 * thin, .10, wet), .14 * thin, .10 + .2 * (1. - smoothstep(.1, .9, lit)));
    gl_FragColor = vec4(hazed(wash(PAPER, pigment * far * smoothstep(-.02, .28, vTip))), l.z * .92);` : /* glsl */`
    vec3 c = mix(vTone * (.42 + 1.30 * l.x), vec3(.42, .36, .22), l.y * .75 * exp(-vSeen / 70.));
    gl_FragColor = vec4(hazed(toDisplay(c * vLight)), l.z);`}
  }`

const MIST_GROUND = /* glsl */`
  float seen = length(vViewPosition);
  vec4 fine = texture2D(mossMap, vGround / 2.9), tufty = texture2D(mossMap, vGround / 11.), broad = texture2D(mossMap, vGround / 53. + .4);
  float near = smoothstep(70., 12., seen), mid = smoothstep(420., 60., seen);
  float thatch = .5 + (fine.a - .5) * .9 * near + (tufty.a - .5) * .9 * mid + (broad.a - .5) * .7;
  // in the shade of the blades that stand on it, as long as they are drawn
  float under = smoothstep(26., 7., seen) * smoothstep(${RINGS[0].from.toFixed(1)}, ${(RINGS[0].from * 0.36).toFixed(1)}, eye.y);
  diffuseColor.rgb = meadow(vGround) * (.34 + 1.05 * thatch) * (1. - .52 * under);
  vec2 lie = (fine.xy - .5) * near * 1.1 + (tufty.xy - .5) * mid * .9 + (broad.xy - .5) * .8;`

/** Ripples the wind has drawn, over dunes that are really there. */
const MIST_DUNES = /* glsl */`
  float seen = length(vViewPosition);
  vec4 fine = texture2D(mossMap, vGround / 1.7), broad = texture2D(mossMap, vGround / 53. + .4);
  float dry = shoreAt(vGround), lush = lushAt(vGround, dry), bare = 1. - lush;
  vec4 bend = texture(noiseMap, vec3(vGround / 31., .2)), sway = texture(noiseMap, vec3(vGround / 7., .5));
  const vec2 WIND = vec2(.903, .430);
  float along = dot(vGround, WIND), small = along * 13. + bend.r * 34. + sway.r * 7., large = along * 1.55 + bend.a * 17. + sway.a * 2.;
  float near = smoothstep(48., 8., seen) * bare, mid = smoothstep(260., 40., seen) * bare;
  float calm = smoothstep(.34, .62, bend.a);
  diffuseColor.rgb = meadow(vGround) * (1. + (fine.a - .5) * .34 * smoothstep(30., 6., seen)) * (.90 + .24 * broad.a)
    * (1. + near * calm * .16 * sin(small + 1.2) + mid * .07 * sin(large + 1.2));
  vec2 lie = WIND * (cos(small) * .42 * near * calm + cos(large) * .17 * mid) + (fine.xy - .5) * .30 * smoothstep(20., 4., seen) - vDune.xz / vDune.y;`

/** Mostly bare paper: a pale wash in long level strokes, and the shadow of the beast. */
const INK_GROUND = /* glsl */`
  float seen = length(vViewPosition);
  diffuseColor.rgb = vec3(1.);`
const INK_GROUND_PAINT = /* glsl */`
  float lit = dot(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse, vec3(.33));
  float shade = 1. - smoothstep(.35, .95, lit);
  vec4 wide = texture(noiseMap, vec3(vGround / 310., .1)), mid = texture(noiseMap, vec3(vGround / 61., .6));
  ${DESERT ? 'float lush = lushAt(vGround, shoreAt(vGround));' : ''}
  float level = texture2D(brushMap, vGround * vec2(.011, .034)).a, stroke = texture2D(brushMap, vGround / vec2(17., 9.)).a;
  // a shadow is laid in with the side of a dry brush, so the sheet shows through in level streaks
  shade *= mix(1., mix(.12, .80, smoothstep(.38, .66, level * .65 + mid.a * .35)), smoothstep(5., 30., seen));
  float pool = smoothstep(.42, .80, wide.r * .55 + mid.r * .45), dry = smoothstep(.55, .85, level * .6 + wide.a * .4);
  gl_FragColor = vec4(wash(PAPER, vec4(.05 * dry + .10 * pool * stroke + shade * .26, ${DESERT ? 'lush * (.35 + .5 * stroke) + shade * .06, .20 + .34 * pool * level + .10 * stroke' : '.10 * pool + .30 * pool * stroke + shade * .10, .10 * (1. - pool) * level'}, .05 * pool + shade * .34)
    * mix(.35, 1., smoothstep(420., 30., seen))), 1.);`

export class Meadow {
  readonly group = new Group()
  /** What stays where it is while the rest follows the viewer. */
  readonly fixed = new Group()
  private readonly ground: Mesh
  private readonly time: IUniform<number> = { value: 0 }
  private readonly eye: IUniform<Vector3> = { value: new Vector3() }
  private readonly walker: IUniform<Vector3> = { value: new Vector3() }
  private readonly centres: { value: Vector3; ahead: number }[] = []

  constructor(noise: Data3DTexture, sheets: Sheets, leaves: Texture) {
    const shared: Record<string, IUniform> = {
      noiseMap: { value: noise }, mossMap: { value: sheets.moss }, brushMap: { value: sheets.brush }, leafMap: { value: leaves },
      time: this.time, eye: this.eye, walker: this.walker,
    }
    if (DESERT) shared.duneMap = { value: duneTexture() }
    const material = groundMaterial(shared)
    this.ground = new Mesh(new PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2), material)
    this.ground.receiveShadow = true
    this.ground.renderOrder = 2
    this.group.add(this.ground)
    if (DESERT) {
      // the level sand beyond the dunes lies a little lower, so the two never fight
      this.ground.geometry.translate(0, -0.3, 0)
      const dunes = new Group()
      for (const g of duneTiles()) {
        const tile = new Mesh(g, material)
        tile.receiveShadow = true
        tile.renderOrder = 2
        dunes.add(tile)
      }
      this.fixed.add(dunes)
    }
    RINGS.forEach((ring, i) => {
      const centre = { value: new Vector3(), ahead: ring.area * 0.32 }, inner = i ? RINGS[i - 1].area * 0.44 : 1.3
      this.centres.push(centre)
      const grass = new Mesh(tufts(ring), leafMaterial('grass', {
        ...shared, centre, area: { value: ring.area }, tall: { value: ring.height }, from: { value: [inner * 0.5, inner] }, above: { value: ring.from },
      }, GROW, BLADE))
      grass.frustumCulled = false
      grass.receiveShadow = true
      // near ones first, so that nothing is painted under them
      grass.renderOrder = i - RINGS.length
      this.group.add(grass)
    })
  }

  update(dt: number, viewer: Vector3, ahead: Vector3, walker: Vector3): void {
    this.time.value += dt
    this.eye.value.copy(viewer)
    this.walker.value.copy(walker)
    if (DESERT) {
      this.eye.value.y -= groundAt(viewer.x, viewer.z)
      this.walker.value.y -= groundAt(walker.x, walker.z)
    }
    const flat = Math.hypot(ahead.x, ahead.z) || 1
    // most of every ring lies in front of the lens
    for (const c of this.centres) c.value.set(viewer.x + (ahead.x / flat) * c.ahead, 0, viewer.z + (ahead.z / flat) * c.ahead)
    this.ground.position.set(viewer.x, 0, viewer.z)
    // from high up the blades are too small to see
    this.group.children.forEach((mesh, i) => (mesh.visible = i === 0 || this.eye.value.y < RINGS[i - 1].from))
  }
}

const groundMaterial = (uniforms: Record<string, IUniform>): MeshLambertMaterial => {
  const material = new MeshLambertMaterial()
  if (INK) material.defines = { PAINTED: '' }
  material.customProgramCacheKey = () => 'ground'
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vGround; varying vec3 vDune;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGround = (modelMatrix * vec4(position, 1.)).xz; vDune = normal;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec2 vGround; varying vec3 vDune; uniform sampler2D mossMap, brushMap; uniform vec3 eye;${NOISE}${FIELD}`)
      .replace('#include <color_fragment>', INK ? INK_GROUND : DESERT ? MIST_DUNES : MIST_GROUND)
    if (INK) shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', INK_GROUND_PAINT)
    else {
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(normalize(vec3(-lie.x, 1., -lie.y)), 0.)).xyz);')
    }
  }
  return material
}

const duneTexture = (): DataTexture => {
  const n = GRID.across + 1, texture = new DataTexture(Uint16Array.from(groundHeights(), (h) => DataUtils.toHalfFloat(h)), n, n, RedFormat, HalfFloatType)
  texture.minFilter = texture.magFilter = LinearFilter
  texture.needsUpdate = true
  return texture
}

/** The grid of the ground in squares small enough for those out of sight to be left out. */
const duneTiles = (): BufferGeometry[] => {
  const SIDE = 40, h = groundHeights(), n = GRID.across + 1, tiles: BufferGeometry[] = []
  const high = (i: number, j: number): number => h[Math.min(n - 1, Math.max(0, j)) * n + Math.min(n - 1, Math.max(0, i))]
  for (let z = 0; z < GRID.across; z += SIDE) for (let x = 0; x < GRID.across; x += SIDE) {
    const position: number[] = [], normal: number[] = [], index: number[] = []
    for (let j = 0; j <= SIDE; j++) for (let i = 0; i <= SIDE; i++) {
      const a = x + i, b = z + j, out = new Vector3(high(a - 1, b) - high(a + 1, b), 2 * GRID.cell, high(a, b - 1) - high(a, b + 1)).normalize()
      position.push(GRID.x + a * GRID.cell, high(a, b), GRID.z + b * GRID.cell)
      normal.push(out.x, out.y, out.z)
      if (i === SIDE || j === SIDE) continue
      const c = j * (SIDE + 1) + i, d = c + SIDE + 1
      // the same diagonal that groundAt stands on
      index.push(c, d, c + 1, c + 1, d, d + 1)
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3))
    g.setAttribute('normal', new BufferAttribute(new Float32Array(normal), 3))
    g.setIndex(index)
    tiles.push(g)
  }
  return tiles
}

const tufts = ({ area, count, leaf }: Ring): InstancedBufferGeometry => {
  const position: number[] = [], uv: number[] = [], index: number[] = [], steps = 3
  for (let b = 0; b < 2; b++) {
    const a = b * 1.75, at = position.length / 3
    for (let i = 0; i <= steps; i++) for (const u of [0, 1]) {
      const v = i / steps, wide = (u - 0.5) * 1.5
      position.push(Math.cos(a) * wide, v * 1.05, Math.sin(a) * wide)
      uv.push(LEAF[leaf][0] + LEAF_SIZE[0] * (0.006 + 0.988 * u), LEAF[leaf][1] + LEAF_SIZE[1] * (0.004 + LEAF_TOP * v))
      if (i && u) {
        const d = at + i * 2 + 1
        index.push(d - 3, d - 2, d - 1, d - 1, d - 2, d)
      }
    }
  }
  const g = new InstancedBufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  g.setAttribute('normal', new BufferAttribute(new Float32Array(position.map((_, i) => (i % 3 === 1 ? 1 : 0))), 3))
  g.setIndex(index)
  let s = 12345
  const rnd = () => {
    s = Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x9e3779b9
    return ((s ^ (s >>> 13)) >>> 0) / 4294967296
  }
  // one in every square of a grid, anywhere in it: even without looking planted
  const across = Math.floor(Math.sqrt(count)), spots = new Float32Array(across * across * 4)
  for (let i = 0; i < across * across; i++) {
    spots.set([((i % across) + rnd() * 1.6 - 0.3) * (area / across), (Math.floor(i / across) + rnd() * 1.6 - 0.3) * (area / across), rnd() * Math.PI * 2, rnd()], i * 4)
  }
  g.setAttribute('tuft', new InstancedBufferAttribute(spots, 4))
  g.instanceCount = across * across
  return g
}
