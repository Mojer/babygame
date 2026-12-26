import { DESERT } from '../level'

/**
 * The finished beast as the game loads it: sculpted and measured ahead of time by
 * tools/bake.mjs, because growing it from the field takes far too long on a phone.
 */
export interface Shape {
  /** Bind pose at reference scale. */
  position: Float32Array
  index: Uint32Array
  skinIndex: Uint8Array
  skinWeight: Float32Array
  /** 1 where the skin can be held, 0 on bare rock. */
  grip: Float32Array
  /** 0 forest … 255 open grass. Only baked for beasts that have both. */
  lawn: Uint8Array
  /** 0..255 likewise: horn, claw and hide. */
  bare: Uint8Array
  /** 0..1, how much sky each vertex sees. */
  open: Float32Array
  /** vertex, height, turn, kind for each tree. */
  trees: Float32Array
}

export const FIR = 0, PINE = 1, BUSH = 2, SNAG = 3, PALM = 4
export type TreeKind = typeof FIR | typeof PINE | typeof BUSH | typeof SNAG | typeof PALM

const PARTS: Schema = [
  ['position', Float32Array], ['index', Uint32Array], ['skinWeight', Float32Array], ['grip', Float32Array],
  ['open', Float32Array], ['trees', Float32Array], ['skinIndex', Uint8Array],
  ...(DESERT ? [['lawn', Uint8Array], ['bare', Uint8Array]] as const : []),
]

type Kind = Float32ArrayConstructor | Uint32ArrayConstructor | Uint8ArrayConstructor
/** Names and types of the arrays in a baked file, four-byte ones first so that all stay aligned. */
export type Schema = readonly (readonly [string, Kind])[]

export const pack = (schema: Schema, parts: object): Uint8Array => {
  const arrays = schema.map(([name]) => (parts as Record<string, Float32Array | Uint32Array | Uint8Array>)[name])
  const out = new Uint8Array(schema.length * 4 + arrays.reduce((sum, a) => sum + a.byteLength, 0))
  new Uint32Array(out.buffer, 0, schema.length).set(arrays.map((a) => a.length))
  let at = schema.length * 4
  for (const a of arrays) {
    out.set(new Uint8Array(a.buffer, a.byteOffset, a.byteLength), at)
    at += a.byteLength
  }
  return out
}

export const unpack = <T>(schema: Schema, buffer: ArrayBuffer): T => {
  const lengths = new Uint32Array(buffer, 0, schema.length)
  let at = schema.length * 4
  return Object.fromEntries(schema.map(([name, Kind], i) => {
    const part = new Kind(buffer, at, lengths[i])
    at += part.byteLength
    return [name, part]
  })) as T
}

export const packShape = (shape: Shape): Uint8Array => pack(PARTS, shape)

let loaded: Shape | undefined

export const useShape = (buffer: ArrayBuffer): void => {
  loaded = unpack<Shape>(PARTS, buffer)
}

export const beastShape = (): Shape => {
  if (!loaded) throw new Error('the beast has not been loaded: call useShape first')
  return loaded
}
