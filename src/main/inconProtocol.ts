import { net, protocol } from 'electron'
import { toolsService } from './services/toolsService'
import path from 'path'
import { pathToFileURL } from 'url'
import fs from 'fs/promises'

export async function registerIconProtocol(): Promise<void> {
  const iconsDir = await toolsService.getIconsFolder()
  protocol.handle('app-icon', async (request) => {
    const parsedUrl = new URL(request.url)

    const rawName =
      parsedUrl.pathname && parsedUrl.pathname !== '/' ? parsedUrl.pathname : parsedUrl.hostname
    let fileName = ''
    try {
      fileName = decodeURIComponent(rawName)
    } catch (err) {
      return new Response(`Bad Request: ${err}`, { status: 400 })
    }

    const safeName = path.basename(fileName)
    const fullPath = path.join(iconsDir, safeName)

    const resolvedDir = path.resolve(iconsDir) + path.sep
    const resolvedFile = path.resolve(fullPath)
    if (!resolvedFile.startsWith(resolvedDir)) {
      return new Response('Forbidden', { status: 403 })
    }
    try {
      await fs.access(resolvedFile)
    } catch {
      return new Response('Forbidden', { status: 404 })
    }
    return net.fetch(pathToFileURL(resolvedFile).toString())

    //если не сохранять кэш, то хуйня подвисает
    // const response = await net.fetch(pathToFileURL(resolvedFile).toString(), {
    //   cache: 'no-cache'
    // })

    // const headers = new Headers(response.headers)
    // headers.set('Cache-Control', 'no-store, no-cache, must-revalidate')
    // headers.delete('ETag')
    // headers.delete('Last-Modified')

    // return new Response(response.body, {
    //   status: response.status,
    //   statusText: response.statusText,
    //   headers
    // })
  })
}
