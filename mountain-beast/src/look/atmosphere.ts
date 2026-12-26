import { BackSide, Mesh, ShaderMaterial, SphereGeometry, type Data3DTexture, type Texture, type Vector3 } from 'three'
import { DESERT } from '../level'
import { AIR, NOISE } from './paint'
import { INK } from './style'

/** Tables of rock standing one behind the other over far dunes. */
const MESAS = /* glsl */`
    if (d.y < .16) for (int i = 0; i < 4; i++) {
      float f = float(i);
      float block = texture(noiseMap, vec3(ring * (.62 + f * .23), .2 + f * .29)).r + (texture(noiseMap, vec3(ring * (5.1 + f), .7)).r - .5) * .05;
      float table = smoothstep(.560, .572, block) * .62 + smoothstep(.635, .643, block) * .38;
      float h = (.092 - f * .020) * table + (.030 - f * .006) * texture(noiseMap, vec3(ring * (1.1 + f), .4)).r - .006;
      float beds = texture(noiseMap, vec3(ring * .8, d.y * 5.5 + f * .3)).r;
      vec3 rock = mix(vec3(.560, .375, .300), vec3(.720, .520, .395), smoothstep(.40, .60, beds));
      vec3 hill = mix(airColor(normalize(vec3(d.x, 0., d.z))), rock, .20 + f * .14);
      c = mix(c, hill, smoothstep(.0008, -.0008, d.y - h) * mix(.10, 1., smoothstep(-.002, h * .8 + .002, d.y)));
    }`

const MIST_SKY = /* glsl */`
  uniform sampler2D skyMap;
  vec3 sky(vec3 d) {
    vec3 c = airColor(d);
    float s = max(dot(d, SUN_DIR), 0.);
    // the sun is only ever a brighter place in the veil
    c += vec3(1., .90, .68) * (pow(s, 90.) * .14 + pow(s, 700.) * .30);

    vec4 torn = texture(noiseMap, d * vec3(5., 9., 5.) + time * .0006);
    vec2 uv = vec2(atan(d.x, d.z) / 6.2831853 + .5 + time * .00003, pow(max(asin(clamp(d.y, -1., 1.)) - .004, 0.) / 1.5708, .625));
    // finer edges than the picture holds
    uv += (torn.ra - .5) * vec2(.0011, .0034);
    vec3 cloud = textureLod(skyMap, uv, 0.).rgb;
    cloud *= smoothstep(0., .03, d.y) * mix(.50, 1., smoothstep(.02, .34, d.y));
    vec3 veil = airColor(normalize(vec3(d.x, max(d.y, 0.) * .35, d.z)));
    ${DESERT ? `// dry air holds only high thin cloud, lit through and through
    c = mix(c, mix(veil, vec3(1., .955, .86), .55 + .45 * smoothstep(.05, .6, cloud.r)), smoothstep(.15, 1., cloud.b) * .46);` : `c = c * (1. - cloud.b) + cloud.r * mix(vec3(.96, .93, .86), vec3(1.06, .96, .78), s * s) * .80 + cloud.g * veil * vec3(.80, .85, .90);`}

    vec2 ring = normalize(d.xz);
    ${DESERT ? MESAS : `if (d.y < .12) for (int i = 0; i < 4; i++) {
      float f = float(i);
      float ridge = texture(noiseMap, vec3(ring * (.42 + f * .33), .2 + f * .29)).r * .62 + texture(noiseMap, vec3(ring * (1.9 + f), .7)).r * .27 + texture(noiseMap, vec3(ring * (6.1 + f), .4)).a * .11;
      float h = (.115 - f * .026) * ridge - .014;
      vec3 hill = mix(airColor(normalize(vec3(d.x, 0., d.z))), vec3(.310, .385, .385), .10 + f * .085);
      // mist lies in the valleys between them
      c = mix(c, hill, smoothstep(.0009, -.0009, d.y - h) * mix(.55, 1., smoothstep(-.010, h, d.y)));
    }`}
    return c;
  }`

const INK_SKY = /* glsl */`
  float peaks(vec2 ring, float seed, float scale) {
    float a = texture(noiseMap, vec3(ring * scale, seed)).r, b = texture(noiseMap, vec3(ring * scale * 2.7, seed + .3)).r;
    float c = texture(noiseMap, vec3(ring * scale * 7.9, seed + .6)).a, e = texture(noiseMap, vec3(ring * scale * 23., seed + .1)).a;
    float crest = 1. - abs(b * 2. - 1.);
    return smoothstep(.30, .85, a) * (.50 + .50 * crest) + (c - .5) * .16 + (e - .5) * .05;
  }
  vec3 sky(vec3 d) {
    vec3 c = airColor(d);
    vec2 ring = normalize(d.xz);
    // a cinnabar sun, printed flat and half drunk by the paper
    float s = acos(clamp(dot(d, SUN_DIR), -1., 1.));
    float grain = softNoise(d * 6.).a;
    c = mix(c, c * vec3(.93, .47, .33), smoothstep(.0405, .0375, s + (grain - .5) * .0016) * (.70 + .20 * texture(noiseMap, d * 6.).a));
    // ranges from far to near; each is darkest along its crest and dissolves before the next begins
    for (int i = 0; i < 5; i++) {
      float f = float(i);
      float h = mix(.335, .060, f / 4.) * peaks(ring, .11 + f * .173, .36 + f * .17) + mix(.045, -.010, f / 4.);
      float below = h - d.y;
      float body = smoothstep(-.0006, .0014, below) * exp(-max(below, 0.) * mix(11., 26., f / 4.));
      float strokes = texture(noiseMap, vec3(ring * 9., d.y * 7. + f * .3)).a;
      float drift = smoothstep(.36, .66, texture(noiseMap, vec3(ring * .9 + time * .0006, d.y * 3.2 + f * .21)).r);
      float tone = body * (.62 + .60 * strokes) * mix(1., .12, drift) * mix(.15, .30, f / 4.);
      c = wash(c, vec4(tone * .72, tone * .12 * f, 0., tone * 1.15));
    }
    return c;
  }`

export class Sky {
  readonly mesh: Mesh
  private readonly time = { value: 0 }

  constructor(noise: Data3DTexture, clouds: Texture) {
    this.mesh = new Mesh(new SphereGeometry(5000, 32, 24), new ShaderMaterial({
      side: BackSide,
      depthWrite: false,
      uniforms: { noiseMap: { value: noise }, skyMap: { value: clouds }, time: this.time },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float time; varying vec3 vDir;\n${AIR}\n${NOISE}\n${INK ? INK_SKY : MIST_SKY}
        void main() { gl_FragColor = vec4(sky(normalize(vDir)), 1.); }`,
    }))
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 3
  }

  update(dt: number, viewer: Vector3): void {
    this.time.value += dt
    this.mesh.position.copy(viewer)
  }
}
