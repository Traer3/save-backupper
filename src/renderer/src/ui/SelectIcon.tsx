import { useRef, useState } from 'react'
import ButtonForm from './ButtonForm'
import TextButton from './TextButton'
import { useQuery } from '@tanstack/react-query'

interface SelectIconProps {
  // setIconPreview: React.Dispatch<React.SetStateAction<string | null>>
  changeUserData: (key: string, newData: string) => void
}

const UIicons = ['emptyTrash', 'fullTrash', 'mainLogo', 'default']

const SelectIcon = ({ changeUserData }: SelectIconProps): React.JSX.Element => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const scrollRef = useRef<HTMLUListElement>(null)

  const iconFilter = (folderIcons: []): string[] => {
    const cleanIcons = folderIcons.map((icon) => String(icon).replace(/\.(png|jpe?g|webp)$/i, ''))
    return [...UIicons, ...cleanIcons]
  }

  const { data: icons } = useQuery({
    queryKey: ['customIcons'],
    queryFn: async () => {
      const folderIcons = await window.api.icons<[]>()
      return iconFilter(folderIcons)
    }
  })

  // console.log(icons)

  const handleWheel = (e: React.WheelEvent<HTMLUListElement>): void => {
    if (scrollRef.current) {
      if (e.deltaY !== 0) {
        scrollRef.current.scrollLeft += e.deltaY
      }
    }
  }

  const handleFileChange = (file: File | null): void => {
    console.log(selectedFile)
    setSelectedFile(file)
    if (!file) {
      changeUserData('iconName', '')
      //setIconPreview(null)
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        changeUserData('iconName', reader.result)
        // setIconPreview(reader.result)
      }
    }
    reader.onerror = () => {
      console.error(`Error reading file:`, reader.error)
      changeUserData('iconName', '')
      // setIconPreview(null)
    }
    reader.readAsDataURL(file as unknown as globalThis.Blob)
  }

  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const handleOpenFilePicker = (): void => {
    fileInputRef.current?.click()
  }

  return (
    <div style={styles.mainBody}>
      <ul ref={scrollRef} onWheel={handleWheel} className="non-draggable" style={styles.listBody}>
        {icons?.map((iconName) => (
          <li title={iconName} key={iconName} style={{ flexShrink: 0 }}>
            <ButtonForm
              size={50}
              iconName={iconName}
              onClick={() => changeUserData('iconName', iconName)}
            />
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
