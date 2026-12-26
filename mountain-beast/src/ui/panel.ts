import GUI from 'three/examples/jsm/libs/lil-gui.module.min.js'
import { SUMMIT } from '../beast/field'
import type { ShakeKind } from '../beast/motion'
import { DESERT } from '../level'
import type { Game } from '../main'

export const buildPanel = (game: Game): GUI => {
  const { sim, rig } = game
  const gui = new GUI({ title: 'M1 調整面板', width: 290 })

  const beast = gui.addFolder('巨獸')
  beast.add({ height: sim.motion.tuning.height }, 'height', 80, 400, 10).name('身高 m（會重新產生）').onFinishChange((height: number) => {
    const url = new URL(location.href)
    url.searchParams.set('h', String(height))
    location.href = url.href
  })
  beast.add(sim.motion.tuning, 'pace', 0, 3, 0.05).name('步行速度倍率')
  beast.add(sim.motion.tuning, 'shakeDeg', 0.5, 6, 0.1).name('抖動角度 °')
  beast.add(sim.motion.tuning, 'shakeLoad', 0.4, 3, 0.05).name('山頂抖動強度 g')
  beast.add(sim.tremors, 'enabled').name('會自己抖動')
  beast.add(sim.tremors, 'calmScale', 0.5, 3, 0.1).name('平靜時間倍率')
  const shakes: [string, ShakeKind][] = [['聳肩', 'shoulders'], ['甩身', 'spine'], ['跺腳', 'stomp'], ['甩頭', 'head']]
  for (const [name, kind] of shakes) beast.add({ go: () => sim.tremors.warn(kind) }, 'go').name(`立刻${name}`)

  const player = gui.addFolder('主角')
  player.add(sim.player, 'rules').name('體力與滑落規則')
  player.add(sim.player, 'speedScale', 1, 8, 0.5).name('移動速度倍率')
  player.add(rig, 'lag', 0.02, 0.8, 0.02).name('鏡頭延遲 秒')
  player.add(game, 'autopilot', { 手動: 'off', 自動亂爬: 'wander', 自動通關: 'summit' }).name('自動駕駛').listen()

  player.add(game, 'fps').name('每秒幀數').decimals(0).listen().disable()

  const places = gui.addFolder('傳送')
  const spot = (name: string, go: () => void) => places.add({ go }, 'go').name(name)
  spot(DESERT ? '沙漠起點' : '草原起點', () => game.goToPlains())
  if (DESERT) {
    spot('後腿旁', () => game.goTo(70, 0, -20))
    spot('背上小屋', () => game.goTo(5, 137, -30))
    spot('巨角根部', () => game.goTo(0, 106, 84))
  } else spot('前腿旁', () => game.goTo(70, 0, 88))
  sim.caves.list.forEach((cave) => spot(cave.name, () => game.goToCave(cave)))
  spot(DESERT ? '角尖' : '山頂', () => game.goTo(SUMMIT[0], SUMMIT[1] + 6, SUMMIT[2]))
  if (!DESERT) spot('頭頂', () => game.goTo(0, 110, 135))
  gui.close()
  return gui
}
