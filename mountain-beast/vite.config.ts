import { defineConfig } from 'vitest/config'

export default defineConfig({ base: './', test: { testTimeout: 30_000, setupFiles: ['./tests/setup.ts'] }, assetsInclude: ['**/*.bin'] })
