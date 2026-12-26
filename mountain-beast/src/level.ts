/** Which beast and which land. Fixed for as long as the page lives: ?level= picks it, tests and bakes set LEVEL. */
export type Level = 1 | 2

export interface LevelText {
  title: string
  place: string
  blurb: string
  loading: string
  /** Where to begin, said while still on the ground. */
  start: string
  rule: string
  seal: string
  ending: string
}

const asked = import.meta.env.LEVEL ?? new URLSearchParams(globalThis.location?.search ?? '').get('level')
export const LEVEL: Level = asked === '2' ? 2 : 1
export const DESERT = LEVEL === 2

export const LEVELS: Record<Level, LevelText> = {
  1: {
    title: '山主', place: '第一關　草原', blurb: '爬上像山一樣高的鹿角巨獸', loading: '山主正在走來…',
    start: '跑向光點，從牠的左前腳爬上去', rule: '只有綠色苔蘚抓得住，灰色岩壁會打滑',
    seal: '按住 Shift，把手套按上封印', ending: '山主醒了',
  },
  2: {
    title: '巨角獸', place: '第二關　沙漠', blurb: '沿著超長巨角，爬到 200 公尺高的角尖', loading: '巨角獸正在走來…',
    start: '跑向光點，從牠的左後腳爬上去', rule: '森林和草皮抓得住，石頭會打滑',
    seal: '按住 Shift，把手套按上角尖的封印', ending: '巨角獸醒了',
  },
}
export const TEXT = LEVELS[LEVEL]
