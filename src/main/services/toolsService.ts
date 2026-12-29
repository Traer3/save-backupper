import { app } from 'electron'
import { readFile, writeFile, access, rm, readdir, mkdir } from 'fs/promises'
import path, { join } from 'path'
import { driverSerivice } from './googleDiskService'

export class ToolsService {
  getFilePath(fileName: string): string {
    return join(app.getPath('userData'), fileName)
  }

  async getIconsFolder(): Promise<string> {
    const iconsFolderPath = join(app.getPath('userData'), 'icons')
    await mkdir(iconsFolderPath, { recursive: true })
    return iconsFolderPath
  }

  async createIcon(iconPath: string, gameName: string): Promise<void> {
    const match = iconPath.match(/^data:image\/([a-zA-Z0-9+.-]+);base64,(.+)$/)
    if (!match) {
      throw new Error(`Unknown format data url`)
    }
    // const rawExt = match[1].toLowerCase()
    // const ext = rawExt === 'jpeg' ? 'jpg' : rawExt
    const base64Data = match[2]
    const buffer = Buffer.from(base64Data, 'base64')

    const iconsDir = await this.getIconsFolder()
    const safeFileName = `${gameName}.png`
    const existedIcons = await this.icons()
    const iconWithSameName = existedIcons.find((icon) => {
      return icon === safeFileName
    })
    if (iconWithSameName) {
      //console.log('Deleting old icon in drive')
      // console.log('safeFileName: ', safeFileName, ' ', 'iconWithSameName: ', iconWithSameName)
      const mainFolderId = await driverSerivice.getOrCreateAppFolder()
      const driveIconsId = await driverSerivice.createSubFolder(mainFolderId, 'icons')
      const driveIconsContent = await driverSerivice.folderFilesInfo(driveIconsId)
      if (driveIconsContent.length === 0) return
      const uploadedIconsMap = new Map(driveIconsContent.map((icon) => [icon.name, icon]))
      const uploadedIconData = uploadedIconsMap.get(iconWithSameName)
      if (!uploadedIconData?.id) return
      // console.log('uploadedIconData: ', uploadedIconData?.id)
      await driverSerivice.deleteInDrive(uploadedIconData?.id)
    }
    //console.log('Writing new icon')
    const targetPath = path.join(iconsDir, safeFileName)
    await writeFile(targetPath, buffer)
  }

  async getIconPath(gameName: string): Promise<string> {
    const cleanGameName = `${this.clearStr(gameName)}.png`
    const iconFolderData = await readdir(await this.getIconsFolder())
    if (!iconFolderData || iconFolderData.length === 0) return ''

    const existedIcon = iconFolderData.find((file) => {
      const cleanName = `${this.clearStr(file)}`
      return cleanGameName === cleanName
    })
    if (!existedIcon) return ''

    const iconPath = join(await this.getIconsFolder(), existedIcon)
    return iconPath
  }

  async icons(): Promise<[]> {
    const iconsDir = await this.getIconsFolder()
    const icons = (await this.getFiles(iconsDir)) as []
    if (!icons) {
      return []
    }
    return icons
  }

  async getFiles<T>(path: string): Promise<T | null> {
    try {
      const bufferData = await readdir(path)
      return bufferData as T
    } catch (err) {
      console.log(`Error in tools service: \n${err}`)
      return null
    }
  }

  async readMyFile<T>(fileName: string, isToken: boolean = false): Promise<T | null> {
    try {
      const filePath = this.getFilePath(fileName)
      if (isToken) {
        const bufferData = await readFile(filePath)
        return bufferData as T
      }
      const fileData = await readFile(filePath, 'utf-8')
      return JSON.parse(fileData) as T
    } catch (err) {
      console.log(err)
      return null
    }
  }

  async writeFile(fileName: string, data: unknown, isToken: boolean = false): Promise<boolean> {
    try {
      const filePath = join(app.getPath('userData'), fileName)
      if (isToken) {
        await writeFile(filePath, data as Buffer)
        return true
      }
      const contetn = typeof data === 'string' ? data : JSON.stringify(data, null, 2)
      await writeFile(filePath, contetn, 'utf-8')
      return true
    } catch (err) {
      console.error(`❌Error writing: ${err}`)
      return false
    }
  }

  //бля я потом создам нормальную запись файла , ща пиздец ебет
  async writeFile2(filePath: string, data: unknown): Promise<void> {
    const cleanPath = path.normalize(filePath)
    const contetn = typeof data === 'string' ? data : JSON.stringify(data, null, 2)
    await writeFile(cleanPath, contetn, 'utf-8').catch((err) => {
      throw new Error(`Error in writeFile2: ${err}`)
    })
  }

  async exists(fileName: string, silent: boolean = true): Promise<boolean | null> {
    try {
      const filePath = join(app.getPath('userData'), fileName)
      await access(filePath)
      return true
    } catch (err) {
      if (typeof err === 'object' && err !== null && 'code' in err) {
        if (!silent) {
          console.log(`❌ Cant access file : ${fileName}\n${err}`)
        }
        return false
      }
      console.log(`Error checking existence of file ${fileName}`, err)
      throw err
    }
  }

  async deleteFile(filePath: string): Promise<void> {
    //console.log('filePath: ', filePath)
    await rm(filePath, { recursive: true })
    //console.log(`file ${filePath} : successfully deleted!`)
  }

  clearStr(str: string): string {
    if (!str) return ''
    return str.toLocaleLowerCase().replace(/\s+/g, '')
  }
}

export const toolsService = new ToolsService()
