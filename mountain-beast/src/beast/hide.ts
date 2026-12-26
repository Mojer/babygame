import { MeshLambertMaterial, type Data3DTexture, type Texture } from 'three'
import { DESERT } from '../level'
import { BACKLIGHT, NOISE } from '../look/paint'
import type { Sheets } from '../look/sheets'
import { INK } from '../look/style'
import { SKULL, SKULL_DOWN, SKULL_OUT } from './elk/sculpt'
import { EAR_LOOK } from './horned/sculpt'

/** Lays a flat tiling sheet over the body from three sides, in bind space. */
const TRIPLANAR = /* glsl */`
  struct Lay { vec3 slope; vec2 look; };
  Lay lay(sampler2D sheet, vec3 p, vec3 w, vec3 px, vec3 py) {
    Lay l = Lay(vec3(0.), vec2(0.));
    if (w.x > .02) { vec4 t = textureGrad(sheet, p.zy, px.zy, py.zy); l.slope += w.x * vec3(0., t.yx * 2. - 1.); l.look += w.x * t.zw; }
    if (w.z > .02) { vec4 t = textureGrad(sheet, p.xy + .37, px.xy, py.xy); l.slope += w.z * vec3(t.xy * 2. - 1., 0.); l.look += w.z * t.zw; }
    if (w.y > .02) { vec4 t = textureGrad(sheet, p.xz + .71, px.xz, py.xz); vec2 s = t.xy * 2. - 1.; l.slope += w.y * vec3(s.x, 0., s.y); l.look += w.y * t.zw; }
    return l;
  }
  /** Tilts a normal by a slope measured along the bind axes. */
  vec3 tilt(vec3 n, vec3 slope) { return normalize(n - slope + n * dot(n, slope)); }`

/** The colour of growth over the whole body, shared by the hide and everything that stands on it. */
export const MOSS_TINT = DESERT ? /* glsl */`
  vec3 mossTint(vec4 wide, vec4 mid, float lawn) {
    float t = mid.r * .6 + wide.r * .4;
    vec3 wood = mix(vec3(.046, .098, .040), vec3(.112, .172, .058), smoothstep(.30, .72, t));
    vec3 grass = mix(vec3(.215, .265, .062), vec3(.385, .345, .098), smoothstep(.30, .72, t));
    return mix(wood, grass, lawn);
  }` : /* glsl */`
  vec3 mossTint(vec4 wide, vec4 mid, float lawn) {
    vec3 c = mix(vec3(.118, .150, .062), vec3(.235, .238, .092), smoothstep(.30, .72, mid.r * .6 + wide.r * .4));
    return mix(c, vec3(.300, .245, .118), smoothstep(.52, .82, mid.a * .55 + wide.a * .45) * .75);
  }`

const glsl = (v: readonly number[]) => `vec3(${v.map((n) => n.toFixed(5)).join(', ')})`

/** Stone that hands once dressed: plates on the head (the same ones sculpt.ts builds) and bands round the legs. */
const PLAIN = /* glsl */`
  uniform sampler2D carveMap; uniform float bodyScale;
  struct Carving { float inside; vec2 at; float tile; vec3 u; vec3 v; };
  Carving carvingAt(vec3 p) { return Carving(-9., vec2(0.), 1., vec3(1., 0., 0.), vec3(0., 1., 0.)); }
  vec4 carved(Carving k, vec3 px, vec3 py) { return vec4(.5, .5, 1., 1.); }`
const CARVING = DESERT ? PLAIN : /* glsl */`
  uniform sampler2D carveMap; uniform float bodyScale;
  /** Metres in from the edge, place on the pattern, size of one repeat, and the two ways the pattern runs. */
  struct Carving { float inside; vec2 at; float tile; vec3 u; vec3 v; };
  Carving carvingAt(vec3 p) {
    float c = abs(p.x), side = p.x < 0. ? -1. : 1.;
    if (p.z > 104.) {
      const vec3 DOWN = ${glsl(SKULL_DOWN)}, OUT = ${glsl(SKULL_OUT)};
      vec3 s = p - ${glsl(SKULL)};
      float a = dot(s, DOWN), b = dot(s, OUT);
      float wide = 4.2 + 4.6 * (1. - smoothstep(-4., 10., a)) + 2.4 * smoothstep(24., 38., a) - 1.6 * smoothstep(38., 46., a);
      float brow = min(min(wide - c, a + 8.), min(45.5 - a, b - 5.5));
      float mid = b - 4. - (a - 26.) * .10, cheek = min(min(2.6 - abs(mid), c - 3.), min(a - 19., 41. - a));
      if (brow > cheek) return Carving(brow, vec2(c, a), 8.0, vec3(side, 0., 0.), DOWN);
      return Carving(cheek, vec2(a, mid + 1.6), 3.2, DOWN, OUT);
    }
    if (p.y > 60.) return Carving(-9., vec2(0.), 1., vec3(1., 0., 0.), vec3(0., 1., 0.));
    float foot = p.z > -16. ? 66. : -98.;
    vec2 axis = p.y > 33. ? mix(vec2(35., foot + 6.), vec2(34., foot - 1.), (p.y - 33.) / 29.) : mix(vec2(36., foot), vec2(35., foot + 6.), (p.y - 8.) / 25.);
    vec2 d = vec2(c, p.z) - axis;
    float turn = atan(d.y, d.x) / 6.2831853;
    float knee = 5.4 - abs(p.y - 45.), shin = 3.0 - abs(p.y - 19.5);
    vec3 u = normalize(vec3(-d.y * side, 0., d.x)), v = vec3(0., 1., 0.);
    if (knee > shin) return Carving(knee, vec2(turn * 13. * 8.8, p.y - 45. + 4.4), 8.8, u, v);
    return Carving(shin, vec2(turn * 23. * 4.4, p.y - 19.5 + 2.2), 4.4, u, v);
  }
  /** r, g: slope along the pattern; b: height; a: openness. The rim is left as a plain frame with one line cut in it. */
  vec4 carved(Carving k, vec3 px, vec3 py) {
    vec4 t = textureGrad(carveMap, k.at / k.tile, vec2(dot(px, k.u), dot(px, k.v)) / k.tile, vec2(dot(py, k.u), dot(py, k.v)) / k.tile);
    float line = smoothstep(.05, .13, abs(k.inside - .62)), field = smoothstep(.90, 1.0, k.inside);
    return mix(vec4(.5, .5, line, .35 + .65 * line), t, field);
  }`

const PLACE = /* glsl */`
  const mat3 TURN = mat3(.80, .36, -.48, -.60, .48, -.64, 0., .80, .60);
  vec3 p = vBind, bn = normalize(vBindNormal), px = dFdx(p), py = dFdy(p);
  float seen = length(vViewPosition);
  vec3 w = pow(abs(bn), vec3(5.)); w /= w.x + w.y + w.z;
  vec4 wide = texture(noiseMap, p / 83.), mid = texture(noiseMap, TURN * p / 23.);
  // the beds of stone are bent by the same slow folds everywhere
  vec3 q = p + vec3(0., (wide.r - .5) * 9., 0.);
  Carving carving = carvingAt(p / bodyScale);`

const MIST_HIDE = /* glsl */`
  float close = smoothstep(130., 20., seen);
  Lay block = lay(stoneMap, q / 13. + .3, w, px / 13., py / 13.), cushion = lay(mossMap, p / 9., w, px / 9., py / 9.);
  Lay big = Lay(vec3(0.), vec2(.5)), chip = big, leaf = big;
  // stone and growth cover each other, so of either only as much is worked out as can show
  float rough = vGrip + (.5 - block.look.x) * .34 + (cushion.look.x - .5) * .30;
  if (close > 0.) leaf = lay(mossMap, p / 2.6 + .5, w, px / 2.6, py / 2.6);
  float hold = smoothstep(.36, .62, rough + (leaf.look.x - .5) * .16 * close);
  if (hold < .99) {
    big = lay(stoneMap, q / 47., w, px / 47., py / 47.);
    if (close > 0.) chip = lay(stoneMap, p / 3.7, w, px / 3.7, py / 3.7);
  }

  float tone = big.look.y * .40 + block.look.y * .36 + mix(.5, chip.look.y, close) * .24;
  vec3 rock = mix(vec3(.040, .043, .039), vec3(.345, .328, .275), smoothstep(.14, .92, tone));
  rock = mix(rock, rock * vec3(1.18, .98, .74), smoothstep(.45, .78, mid.r * .55 + wide.a * .45));
  // lichen keeps to the open faces of blocks
  float lichen = smoothstep(.60, .78, texture(noiseMap, p / 7.3).r + (chip.look.y - .5) * .35) * smoothstep(.35, .6, block.look.x);
  rock = mix(rock, vec3(.300, .315, .230) * (.65 + .7 * chip.look.y), lichen * .55);

  float turf = smoothstep(.40, .72, bn.y + (mid.r - .5) * .55 + (.5 - block.look.x) * .25) * (1. - smoothstep(140., 172., p.y));
  float drip = texture(noiseMap, p * vec3(.30, .035, .30) + .5).r;
  float lush = cushion.look.y * .42 + leaf.look.y * mix(.12, .34, close) + drip * .16 + mid.r * .16;
  // near the eye it lies between locks that stand on it, and has to pass for more of the same
  vec3 moss = mossTint(wide, mid, 0.) * mix(mix(.62, .10, smoothstep(10., 34., seen)), 1.45, smoothstep(.16, .86, lush));
  vec3 grass = mix(vec3(.055, .072, .030), vec3(.290, .280, .118), cushion.look.y * .5 + leaf.look.y * .3 + mid.r * .2);

  // dressed stone, broken away here and there, with dirt and moss left in the grooves
  float dressed = 0.; vec4 relief = vec4(.5, .5, 1., 1.);
  if (carving.inside > -.6) {
    float broken = texture(noiseMap, p / 27. + .2).r * .62 + block.look.y * .38;
    dressed = smoothstep(.0, .16, carving.inside + (chip.look.x - .5) * .45) * smoothstep(.36, .43, broken) * smoothstep(.30, .55, abs(dot(bn, cross(carving.u, carving.v))));
    relief = carved(carving, px, py);
    // rain has eaten into some of it
    relief = mix(relief, vec4(.5, .5, .75, .80), smoothstep(.48, .74, texture(noiseMap, p / 9.1).r * .6 + chip.look.x * .4) * .75);
    vec3 plain = mix(vec3(.066, .066, .052), vec3(.315, .296, .236), relief.a) * (.45 + .95 * chip.look.y) * (.72 + .56 * wide.r);
    rock = mix(rock, mix(plain, moss * .75, (1. - relief.b) * smoothstep(.30, .60, mid.r)), dressed);
    turf *= 1. - .92 * dressed;
  }

  vec3 body = mix(rock, grass, turf * .85);
  diffuseColor.rgb = mix(body, moss, hold * (1. - smoothstep(120., 560., seen) * .35));
  float soft = max(hold, turf * .85);
  vec3 stoneSlope = big.slope * 1.15 + block.slope * 1.05 + chip.slope * .60 * close;
  stoneSlope = mix(stoneSlope, chip.slope * .30 * close + block.slope * .18 + (relief.x * 2. - 1.) * 2.3 * carving.u + (relief.y * 2. - 1.) * 2.3 * carving.v, dressed);
  vec3 mossSlope = cushion.slope * .85 + leaf.slope * .62 * close;
  vec3 facet = tilt(bn, mix(stoneSlope, mossSlope, soft));
  float hollow = mix(mix(.42, 1., smoothstep(.05, .55, block.look.x * .6 + big.look.x * .4)), mix(mix(.62, .35, smoothstep(10., 34., seen)), 1., smoothstep(.05, .7, cushion.look.x)), soft);
  hollow = mix(hollow, .30 + .70 * relief.a, dressed * (1. - soft));
  float fuzz = soft;`

/** Forest and grass on sandstone laid in courses; horn, claw and the skin of ears and tail have nothing on them. */
const MIST_COAT = /* glsl */`
  float close = smoothstep(130., 20., seen);
  Lay block = lay(stoneMap, p / 13. + .3, w, px / 13., py / 13.), cushion = lay(mossMap, p / 9., w, px / 9., py / 9.);
  Lay big = lay(stoneMap, p / 47., w, px / 47., py / 47.), chip = Lay(vec3(0.), vec2(.5)), leaf = chip;
  if (close > 0.) {
    leaf = lay(mossMap, p / 2.6 + .5, w, px / 2.6, py / 2.6);
    chip = lay(stoneMap, p / 3.7, w, px / 3.7, py / 3.7);
  }
  float rough = vGrip + (.5 - block.look.x) * .30 + (cushion.look.x - .5) * .30;
  float hold = smoothstep(.36, .62, rough + (leaf.look.x - .5) * .16 * close) * (1. - vBare);
  float lawn = smoothstep(.30, .70, vLawn + (mid.r - .5) * .5 + (leaf.look.y - .5) * .2);

  float tone = big.look.y * .40 + block.look.y * .30 + mix(.5, chip.look.y, close) * .30;
  float bed = texture(noiseMap, vec3(.13, (p.y + (wide.r - .5) * 6.) / 11., .31)).r;
  vec3 rock = mix(vec3(.115, .058, .034), vec3(.640, .440, .275), smoothstep(.14, .92, tone));
  rock = mix(rock, rock * vec3(1.10, .74, .56), smoothstep(.46, .62, bed) * .8);

  float drip = texture(noiseMap, p * vec3(.30, .035, .30) + .5).r;
  float lush = cushion.look.y * .42 + leaf.look.y * mix(.12, .34, close) + drip * .16 + mid.r * .16;
  vec3 moss = mossTint(wide, mid, lawn) * mix(mix(mix(.62, .10, smoothstep(10., 34., seen)), .52, lawn * .5), 1.45, smoothstep(.16, .86, lush));

  vec3 b = p / bodyScale;
  float grain = texture(noiseMap, p * vec3(.23, .034, .23)).r, fine = texture(noiseMap, p / 6.1).a;
  // growth rings on the short horns and claws, stained toward the root
  float great = step(90., b.z) * step(100., b.y), hard = max(great, step(50., b.z) * step(b.y, 98.) + step(b.y, 26.));
  // the great horn is wound like a rope, wider below
  float phase = mix(b.y * 3.1 + mid.r * 5. + fine * 1.5, b.y * 1.75 + atan(b.x, b.z - 113.) + mid.r * 2. + fine * .8, great);
  float ring = sin(phase), root = great > 0. ? smoothstep(172., 118., b.y) * .75 : b.y < 30. ? smoothstep(3., 11., b.y) : smoothstep(62., 84., b.y);
  vec3 ivory = mix(vec3(.560, .455, .300), vec3(.820, .735, .560), smoothstep(.25, .75, grain * .6 + fine * .4)) * mix(1., mix(.86, .58, great), smoothstep(-.3, -.95, ring)) * mix(vec3(1.), vec3(.50, .38, .28), root);
  // hide: dark and folded, darkest inside the ears as it was drawn
  vec3 look = vec3(${glsl(EAR_LOOK)} * vec3(b.x < 0. ? -1. : 1., 1., 1.));
  float inner = step(97., b.y) * step(b.z, 60.) * step(-20., b.z) * smoothstep(.15, .55, dot(bn, normalize(look)));
  float vein = texture(noiseMap, p * vec3(.16, .012, .16) + .2).r;
  vec3 hide = mix(vec3(.105, .066, .046), vec3(.330, .222, .150), smoothstep(.2, .8, chip.look.y * .4 + grain * .35 + fine * .25));
  hide = mix(hide, mix(vec3(.036, .014, .013), vec3(.215, .078, .056), smoothstep(.30, .78, vein * .75 + fine * .25)), inner);
  vec3 skin = mix(hide, ivory, min(hard, 1.));

  diffuseColor.rgb = mix(mix(rock, moss, hold * (1. - smoothstep(160., 700., seen) * .20)), skin, vBare);
  float soft = hold;
  vec3 stoneSlope = big.slope * .55 + block.slope * .60 + chip.slope * .65 * close;
  vec3 skinSlope = chip.slope * mix(.45, .12, min(hard, 1.)) * close + block.slope * .12 + vec3(0., cos(phase) * mix(.10, .42, great) * min(hard, 1.), 0.);
  vec3 mossSlope = cushion.slope * .85 + leaf.slope * .62 * close;
  vec3 facet = tilt(bn, mix(mix(stoneSlope, mossSlope, soft), skinSlope, vBare));
  float hollow = mix(mix(.48, 1., smoothstep(.05, .55, block.look.x * .6 + big.look.x * .4)), mix(mix(.62, .35, smoothstep(10., 34., seen)), 1., smoothstep(.05, .7, cushion.look.x)), soft);
  hollow = mix(hollow, .85, vBare);
  float fuzz = soft;`

const MIST_LIGHT = /* glsl */`
  reflectedLight.indirectDiffuse *= mix(vec3(.42, .46, .52), vec3(1.), vOpen) * hollow;
  reflectedLight.directDiffuse *= mix(1., hollow, .5);
  vec3 toEye = normalize(vViewPosition);
  reflectedLight.directDiffuse += backlight(nonPerturbedNormal, toEye, .05 + .24 * fuzz);
  // wet stone catches the sky at a slant
  float slant = pow(1. - abs(dot(normalize(mix(nonPerturbedNormal, normal, .35)), toEye)), 4.);
  reflectedLight.indirectDiffuse += vec3(.085, .098, .102) * slant * (1. - soft) * vOpen * hollow;`

/** Outline, texture strokes, wash and dots: the four hands of a landscape painting, in that order of size. */
const INK_HIDE = /* glsl */`
  diffuseColor.rgb = vec3(1.);
  Lay big = lay(stoneMap, q / 47., w, px / 47., py / 47.), block = lay(stoneMap, q / 13. + .3, w, px / 13., py / 13.);
  float close = smoothstep(130., 20., seen);
  float hold = smoothstep(.36, .62, vGrip + (.5 - block.look.x) * .34 + (mid.r - .5) * .3);
  float dressed = 0.; vec4 relief = vec4(.5, .5, 1., 1.);
  if (carving.inside > -.6) {
    dressed = smoothstep(.0, .16, carving.inside) * smoothstep(.30, .55, abs(dot(bn, cross(carving.u, carving.v)))) * smoothstep(.36, .43, texture(noiseMap, p / 27. + .2).r * .62 + block.look.y * .38);
    relief = carved(carving, px, py);
  }
  float turf = ${DESERT ? '0.' : 'smoothstep(.40, .72, bn.y + (mid.r - .5) * .55) * (1. - smoothstep(140., 172., p.y)) * (1. - .92 * dressed)'};
  float soft = max(hold, turf * .85);
  vec3 facet = tilt(bn, (big.slope * 1.3 + block.slope * .8 * close) * mix(1., .35, soft));`

const INK_PAINT = /* glsl */`
  float lit = dot(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse * mix(.45, 1., vOpen), vec3(.33));
  float dark = 1. - smoothstep(.05, .80, lit);

  // strokes keep about the same size on the paper however far the rock is
  float zoom = log2(max(seen, 3.) / 5.) * .80, step0 = floor(zoom), blend = smoothstep(.25, .75, zoom - step0);
  float tile = 5.2 * exp2(step0);
  vec3 bend = p + (vec3(mid.r, wide.r, mid.a) - .5) * tile * .16;
  vec3 wv = pow(abs(bn), vec3(3.)) * vec3(1., .55, 1.); wv /= wv.x + wv.y + wv.z;
  vec4 s0 = strokes(bend / tile, wv, px / tile, py / tile), s1 = strokes(bend / tile * .5 + .21, wv, px / tile * .5, py / tile * .5);
  vec4 marks = mix(s0, s1, blend);
  float craggy = smoothstep(.42, .60, wide.a * .6 + mid.r * .4 + smoothstep(120., 170., p.y) * .4) * (1. - soft);
  float cun = mix(marks.r, marks.g, craggy);
  float need = clamp(dark * 1.05 + .10 - soft * .22, 0., 1.);
  float cut = smoothstep(1. - need - .10, 1. - need + .16, cun);

  // drawn cracks between blocks, only as many as the distance can hold
  float seam = smoothstep(.40, .16, big.look.y) * .9 + smoothstep(.36, .12, block.look.y) * close;
  float rim = pow(1. - abs(dot(nonPerturbedNormal, normalize(vViewPosition))), 5.);
  seam *= 1. - dressed;
  cut *= 1. - .7 * dressed;
  // shade is drawn, not washed: strokes gather where it is dark and the paper shows between them
  float ink = dark * dark * .20 + (1. - relief.b) * dressed * (1. - soft) * .95 + cut * (.40 + .70 * dark) * (1. - .78 * soft) + clamp(seam, 0., 1.) * .55 * (1. - soft * .8) + rim * .45;

  // malachite where it can be held, ochre on bare stone, indigo high up and in the folds
  float dots = smoothstep(.45, .72, marks.b) * soft * smoothstep(.40, .62, mid.a * .6 + dark * .5);
  float pool = marks.a * .55 + mid.r * .45;
  float green = ${DESERT ? 'mix(1., .55, vLawn) * ' : ''}soft * (.14 + .66 * smoothstep(.34, .78, pool)) * mix(.60, 1., dark) + dots * .30;
  float ochre = (1. - soft) * (.16 + .55 * smoothstep(.35, .8, pool)) * (1. - smoothstep(110., 190., p.y) * .7)${DESERT ? ' + soft * vLawn * .42 * pool' : ''};
  float indigo = soft * dark * .20 + (1. - soft) * (.10 + .42 * smoothstep(90., 195., p.y)) * (.5 + pool) + dots * .30;
  ink += dots * .40;
  // the foot of every mass is left to the mist
  float fade = mix(.22, 1., smoothstep(0., 34., vWorldY));
  gl_FragColor = vec4(wash(PAPER, vec4(ink, green, ochre, indigo) * fade), 1.);`

const STROKES = /* glsl */`
  vec4 strokes(vec3 p, vec3 w, vec3 px, vec3 py) {
    vec4 s = vec4(0.);
    if (w.x > .02) s += w.x * textureGrad(brushMap, p.zy, px.zy, py.zy);
    if (w.z > .02) s += w.z * textureGrad(brushMap, p.xy + .37, px.xy, py.xy);
    if (w.y > .02) s += w.y * textureGrad(brushMap, p.xz + .71, px.xz, py.xz);
    return s;
  }`

/**
 * Rock and moss painted in bind space, so every mark stays on its spot of hide.
 * `grip` decides which is which: what looks like moss can be held.
 */
export const hideMaterial = (noise: Data3DTexture, sheets: Sheets, carving: Texture, scale: number): MeshLambertMaterial => {
  const material = new MeshLambertMaterial()
  if (INK) material.defines = { ...material.defines, PAINTED: '' }
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      noiseMap: { value: noise }, stoneMap: { value: sheets.stone }, mossMap: { value: sheets.moss }, brushMap: { value: sheets.brush },
      carveMap: { value: carving }, bodyScale: { value: scale },
    })
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float grip; attribute float open; ${DESERT ? 'attribute float lawn; attribute float bare; varying float vLawn; varying float vBare;' : ''}
        varying vec3 vBind; varying vec3 vBindNormal; varying float vGrip; varying float vOpen; varying mat3 vTurn; varying float vWorldY;`)
      .replace('#include <defaultnormal_vertex>', `#include <defaultnormal_vertex>
        vTurn = normalMatrix * mat3(skinMatrix);`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vBind = position; vBindNormal = normal; vGrip = grip; vOpen = open; ${DESERT ? 'vLawn = lawn; vBare = bare;' : ''}`)
      .replace('#include <skinning_vertex>', '#include <skinning_vertex>\nvWorldY = transformed.y;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <lights_lambert_pars_fragment>', `#include <lights_lambert_pars_fragment>
        uniform sampler2D stoneMap, mossMap, brushMap;
        varying vec3 vBind; varying vec3 vBindNormal; varying float vGrip; varying float vOpen; varying mat3 vTurn; varying float vWorldY;
        ${DESERT ? 'varying float vLawn; varying float vBare;' : ''}
        ${NOISE}${MOSS_TINT}${TRIPLANAR}${CARVING}${STROKES}${BACKLIGHT}`)
      .replace('#include <color_fragment>', PLACE + (INK ? INK_HIDE : DESERT ? MIST_COAT : MIST_HIDE))
      .replace('#include <normal_fragment_maps>', 'normal = normalize(vTurn * facet);')
    shader.fragmentShader = INK
      ? shader.fragmentShader.replace('#include <opaque_fragment>', INK_PAINT)
      : shader.fragmentShader.replace('#include <aomap_fragment>', MIST_LIGHT)
  }
  return material
}
