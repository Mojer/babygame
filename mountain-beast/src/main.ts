import { PCFShadowMap, Scene, Vector3, WebGLRenderer } from 'three'
import { DEFAULT_TUNING } from './beast/motion'
import { Sound } from './audio'
import { download } from './download'
import type { Anchor } from './beast/surface'
import { useShape } from './beast/shape'
import { BeastView } from './beast/view'
import elkUrl from './art/beast.bin?url'
import hornedUrl from './art/horned.bin?url'
import { DESERT, TEXT } from './level'
import { CameraRig } from './camera'
import { Input } from './input'
import { GustView } from './gusts'
import { Avatar } from './player/avatar'
import { Traveller } from './player/traveller'
import travellerUrl from './art/traveller.bin?url'
import { RouteBot, WanderBot } from './player/bot'
import type { Controls } from './player/player'
import { Sim } from './sim'
import { Hud } from './ui/hud'
import { pickLevel, wasAsked } from './ui/levels'
import { buildPanel } from './ui/panel'
import { verifyOnGpu } from './verify'
import type { Cave } from './wind'
import { World, blobShadow } from './world'
import { keepInView } from './look/cornerlight'
import { foliageTexture } from './look/foliage'
import { noiseTexture } from './look/noise'
import { Post } from './look/post'
import { Pace } from './look/pace'
import { loadSheets, type Sheets } from './look/sheets'

const MAX_STEP = 1 / 60
/** Pixels per CSS pixel. Edges are smoothed four times over, so finer than this only costs time. */
const SHARPEST = 1.5

export class Game {
  autopilot: 'off' | 'wander' | 'summit' = 'off'
  paused = false
  readonly renderer = new WebGLRenderer({ powerPreference: 'high-performance' })
  readonly scene = new Scene()
  readonly sim: Sim
  readonly rig: CameraRig
  readonly view: BeastView
  readonly avatar: Avatar
  private readonly traveller: Traveller
  private readonly noise = noiseTexture()
  private readonly world: World
  private readonly post = new Post(this.renderer, this.noise)
  private readonly pace = new Pace()
  private readonly input: Input
  private readonly hud = new Hud(() => this.restart(), () => void this.chooseLevel())
  private readonly gusts: GustView
  private readonly sound: Sound
  private readonly shadow = blobShadow()
  private readonly wander = new WanderBot()
  private readonly climber: RouteBot
  private last = performance.now()
  private skin: Anchor | null = null
  private skinAge = 0
  fps = 60

  constructor(sheets: Sheets, traveller: ArrayBuffer) {
    const leaves = foliageTexture()
    this.world = new World(this.scene, this.noise, sheets, leaves)
    const params = new URLSearchParams(location.search)
    const height = Math.min(400, Math.max(80, Number(params.get('h')) || DEFAULT_TUNING.height))
    this.sim = new Sim({ ...DEFAULT_TUNING, height })
    this.view = new BeastView(this.sim.motion, this.sim.surface, this.sim.forest, this.noise, sheets, leaves)
    this.avatar = new Avatar(this.sim.player, this.sim.surface)
    this.traveller = new Traveller(this.avatar, traveller, this.noise)
    this.rig = new CameraRig(this.sim.player, this.sim.motion, this.sim.surface)
    this.input = new Input(this.renderer.domElement, this.rig)
    this.climber = new RouteBot(this.sim)
    this.gusts = new GustView(this.sim, this.noise)
    this.sound = new Sound(this.sim)
    this.input.onRestart = () => this.restart()
    this.sim.onWake = (cave) => {
      this.hud.announce(`${cave.name}的風醒了`)
      this.sound.chime([392, 523, 659])
    }
    this.scene.add(this.view.group, this.traveller.group, this.shadow, this.gusts.group)

    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = PCFShadowMap
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, SHARPEST))
    document.body.prepend(this.renderer.domElement)
    addEventListener('resize', () => this.resize())
    this.resize()
    this.goToPlains()
    if (import.meta.env.DEV || params.has('panel')) buildPanel(this)
    this.renderer.setAnimationLoop(() => this.frame())
  }

  restart(): void {
    this.sim.restart()
    this.goToPlains()
  }

  private async chooseLevel(): Promise<void> {
    if (this.paused) return
    this.paused = true
    await pickLevel(true)
    this.paused = false
  }

  goToPlains(): void {
    const k = this.sim.motion.scale
    this.sim.player.place(this.sim.bodyPoint(260 / k, 0, 560 / k).setY(0))
    const to = this.sim.bodyPoint(0, 0, 0).sub(this.sim.player.position)
    this.arrive(Math.atan2(to.x, to.z), 0.16)
  }

  /** Position in body metres at 200 m scale. */
  goTo(x: number, y: number, z: number): void {
    this.sim.player.place(this.sim.bodyPoint(x, y, z))
    const to = this.sim.bodyPoint(0, 0, z).sub(this.sim.player.position)
    this.arrive(Math.atan2(to.x, to.z), 0)
  }

  goToCave(cave: Cave): void {
    this.sim.player.place(this.sim.surface.point(cave.anchor).add(new Vector3(0, 1.5, 0)))
    this.arrive(this.rig.yaw, 0)
  }

  /** Runs the simulation without drawing, for tests driven from outside. */
  advance(seconds: number, controls?: Partial<Controls>): void {
    for (let t = 0; t < seconds; t += MAX_STEP) this.tick(MAX_STEP, { x: 0, y: 0, yaw: this.rig.yaw, brace: false, jump: false, ...controls })
  }

  /** One step of the self-playing bot. */
  autoplay(dt: number): void {
    this.tick(dt, this.climber.step(dt))
    this.rig.update(dt)
  }

  /** Draws the world with every overlay, as a frame would. */
  show(dt: number): void {
    this.gusts.update(dt, this.rig.camera)
    this.sound.update(dt)
    this.render(dt)
    this.hud.update(this, dt)
  }

  render(dt = 0): void {
    const p = this.sim.player
    this.view.sync(dt, this.nearestSkin(), p.position)
    this.traveller.draw()
    this.shadow.visible = p.mode !== 'air' && !p.climbing
    this.shadow.position.copy(p.position).addScaledVector(p.normal, 0.03)
    this.shadow.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), p.normal)
    const k = this.sim.motion.scale
    this.world.follow(dt, this.rig.camera, p.position, this.sim.bodyPoint(0, 0, 0), 215 * k)
    this.rig.camera.updateMatrixWorld()
    keepInView(this.avatar.chest, this.rig.camera, this.post.tall)
    this.post.render(this.scene, this.rig.camera, dt)
  }

  /** The spot of skin that growth is planted around, looked up only now and then while off the beast. */
  private nearestSkin(): Anchor | null {
    const p = this.sim.player
    if (p.anchor) return (this.skin = p.anchor)
    if (this.skinAge++ % 20 === 0) this.skin = this.sim.surface.nearest(p.position, 24)?.anchor ?? null
    return this.skin
  }

  verify = (samples = 400) => verifyOnGpu(this, samples)

  private arrive(yaw: number, pitch: number): void {
    this.rig.yaw = yaw
    this.rig.pitch = pitch
    this.rig.snap()
    this.avatar.reset()
  }

  private tick(dt: number, controls: Controls): void {
    const done = this.sim.finished
    this.sim.step(dt, controls)
    if (this.sim.finished && !done) this.sound.chime([262, 392, 523, 659, 784])
    const { state } = this.sim.tremors
    const wanted = this.sim.player.mode !== 'beast' ? 0 : state === 'warning' ? 1 : state === 'shaking' ? 0.5 : 0
    this.rig.rumble += (wanted - this.rig.rumble) * (1 - Math.exp(-6 * dt))
    this.avatar.step(dt)
  }

  private frame(): void {
    const now = performance.now()
    const gap = (now - this.last) / 1000, elapsed = Math.min(0.1, gap)
    this.last = now
    if (this.paused || elapsed <= 0) return
    this.fps += (1 / elapsed - this.fps) * 0.05
    if (this.pace.watch(gap)) this.post.resize(this.pace.share)
    const steps = Math.ceil(elapsed / MAX_STEP - 0.01)
    const dt = elapsed / steps
    for (let i = 0; i < steps; i++) {
      const controls = this.input.read(dt)
      this.tick(dt, this.autopilot === 'wander' ? this.wander.next(dt) : this.autopilot === 'summit' ? this.climber.step(dt) : controls)
      this.rig.update(dt)
    }
    this.show(elapsed)
  }

  private resize(): void {
    this.renderer.setSize(innerWidth, innerHeight)
    this.post.resize(this.pace.share)
    const aspect = innerWidth / innerHeight
    this.rig.camera.aspect = aspect
    // an upright phone sees more up and down, so that enough is left at the sides
    this.rig.camera.fov = Math.max(52, (Math.atan(0.34 / aspect) * 360) / Math.PI)
    this.rig.camera.updateProjectionMatrix()
  }
}

document.title = TEXT.title
document.getElementById('loading')!.textContent = TEXT.loading

declare global {
  interface Window { game: Game }
}
const load = (url: string): Promise<ArrayBuffer> => download(url).then((file) => file.arrayBuffer())
const chosen = wasAsked() ? null : pickLevel(false)
const [sheets, traveller, beast] = await Promise.all([loadSheets(), load(travellerUrl), load(DESERT ? hornedUrl : elkUrl), chosen]).catch((problem: unknown) => {
  document.getElementById('loading')!.textContent = '載入失敗，點一下重試'
  addEventListener('click', () => location.reload())
  throw problem
})
useShape(beast)
window.game = new Game(sheets, traveller)
document.getElementById('loading')?.remove()
