import { contextBridge } from 'electron'

const desktopApi = {
  platform: process.platform,
  versions: {
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node,
  },
} as const

contextBridge.exposeInMainWorld('desktop', desktopApi)
