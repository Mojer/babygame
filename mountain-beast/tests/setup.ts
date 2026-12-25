import { readFileSync } from 'node:fs'
import { useShape } from '../src/beast/shape'

const file = readFileSync(new URL('../src/art/beast.bin', import.meta.url))
useShape(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer)
