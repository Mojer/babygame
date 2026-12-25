import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { measureFeel, type Feel } from './feel'

/** How M1 played when the user approved it, setting out at once. Never regenerate it to make a new beast pass. */
interface Approved extends Pick<Feel, 'runs' | 'trails'> { stamina: number[]; calmSeconds: number }
const m1 = JSON.parse(readFileSync(new URL('./m1-feel.json', import.meta.url), 'utf8')) as Approved

it('climbs the same as the approved M1 beast', () => {
  const now = measureFeel(m1.calmSeconds)

  console.log(`stamina per climb\n  M1   ${m1.stamina.join(' ')}   ${m1.calmSeconds} s\n${now.calm.map((c) => `  now  ${c.stamina.join(' ')}   ${c.seconds} s`).join('\n')}`)
  now.runs.forEach((r, i) => console.log(`seed ${r.seed}: M1 ${m1.runs[i].seconds} s, stamina ${m1.runs[i].stamina}; now ${r.seconds} s, stamina ${r.stamina}, falls ${r.falls}`))

  m1.stamina.forEach((was, i) => {
    const left = now.calm.map((c) => c.stamina[i])
    expect(Math.min(...left), `climb ${i} is harder`).toBeGreaterThan(was - 5)
    expect(Math.min(...left.map((s) => Math.abs(s - was))), `climb ${i} is another climb`).toBeLessThan(5)
  })
  for (const { seconds } of now.calm) expect(Math.abs(seconds / m1.calmSeconds - 1)).toBeLessThan(0.05)
  now.runs.forEach((r, i) => {
    expect(r.falls).toBe(0)
    expect(Math.abs(r.seconds / m1.runs[i].seconds - 1)).toBeLessThan(0.05)
  })
  now.trails.forEach((t, i) => {
    expect(t.off, `trail point ${i}`).toBeLessThan(m1.trails[i].off + 0.15)
    expect(t.level, `trail point ${i}`).toBeGreaterThan(m1.trails[i].level - 0.03)
    expect(t.grip, `trail point ${i}`).toBeGreaterThan(m1.trails[i].grip - 0.02)
  })
}, 60_000)
