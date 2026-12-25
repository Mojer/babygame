const STEP = 0.85, LEAST = 0.5

/** Keeps frames coming on a slower chip by drawing fewer pixels, and tries for more again after a calm while. */
export class Pace {
  /** Share of the full width and height to draw at. */
  share = 1
  private mean = 1 / 60
  private since = 0
  private patience = 8
  private before = 0
  private stuck = false

  /** Takes the seconds since the last frame; true when the share has changed. */
  watch(dt: number): boolean {
    // a pause, not a slow frame
    if (dt > 0.25) return false
    this.mean += (dt - this.mean) * 0.05
    this.since += dt
    if (this.since < 1 || this.stuck) return false
    if (this.mean > 1 / 50 && this.share > LEAST) {
      // it was tried and fewer pixels did not help, so something else sets the pace
      if (this.before && this.mean > this.before * 0.95) {
        this.stuck = true
        return this.to(1)
      }
      if (this.since < 4) this.patience = Math.min(this.patience * 2, 240)
      this.before = this.share < 0.8 ? this.mean : 0
      return this.to(Math.max(LEAST, this.share * STEP))
    }
    if (this.mean < 1 / 56 && this.share < 1 && this.since > this.patience) {
      this.before = 0
      return this.to(Math.min(1, this.share / STEP))
    }
    return false
  }

  private to(share: number): boolean {
    this.share = share
    this.since = 0
    this.mean = 1 / 60
    return true
  }
}
