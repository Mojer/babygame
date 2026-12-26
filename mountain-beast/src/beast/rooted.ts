import { BufferAttribute, InstancedBufferAttribute, InstancedBufferGeometry, MeshDepthMaterial, RGBADepthPacking, type IUniform, type MeshLambertMaterial } from 'three'
import { leafMaterial } from '../look/cornerlight'

/** Where one plant stands: bind position, which way is out of the skin, four numbers of its own, and its bones. */
export interface Roots {
  at: Float32Array
  out: Float32Array
  own: Float32Array
  bone: Uint8Array
  weight: Float32Array
}

export const emptyRoots = (count: number): Roots => ({
  at: new Float32Array(count * 3), out: new Float32Array(count * 3), own: new Float32Array(count * 4),
  bone: new Uint8Array(count * 4), weight: new Float32Array(count * 4),
})

/** One small model standing on many spots of the skin; every spot is carried by its own bones. */
export const rootedGeometry = (model: { position: number[]; uv: number[]; index: number[]; normal?: number[] }, roots: Roots): InstancedBufferGeometry => {
  const g = new InstancedBufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(model.position), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array(model.uv), 2))
  g.setAttribute('normal', new BufferAttribute(new Float32Array(model.normal ?? model.position.map((_, i) => +(i % 3 === 1))), 3))
  g.setIndex(model.index)
  g.setAttribute('rootAt', new InstancedBufferAttribute(roots.at, 3))
  g.setAttribute('rootOut', new InstancedBufferAttribute(roots.out, 3))
  g.setAttribute('own', new InstancedBufferAttribute(roots.own, 4))
  g.setAttribute('skinIndex', new InstancedBufferAttribute(roots.bone, 4))
  g.setAttribute('skinWeight', new InstancedBufferAttribute(roots.weight, 4))
  return g
}

/**
 * A material that grows the model. `grow` is the body of void grow(out vec3 at, out vec3 n): the vertex
 * in bind space, before the bones carry it (or in the world, for plants `standing` on the ground); `helpers` stands before it. `tell` runs once the corner is lit, `paint` is the fragment's main.
 */
export const growing = (declare: string, helpers: string, grow: string, uniforms: Record<string, IUniform>, tell: string, paint: string, standing = false): MeshLambertMaterial =>
  leafMaterial(declare + grow + tell + standing, uniforms, standing ? `
    attribute vec3 rootAt; attribute vec3 rootOut; attribute vec4 own;
    ${declare}${helpers}
    void grow(out vec3 at, out vec3 n) { ${grow} }
    void main() {
      vec3 transformed, n; grow(transformed, n);
      n = normalize(n);
      vec4 mv = viewMatrix * vec4(transformed, 1.);
      gl_Position = projectionMatrix * mv;
      vec3 fromEye = transformed - cameraPosition;
      haze(fromEye);
      vLight = sunlight(transformed, n, -mv.z) + skylight(n);
      ${tell}
    }` : `
    #include <skinning_pars_vertex>
    attribute vec3 rootAt; attribute vec3 rootOut; attribute vec4 own;
    ${declare}${helpers}
    void grow(out vec3 at, out vec3 n) { ${grow} }
    void main() {
      #include <skinbase_vertex>
      vec3 grown, objectNormal; grow(grown, objectNormal);
      #include <skinnormal_vertex>
      vec3 root = (skinMatrix * vec4(rootAt, 1.)).xyz, away = root - cameraPosition;
      // round the far side of the beast nothing can be seen of it
      if (dot(mat3(skinMatrix) * rootOut, away) > .45 * length(away)) { gl_Position = vec4(2., 2., 2., 1.); return; }
      vec3 transformed = grown;
      #include <skinning_vertex>
      vec4 mv = viewMatrix * vec4(transformed, 1.);
      gl_Position = projectionMatrix * mv;
      vec3 n = normalize(objectNormal), fromEye = transformed - cameraPosition;
      haze(fromEye);
      vLight = sunlight(transformed, n, -mv.z) + skylight(n);
      ${tell}
    }`, `${declare}${paint}`)

/** The matching material for the shadow maps; `cut` discards what the leaf leaves open. */
export const growingShadow = (declare: string, grow: string, uniforms: Record<string, IUniform>, helpers: string, cut: string): MeshDepthMaterial => {
  const material = new MeshDepthMaterial({ depthPacking: RGBADepthPacking, side: 2 })
  material.customProgramCacheKey = () => `shadow${declare}${grow}`
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 rootAt; attribute vec3 rootOut; attribute vec4 own;
        ${declare}
        void grow(out vec3 at, out vec3 n) { ${grow} }`)
      .replace('#include <begin_vertex>', 'vec3 grown, unused; grow(grown, unused); vec3 transformed = grown;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${declare}${helpers}`)
      .replace('#include <map_fragment>', cut)
  }
  return material
}
