import type { CameraRig } from './camera'
import type { Controls } from './player/player'
import { Touch, byTouch } from './ui/touch'

const STICK_DEADZONE = 0.16

export class Input {
  private readonly keys = new Set<string>()
  private rightButton = false
  private jumpQueued = false
  private padJumpHeld = false
  private readonly touch: Touch
  onRestart: () => void = () => {}

  constructor(canvas: HTMLElement, private readonly rig: CameraRig) {
    this.touch = new Touch(canvas, rig)
    addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return
      if (e.code === 'Space') {
        e.preventDefault()
        if (!e.repeat) this.jumpQueued = true
      }
      if (e.code === 'KeyR' && !e.repeat) this.onRestart()
      this.keys.add(e.code)
    })
    addEventListener('keyup', (e) => this.keys.delete(e.code))
    addEventListener('blur', () => {
      this.keys.clear()
      this.rightButton = false
    })
    canvas.addEventListener('contextmenu', (e) => e.preventDefault())
    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return
      if (e.button === 2) this.rightButton = true
      else canvas.setPointerCapture(e.pointerId)
    })
    addEventListener('pointerup', (e) => {
      if (e.button === 2) this.rightButton = false
    })
    canvas.addEventListener('dblclick', () => void (byTouch() || canvas.requestPointerLock()))
    canvas.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return
      const locked = document.pointerLockElement === canvas
      if (locked || e.buttons & 1) rig.look(e.movementX * 0.0032, e.movementY * 0.0028)
    })
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault()
      rig.zoom = Math.min(120, Math.max(0.35, rig.zoom * Math.exp(e.deltaY * 0.0015)))
    }, { passive: false })
  }

  read(dt: number): Controls {
    const down = (...codes: string[]): number => (codes.some((c) => this.keys.has(c)) ? 1 : 0)
    const c: Controls = {
      x: down('KeyD', 'ArrowRight') - down('KeyA', 'ArrowLeft'),
      y: down('KeyW', 'ArrowUp') - down('KeyS', 'ArrowDown'),
      yaw: this.rig.yaw,
      brace: down('ShiftLeft', 'ShiftRight') > 0 || this.rightButton,
      jump: this.jumpQueued,
      glide: down('Space') > 0,
    }
    this.jumpQueued = false

    if (this.touch.held('move')) {
      c.x = this.touch.x
      c.y = this.touch.y
    }
    c.brace ||= this.touch.held('brace')
    c.glide ||= this.touch.held('jump')
    c.jump = this.touch.takeJump() || c.jump

    const pad = navigator.getGamepads?.().find((g) => g?.connected)
    if (pad) {
      const axis = (i: number) => (Math.abs(pad.axes[i] ?? 0) > STICK_DEADZONE ? pad.axes[i] : 0)
      if (axis(0) || axis(1)) {
        c.x = axis(0)
        c.y = -axis(1)
      }
      if (axis(2) || axis(3)) this.rig.look(axis(2) * 2.6 * dt, axis(3) * 1.9 * dt)
      c.brace ||= pad.buttons[7]?.pressed ?? false
      const jump = pad.buttons[0]?.pressed ?? false
      c.jump ||= jump && !this.padJumpHeld
      c.glide ||= jump
      this.padJumpHeld = jump
    }
    return c
  }
}
