import { createContext, useContext, useState } from 'react'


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

export function useIconVersions(): IconVersionsContextValue {
  const ctx = useContext(IconVersionsContext)
  if (!ctx) {
    throw new Error(`useIconVersion must be used inside Provider`)
  }
  return ctx
}
