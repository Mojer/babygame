/// <reference types="vite/client" />
interface ImportMetaEnv {
  /** Set by tests and bakes, which have no address to read the level from. */
  readonly LEVEL?: string
}
