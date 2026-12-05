import { useRef, useState } from 'react'
import ButtonForm from './ButtonForm'
import FilePicker from './FilePicker'
import { UserData } from '../components/NewBackup'
import { useMutation } from '@tanstack/react-query'

interface SelectIconProps {
  showIcons: boolean
  setUserData: React.Dispatch<React.SetStateAction<UserData>>
  setShowIcons: React.Dispatch<React.SetStateAction<boolean>>
}

const iconNames = [
  'emptyTrash',
  'fullTrash',
  'mainLogo',
  'darkSoulsI',
  'darkSoulsII',
  'darkSoulsIII',
  'boodborne',
  'eldenRing',
  'noita',
  'portal',
  'portal2',
  'prototype',
  'prototype2',
  'residentEvil2',
  'sekiro',
  'terraria',
  'default'
]

const SelectIcon = ({
  showIcons,
  setUserData,
  setShowIcons
}: SelectIconProps): React.JSX.Element => {
  const [iconPath, setIconPath] = useState<string>('')
  const scrollRef = useRef<HTMLUListElement>(null)
  const handleWheel = (e: React.WheelEvent<HTMLUListElement>): void => {
    if (scrollRef.current) {
      if (e.deltaY !== 0) {
        scrollRef.current.scrollLeft += e.deltaY
      }
    }
  }

  const selectIcon = (iconName: string): void => {
    console.log('iconName: ', iconName)
    setUserData((prev) => {
      //if (prev.iconName === 'default') return prev
      return {
        ...prev,
        iconName: iconName
      }
    })
    //setShowIcons(false)
  }

  const { mutate: selectIconPath } = useMutation({
    mutationFn: async () => {
      //   if (iconPath.length > 0) {
      //     await window.api.openFolder(iconPath)
      const result = await window.api.selectSystemFile<string | null>()
      if (!result || result.length === 0 || !setUserData) return
      console.log('result: ', result)
      setIconPath(result)
      setUserData((prev) => {
        return {
          ...prev,
          iconName: result
        }
      })
    },
    onError: (err) => {
      console.log(`Error in selectIconPath: `, err.message)
    }
  })

  const changePath = (value: string): void => {
    console.log('value: ', value)
    setIconPath(value)
    if (!iconPath?.trim()) return
    setUserData((prev) => {
      //if (prev.iconName === 'default') return prev
      return {
        ...prev,
        iconName: value
      }
    })
    setShowIcons(false)
  }

  return (
    <>
      {showIcons && (
        <>
          <ul
            ref={scrollRef}
            onWheel={handleWheel}
            className="non-draggable"
            style={styles.listBody}
          >
            {iconNames.map((iconName) => (
              <li title={iconName} key={iconName} style={{ flexShrink: 0 }}>
                <ButtonForm size={50} iconName={iconName} onClick={() => selectIcon(iconName)} />{' '}
                {/*добавишь функцию , если чел нажал на кнопку то получил имя желанной иконки  */}
              </li>
            ))}
          </ul>
          <div style={{ padding: 5 }}>
            <FilePicker
              onClick={selectIconPath}
              title={'select your icon'}
              savePath={iconPath}
              disableEdit={false}
              changePath={changePath}
            />
          </div>
        </>
      )}
    </>
  )
}

export default SelectIcon
const styles: Record<string, React.CSSProperties> = {
  mainBody: {
    //display:'flex',
    borderStyle: 'solid',
    borderColor: '#4C7DC0',
    borderWidth: 1,
    borderRadius: 3,
    backgroundColor: '#4C7DC0'
    //padding: 0,
  },
  formHolder: {
    display: 'flex',
    flexDirection: 'column',
    gap: 5,
    padding: 5
  },
  listBody: {
    display: 'flex',
    flexDirection: 'row',
    overflowX: 'auto',
    overflowY: 'hidden',
    padding: 5,
    //width: '100%',
    gap: 5,
    listStyle: 'none',
    boxSizing: 'border-box',
    borderStyle: 'solid',
    borderColor: '#97DEBF',
    borderWidth: 1,
    borderRadius: 3,
    margin: 5
  },
  buttonsAlign: {
    paddingLeft: 20,
    paddingRight: 20
  }
}
