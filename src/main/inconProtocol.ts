import { net, protocol } from 'electron'
import { toolsService } from './services/toolsService'
import path from 'path'
import { pathToFileURL } from 'url'

export async function registerIconProtocol(): Promise<void> {
  const iconsDir = await toolsService.getIconsFolder()
  protocol.handle('app-icon', (request) => {
    const parsedUrl = new URL(request.url)

    const rawName =
      parsedUrl.pathname && parsedUrl.pathname !== '/' ? parsedUrl.pathname : parsedUrl.hostname
    let fileName = ''
    try {
      fileName = decodeURIComponent(rawName)
    } catch (err) {
      return new Response(`Bad Request: ${err}`, { status: 400 })
    }

    // console.log("fileName: ", fileName)
    const safeName = path.basename(fileName)
    const fullPath = path.join(iconsDir, safeName)

    const resolvedDir = path.resolve(iconsDir) + path.sep
    const resolvedFile = path.resolve(fullPath)
    if (!resolvedFile.startsWith(resolvedDir)) {
      return new Response('Forbidden', { status: 403 })
    }

    return net.fetch(pathToFileURL(resolvedFile).toString())
  })
}
