import { app, BrowserWindow, ipcMain, session } from 'electron'
import { toolsService } from '../services/toolsService'
import { systemFoldresService } from '../services/systemFoldresService'

export function toolsIps(): void {
  ipcMain.handle('read-json', async (_, fileName: string) => {
    const FileInfo = await toolsService.readMyFile(fileName)
    return FileInfo
  })

  ipcMain.handle('select-system-file', async () => {
    return await systemFoldresService.selectSystemFile()
  })

  ipcMain.handle('select-backup-folder', async () => {
    return await systemFoldresService.openSystemFolders()
  })

  ipcMain.handle('open-folder', async (_, folderPath: string) => {
    await systemFoldresService.openFolder(folderPath)
  })

  ipcMain.handle('auto-launch:get', (): boolean => {
    const settings = app.getLoginItemSettings()
    return Boolean(settings.openAtLogin)
  })

  ipcMain.handle('auto-launch:set', (_, enabled: boolean): boolean => {
    app.setLoginItemSettings({
      openAtLogin: Boolean(enabled)
    })
    return Boolean(app.getLoginItemSettings().openAtLogin)
  })

  ipcMain.handle('read-folder-icons', async () => {
    return await toolsService.getIconsFolder()
  })

  ipcMain.handle('icons', async () => {
    return await toolsService.icons()
  })

  ipcMain.handle('create-icon', async (_, iconPath: string, gameName: string) => {
    await toolsService.createIcon(iconPath, gameName)
  })

  ipcMain.handle('get-icon-path', async (_, gameName: string) => {
    return await toolsService.getIconPath(gameName)
  })

  ipcMain.handle('clear-cache', async (event) => {
    const ses = session.defaultSession
    await ses.clearCache()
    await ses.clearStorageData({
      storages: ['cachestorage', 'serviceworkers']
    })
    const win = BrowserWindow.fromWebContents(event.sender)
    win?.webContents.reloadIgnoringCache()
    console.log('cache cleared!')
  })
}
