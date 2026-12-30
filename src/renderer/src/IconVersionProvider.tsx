import { useState } from 'react'
import { IconVersionsContext } from './IconVersionsContext'

export function IconVersionsProvider({
  children
}: {
  children: React.ReactNode
}): React.JSX.Element {
  const [versions, setVersions] = useState<Record<string, number>>({})

  const bumpVersion = (key: string): void => {
    setVersions((prev) => ({
      ...prev,
      [key]: Date.now()
    }))
  }

  return (
    <IconVersionsContext.Provider value={{ versions, bumpVersion }}>
      {children}
    </IconVersionsContext.Provider>
  )
}
