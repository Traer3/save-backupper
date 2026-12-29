import { useState } from 'react'
import ButtonForm from '../ui/ButtonForm'
import SaveForm from './SaveComponents/SaveForm'
import SaveTextInfoForm from './SaveComponents/SaveTextInfoForm'
import ButtonHolder from '../ui/ButtonHolder'
import Loading from '../ui/Loading'
import SelectTime from '../components/TimeComponents/SelectTime'
import { useQueryClient } from '@tanstack/react-query'
import { useMutation } from '@tanstack/react-query'
import HighlightProblemFrom from '../ui/HighlightProblem'
import SelectIcon from '@renderer/ui/SelectIcon'

export interface UserData {
  gameName: string
  gamePath: string
  backupDelay: string
  iconName: string
}

interface NewBackupProps {
  setNewBackup: React.Dispatch<React.SetStateAction<boolean>>
  bumpIconVersion: (gamePath: string) => void
}

const NewBackup = ({ setNewBackup, bumpIconVersion }: NewBackupProps): React.JSX.Element => {
  const queryClient = useQueryClient()
  const [userData, setUserData] = useState<UserData>({
    gameName: 'DarkSouls II',
    gamePath: 'save path',
    backupDelay: '43200',
    iconName: ''
  })
  const [showIcons, setShowIcons] = useState(false)
  const [trigeredError, setTrigeredError] = useState<string>('')

  const changeUserData = (key: string, newData: string): void => {
    setUserData((prev) => {
      //console.log('key: ', key, ' ', 'prev[key]: ', prev[key], 'newData: ', newData)
      if (prev[key] === newData) return prev
      return {
        ...prev,
        [key]: newData
      }
    })
  }

  const onShowIcons = (): void => {
    // changeUserData('gameName', 'Test1')
    setShowIcons(!showIcons)
  }

  const onTriggerSave = async (savePath: string): Promise<boolean> => {
    try {
      return await window.api.backupUploader<boolean>(savePath, userData.gameName)
    } catch (err) {
      console.log(`Error in OnTriggerSave:\n${err}`)
      return false
    }
  }

  const writeInfo = async (): Promise<void> => {
    let newFormat = ''
    if (userData.backupDelay === '0') throw new Error(`Im not that fast`)
    if (!userData.gamePath || userData.gamePath === 'save path')
      throw new Error(`gamePath is empty`)
    if (!userData.iconName || userData.iconName === '') throw new Error(`iconName empty`)
    console.log('iconName: ', userData.iconName)
    if (userData.iconName.startsWith('data:')) {
      newFormat = JSON.stringify({
        gameName: userData.gameName,
        gamePath: userData.gamePath,
        backupDelay: userData.backupDelay,
        iconName: userData.gameName
      })
      await window.api.changeUserData(newFormat)
      return
    }
    newFormat = JSON.stringify(userData)
    await window.api.changeUserData(newFormat)
    return
  }

  const checkCustomIcon = (customIcon: string): boolean => {
    const trimmedIconName = typeof customIcon === 'string' ? customIcon.trim() : ''
    const isDataUrl = trimmedIconName.startsWith('data:')
    return isDataUrl
  }

  const saveNewIcon = async (): Promise<void> => {
    if (userData.iconName) {
      const customIcon = checkCustomIcon(userData.iconName)
      if (customIcon) {
        await window.api.createIcon(userData.iconName, userData.gameName)
        await queryClient.invalidateQueries({
          queryKey: ['uploadCustomIcons']
        })
        //bumpIconVersion(userData.gamePath)
      }
    }
  }

  const resetIconImg = (): void => {
    //бляяяяяяя еблан , ты же локальную хуйню меняешь , нужно закинуть userData в state и уже его по имени находить и менять

    // changeUserData('iconName', 'default')
    // console.log(`Icon img is now DEFAULT`)
    // setTimeout(() => {
    //   changeUserData('iconName', `${userData.gameName}`)
    //   console.log(`Icon img is ${userData.gameName}`)
    // }, 2000)
  }

  const { mutate: onSave, isPending: isLoading } = useMutation({
    mutationFn: async () => {
      if (!userData.gamePath || userData.gamePath === 'save path') return null
      if (!userData.iconName || userData.iconName === '') {
        console.log('iconName empty')
        return
      }
      console.log('userDataON SAVE : ', userData)
      await writeInfo()
      await saveNewIcon()
      //await window.api.clearCache()
      return await onTriggerSave(userData.gamePath)
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['userData']
      })
      setNewBackup(false)
      resetIconImg()
    },
    onError: (err) => {
      setTrigeredError(err.message)
    }
  })

  const onCancel = (): void | null => {
    setNewBackup(false)
    return
  }

  const hasError = trigeredError.length > 0
  // const currentIcon = iconPreview !== null ? iconPreview : 'default'

  return (
    <div className="non-draggable" style={styles.mainBody}>
      <HighlightProblemFrom isProblem={hasError}>
        <Loading loading={isLoading}>
          <SaveForm
            disableEdit={false}
            name={userData.gameName}
            newBackground="#4C7DC0"
            onClick={onShowIcons}
            setUserData={setUserData}
            iconName={userData.iconName} //iconName={currentIcon}
          />
          <div style={styles.formHolder}>
            <SaveTextInfoForm
              key={userData.backupDelay}
              disableEdit={false}
              savePath={userData.gamePath}
              backupDelay={userData.backupDelay}
              setUserData={setUserData}
            />
            <SelectTime backupDelay={userData.backupDelay} setUserData={setUserData} />
          </div>
          {showIcons && <SelectIcon changeUserData={changeUserData} />}
          <div style={styles.buttonsAlign}>
            <ButtonHolder>
              <ButtonForm size={50} iconName="save" onClick={onSave} />
              <ButtonForm size={50} iconName="cancel" onClick={onCancel} />
            </ButtonHolder>
          </div>
        </Loading>
      </HighlightProblemFrom>
    </div>
  )
}

export default NewBackup

const styles: Record<string, React.CSSProperties> = {
  mainBody: {
    borderStyle: 'solid',
    borderColor: '#4C7DC0',
    borderWidth: 1,
    borderRadius: 3,
    backgroundColor: '#4C7DC0'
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
