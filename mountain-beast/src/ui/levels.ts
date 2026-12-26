import elk from '../art/levels/1.jpg?url'
import horned from '../art/levels/2.jpg?url'
import { LEVEL, LEVELS, type Level } from '../level'
import { byTouch } from './touch'

const PICTURES: Record<Level, string> = { 1: elk, 2: horned }
const ALL = [1, 2] as const

/** Every level is a page of its own; the art style and the rest of the address stay as they are. */
export const goToLevel = (level: Level): void => {
  const url = new URL(location.href)
  url.searchParams.set('level', String(level))
  url.searchParams.delete('h')
  location.href = url.href
}

export const wasAsked = (): boolean => new URLSearchParams(location.search).has('level')

/** The cards to choose from. Resolves once the level that is already here has been picked, or the menu was closed. */
export const pickLevel = (canClose: boolean): Promise<void> => new Promise((resolve) => {
  const root = document.createElement('div')
  root.className = 'levels'
  root.innerHTML = `<h1>選一隻巨獸</h1><div class="cards">${ALL.map((n) => `
    <button type="button" data-level="${n}"><img src="${PICTURES[n]}" alt="" width="640" height="360"><small>${LEVELS[n].place}</small><b>${LEVELS[n].title}</b><span>${LEVELS[n].blurb}</span></button>`).join('')}
  </div>${canClose ? '<button type="button" class="back">回到遊戲</button>' : ''}
  <p>${byTouch() ? '點一張卡片開始，手機橫拿看得更廣' : `按 1 或 2，也可以用滑鼠點選${canClose ? '　Esc 回到遊戲' : ''}`}</p>`
  const close = (): void => {
    removeEventListener('keydown', onKey, true)
    root.remove()
    resolve()
  }
  const pick = (n: Level): void => (n === LEVEL && !canClose ? close() : goToLevel(n))
  const onKey = (e: KeyboardEvent): void => {
    // keys pressed here must not reach the climber
    if (e.code !== 'Tab' && e.code !== 'Enter') e.stopImmediatePropagation()
    if (e.code === 'Escape' && canClose) close()
    const n = ALL.find((l) => e.code === `Digit${l}` || e.code === `Numpad${l}`)
    if (n) pick(n)
  }
  addEventListener('keydown', onKey, true)
  root.querySelector('.back')?.addEventListener('click', close)
  root.querySelectorAll<HTMLButtonElement>('.cards button').forEach((b) => b.addEventListener('click', () => pick(Number(b.dataset.level) as Level)))
  document.body.append(root)
  root.querySelector<HTMLButtonElement>(`[data-level="${LEVEL}"]`)!.focus({ preventScroll: true })
})
