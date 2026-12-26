import { ROUTE } from '../beast/field'
import { INK } from '../look/style'
import { DESERT, LEVELS, TEXT } from '../level'
import type { Game } from '../main'
import { goToLevel } from './levels'
import { byTouch, forDevice } from './touch'

const RING = 2 * Math.PI * 26

/** Stamina, warnings, the next thing to do, and the ending card. */
export class Hud {
  private readonly root = document.createElement('div')
  private readonly parts = new Map<string, HTMLElement>()
  private notice = ''
  private noticeLeft = 0

  constructor(onRestart: () => void, onLevels: () => void) {
    this.root.className = INK ? 'hud ink' : 'hud'
    this.root.innerHTML = `
      <div class="alarm" data-id="alarm"></div>
      <div class="climb">
        <div class="track"><i data-id="mark"></i></div>
        <b data-id="height"></b>
      </div>
      <svg class="stamina" data-id="stamina" viewBox="0 0 64 64"><circle cx="32" cy="32" r="26"/><circle data-id="ring" cx="32" cy="32" r="26"/></svg>
      <div class="center" data-id="center"></div>
      <div class="notice" data-id="notice"></div>
      <div class="hint" data-id="hint"></div>
      <div class="keys fingers"><span>左側滑動：移動</span> <span>右側滑動：看四周</span> <span>掛著時搖桿往下＋跳躍：放手</span></div>
      <div class="keys">WASD 移動　Shift／右鍵 抓緊　Space 跳躍，空中按住滑翔　S＋Space 放手　拖曳或雙擊看四周　R 重來</div>
      <button type="button" class="menu">選關</button>
      <div class="end" data-id="end"><h1>${TEXT.ending}</h1><p data-id="result"></p><div><button type="button" class="again">再爬一次</button>${DESERT ? '' : `<button type="button" class="next">下一關：${LEVELS[2].title}</button>`}</div></div>`
    this.root.querySelectorAll<HTMLElement>('[data-id]').forEach((el) => this.parts.set(el.dataset.id!, el))
    const track = this.root.querySelector('.track')!
    for (const cave of ROUTE.trails.filter((t) => t.cave)) {
      const dot = document.createElement('em')
      dot.style.bottom = `${cave.points.at(-1)![1] / 2}%`
      track.append(dot)
    }
    const onClick = (name: string, act: () => void) => this.root.querySelector<HTMLElement>(name)?.addEventListener('click', (e) => {
      // a focused button would be pressed again by the next jump
      ;(e.currentTarget as HTMLElement).blur()
      act()
    })
    onClick('.again', onRestart)
    onClick('.menu', onLevels)
    onClick('.next', () => goToLevel(2))
    document.body.append(this.root)
  }

  announce(text: string, seconds = 3.5): void {
    this.notice = text
    this.noticeLeft = seconds
  }

  update(game: Game, dt: number): void {
    const { sim } = game
    const { player: p, tremors, caves, motion } = sim
    const height = Math.max(0, p.position.y)
    this.text('height', `${height.toFixed(0)} m`)
    this.parts.get('mark')!.style.bottom = `${Math.min(100, height / motion.scale / 2)}%`
    this.root.querySelectorAll('.track em').forEach((dot, i) => dot.classList.toggle('on', caves.list[i].awake))

    const ring = this.parts.get('ring')!
    ring.style.strokeDasharray = `${(RING * p.stamina) / 100} ${RING}`
    this.flag('stamina', 'low', p.stamina < 25 || p.exhausted)
    this.flag('stamina', 'full', p.stamina > 99.5 && p.mode !== 'beast')

    const danger = p.mode === 'beast' && (tremors.state === 'warning' || tremors.state === 'shaking' || p.loose > 0.15)
    this.flag('alarm', 'on', danger && !p.bracing)
    this.flag('alarm', 'held', danger && p.bracing)
    const center = tremors.state === 'warning' && p.mode === 'beast' ? '牠要動了，抓緊！' : p.climbing && p.loose > 0.15 && !p.bracing ? '抓緊！' : p.exhausted && p.mode === 'beast' ? '手沒力了' : ''
    this.text('center', center)

    this.noticeLeft -= dt
    this.text('notice', this.noticeLeft > 0 ? this.notice : '')
    this.text('hint', sim.finished ? '' : forDevice(this.hint(game)))
    this.root.classList.toggle('afoot', byTouch() && p.mode === 'ground')
    this.flag('end', 'on', sim.finished)
    if (sim.finished) {
      const seconds = Math.floor(sim.seconds)
      this.text('result', `${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒　滑落 ${p.falls} 次`)
    }
  }

  private hint({ sim, view }: Game): string {
    const { player: p, caves } = sim
    if (sim.atSeal) return sim.seal > 0 && p.bracing ? `別放手　${Math.round(sim.seal * 100)}%` : TEXT.seal
    const cave = caves.near(p.position)
    if (cave && p.mode === 'beast') return '按住 Shift，用手套喚醒風穴'
    if (p.riding) return '按住 Space 乘風而上'
    if (p.mode === 'air') return p.gliding ? '披風展開中，會消耗體力' : '按住 Space 張開披風'
    if (caves.flow(p.position.clone().setY(p.position.y + 1))) return '跳起來並按住 Space，乘風而上'
    if (p.mode === 'ground') return caves.highest ? '走進地面的上升氣流，跳起並按住 Space，回到風穴' : TEXT.start
    if (p.climbing) return p.stamina < 45 ? '找平台休息，站穩才會恢復體力' : TEXT.rule
    if (view.camp && p.position.distanceTo(view.camp.keeperAt) < 9) return '守護者指向巨角：沿著背往前走，爬上角尖'
    return p.stamina < 95 ? '站著休息，等體力補滿再爬' : '光點是下一個可以休息的平台'
  }

  private text(id: string, value: string): void {
    const el = this.parts.get(id)!
    if (el.textContent !== value) el.textContent = value
  }

  private flag(id: string, name: string, on: boolean): void {
    this.parts.get(id)!.classList.toggle(name, on)
  }
}
