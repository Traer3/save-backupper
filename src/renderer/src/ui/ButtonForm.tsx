import settingsIcon from '../../../../resources/settingsIcon.png'
import addCircleIcon from '../../../../resources/addCircleIcon.png'
import archiveIcon from '../../../../resources/archiveIcon.png'
import cancelIcon from '../../../../resources/cancelIcon.png'
import closeIcon from '../../../../resources/closeIcon.png'
import emptyTrashIcon from '../../../../resources/emptyTrashIcon.png'
import fullTrashIcon from '../../../../resources/fullTrashIcon.png'
import googleIcon from '../../../../resources/googleIcon.png'
import mainIcon from '../../../../resources/mainIcon.png'
import saveIcon from '../../../../resources/saveIcon.png'
import startIcon from '../../../../resources/startIcon.png'
import terminalIcon from '../../../../resources/terminalIcon.png'
import toggleOffIcon from '../../../../resources/toggleOffIcon.png'
import toggleOnIcon from '../../../../resources/toggleOnIcon.png'
import folderIcon from '../../../../resources/folderIcon.png'
import halfHourIcon from '../../../../resources/halfHourIcon.png'
import oneHourIcon from '../../../../resources/oneHourIcon.png'
import twelveHoursIcon from '../../../../resources/twelveHoursIcon.png'
import thirtyDaysIcon from '../../../../resources/thirtyDaysIcon.png'
import oneMonthIcon from '../../../../resources/oneMonthIcon.png'
import DefaultIcon from '../../../../resources/defaultIcon.png'
import { useContext, useState } from 'react'
import { IconVersionsContext } from '@renderer/IconVersionsContext'

type ButtonFormProps = {
  size?: number
  iconName?: string
  iconVersion?: number
  onClick?: () => void
  onRightClick?: () => void
  title?: string
}

const icons = {
  settings: settingsIcon,
  addCircle: addCircleIcon,
  archive: archiveIcon,
  cancel: cancelIcon,
  close: closeIcon,
  emptyTrash: emptyTrashIcon,
  fullTrash: fullTrashIcon,
  google: googleIcon,
  mainLogo: mainIcon,
  save: saveIcon,
  start: startIcon,
  terminal: terminalIcon,
  toggleOff: toggleOffIcon,
  toggleOn: toggleOnIcon,
  folder: folderIcon,
  halfHour: halfHourIcon,
  oneHour: oneHourIcon,
  twelveHours: twelveHoursIcon,
  thirtyDays: thirtyDaysIcon,
  oneMonth: oneMonthIcon,
  default: DefaultIcon
}
const uiIconMap: Record<string, string> = icons

function resolveIconSrc(iconName?: string, iconVersion?: number): string {
  const trimmed = typeof iconName === 'string' ? iconName.trim() : ''
  if (!trimmed) {
    return icons.default
  }
  if (trimmed.startsWith('data:')) {
    return trimmed
  }
  if (Object.prototype.hasOwnProperty.call(uiIconMap, trimmed)) {
    return uiIconMap[trimmed]
  }

  const hasExt = /\.(png|jpe?g|webp)$/i.test(trimmed)
  const fileName = hasExt ? trimmed : `${trimmed}.png`
  const baseUrl = `app-icon://icon/${encodeURIComponent(fileName)}`

  return iconVersion ? `${baseUrl}?v=${iconVersion}` : baseUrl
}

function ButtonForm({
  size,
  onClick,
  iconName,
  iconVersion,
  onRightClick,
  title
}: ButtonFormProps): React.JSX.Element {
  const [failedSrc, setFailedSrc] = useState<boolean>(false)
  const dimension = `clamp(24px, 15vw, ${size}px)`
  const versionsCtx = useContext(IconVersionsContext)
  const trimmed = typeof iconName === 'string' ? iconName.trim() : ''
  const lookupKey = trimmed.replace(/\.(png|jpe?g|webp)$/i, '')
  const resolvedVersion = iconVersion ?? (lookupKey ? versionsCtx?.versions[lookupKey] : undefined)
  const iconSrc = resolveIconSrc(iconName, resolvedVersion)

  const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>): void => {
    if (e.button === 0) {
      //left button
      onClick?.()
    } else if (e.button === 2) {
      //right button
      onRightClick?.()
    }
  }

  const imageElement = (
    <img
      src={failedSrc ? icons.default : iconSrc}
      alt={icons.default}
      onError={() => {
        setFailedSrc(true)
      }}
      style={{
        height: dimension,
        width: dimension,
        borderWidth: 1,
        borderRadius: 3,
        flexShrink: 0,
        objectFit: 'contain',
        padding: 1
      }}
    />
  )
  return (
    <button
      title={title}
      style={{
        width: dimension,
        height: dimension,
        flexShrink: 0,
        objectFit: 'contain',
        backgroundColor: '#4C7DC0',
        borderStyle: 'solid',
        borderColor: '#97DEBF',
        borderWidth: 1,
        borderRadius: 3,
        cursor: 'pointer',
        padding: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      //onClick={onClick}
      onMouseDown={handleMouseDown}
      onContextMenu={(e) => e.preventDefault()}
    >
      {imageElement}
    </button>
  )
}
export default ButtonForm
