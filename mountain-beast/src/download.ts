const WAITS = [400, 1200, 3000]

/** Fetches a file, trying again when a shaky connection drops it. */
export const download = async (url: string): Promise<Blob> => {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url)
      if (!r.ok) throw new Error(`${r.status} ${url}`)
      return await r.blob()
    } catch (problem) {
      if (i === WAITS.length) throw problem
      await new Promise((again) => setTimeout(again, WAITS[i]))
    }
  }
}
