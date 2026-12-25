import { Matrix4, OrthographicCamera, Vector3, Vector4, type Frustum, type Light, type PerspectiveCamera } from 'three'
import { SunLight } from 'three/examples/jsm/lights/SunLight.js'
import { SunLightShadow } from 'three/examples/jsm/lights/SunLightShadow.js'

/** How far in front of the eye the fine shadow reaches, in metres. */
const NEAR_REACH = 24
/** Casters this far toward the sun still darken the fine shadow. */
const CASTERS = 700

interface Internals {
  _cameras: OrthographicCamera[]
  _matrices: Matrix4[]
  _frustums: Frustum[]
  _viewports: Vector4[]
  _cascadeData: Vector4[]
  _updateMatrix(camera: OrthographicCamera, matrix: Matrix4, frustum: Frustum, viewport: Vector4): void
}

/**
 * Two shadow maps: a fine one around the viewer, and one that holds the whole beast.
 * three's own split follows the view distance, which would leave the player's shadow a blur.
 */
class BeastShadow extends SunLightShadow {
  readonly beast = new Vector3()
  reach = 215

  override updateMatrices(light: Light, view?: PerspectiveCamera): void {
    if (!view) return
    const own = this as unknown as Internals
    const inset = 3 / this.mapSize.x
    own._viewports.slice(0, 2).forEach((v, i) => v.set(i + inset, inset, 1 - 2 * inset, 1 - 2 * inset))
    const sun = new Vector3().setFromMatrixPosition(light.matrixWorld).normalize()
    const turn = new Matrix4().lookAt(sun, new Vector3(), new Vector3(0, 1, 0))

    const half = Math.tan((view.fov * Math.PI) / 360), across = Math.hypot(half, half * view.aspect)
    const middle = NEAR_REACH * 0.62
    const fine = Math.hypot(NEAR_REACH - middle, NEAR_REACH * across)
    this.aim(own, 0, turn, view.getWorldDirection(new Vector3()).multiplyScalar(middle).add(view.position), fine, CASTERS, fine)
    // the low sun throws the shadow far past the beast
    this.aim(own, 1, turn, this.beast, this.reach, this.reach * 2, this.reach * 4)
    own._cascadeData[0].set(-1e10, NEAR_REACH, NEAR_REACH * 0.8, 0)
    own._cascadeData[1].set(NEAR_REACH * 0.8, 1e10, 9e9, 0)
  }

  private aim(own: Internals, i: number, turn: Matrix4, centre: Vector3, radius: number, before: number, after: number): void {
    // move in whole texels, or the edges crawl while walking
    const texel = (2 * radius) / this.mapSize.x
    const at = centre.clone().applyMatrix4(turn.clone().transpose())
    at.x = Math.round(at.x / texel) * texel
    at.y = Math.round(at.y / texel) * texel
    at.z += before
    const c = own._cameras[i]
    c.position.copy(at.applyMatrix4(turn))
    c.quaternion.setFromRotationMatrix(turn)
    c.left = c.bottom = -radius
    c.right = c.top = radius
    c.near = 0
    c.far = before + after
    c.updateProjectionMatrix()
    c.updateMatrixWorld()
    own._updateMatrix(c, own._matrices[i], own._frustums[i], own._viewports[i])
  }
}

export class Sunlight extends SunLight {
  override shadow = new BeastShadow()
}
