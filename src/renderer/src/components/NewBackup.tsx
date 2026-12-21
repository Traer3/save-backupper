import { useEffect, useRef, useState } from 'react'
import ButtonForm from '../ui/ButtonForm'
import SaveForm from './SaveComponents/SaveForm'
import SaveTextInfoForm from './SaveComponents/SaveTextInfoForm'
import ButtonHolder from '../ui/ButtonHolder'
import Loading from '../ui/Loading'
import SelectTime from '../components/TimeComponents/SelectTime'
import { useQueryClient } from '@tanstack/react-query'
import { useMutation } from '@tanstack/react-query'
import HighlightProblemFrom from '../ui/HighlightProblem'
// import FilePicker from '@renderer/ui/FilePicker'
import SelectIcon from '@renderer/ui/SelectIcon'

export interface UserData {
  gameName: string
  gamePath: string
  backupDelay: string
  iconName: string
}

interface NewBackupProps {
  setNewBackup: React.Dispatch<React.SetStateAction<boolean>>
}

const NewBackup = ({ setNewBackup }: NewBackupProps): React.JSX.Element => {
  const queryClient = useQueryClient()
  const [iconPreview, setIconPreview] = useState<string | null>(null)
  const [userData, setUserData] = useState<UserData>({
    gameName: 'DarkSouls II',
    gamePath: 'save path',
    backupDelay: '43200',
    iconName: ''
  })
  const [showIcons, setShowIcons] = useState(false)
  const [trigeredError, setTrigeredError] = useState<string>('')

  const onShowIcons = (): void => {
    setShowIcons(!showIcons)
  }

  const gameName = useRef(userData.gameName)
  useEffect(() => {
    gameName.current = userData.gameName
  }, [userData])

  const onTriggerSave = async (savePath: string): Promise<boolean> => {
    try {
      return await window.api.backupUploader<boolean>(savePath, userData.gameName)
    } catch (err) {
      console.log(`Error in OnTriggerSave:\n${err}`)
      return false
    }
  }

  const writeInfo = async (): Promise<void> => {
    if (userData.backupDelay === '0') throw new Error(`Im not that fast`)
    const newFormat = JSON.stringify(userData)
    await window.api.changeUserData(newFormat)
  }

  const saveNewIcon = async (): Promise<void> => {
    if (!iconPreview) return
    await window.api.createIcon(iconPreview, userData.gameName)
  }

  const { mutate: onSave, isPending: isLoading } = useMutation({
    mutationFn: async () => {
      if (!userData.gamePath || userData.gamePath === 'save path') return null
      if (!userData.iconName || userData.iconName === '') {
        console.log('iconName empty')
        return
      }
      console.log('userDataON SAVE : ', userData)
      // await writeInfo()
      // await saveNewIcon()
      // return await onTriggerSave(userData.gamePath)
    },
    onSuccess: async () => {
      // await queryClient.invalidateQueries({
      //   queryKey: ['userData']
      // })
      //setNewBackup(false)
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
  const currentIcon = iconPreview !== null ? iconPreview : userData.iconName

  //console.log("setUserData: ", userData)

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
            iconName={currentIcon}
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
          <SelectIcon
            gameName={gameName.current}
            showIcons={showIcons}
            setUserData={setUserData}
            setIconPreview={setIconPreview}
          />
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
