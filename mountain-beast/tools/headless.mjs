/**
 * Runs the game in headless Chrome (needs the dev server on 5260, or SITE=address). STYLE=ink for the ink look, LEVEL=2 for the desert.
 *   node tools/headless.mjs bench [height]   frame rate + GPU anchor error
 *   node tools/headless.mjs keys             real key presses through the input code
 *   node tools/headless.mjs shots [height] [name…]   key scenes into tools/out/
 */
import { spawn } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const [command = 'bench', height = '200'] = process.argv.slice(2)
const DESERT = process.env.LEVEL === '2'
const WIDTH = 1440, HEIGHT = 900
const pause = (ms) => new Promise((r) => setTimeout(r, ms))

const port = 9300 + Math.floor(Math.random() * 600)
const profile = mkdtempSync(join(tmpdir(), 'mountain-beast-'))
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' })

let page
for (let i = 0; i < 50 && !page; i++) {
  await pause(200)
  page = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((all) => all.find((t) => t.type === 'page'), () => undefined)
}
const socket = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => (socket.onopen = r))
const pending = new Map()
const problems = []
let id = 0
socket.onmessage = ({ data }) => {
  const m = JSON.parse(data)
  if (m.id) pending.get(m.id)(m.result)
  else if (m.method === 'Runtime.exceptionThrown') problems.push(m.params.exceptionDetails.exception?.description)
  else if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) problems.push(m.params.args.map((a) => a.value ?? a.description).join(' '))
}
const send = (method, params = {}) => new Promise((r) => {
  pending.set(++id, r)
  socket.send(JSON.stringify({ id, method, params }))
})
const js = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, replMode: true })
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description)
  return r.result.value
}

await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: 2, mobile: false })
await send('Page.navigate', { url: `${process.env.SITE ?? 'http://127.0.0.1:5260'}/?h=${height}&style=${process.env.STYLE ?? 'mist'}&level=${process.env.LEVEL ?? '1'}` })
for (let i = 0; i < 100 && !(await js('!!window.game')); i++) await pause(200)

if (command === 'bench') {
  await js(`window.cadence = (n) => new Promise((done) => { const t = []; let last = performance.now()
    const f = () => { const now = performance.now(); t.push(now - last); last = now
      if (t.length < n) return requestAnimationFrame(f)
      const mean = t.reduce((a, b) => a + b) / n; t.sort((a, b) => a - b)
      done({ fps: Math.round(1000 / mean), p95ms: +t[Math.floor(n * .95)].toFixed(1) }) }
    requestAnimationFrame(f) }); 0`)
  console.log('plains', await js('await cadence(120)'))
  await js(`game.autopilot = 'summit'; game.goToCave(game.sim.caves.list[0]); 0`)
  console.log('climbing', await js('await cadence(150)'))
  await js(DESERT ? `game.goTo(6, 145, -24); 0` : `game.goTo(8, 175, -70); 0`)
  console.log('forest', await js('await cadence(150)'))
  await js(`game.sim.caves.list.forEach((c) => (c.awake = c.gust.open = true)); game.goToCave(game.sim.caves.list[2]); 0`)
  console.log('wind', await js('await cadence(120)'))
  console.log('share of the resolution kept', await js('game.pace.share'))
  console.log('skin error', await js('game.paused = true; game.sim.motion.startShake(); game.advance(2); game.verify(500)'))
} else if (command === 'keys') {
  const key = (type, code) => js(`dispatchEvent(new KeyboardEvent('${type}', { code: '${code}' })); 0`)
  const state = () => js(`(() => { const p = game.sim.player; return [p.mode, p.climbing ? 'climbing' : '', p.bracing ? 'bracing' : '', p.gliding ? 'gliding' : '', p.riding ? 'riding' : '', 'y=' + p.position.y.toFixed(1), 'stamina=' + p.stamina.toFixed(0)].filter(Boolean).join(' ') + ' | ' + document.querySelector('[data-id=hint]').textContent })()`)
  const hold = async (codes, ms) => { for (const c of codes) await key('keydown', c); await pause(ms); const s = await state(); for (const c of codes) await key('keyup', c); return s }
  await js(`game.sim.tremors.enabled = false; 0`)
  console.log('W on the plains  ', await hold(['KeyW'], 1200))
  await js(`game.goToCave(game.sim.caves.list[0]); 0`)
  await pause(1500)
  console.log('beside the cave  ', await state())
  console.log('Shift wakes it   ', await hold(['ShiftLeft'], 1300), '| awake', await js('game.sim.caves.list[0].awake'))
  console.log('Space rides up   ', await hold(['Space'], 2500))
  await pause(400)
  console.log('let go, then hold', await hold(['Space'], 700))
  await key('keydown', 'KeyR')
  await pause(1500)
  console.log('R restarts       ', await state(), '| awake', await js('game.sim.caves.list[0].awake'))
} else {
  const out = join(dirname(fileURLToPath(import.meta.url)), 'out')
  mkdirSync(out, { recursive: true })
  await js(`document.querySelector('.lil-gui')?.remove(); game.paused = true; const { sim, rig } = game
    window.run = (s, c = {}, turn = 0) => { for (let t = 0; t < s; t += 1/60) { game.advance(1/61, { yaw: rig.yaw - turn, ...c }); rig.update(1/60) } game.show(1/60)
      const p = sim.player; return p.mode + (p.climbing ? ' climb' : '') + ' y=' + p.position.y.toFixed(0) + ' stamina=' + p.stamina.toFixed(0) + ' falls=' + p.falls }
    // plays by itself until the test passes, then holds still for the picture
    window.play = (until, limit = 400) => { game.paused = true; for (let i = 0; i < limit * 60 && !until(sim.player, sim); i++) game.autoplay(1/60)
      return run(1/60) }; 0`)
  const desert = {
    plains: `game.goToPlains(); run(1.2, { y: 1 })`,
    oasis: `game.goToPlains(); sim.player.place(sim.player.position.clone().set(222, 2, 392)); rig.yaw = -2.5; rig.pitch = .1; rig.snap(); run(1.5, { y: 1 })`,
    leg: `sim.player.place(sim.bodyPoint(70, 0, -20).setY(0)); play((p) => p.climbing && p.position.y > 28)`,
    flank: `play((p) => p.mode === 'beast' && p.position.y > 86); run(.1)`,
    hut: `play((p) => p.mode === 'beast' && !p.climbing && p.position.distanceTo(sim.bodyPoint(0, 134, -26)) < 6.5); run(.5); for (let i = 0; i < 90; i++) game.show(1/60); rig.yaw = 2.6; run(1)`,
    horn: `play((p) => p.climbing && p.position.y > 158)`,
    seal: `play((p, s) => s.seal > .3)`,
    ending: `play((p, s) => s.finished); rig.zoom = 6; rig.pitch = -.25; run(8)`,
  }
  const scenes = DESERT ? desert : {
    plains: `game.goToPlains(); run(1.2, { y: 1 })`,
    leg: `sim.player.place(sim.bodyPoint(120, 0, 200).setY(0)); play((p) => p.climbing && p.position.y > 21)`,
    ledge: `play((p) => !p.climbing && p.position.y > 23.5); run(3)`,
    shoulder: `play((p, s) => s.caves.list[0].awake); run(2)`,
    updraft: `play((p) => p.riding && p.position.y > 58)`,
    flank: `play((p) => p.mode === 'beast' && p.position.y > 74); run(.1)`,
    warning: `play((p, s) => p.climbing && p.position.y > 76 && p.position.y < 100); sim.tremors.state = 'calm'; sim.tremors.warn('spine'); run(.8)`,
    ridge: `play((p) => p.mode === 'beast' && !p.climbing && p.position.y > 138); run(.1)`,
    peak: `play((p) => p.climbing && p.position.y > 178)`,
    seal: `play((p, s) => s.seal > .3)`,
    ending: `play((p, s) => s.finished); rig.zoom = 6; rig.pitch = -.25; run(8)`,
    glide: `game.goTo(70, 120, 20); run(1.6, { glide: true, y: 1 })`,
  }
  const only = process.argv.slice(4)
  for (const [name, code] of Object.entries(scenes)) {
    if (only.length && !only.includes(name)) continue
    console.log(name, await js(code))
    const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88 })
    writeFileSync(join(out, `${DESERT ? 'desert-' : ''}${name}.jpg`), Buffer.from(data, 'base64'))
  }
}
if (problems.length) console.log('PROBLEMS', problems)
socket.close()
chrome.kill()
await pause(500)
rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
