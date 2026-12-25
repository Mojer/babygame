import {
  FloatType, NearestFilter, OrthographicCamera, Scene, ShaderChunk, ShaderMaterial, SkinnedMesh, Vector3, WebGLRenderTarget,
} from 'three'
import type { Game } from './main'
import type { Anchor } from './beast/surface'

/**
 * Measures how far climbing anchors sit from the surface the GPU really draws.
 * Each sample renders the skinned mesh straight down its normal and reads back
 * the distance to the drawn surface at the anchor's pixel.
 */
export const verifyOnGpu = (game: Game, samples: number): { samples: number; meanMm: number; worstMm: number } => {
  const { sim, view, renderer } = game
  view.sync()
  const material = new ShaderMaterial({
    vertexShader: `
      ${ShaderChunk.skinning_pars_vertex}
      varying float depth;
      void main() {
        vec3 transformed = position;
        ${ShaderChunk.skinbase_vertex}
        ${ShaderChunk.skinning_vertex}
        vec4 seen = modelViewMatrix * vec4(transformed, 1.);
        depth = -seen.z;
        gl_Position = projectionMatrix * seen;
      }`,
    fragmentShader: 'varying float depth; void main(){ gl_FragColor = vec4(depth, 0., 0., 1.); }',
  })
  const mesh = new SkinnedMesh(sim.surface.geometry, material)
  mesh.bind(view.skinMesh.skeleton, view.skinMesh.bindMatrix)
  mesh.frustumCulled = false
  const scene = new Scene()
  scene.add(mesh)

  const target = new WebGLRenderTarget(1, 1, { type: FloatType, minFilter: NearestFilter, magFilter: NearestFilter })
  // close above the skin, so that no other fold of it comes between
  const height = 0.1
  const camera = new OrthographicCamera(-0.0005, 0.0005, 0.0005, -0.0005, 0.001, 1)
  const pixel = new Float32Array(4)
  const old = renderer.getRenderTarget()
  let sum = 0, worst = 0
  for (let i = 0; i < samples; i++) {
    const b1 = Math.random() * 0.5, b2 = Math.random() * 0.5
    const anchor: Anchor = { tri: Math.floor(Math.random() * sim.surface.triCount), b0: 1 - b1 - b2, b1, b2 }
    const p = sim.surface.point(anchor), n = sim.surface.normal(anchor)
    camera.position.copy(p).addScaledVector(n, height)
    camera.up.copy(Math.abs(n.y) > 0.9 ? new Vector3(1, 0, 0) : new Vector3(0, 1, 0))
    camera.lookAt(p)
    renderer.setRenderTarget(target)
    renderer.clear()
    renderer.render(scene, camera)
    renderer.readRenderTargetPixels(target, 0, 0, 1, 1, pixel)
    const error = Math.abs(pixel[0] - height)
    sum += error
    worst = Math.max(worst, error)
  }
  renderer.setRenderTarget(old)
  target.dispose()
  material.dispose()
  return { samples, meanMm: (sum / samples) * 1000, worstMm: worst * 1000 }
}
