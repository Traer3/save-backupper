import { useRef, useState } from 'react'
import ButtonForm from './ButtonForm'
import { UserData } from '../components/NewBackup'
import TextButton from './TextButton'

interface SelectIconProps {
  gameName: string
  showIcons: boolean
  setUserData: React.Dispatch<React.SetStateAction<UserData>>
  setIconPreview: React.Dispatch<React.SetStateAction<string | null>>
}

const iconNames = [
  'emptyTrash',
  'fullTrash',
  'mainLogo',
  'darkSoulsI',
  'darkSoulsII',
  'darkSoulsIII',
  'bloodborne',
  'eldenRing',
  'noita',
  'portal',
  'portal2',
  'prototype',
  'prototype2',
  'residentEvil2',
  'sekiro',
  'terraria',
  'Sloooop',
  'default'
]

const SelectIcon = ({
  gameName,
  showIcons,
  setUserData,
  setIconPreview
}: SelectIconProps): React.JSX.Element => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const scrollRef = useRef<HTMLUListElement>(null)
  const handleWheel = (e: React.WheelEvent<HTMLUListElement>): void => {
    if (scrollRef.current) {
      if (e.deltaY !== 0) {
        scrollRef.current.scrollLeft += e.deltaY
      }
    }
  }

  const selectIcon = (iconName: string): void => {
    //console.log('selectIcon', iconName)
    setUserData((prev) => {
      return {
        ...prev,
        iconName: iconName
      }
    })
  }

  const handleFileChange = (file: File | null): void => {
    //console.log(selectedFile)
    setSelectedFile(file)
    if (!file) {
      setIconPreview(null)
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setIconPreview(reader.result)
        selectIcon(gameName)
      }
    }
    reader.onerror = () => {
      console.error(`Error reading file:`, reader.error)
      setIconPreview(null)
    }
    reader.readAsDataURL(file as unknown as globalThis.Blob)
  }

  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const handleOpenFilePicker = (): void => {
    fileInputRef.current?.click()
  }

  return (
    <>
      {showIcons && (
        <div style={styles.mainBody}>
          <ul
            ref={scrollRef}
            onWheel={handleWheel}
            className="non-draggable"
            style={styles.listBody}
          >
            {iconNames.map((iconName) => (
              <li title={iconName} key={iconName} style={{ flexShrink: 0 }}>
                <ButtonForm size={50} iconName={iconName} onClick={() => selectIcon(iconName)} />
              </li>
            ))}
          </ul>

          <div style={styles.customIconBody}>
            <TextButton text="Select your icon . . .  " onClick={handleOpenFilePicker} />
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <ButtonForm size={30} iconName="folder" onClick={handleOpenFilePicker} />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/jpg"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0] ?? null
                  handleFileChange(file)
                  e.target.value = ''
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default SelectIcon
const styles: Record<string, React.CSSProperties> = {
  mainBody: {
    margin: 5,
    borderStyle: 'solid',
    borderColor: '#97DEBF',
    borderWidth: 1,
    borderRadius: 3
  },
  listBody: {
    display: 'flex',
    flexDirection: 'row',
    overflowX: 'auto',
    overflowY: 'hidden',
    padding: 5,
    gap: 5,
    listStyle: 'none',
    boxSizing: 'border-box',
    margin: 5
  },
  customIconBody: {
    display: 'flex',
    justifyContent: 'center',
    gap: 20,
    padding: 5
  }
}
