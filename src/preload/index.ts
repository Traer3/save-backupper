import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

const api = {
  tryLogin: () => ipcRenderer.invoke('try-login'),
  logout: () => ipcRenderer.invoke('logout'),
  checkToken: () => ipcRenderer.invoke('checkToken'),
  deleteMainFolder: () => ipcRenderer.invoke('deleteMainFolder'),
  backupUploader: (folderPath: string, folderName: string) =>
    ipcRenderer.invoke('upload-backup-to-google', folderPath, folderName),
  getLastItemInfo: (folderName: string) => ipcRenderer.invoke('get-last-item-info', folderName),
  readUserData: () => ipcRenderer.invoke('read-user-data'),
  changeUserData: (newData: string) => ipcRenderer.invoke('change-user-data', newData),
  deleteUserDataItem: (gameName: string) => ipcRenderer.invoke('delete-user-data-item', gameName),
  selectSystemFile: () => ipcRenderer.invoke('select-system-file'),
  selectBackupFolder: () => ipcRenderer.invoke('select-backup-folder'),
  openFolder: (folderPath: string) => ipcRenderer.invoke('open-folder', folderPath),
  getAutoLaunch: () => ipcRenderer.invoke('auto-launch:get'),
  setAutoLaunch: (enabled: boolean) => ipcRenderer.invoke('auto-launch:set', enabled),
  archiveAll: () => ipcRenderer.invoke('archive-all'),
  zipEraserService: () => ipcRenderer.invoke('zip-eraser-service'),
  createOfflineArchive: (folderPath: string, gameName: string) =>
    ipcRenderer.invoke('create_offline_archive', folderPath, gameName),
  readFolderIcons: () => ipcRenderer.invoke('read-folder-icons'),
  createIcon: (iconPath: string, gameName: string) =>
    ipcRenderer.invoke('create-icon', iconPath, gameName),
  getIconPath: (gameName: string) => ipcRenderer.invoke('get-icon-path', gameName),
  icons: () => ipcRenderer.invoke('icons'),
  uploadCustomIcons: () => ipcRenderer.invoke('upload-custom-icons-service'),
  clearCache: () => ipcRenderer.invoke('clear-cache')
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
