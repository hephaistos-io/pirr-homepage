/** Fixed addresses. Everything versioned comes from the release manifest (app/release.ts). */
export const DOWNLOAD_URL = 'https://updates.pirr.dev/stable/Pirr_aarch64.dmg'
export const DOWNLOAD_FILE = DOWNLOAD_URL.slice(DOWNLOAD_URL.lastIndexOf('/') + 1)
export const MAKER = { name: 'hephaistos', url: 'https://hephaistos.io' }
export const BUILT_ON = { name: 'pi', url: 'https://pi.dev' }
export const NAME = 'πr²'
