import { readFileSync } from 'node:fs'
import { useShape } from '../src/beast/shape'
import { DESERT } from '../src/level'

const file = readFileSync(new URL(`../src/art/${DESERT ? 'horned' : 'beast'}.bin`, import.meta.url))
useShape(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer)
