import path from 'path'
import { toolsService } from './toolsService'
import os from 'os'
import { driverSerivice } from './googleDiskService'

export class ActiveService {
  FOR_DELETION = ['.zip', `userData.json`]
  async zipEraser(): Promise<string> {
    const tempPath = os.tmpdir()
    const files: string[] = (await toolsService.getFiles(tempPath)) || []
    const backups = files.filter(
      (file) => file === `userData.json` || file.toLocaleLowerCase().endsWith('.zip')
    )
    if (!backups || backups.length === 0) return 'all working goooood'
    for (let i = 0; i < backups.length; i++) {
      const result = path.join(os.tmpdir(), backups[i])
      await toolsService.deleteFile(result)
    }
    return 'data deleted!'
  }

  async uploadCustomIcons(): Promise<string> {
    const customIcons = await toolsService.icons()

    const mainFolderId = await driverSerivice.getOrCreateAppFolder()
    const driveIconsId = await driverSerivice.createSubFolder(mainFolderId, 'icons')
    const driveIconsContent = await driverSerivice.folderFilesInfo(driveIconsId)
    if (driveIconsContent.length === 0 && customIcons.length === 0) {
      return 'No custom icons found'
    }
    const uploadedIconsSet = new Set(driveIconsContent.map((icon) => icon.name))

    const iconsDir = await toolsService.getIconsFolder() //
    for (let i = 0; i < customIcons.length; i++) {
      const icon = customIcons[i]
      const exited = uploadedIconsSet.has(icon)
      if (!exited) {
        const newIconPath = path.join(iconsDir, icon)
        await driverSerivice.uploadFileToFolder(driveIconsId, newIconPath, icon).catch((err) => {
          throw new Error(`Error while processing icons: ${err}`)
        })
        console.log(`New icon ${icon} uploaded!`)
      }
    }
    return 'Custom icons uploaded!'
  }
}

export const activeService = new ActiveService()
