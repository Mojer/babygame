/** `mist`: hazy painted realism. `ink`: blue-green shan-shui on paper. Chosen by ?style= while both are on trial. */
export type Style = 'mist' | 'ink'

export const STYLE: Style = typeof location !== 'undefined' && new URLSearchParams(location.search).get('style') === 'ink' ? 'ink' : 'mist'
export const INK = STYLE === 'ink'
