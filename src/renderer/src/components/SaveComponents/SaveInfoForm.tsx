import ButtonForm from '../../ui/ButtonForm'
import ButtonHolder from '../../ui/ButtonHolder'
import SaveTextInfoForm from './SaveTextInfoForm'

type SaveInfoFormProps = {
  savePath?: string
  backupDelay?: string // потом ебануть timestamp
  onDelete?: () => void
  createBackup?: () => void
  offlineArchive?: () => void
  onEdit?: () => void
}

const SaveInfoForm = ({
  savePath,
  backupDelay,
  onDelete,
  createBackup,
  offlineArchive,
  onEdit
}: SaveInfoFormProps): React.JSX.Element => {
  return (
    <div style={styles.mainBody}>
      <SaveTextInfoForm disableEdit={true} savePath={savePath} backupDelay={backupDelay} />
      <div>
        <ButtonHolder>
          <ButtonForm size={30} iconName="start" title="Start backup NOW" onClick={createBackup} />
          <ButtonForm
            size={30}
            iconName="archive"
            title="Create offline backup"
            onClick={offlineArchive}
          />
          <ButtonForm size={30} iconName="settings" onClick={() => onEdit?.()} />
          <ButtonForm size={30} iconName="emptyTrash" onClick={() => onDelete?.()} />
        </ButtonHolder>
      </div>
    </div>
  )
}

export default SaveInfoForm

const styles: Record<string, React.CSSProperties> = {
  mainBody: {
    backgroundColor: '#2e346ebc',
    borderStyle: 'solid',
    borderColor: '#4C7DC0',
    borderWidth: 0,
    borderRadius: 1,
    //height: '20%',
    width: '100%',
    padding: 5,
    display: 'flex',
    flexDirection: 'column',
    gap: 5
  }
}
