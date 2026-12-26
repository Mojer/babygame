/** Up the hind leg, round the flank, past the hut on the back, over the brow and up the great horn. */
import type { Spec, Way } from '../route'
import { hornAxis } from './sculpt'

/** Ledges wind round the horn like the rings of an ibex's, one storey each. */
const storey = (turn: number, y: number, width: number, more: Partial<Spec> = {}, arc = 46): Spec =>
  ({ name: '巨角', link: 'climb', axis: 'horn', from: [turn, y], to: [turn + arc, y + 1], width, taper: 0.5, out: 0.9, ...more })

const SPECS: readonly Spec[] = [
  { name: '後腿', link: 'climb', axis: 'leg', from: [14, 10], to: [58, 12], width: 3.4 },
  { name: '後腿', link: 'climb', axis: 'leg', from: [96, 17.5], to: [116, 18.5], width: 3.4, pad: true },
  { name: '後腿', link: 'climb', axis: 'leg', from: [62, 24], to: [40, 25], width: 3.4, pad: true },
  { name: '後腿', link: 'climb', axis: 'leg', from: [97, 30.5], to: [117, 31.5], width: 3.4, pad: true },
  { name: '後腿', link: 'climb', axis: 'leg', from: [62, 36.5], to: [40, 37.5], width: 3.4, pad: true },
  { name: '腿根風穴', link: 'climb', axis: 'leg', from: [98, 43], to: [126, 45], width: 4.6, cave: true },
  { name: '側腹', link: 'wind', axis: 'body', from: [54, 71], to: [92, 78.5], width: 4, taper: 0.6 },
  { name: '側腹', link: 'climb', axis: 'body', from: [102, 83.5], to: [126, 90], width: 3.8, taper: 0.42 },
  { name: '尾根風穴', link: 'climb', axis: 'body', from: [134, 95.5], to: [157, 101.5], width: 4.2, cave: true, arch: 32 },
  { name: '背上小屋', link: 'wind', over: [[5, -42], [5, -32], [4, -22], [3, -12], [2, -2], [1, 8], [0, 18], [0, 28], [0, 38], [0, 48], [0, 58], [0, 68], [0, 78], [0, 88]], width: 4.6 },
  storey(180, 105, 3), storey(276, 112, 3), storey(372, 119, 3.2, { name: '巨角風穴', cave: true }),
  storey(470, 152, 3, { link: 'wind' }), storey(572, 159, 2.9), storey(676, 166, 2.8), storey(782, 173, 2.8, {}, 40), storey(890, 180, 2.7, {}, 40), storey(1000, 187, 2.7, {}, 40), storey(1110, 193.6, 2.6, {}, 40),
]

export const hornedWay = (legAxis: (y: number) => [number, number]): Way => ({
  specs: SPECS, summit: [0, 200, 109.5], firstHold: [30.5, 3, -27.5],
  axes: { leg: { at: legAxis, from: 30, steps: 4 }, body: { at: () => [0, -8], from: 90, steps: 12 }, horn: { at: hornAxis, from: 26, steps: 5, hub: true } },
})
