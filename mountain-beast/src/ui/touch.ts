import type { CameraRig } from '../camera'

/** Pixels from the middle of the stick to its rim. */
const RIM = 58
const DEAD = 0.14
/** Climbing slowly costs as much strength as climbing fast, so the stick is at full well before its rim. */
const FULL = 0.62
/** Pixels a thumb may roll on a button before it counts as looking around. */
const SLOP = 14
const TURN = 0.0062, TILT = 0.0048

const page = document.documentElement
/** Whether fingers are the way to play: true on phones, and changes as soon as another device is used. */
export const byTouch = (): boolean => page.classList.contains('touch')
page.classList.toggle('touch', matchMedia('(pointer: coarse)').matches)
addEventListener('pointerdown', (e) => page.classList.toggle('touch', e.pointerType !== 'mouse'), true)
addEventListener('keydown', () => page.classList.remove('touch'), true)

/** Names the button on the glass instead of the key. */
export const forDevice = (text: string): string =>
  byTouch() ? text.replace(/ ?(Shift|Space) ?/g, (_, key) => (key === 'Shift' ? '「抓緊」' : '「跳躍」')) : text

interface Finger { does: 'move' | 'look' | 'brace' | 'jump'; x: number; y: number; looking: boolean }

/** The left thumb moves, the right one looks around, braces and jumps. A thumb on a button can look around too. */
export class Touch {
  x = 0
  y = 0
  private readonly fingers = new Map<number, Finger>()
  private readonly root = document.createElement('div')
  private readonly stick: HTMLElement
  private readonly knob: HTMLElement
  private readonly buttons: Record<'brace' | 'jump', HTMLElement>
  private jumped = false

  constructor(canvas: HTMLElement, private readonly rig: CameraRig) {
    this.root.className = 'pads'
    this.root.innerHTML = `<div class="stick"><i></i></div>
      <div class="pad jump" role="button" aria-label="跳躍，空中按住滑翔">跳躍<small>按住滑翔</small></div>
      <div class="pad brace" role="button" aria-label="抓緊">抓緊<small>按住</small></div>`
    document.body.append(this.root)
    const part = (name: string) => this.root.querySelector<HTMLElement>(name)!
    this.stick = part('.stick')
    this.knob = part('.stick i')
    this.buttons = { brace: part('.brace'), jump: part('.jump') }

    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return
      if (e.clientX < innerWidth * 0.45 && !this.held('move')) {
        this.add(e, 'move')
        this.stick.style.cssText = `left:${e.clientX - RIM}px;top:${e.clientY - RIM}px;bottom:auto`
      } else if (!this.held('look')) this.add(e, 'look')
    })
    for (const does of ['brace', 'jump'] as const) this.buttons[does].addEventListener('pointerdown', (e) => {
      e.preventDefault()
      this.add(e, does)
      if (does === 'jump') this.jumped = true
    })
    addEventListener('pointermove', (e) => this.move(e))
    addEventListener('pointerup', (e) => this.lift(e.pointerId))
    addEventListener('pointercancel', (e) => this.lift(e.pointerId))
    addEventListener('blur', () => [...this.fingers.keys()].forEach((id) => this.lift(id)))
    // a long press must not open the browser's own menu
    this.root.addEventListener('contextmenu', (e) => e.preventDefault())
  }

  held(does: Finger['does']): boolean {
    for (const f of this.fingers.values()) if (f.does === does) return true
    return false
  }

  /** True once for every press. */
  takeJump(): boolean {
    const jumped = this.jumped
    this.jumped = false
    return jumped
  }

  private add(e: PointerEvent, does: Finger['does']): void {
    this.fingers.set(e.pointerId, { does, x: e.clientX, y: e.clientY, looking: does === 'look' })
    this.show()
  }

  private move(e: PointerEvent): void {
    const f = this.fingers.get(e.pointerId)
    if (!f) return
    const dx = e.clientX - f.x, dy = e.clientY - f.y
    if (f.does === 'move') {
      const far = Math.hypot(dx, dy), reach = Math.min(1, far / RIM)
      const push = Math.min(1, Math.max(0, (reach - DEAD) / (FULL - DEAD))) / (far || 1)
      this.x = dx * push
      this.y = -dy * push
      this.knob.style.transform = `translate(${(dx / (far || 1)) * reach * RIM}px, ${(dy / (far || 1)) * reach * RIM}px)`
      return
    }
    if (!f.looking && Math.hypot(dx, dy) < SLOP) return
    if (f.looking) this.rig.look(dx * TURN, dy * TILT)
    f.looking = true
    f.x = e.clientX
    f.y = e.clientY
  }

  private lift(id: number): void {
    const f = this.fingers.get(id)
    if (!f) return
    this.fingers.delete(id)
    if (f.does === 'move') {
      this.x = this.y = 0
      this.stick.style.cssText = this.knob.style.transform = ''
    }
    this.show()
  }

  private show(): void {
    this.stick.classList.toggle('on', this.held('move'))
    for (const does of ['brace', 'jump'] as const) this.buttons[does].classList.toggle('on', this.held(does))
  }
}
