import { CAMP } from './field'

/** What nobody can walk through on the back: where it stands, and how wide it is. */
export const obstacles = (): { at: readonly number[]; wide: number }[] =>
  CAMP ? [{ at: CAMP.hut, wide: 2.75 }, { at: CAMP.keeper, wide: 0.95 }] : []
