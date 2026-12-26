import { ShaderChunk, Vector3 } from 'three'
import { DESERT } from '../level'
import { INK } from './style'

/**
 * Low afternoon sun just behind the beast as it is first met. tools/art/sky.mjs lights the clouds from the same side.
 * In the desert it stands to one side, so that the patches of the beast's coat can be told apart.
 */
export const SUN = (DESERT ? new Vector3(0.78, 0.56, -0.26) : new Vector3(-0.24, 0.40, -0.89)).normalize()

const glsl = (v: Vector3) => `vec3(${v.x.toFixed(5)}, ${v.y.toFixed(5)}, ${v.z.toFixed(5)})`

export const NOISE = /* glsl */`
  uniform sampler3D noiseMap;
  // stays smooth when one texel covers many pixels, so it can be used for relief up close
  vec4 softNoise(vec3 p) {
    vec3 t = p * 64. + .5, i = floor(t), f = t - i;
    return texture(noiseMap, (i + f * f * f * (f * (f * 6. - 15.) + 10.) - .5) / 64.);
  }`

const MIST = /* glsl */`
  vec3 encode(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(.41667)) - .055, step(.0031308, c)); }
  vec3 toDisplay(vec3 c) {
    c = mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, .90);
    c = encode(clamp(c * (1. + c * .16) / (1. + c * .60), 0., 1.));
    // deep tones lean green-blue, bright ones toward old paper
    float v = dot(c, vec3(.3, .59, .11));
    return clamp(c + mix(vec3(-.006, .004, .008), vec3(.014, .008, -.016), smoothstep(.12, .75, v)), 0., 1.);
  }

  /** What the air looks like in a direction, in display colours: everything far away fades into this. */
  vec3 airColor(vec3 d) {
    float up = max(d.y, 0.);
    float toSun = dot(normalize(d.xz + 1e-5), normalize(SUN_DIR.xz)) * .5 + .5;
    float s = max(dot(d, SUN_DIR), 0.);
    vec3 low = mix(${DESERT ? 'vec3(.800, .735, .640), vec3(.950, .850, .680)' : 'vec3(.600, .650, .640), vec3(.880, .846, .742)'}, toSun * toSun);
    vec3 high = mix(${DESERT ? 'vec3(.205, .430, .640), vec3(.400, .600, .720)' : 'vec3(.340, .435, .470), vec3(.500, .578, .580)'}, toSun);
    vec3 c = mix(low, high, 1. - exp(-up * 2.4));
    c += vec3(1., .84, .60) * (pow(s, 5.) * .10 + pow(s, 26.) * .12);
    return c * (1. - .14 * smoothstep(0., -.5, d.y));
  }`

const PAPER_AND_INK = /* glsl */`
  const vec3 PAPER = vec3(.948, .922, .858);
  /** Pigments take light out of the paper, as a wash does: ink, malachite, ochre, indigo. */
  vec3 wash(vec3 ground, vec4 pigment) {
    return ground * exp(-(pigment.x * vec3(2.25, 2.16, 2.00) + pigment.y * vec3(1.32, .52, .86)
      + pigment.z * vec3(.20, .50, 1.05) + pigment.w * vec3(1.15, .66, .34)));
  }
  vec3 toDisplay(vec3 c) {
    c = clamp(c * 1.12 / (1. + c * .42), 0., 1.);
    return PAPER * mix(vec3(1.), pow(c, vec3(.45)), .95);
  }

  /** Empty paper, a little stained toward the top and warm around the sun. */
  vec3 airColor(vec3 d) {
    float up = max(d.y, 0.), s = max(dot(d, SUN_DIR), 0.);
    vec3 c = wash(PAPER, vec4(.055 * smoothstep(.10, .95, up), 0., .05 * (1. - up), .10 * smoothstep(.05, .9, up)));
    return mix(c, vec3(.985, .935, .820), pow(s, 6.) * .55);
  }`

/** Thin everywhere, thick near the ground: feet sink into mist while the back stays readable. */
export const FOG = /* glsl */`
  float fogDepth(vec3 offset, float eye) {
    const float FALL = ${INK ? '30.' : DESERT ? '34.' : '26.'};
    float far = length(offset), rise = offset.y;
    float a = exp(-max(eye, 0.) / FALL), b = exp(-max(eye + rise, 0.) / FALL);
    float mist = abs(rise) < .5 ? a : FALL * (a - b) / rise;
    return far * (${INK ? '.00052 + .00200' : DESERT ? '.00026 + .00060' : '.00046 + .00110'} * max(mist, 0.));
  }`

ShaderChunk.common += `
#ifndef PAINT_COMMON
#define PAINT_COMMON
${INK ? '#define INK' : ''}
const vec3 SUN_DIR = ${glsl(SUN)};
${INK ? PAPER_AND_INK : MIST}
#endif
`
/** For shaders of our own, which do not include three's common chunk. */
export const AIR = `${INK ? '#define INK' : ''}\nconst vec3 SUN_DIR = ${glsl(SUN)};\n${INK ? PAPER_AND_INK : MIST}`

// colours reach the frame ready to look at, so haze and paper mix the way paint does
ShaderChunk.tonemapping_fragment = '#ifndef PAINTED\n gl_FragColor.rgb = toDisplay(gl_FragColor.rgb);\n#endif'
ShaderChunk.colorspace_fragment = ''
ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vFogOffset;\n#endif'
ShaderChunk.fog_vertex = '#ifdef USE_FOG\n vFogOffset = mvPosition.xyz * mat3(viewMatrix);\n#endif'
ShaderChunk.fog_pars_fragment = `#ifdef USE_FOG\n uniform vec3 fogColor; uniform float fogDensity; varying vec3 vFogOffset;\n${FOG}\n#endif`
ShaderChunk.fog_fragment = `#ifdef USE_FOG
  float keep = exp(-fogDensity * fogDepth(vFogOffset, cameraPosition.y));
  // air in the shadow of something vast is darker than the open air beyond it
  gl_FragColor.rgb = mix(airColor(normalize(vFogOffset)) * mix(${INK ? '1.' : '.80'}, 1., smoothstep(.55, .05, keep)), gl_FragColor.rgb, keep);
#endif`

/** Fuzz and thin edges glow when the sun is behind them; shared by moss, grass and trees. */
export const BACKLIGHT = /* glsl */`
  vec3 backlight(vec3 normal, vec3 toEye, float fuzz) {
    vec3 sun = normalize((viewMatrix * vec4(SUN_DIR, 0.)).xyz);
    float through = pow(max(dot(-toEye, sun), 0.), 3.);
    return vec3(1., .80, .42) * through * pow(1. - abs(dot(normal, toEye)), 2.) * fuzz;
  }`
