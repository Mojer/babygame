/** The way up the elk. Approved with M1 and frozen since. All in bind-pose reference metres. */
import type { P3, Spec, Way } from '../route'

const SPECS: readonly Spec[] = [
  { name: '腳踝', link: 'climb', axis: 'leg', from: [-6, 10], to: [38, 12], width: 3.4 },
  { name: '前腿', link: 'climb', axis: 'leg', from: [76, 17.5], to: [96, 18.5], width: 3.4, pad: true },
  { name: '前腿', link: 'climb', axis: 'leg', from: [42, 24], to: [20, 25], width: 3.4, pad: true },
  { name: '前腿', link: 'climb', axis: 'leg', from: [77, 30.5], to: [97, 31.5], width: 3.4, pad: true },
  { name: '前腿', link: 'climb', axis: 'leg', from: [42, 36.5], to: [20, 37.5], width: 3.4, pad: true },
  { name: '肩部岩棚', link: 'climb', axis: 'leg', from: [78, 43], to: [106, 45], width: 5, cave: true },
  { name: '側腹森林', link: 'wind', axis: 'body', from: [48, 69], to: [90, 77.5], width: 4 },
  { name: '側腹森林', link: 'climb', axis: 'body', from: [101, 82], to: [130, 89.5], width: 3.6 },
  { name: '側腹風穴', link: 'climb', axis: 'body', from: [137.5, 93.5], to: [154, 98], width: 4.4, cave: true },
  { name: '背脊森林', link: 'wind', axis: 'body', from: [140, 124], to: [174, 130], width: 4.5 },
  { name: '背脊森林', link: 'climb', axis: 'body', from: [179.5, 136], to: [225, 145], width: 4.5 },
  { name: '背脊風穴', link: 'climb', axis: 'body', from: [244, 150], to: [262, 151], width: 4.4, cave: true },
  { name: '山峰裸岩', link: 'wind', axis: 'body', from: [262, 175], to: [292, 176], width: 3.6 },
  { name: '山峰裸岩', link: 'climb', axis: 'body', from: [322, 182], to: [345, 184.5], width: 3.4 },
  { name: '山峰裸岩', link: 'climb', axis: 'body', from: [383, 190.5], to: [400, 193], width: 3.2 },
]

const SUMMIT: P3 = [0, 200, -8]
/** Where the walk across the plains should end: the toes of the front left foot. */
const FIRST_HOLD: P3 = [38, 3, 90]

export const elkWay = (legAxis: (y: number) => [number, number]): Way => ({
  specs: SPECS, summit: SUMMIT, firstHold: FIRST_HOLD,
  axes: { leg: { at: legAxis, from: 30, steps: 4 }, body: { at: () => [0, -8], from: 150, steps: 12 } },
})
