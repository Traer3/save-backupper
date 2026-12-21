/* eslint-disable prettier/prettier */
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
import DarkSoulsI from '../../../../resources//DarkSoulsI.png'
import DarkSoulsII from '../../../../resources/DarkSoulsII.png'
import DarkSoulsIII from '../../../../resources/DarkSoulsIII.png'
import Bloodborne from '../../../../resources/Bloodborne.png'
import EldenRing from '../../../../resources/EldenRing.png'
import Noita from '../../../../resources/Noita.png'
import Portal from '../../../../resources/Portal.png'
import Portal2 from '../../../../resources/Portal2.png'
import Prototype from '../../../../resources/Prototype.png'
import Prototype2 from '../../../../resources/Prototype2.png'
import ResidentEvil2 from '../../../../resources/ResidentEvil2.png'
import Sekiro from '../../../../resources/Sekiro.png'
import Terraria from '../../../../resources/Terraria.png'
import DefaultIcon from '../../../../resources/defaultIcon.png'

type ButtonFormProps = {
  size?: number
  iconName?: string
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
  // darkSoulsI: DarkSoulsI,
  // darkSoulsII: DarkSoulsII,
  // darkSoulsIII: DarkSoulsIII,
  // boodborne: Bloodborne,
  // eldenRing: EldenRing,
  // noita: Noita,
  // portal: Portal,
  // portal2: Portal2,
  // prototype: Prototype,
  // prototype2: Prototype2,
  // residentEvil2: ResidentEvil2,
  // sekiro: Sekiro,
  // terraria: Terraria,
  default: DefaultIcon
}

function ButtonForm({
  size,
  onClick,
  iconName,
  onRightClick,
  title
}: ButtonFormProps): React.JSX.Element {
  const dimension = `clamp(24px, 15vw, ${size}px)`

  const checkCustomIcon = (customIcon: string): boolean => {
        const trimmedIconName = typeof customIcon === 'string' ? customIcon.trim() : ''
        const isDataUrl = trimmedIconName.startsWith('data:')
        return isDataUrl
  }

  const loadCustomIcon = (iconName: string): string => {
    const customIconName = `${iconName}.png`
    const customIcon = `app-icon://icon/${encodeURIComponent(customIconName)}`
    return customIcon
  }

  let iconSrc
  if(iconName?.length === 0 || iconName === ''){
    iconSrc = icons['default']
  }

  if(iconName){

    const isUIicon = icons[iconName]
    if(!isUIicon){
      const currentCustomIcon = checkCustomIcon(iconName)
      if(currentCustomIcon){
        iconSrc = iconName
      }else{
        iconSrc = loadCustomIcon(iconName)
      }
     
    }else{
      iconSrc = isUIicon
    }

  }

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
      src={iconSrc}
      alt={icons.default}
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
