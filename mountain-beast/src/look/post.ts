import {
  DepthTexture, LinearFilter, LinearMipmapLinearFilter, Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial,
  Vector2, Vector3, WebGLRenderTarget, type Data3DTexture, type PerspectiveCamera, type WebGLRenderer,
} from 'three'
import { AIR, NOISE, SUN } from './paint'
import { INK } from './style'

const COMMON = /* glsl */`
  uniform sampler2D colour, depth, soft; uniform vec2 size, lens; uniform vec3 sun; uniform float time; varying vec2 at;
  float eyeDepth(vec2 p) { float d = texture2D(depth, p).r; return lens.x * lens.y / (lens.y - d * (lens.y - lens.x)); }
  float hash(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
  /** A small picture read through a cubic filter: plain filtering shows its squares as edges in the sky. */
  vec4 blurred(sampler2D picture, vec2 p, int level) {
    vec2 s = vec2(textureSize(picture, level)), q = p * s - .5, f = fract(q), b = q - f, g = 1. - f;
    vec2 w0 = g * g * g / 6., w1 = (4. - 6. * f * f + 3. * f * f * f) / 6., w3 = f * f * f / 6., w2 = 1. - w0 - w1 - w3;
    vec2 m = w0 + w1, n = w2 + w3, lo = (b - .5 + w1 / m) / s, hi = (b + 1.5 + w3 / n) / s;
    float l = float(level);
    return (textureLod(picture, lo, l) * m.x + textureLod(picture, vec2(hi.x, lo.y), l) * n.x) * m.y
      + (textureLod(picture, vec2(lo.x, hi.y), l) * m.x + textureLod(picture, hi, l) * n.x) * n.y;
  }`

/** Drawn small: rgb the glow around bright things, a the light spilling past the silhouette toward the eye. */
const MIST_SOFT = /* glsl */`
  void main() {
    float shafts = 0.;
    if (sun.z > 0.) {
      const int STEPS = 22;
      vec2 stride = (sun.xy - at) * (.92 / float(STEPS)), p = at + stride * hash(gl_FragCoord.xy);
      float weight = 1., total = 0.;
      for (int i = 0; i < STEPS; i++) {
        vec2 q = clamp(p, 0., 1.);
        float s = dot(textureLod(colour, q, 3.).rgb, vec3(.3, .59, .11));
        shafts += s * smoothstep(.62, .98, s) * step(.99999, texture2D(depth, q).r) * weight;
        total += weight; weight *= .94; p += stride;
      }
      shafts *= sun.z / total;
    }
    gl_FragColor = vec4(blurred(colour, at, 4).rgb * .5 + blurred(colour, at, 6).rgb * .5, shafts);
  }`

const MIST_FINISH = /* glsl */`
  void main() {
    vec3 c = texture2D(colour, at).rgb;
    vec4 light = blurred(soft, at, 0);
    vec3 near = textureLod(colour, at, 2.5).rgb, wide = light.rgb;
    c += (c - near) * .22;
    c = mix(c, wide, .06) + wide * smoothstep(.52, 1.05, wide) * vec3(.27, .245, .20);
    c = 1. - (1. - c) * (1. - light.a * vec3(.52, .44, .31));
    // the eye opens up in the shade of the beast
    float level = dot(textureLod(colour, vec2(.5), 20.).rgb, vec3(.3, .59, .11));
    c = pow(c, vec3(mix(.73, 1., smoothstep(.22, .50, level))));
    // a printed look: firm middle, quiet colour, corners falling away
    c = mix(c, c * c * (3. - 2. * c), .32);
    c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, .94);
    vec2 v = (at - .5) * vec2(size.x / size.y, 1.);
    c *= 1. - .27 * smoothstep(.40, 1.10, length(v));
    c += (hash(gl_FragCoord.xy + fract(time) * 61.) - .5) * .018;
    gl_FragColor = vec4(c, 1.);
  }`

const INK_FINISH = /* glsl */`
  void main() {
    vec2 px = 1. / size;
    float scale = size.y / 900.;
    vec3 sheet = vec3(gl_FragCoord.xy / (scale * 900.), .37);
    vec4 fibre = texture(noiseMap, sheet * vec3(2.1, 2.1, 1.)), pressure = texture(noiseMap, sheet * 5.3 + .2);
    // the brush never follows an edge exactly
    vec2 p = at + (vec2(fibre.a, pressure.a) - .5) * px * scale * 3.2;
    vec3 c = texture2D(colour, p).rgb;

    // contour lines where one form passes in front of another, swelling and running dry
    float z = eyeDepth(p), reach = scale * mix(.7, 2.1, pressure.r);
    float jump = 0., solid = texture2D(colour, p).a;
    for (int i = 0; i < 4; i++) {
      float a = float(i) * .7854;
      vec2 o = vec2(cos(a), sin(a)) * px * reach;
      jump = max(jump, abs(1. / eyeDepth(p + o) + 1. / eyeDepth(p - o) - 2. / z) * z * z);
      solid = min(solid, min(texture2D(colour, p + o * 1.5).a, texture2D(colour, p - o * 1.5).a));
    }
    float line = smoothstep(.55 + z * .012, 1.6 + z * .045, jump) * smoothstep(.22, .50, pressure.r + .12) * exp(-z * .0021) * step(z, 2500.)
      // leaves and blades are strokes already and need no line round them
      * smoothstep(.975, .995, min(solid, textureLod(colour, p, 1.4).a));
    c *= 1. - line * vec3(.74, .72, .66);

    // pigment gathers at the rim of a wash
    vec3 soft = textureLod(colour, p, 2.2).rgb, wide = textureLod(colour, p, 4.).rgb;
    float gather = clamp(dot(soft - c, vec3(.4)), 0., 1.) + .5 * clamp(dot(wide - c, vec3(.33)), 0., 1.);
    c *= 1. - gather * .42;

    // the sheet itself
    float hair = texture(noiseMap, vec3(sheet.x * 9., sheet.y * 34., .5)).a * .5 + texture(noiseMap, vec3(sheet.x * 31., sheet.y * 8., .8)).a * .5;
    c *= .972 + .050 * hair + .018 * (fibre.r - .5);
    vec2 v = (at - .5) * vec2(size.x / size.y, 1.);
    c *= mix(vec3(1.), vec3(.955, .930, .875), smoothstep(.45, 1.05, length(v) + (fibre.r - .5) * .16));
    gl_FragColor = vec4(c, 1.);
  }`

/** The soft light is worked out on a sheet this many times smaller. */
const SMALLER = 5

/** Draws the scene off screen, then finishes it like a print or like a sheet of paper. */
export class Post {
  private readonly target: WebGLRenderTarget
  private readonly soft = INK ? null : new WebGLRenderTarget(4, 4, { depthBuffer: false })
  private readonly material: ShaderMaterial
  private readonly softMaterial: ShaderMaterial
  private readonly sheet: Mesh
  private readonly scene = new Scene()
  private readonly camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1)

  constructor(private readonly renderer: WebGLRenderer, noise: Data3DTexture) {
    this.target = new WebGLRenderTarget(4, 4, {
      samples: 4, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, depthTexture: new DepthTexture(4, 4),
    })
    const uniforms = {
      colour: { value: this.target.texture }, depth: { value: this.target.depthTexture }, soft: { value: this.soft?.texture ?? null }, noiseMap: { value: noise },
      size: { value: new Vector2() }, lens: { value: new Vector2() }, sun: { value: new Vector3() }, time: { value: 0 },
    }
    const pass = (finish: string) => new ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms,
      vertexShader: 'varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `${AIR}\n${NOISE}\n${COMMON}\n${finish}`,
    })
    this.material = pass(INK ? INK_FINISH : MIST_FINISH)
    this.softMaterial = pass(MIST_SOFT)
    this.sheet = new Mesh(new PlaneGeometry(2, 2), this.material)
    this.sheet.frustumCulled = false
    this.scene.add(this.sheet)
  }

  /** Height in pixels of what is drawn before the finish. */
  get tall(): number {
    return this.target.height
  }

  /** `share` of the screen's width and height is really drawn; the finish is always laid on at full size. */
  resize(share: number): void {
    const size = this.renderer.getDrawingBufferSize(this.material.uniforms.size.value as Vector2)
    this.target.setSize(Math.round(size.x * share), Math.round(size.y * share))
    this.soft?.setSize(Math.ceil(size.x / SMALLER), Math.ceil(size.y / SMALLER))
  }

  render(scene: Scene, camera: PerspectiveCamera, dt: number): void {
    const { sun, lens, time } = this.material.uniforms
    ;(time.value as number) = (time.value as number) + dt
    lens.value.set(camera.near, camera.far)
    camera.updateMatrixWorld()
    const facing = camera.getWorldDirection(new Vector3()).dot(SUN)
    sun.value.copy(camera.position).addScaledVector(SUN, 1000).project(camera)
    sun.value.set(sun.value.x * 0.5 + 0.5, sun.value.y * 0.5 + 0.5, Math.max(0, Math.min(1, (facing - 0.15) * 2)))

    this.renderer.setRenderTarget(this.target)
    this.renderer.render(scene, camera)
    if (this.soft) {
      this.sheet.material = this.softMaterial
      this.renderer.setRenderTarget(this.soft)
      this.renderer.render(this.scene, this.camera)
      this.sheet.material = this.material
    }
    this.renderer.setRenderTarget(null)
    this.renderer.render(this.scene, this.camera)
  }
}
