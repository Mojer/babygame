import { defineConfig } from 'vitest/config'

/** Every level has its own beast, chosen once per page, so each is tested in a run of its own. */
const level = (name: string, LEVEL: string, include: string[]) =>
  ({ extends: true as const, test: { name, env: { LEVEL }, include, setupFiles: ['./tests/setup.ts'], testTimeout: 30_000 } })

export default defineConfig({
  base: './',
  assetsInclude: ['**/*.bin'],
  test: { projects: [level('level 1', '1', ['tests/*.test.ts']), level('level 2', '2', ['tests/desert/*.test.ts'])] },
})
