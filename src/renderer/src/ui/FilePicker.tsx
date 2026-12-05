import ButtonForm from './ButtonForm'
import InputForm from './InputForm'

interface FilePickerProps {
  onClick?: () => void
  title?: string
  savePath?: string
  disableEdit: boolean
  changePath: (value: string) => void
}

const FilePicker = ({
  onClick,
  title,
  savePath,
  disableEdit,
  changePath
}: FilePickerProps): React.JSX.Element => {
  return (
    <div title={title} style={styles.folderPosition}>
      <InputForm
        disabled={disableEdit}
        placeholder={savePath}
        value={savePath}
        onChange={(e) => changePath(e.target.value)}
      />
      <ButtonForm size={25} iconName="folder" onClick={onClick} />
    </div>
  )
}

export default FilePicker

const styles: Record<string, React.CSSProperties> = {
  folderPosition: {
    width: '100%',
    display: 'flex',
    gap: 5
  }
}
