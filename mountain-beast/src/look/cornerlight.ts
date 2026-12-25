import { MeshLambertMaterial, Vector3, Vector4, type IUniform, type PerspectiveCamera } from 'three'
import { FOG } from './paint'
import { INK } from './style'

/**
 * Leaves lie over each other many times deep. What sun, shadow, sky and haze do to them is worked
 * out at their corners, because at every pixel of every layer the shadow alone is five lookups.
 */
const CORNER_LIGHT = /* glsl */`
  #include <lights_pars_begin>
  #if defined(USE_SHADOWMAP) && NUM_SUN_LIGHT_SHADOWS > 0
    uniform sampler2DShadow sunShadowMap[NUM_SUN_LIGHT_SHADOWS];
    uniform mat4 sunShadowMatrix[NUM_SUN_LIGHT_SHADOWS * 2];
    uniform vec4 sunShadowCascade[NUM_SUN_LIGHT_SHADOWS * 2];
  #endif
  uniform float fogDensity;
  varying vec3 vLight; varying vec4 vHaze; varying float vSeen;
  ${FOG}
  float shadeAt(vec3 p, float depth) {
    #if defined(USE_SHADOWMAP) && NUM_SUN_LIGHT_SHADOWS > 0
      // the fine map near the eye, the wide one beyond; see sunlight.ts
      int i = depth < sunShadowCascade[0].z ? 0 : 1;
      vec3 c = (sunShadowMatrix[i] * vec4(p, 1.)).xyz;
      float r = i == 0 ? .0011 : .0005;
      c.z -= .0005;
      if (c.z > 1.) return 1.;
      return .25 * (texture(sunShadowMap[0], c + vec3(r * .35, r, 0.)) + texture(sunShadowMap[0], c + vec3(-r * .5, r * .35, 0.))
        + texture(sunShadowMap[0], c + vec3(-r * .2, -r, 0.)) + texture(sunShadowMap[0], c + vec3(r * .5, -r * .3, 0.)));
    #else
      return 1.;
    #endif
  }
  vec3 sunlight(vec3 p, vec3 n, float depth) {
    vec3 seen = mat3(viewMatrix) * n;
    vec3 light = sunLights[0].color * max(dot(seen, sunLights[0].direction), 0.) * shadeAt(p + n * .10, depth);
    for (int i = 0; i < NUM_DIR_LIGHTS; i++) light += directionalLights[i].color * max(dot(seen, directionalLights[i].direction), 0.);
    return light * RECIPROCAL_PI;
  }
  vec3 skylight(vec3 n) { return (ambientLightColor + getHemisphereLightIrradiance(hemisphereLights[0], mat3(viewMatrix) * n)) * RECIPROCAL_PI; }
  /** The share of sunlight that shines through thin growth toward the eye. */
  float glowThrough(vec3 n, vec3 fromEye) { return pow(max(dot(fromEye, SUN_DIR), 0.), 3.) * pow(1. - abs(dot(n, fromEye)), 2.); }
  void haze(vec3 fromEye) {
    float keep = exp(-fogDensity * fogDepth(fromEye, cameraPosition.y));
    vSeen = length(fromEye);
    vHaze = vec4(airColor(fromEye / vSeen) * mix(${INK ? '1.' : '.80'}, 1., smoothstep(.55, .05, keep)), keep);
  }`

const HAZED = /* glsl */`
  varying vec3 vLight; varying vec4 vHaze; varying float vSeen;
  const vec3 GLOW = vec3(1., .80, .42);
  vec3 hazed(vec3 c) { return mix(vHaze.rgb, c, vHaze.a); }`

const hero: IUniform<Vector4> = { value: new Vector4(0, 0, -1, 1) }
/** Keeps a gap in the leaves between the lens and the player. `tall` is the height of the picture in pixels. */
export const keepInView = (player: Vector3, camera: PerspectiveCamera, tall: number): void => {
  const p = player.clone().project(camera), far = player.distanceTo(camera.position)
  hero.value.set((p.x * 0.5 + 0.5) * tall * camera.aspect, (p.y * 0.5 + 0.5) * tall, far - 0.8, (1.5 * tall) / (2 * far * Math.tan((camera.fov * Math.PI) / 360)))
}

/** A material for cut-out leaves. `vertex` and `fragment` are whole shaders except for the shared head. */
export const leafMaterial = (key: string, uniforms: Record<string, IUniform>, vertex: string, fragment: string): MeshLambertMaterial => {
  const material = new MeshLambertMaterial({ side: 2, alphaToCoverage: true })
  // three tells programs apart by the text of the function below, which is the same for all of them
  material.customProgramCacheKey = () => key
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms, { hero })
    shader.vertexShader = `#include <common>\n${CORNER_LIGHT}\n${vertex}`
    shader.fragmentShader = `#include <common>\n${HAZED}\n${fragment}`
  }
  return material
}
