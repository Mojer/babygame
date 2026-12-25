/**
 * Sculpts what the game loads ready-made:  node tools/bake.mjs [beast] [traveller]
 * Writes src/art/beast.bin and src/art/traveller.bin; both at once when none is named.
 */
import { writeFileSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const wanted = process.argv.slice(2)
if (!wanted.length) {
  const runs = ['beast', 'traveller'].map((name) => new Promise((done) => spawn(process.execPath, [fileURLToPath(import.meta.url), name], { stdio: 'inherit' }).on('exit', done)))
  process.exit(Math.max(...(await Promise.all(runs))))
}
const vite = await createServer({ root, configFile: false, server: { middlewareMode: true, watch: null, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
const from = performance.now()
const log = (line) => console.log(`${((performance.now() - from) / 1000).toFixed(1).padStart(5)} s  ${line}`)
const save = (name, bytes) => {
  writeFileSync(`${process.env.OUT ?? `${root}/src/art`}/${name}.bin`, bytes)
  log(`${name}: ${(bytes.length / 1e6).toFixed(2)} MB`)
}
const { pack, packShape } = await vite.ssrLoadModule('/src/beast/shape.ts')
if (wanted.includes('beast')) {
  const { bakeShape } = await vite.ssrLoadModule('/src/beast/bake.ts')
  save('beast', packShape(bakeShape(undefined, log)))
}
if (wanted.includes('traveller')) {
  const { bakeFigure } = await vite.ssrLoadModule('/src/player/sculpt.ts')
  const { FIGURE_PARTS } = await vite.ssrLoadModule('/src/player/body.ts')
  save('traveller', pack(FIGURE_PARTS, bakeFigure(log)))
}
await vite.close()
process.exit(0)
