import type { BeastMotion, ShakeKind } from './motion'

export const WARNING = 1.2
const CALM_LOW = 19, CALM_HIGH = 9
/** Lower on the body only the legs move; the first full shake comes at the shoulder. */
const FIRST_SHAKE_ABOVE = 43.5

/** Decides when the beast shakes: calm → warning → shake, with less calm the higher the player is. */
export class Tremors {
  state: 'calm' | 'warning' | 'shaking' = 'calm'
  kind: ShakeKind = 'shoulders'
  enabled = true
  /** Multiplies the calm between shakes. */
  calmScale = 1
  private left = CALM_LOW * 0.6
  private count = 0

  constructor(private readonly motion: BeastMotion, private readonly random: () => number = Math.random) {}

  /** `height` is the player's, in reference metres, or null when off the beast. */
  step(dt: number, height: number | null): void {
    this.left -= dt
    if (this.state === 'shaking') {
      if (this.motion.shaking) return
      this.state = 'calm'
      this.left = this.calm(height ?? 0)
    } else if (this.state === 'warning') {
      if (this.left > 0) return
      this.motion.startShake(this.kind)
      this.state = 'shaking'
    } else if (this.enabled && this.left <= 0 && height !== null && height > FIRST_SHAKE_ABOVE) {
      this.warn(this.pick(height))
    }
  }

  warn(kind: ShakeKind): void {
    if (this.state !== 'calm') return
    this.kind = kind
    this.state = 'warning'
    this.left = WARNING
  }

  /** Seconds of peace left, for the autopilot. */
  get calmLeft(): number {
    return this.state === 'calm' ? Math.max(0, this.left) : 0
  }

  reset(): void {
    this.left = CALM_LOW * 0.6
    this.count = 0
  }

  private calm(height: number): number {
    const u = Math.min(1, Math.max(0, height / 200))
    return Math.max(8, (CALM_LOW + (CALM_HIGH - CALM_LOW) * u) * (0.9 + 0.3 * this.random()) * this.calmScale)
  }

  private pick(height: number): ShakeKind {
    if (this.count++ === 0) return 'shoulders'
    const options: ShakeKind[] = height < 65 ? ['stomp', 'shoulders'] : height < 120 ? ['spine', 'stomp', 'shoulders'] : ['spine', 'head', 'shoulders']
    return options[Math.floor(this.random() * options.length)]
  }
}
